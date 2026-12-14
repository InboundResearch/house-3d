import * as T from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { fullscreenVertex, tileCopyVertex, tileCopyFragment, tileInfluenceFragment, tileNoiseFragment,
  TILE_TOUCHES_AFFECTED_ROOM, TILE_IN_UNCHANGED_ROOM } from './ray-passes.js';
import { TILE_SIZE, TileQueue, SAMPLE_TEXTURE_WIDTH, makeSampleCoordinates } from './sampling.js';

export function makeAccumulationTarget(type, count = 1) {
  return new T.WebGLRenderTarget(1, 1, {
    type, count, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter,
  });
}

export class RayTiles {
  constructor(renderer, type, maxPixels, prioritizeNoise = true, splitLighting = false) {
    this.prioritizeNoise = prioritizeNoise;
    this.renderer = renderer;
    this.stats = { batches: 0, tileSamples: 0, probes: 0, probeMs: 0, queueMs: 0,
      influenceReads: 0, influenceReadMs: 0, influencedTiles: 0, photonOnlyTiles: 0, roomOnlyTiles: 0 };
    this.countVersion = 0;
    this.batchLimit = Math.floor(maxPixels / TILE_SIZE ** 2);
    this.batchColumns = Math.min(32, Math.ceil(Math.sqrt(this.batchLimit)));
    const batchRows = Math.ceil(this.batchLimit / this.batchColumns);
    this.jobs = new Uint16Array(this.batchColumns * batchRows * 4);
    const jobTexture = new T.DataTexture(this.jobs, this.batchColumns, batchRows,
      T.RGBAIntegerFormat, T.UnsignedShortType);
    jobTexture.needsUpdate = true;
    const coordinates = makeSampleCoordinates();
    const height = coordinates.length / (4 * SAMPLE_TEXTURE_WIDTH);
    const sequence = new T.DataTexture(coordinates, SAMPLE_TEXTURE_WIDTH, height, T.RGBAFormat, T.FloatType);
    sequence.needsUpdate = true;
    this.uniforms = {
      jobTexture: { value: jobTexture }, jobCount: { value: 0 },
      renderSize: { value: new T.Vector2() }, sampleSequence: { value: sequence },
      exposure: { value: 1 }, encodeRadiance: { value: type === T.UnsignedByteType },
    };

    this.accumulation = makeAccumulationTarget(type);
    this.scratch = makeAccumulationTarget(type);
    this.scratch.setSize(this.batchColumns * TILE_SIZE, batchRows * TILE_SIZE);
    if (splitLighting) {
      this.directFrame = makeAccumulationTarget(T.FloatType);
      this.directFrame.setSize(this.scratch.width, this.scratch.height);
    }
    this.probe = new T.WebGLRenderTarget(this.batchColumns, batchRows, { depthBuffer: false });
    this.errors = new Uint8Array(this.jobs.length);
    const uniforms = { ...this.uniforms, batchImage: { value: this.scratch.texture } };
    this.noiseQuad = new FullScreenQuad(new T.ShaderMaterial({
      uniforms, depthTest: false, depthWrite: false,
      vertexShader: fullscreenVertex, fragmentShader: tileNoiseFragment,
    }));

    // One instance per selected tile copies the compact scratch batch to the image.
    const geometry = new T.InstancedBufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute([
      0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0,
    ], 3));
    geometry.setIndex([0, 1, 2, 2, 1, 3]);
    this.copy = new T.Mesh(geometry, new T.ShaderMaterial({
      uniforms, depthTest: false, depthWrite: false,
      vertexShader: tileCopyVertex, fragmentShader: tileCopyFragment,
    }));
    this.copy.frustumCulled = false;
    this.copyCamera = new T.OrthographicCamera();
  }

  resize(width, height) {
    this.uniforms.renderSize.value.set(width, height);
    this.accumulation.setSize(width, height);
    this.queue = new TileQueue(width, height, this.prioritizeNoise);
    const { coverage, columns, rows } = this.queue;
    this.coverage?.dispose();
    this.coverage = new T.DataTexture(coverage, columns, rows, T.RedFormat);
    this.sampleCounts?.dispose();
    this.sampleCounts = null;
    this.sampleCountsVersion = -1;
  }

  start(adaptive, sampleLimit, background, minSamples, influence, retain) {
    const started = performance.now();
    this.queue.reset(adaptive, sampleLimit, background, minSamples, influence, retain);
    this.stats.queueMs += performance.now() - started;
    this.countVersion++;
    this.coverage.needsUpdate = true;
  }

  reconsider() {
    const started = performance.now();
    this.queue.reconsider();
    this.stats.queueMs += performance.now() - started;
    this.coverage.needsUpdate = true;
  }

  complete(trace) {
    if (!this.queue.batchSize) return false;
    if (this.queue.probe) {
      const rows = Math.ceil(this.queue.batchSize / this.batchColumns);
      const started = performance.now();
      trace?.beginPass?.('convergence-readback');
      this.renderer.readRenderTargetPixels(this.probe, 0, 0, this.batchColumns, rows, this.errors);
      trace?.checkpoint?.('convergence-readback');
      this.stats.probes++;
      this.stats.probeMs += performance.now() - started;
    }
    const started = performance.now();
    const retired = this.queue.complete(this.jobs, this.errors);
    this.stats.queueMs += performance.now() - started;
    if (retired) this.coverage.needsUpdate = true;
    return retired;
  }

  prepare(pixelBudget) {
    const started = performance.now();
    const prepared = this.queue.take(this.jobs, Math.min(this.batchLimit, Math.floor(pixelBudget / TILE_SIZE ** 2)));
    this.stats.queueMs += performance.now() - started;
    return prepared;
  }

  prepareInfluence() {
    if (this.influenceMesh) return;
    this.influenceTarget = makeAccumulationTarget(T.UnsignedByteType);
    this.influenceMesh = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      uniforms: {
        renderSize: this.uniforms.renderSize, exposure: this.uniforms.exposure,
        beforeReference: { value: null }, afterReference: { value: null },
        beforePhotons: { value: null }, afterPhotons: { value: null }, affectedRooms: { value: 0 },
        retainUnmapped: { value: false },
      },
      depthTest: false, depthWrite: false,
      vertexShader: fullscreenVertex, fragmentShader: tileInfluenceFragment,
    }));
    this.influenceMesh.frustumCulled = false;
    // Prime the program offscreen when the experiment is enabled. The target
    // determines the program's output color space.
    const target = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.influenceTarget);
    try {
      void this.renderer.compileAsync(this.influenceMesh, this.copyCamera);
    } finally {
      this.renderer.setRenderTarget(target);
    }
  }

  renderInfluence([before, after], trace, affectedRooms, retainUnmapped) {
    this.prepareInfluence();
    const { columns, rows } = this.queue;
    this.influenceTarget.setSize(columns, rows);
    const uniforms = this.influenceMesh.material.uniforms;
    uniforms.beforeReference.value = before.texture;
    uniforms.afterReference.value = after.texture;
    uniforms.beforePhotons.value = before.textures[1];
    uniforms.afterPhotons.value = after.textures[1];
    uniforms.affectedRooms.value = affectedRooms;
    uniforms.retainUnmapped.value = retainUnmapped;
    trace?.beginPass?.('tile-influence');
    this.renderer.setRenderTarget(this.influenceTarget);
    try {
      this.renderer.render(this.influenceMesh, this.copyCamera);
      trace?.checkpoint?.('tile-influence');
    } finally {
      this.renderer.setRenderTarget(null);
    }
  }

  readInfluence(background, useRoomHints, trace) {
    const { columns, rows } = this.queue;
    const length = columns * rows;
    if (this.influence?.length !== length) {
      this.influence = new Uint8Array(length);
      this.retain = new Uint8Array(length);
      this.influencePixels = new Uint8Array(length * 4);
    }
    const started = performance.now();
    trace?.beginPass?.('tile-influence-readback');
    this.renderer.readRenderTargetPixels(this.influenceTarget, 0, 0, columns, rows, this.influencePixels);
    trace?.checkpoint?.('tile-influence-readback');
    this.stats.influenceReads++;
    this.stats.influenceReadMs += performance.now() - started;
    let influenced = 0, photonOnly = 0, roomOnly = 0;
    for (let tile = 0; tile < length; tile++) {
      const offset = tile * 4;
      const roomHint = useRoomHints ? this.influencePixels[offset + 3] : 0;
      const score = background?.[tile] ? 0 : this.influencePixels[offset];
      const roomPriority = !background?.[tile] && roomHint === TILE_TOUCHES_AFFECTED_ROOM;
      // A quiet interior still needs to get a fresh sample ahead of unclassified tiles.
      this.influence[tile] = score || Number(roomPriority);
      this.retain[tile] = Number(roomHint === TILE_IN_UNCHANGED_ROOM);
      if (score) {
        influenced++;
        if (this.influencePixels[offset + 1] && !this.influencePixels[offset + 2]) photonOnly++;
      } else if (roomPriority) roomOnly++;
    }
    this.stats.influencedTiles = influenced + roomOnly;
    this.stats.photonOnlyTiles = photonOnly;
    this.stats.roomOnlyTiles = roomOnly;
    return this.stats.influencedTiles ? this.influence : undefined;
  }

  sampleCountTexture() {
    const { counts, columns, rows } = this.queue;
    this.sampleCounts ??= new T.DataTexture(new Float32Array(counts.length), columns, rows, T.RedFormat, T.FloatType);
    if (this.sampleCountsVersion !== this.countVersion) {
      this.sampleCounts.image.data.set(counts);
      this.sampleCounts.needsUpdate = true;
      this.sampleCountsVersion = this.countVersion;
    }
    return this.sampleCounts;
  }

  render(rayQuad, trace, directQuad) {
    const count = this.queue.batchSize;
    this.stats.batches++;
    this.stats.tileSamples += count;
    this.uniforms.jobTexture.value.needsUpdate = true;
    this.uniforms.jobCount.value = count;
    const rows = Math.ceil(count / this.batchColumns);
    this.scratch.viewport.set(0, 0, this.batchColumns * TILE_SIZE, rows * TILE_SIZE);
    if (directQuad) {
      trace?.beginPass?.('direct-ray-draw');
      this.directFrame.viewport.copy(this.scratch.viewport);
      this.renderer.setRenderTarget(this.directFrame);
      directQuad.render(this.renderer);
      trace?.checkpoint?.('direct-ray-draw');
      this.stats.directDraws = (this.stats.directDraws ?? 0) + 1;
    }
    trace?.beginPass?.('ray-draw');
    this.renderer.setRenderTarget(this.scratch);
    rayQuad.render(this.renderer);
    trace?.checkpoint?.('ray-draw');
    if (this.queue.probe) {
      trace?.beginPass?.('convergence-draw');
      this.probe.viewport.set(0, 0, this.batchColumns, rows);
      this.renderer.setRenderTarget(this.probe);
      this.noiseQuad.render(this.renderer);
      trace?.checkpoint?.('convergence-draw');
    }
    this.copy.geometry.instanceCount = count;
    trace?.beginPass?.('accumulation-copy');
    this.renderer.setRenderTarget(this.accumulation);
    this.renderer.render(this.copy, this.copyCamera);
    trace?.checkpoint?.('accumulation-copy');
    this.renderer.setRenderTarget(null);
    this.countVersion++;
    const started = performance.now();
    if (this.queue.present()) this.coverage.needsUpdate = true;
    this.stats.queueMs += performance.now() - started;
  }

  dispose() {
    this.accumulation.dispose();
    this.scratch.dispose();
    this.directFrame?.dispose();
    this.probe.dispose();
    this.influenceTarget?.dispose();
    this.influenceMesh?.material.dispose();
    this.influenceMesh?.geometry.dispose();
    this.coverage?.dispose();
    this.sampleCounts?.dispose();
    this.uniforms.jobTexture.value.dispose();
    this.uniforms.sampleSequence.value.dispose();
    this.noiseQuad.material.dispose();
    this.noiseQuad.dispose();
    this.copy.geometry.dispose();
    this.copy.material.dispose();
  }
}
