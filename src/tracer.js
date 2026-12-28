import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { DEFAULT_FIELD_OF_VIEW, LEGACY_FIELD_OF_VIEW, framingScale, perspectivePose, restorePerspectivePose,
  setPerspectiveFieldOfView } from './camera-perspective.js';
import { MeshBVHUniformStruct, FloatVertexAttributeTexture } from 'three-mesh-bvh';

import { displayFragment, fullscreenVertex } from './ray-passes.js';
import { rayFragment } from './ray-shader.js';
import { RasterPreview } from './raster-preview.js';
import { CameraHierarchy } from './camera-hierarchy.js';
import { MAX_PHOTON_SURFACES } from './photon-grid.js';
import { createHouseRenderer, disposeHouseRenderer, limitGraphicsQueue, watchGraphicsContext } from './webgl.js';
import { makeAccumulationTarget, RayTiles } from './tile-renderer.js';

import { MAX_LIVE_SHADES } from './shade-position.js';
import { SAMPLE_HEATMAP_DEFAULT_EXPONENT } from './sample-heatmap.js';
import { BACKGROUND_TILE_COVERAGE, PREVIEW_BLEND_SAMPLES, TILE_SIZE } from './sampling.js';
import { findBackgroundTiles, rayFloorBounds } from './background-tiles.js';
import { MOBILE_DRAW_TILES, MobileTileBudget } from './mobile-tile-budget.js';
import { affectedRooms, roomGrid } from './room-connectivity.js';
import { threadBVHBounds } from './stack-geometry.js';

const PREVIEW_SCALE = .55;
const CAMERA_SETTLE_MS = 120;
const HISTORY_FADE_MS = 360;
const DAYLIGHT_BLEND_SAMPLES = 8;
const DESKTOP_DRAW_PIXELS = 900 * 620;
const MOBILE_DRAW_INTERVAL_MS = 1000 / 30;
const MOBILE_SAMPLE_COOLDOWN_MS = 50;
const IOS_COPY_SAMPLE_COOLDOWN_MS = 20;
const MOBILE_PRESENT_INTERVAL_MS = 125;
const ANIMATED_PRESENT_INTERVAL_MS = 67;
const CAMERA_FILL_DURATION_MS = 900;
const CAMERA_FILL_INTERVAL_MS = 4000;
const IOS_CAMERA_PREVIEW_PIXELS = 16384;
const IOS_CAMERA_HANDOFF_TILES = 96;
const MOBILE_RESIZE_SETTLE_MS = 120;
const HISTORY_DISPLAY_SETTINGS = ['exposure', 'skyPower', 'cloud', 'modelView'];

export class HouseTracer {
  constructor(container, diffuseTextures, onError, onContextChange, mobile = false, recovering = false,
    resolutionMultiplier = 1, diagnostics, {
      noBounce = false, noShadows = false, fixedSamples, prioritizeNoise, fieldOfView = DEFAULT_FIELD_OF_VIEW,
      roomGraph, roomLocalUpdates = false, skylightWindows, guideSkylight = false,
      showCeilingUndersides = false, rasterPreview = false,
      progressiveCamera = false, gpuPassTrace = false,
    } = {}) {
    this.container = container;
    this.roomGraph = roomGraph;
    this.skylightWindows = noBounce ? undefined : skylightWindows;
    this.guidedSkylightSupported = Boolean(this.skylightWindows && Object.keys(this.skylightWindows).length);
    this.guideSkylight = guideSkylight && this.guidedSkylightSupported;
    this.fixedSamples = fixedSamples;
    this.diagnostics = diagnostics;
    this.traceRayTests = Boolean(diagnostics && (diagnostics.rayTest || noBounce));
    this.readDiagnostics = () => this.diagnosticSnapshot();
    this.metrics = { presents: 0, cpuDrawMs: 0, sceneUpdates: 0, sceneUpdateMs: 0, sceneResets: 0,
      photonUpdateMs: 0, presentCpuMs: 0 };
    this.viewportRebuilds = 0;
    this.resizeAt = null;
    this.pendingResetReasons = new Set();
    this.nextPresentAt = 0;
    this.frameDirty = false;
    this.onError = onError;
    this.mobile = mobile;
    if (mobile) {
      this.mobileBudget = new MobileTileBudget(recovering);
      this.onTileCompletion = this.mobileBudget.completed.bind(this.mobileBudget);
    }
    this.resolutionMultiplier = resolutionMultiplier;
    this.active = true;
    this.renderer = createHouseRenderer();
    this.renderer.setPixelRatio(1);
    this.renderer.autoClear = false;
    const gl = this.renderer.getContext();
    if (diffuseTextures.image.depth > gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS)) {
      disposeHouseRenderer(this.renderer);
      throw new Error('This device cannot hold all of the house textures.');
    }
    const maxBufferSize = Math.min(this.renderer.capabilities.maxTextureSize, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    const [maxWidth, maxHeight] = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
    this.maxRenderWidth = Math.min(maxBufferSize, maxWidth);
    this.maxRenderHeight = Math.min(maxBufferSize, maxHeight);
    this.renderer.debug.onShaderError = () => queueMicrotask(() => {
      if (!this.disposed && !gl.isContextLost()) onError(new Error('The browser could not compile the ray-tracing shader.'));
    });
    this.canvas = this.renderer.domElement; container.append(this.canvas);
    this.canvas.setAttribute('aria-label','Interactive 3D house. Drag to orbit, pinch to zoom, or drag with two fingers to pan.');
    const ios = mobile
      && (/iPhone|iPad|iPod/i.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    if ((typeof IOS_CANVAS_COPY === 'undefined' || IOS_CANVAS_COPY) && ios) {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d', { alpha: false });
      if (context) {
        // Present an independent canvas so WebKit does not composite the
        // WebGL drawing buffer while the ray workload is active.
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
        canvas.setAttribute('aria-hidden', 'true');
        this.canvas.style.opacity = '0';
        this.canvas.after(canvas);
        this.presentation = context;
      }
    }
    this.setGpuPassTrace(gpuPassTrace);
    this.graphics = watchGraphicsContext(this.canvas, gl, (lost, reason) => {
      if (this.presentation) this.presentation.canvas.hidden = lost;
      if (lost) {
        this.gpuQueue?.captureFailure('context-lost');
        this.recordDiagnostics('context-lost', reason);
        this.gpuQueue?.reset();
        cancelAnimationFrame(this.pending);
        this.pending = 0;
      } else {
        this.resize();
        this.recordDiagnostics('context-restored');
      }
      this.draw(false, 'graphics-context');
      onContextChange(lost);
    });
    this.camera = new T.PerspectiveCamera(fieldOfView, 1, .01, 500);
    this.controls = new OrbitControls(this.camera,this.canvas);
    this.controls.maxPolarAngle = Math.PI*.49;
    this.controls.minDistance = 1; this.controls.maxDistance = 75;
    this.controls.addEventListener('change', () => {
      if (!this.settingFloorView) this.cameraMoved();
    });
    const floatColor = gl.getExtension('EXT_color_buffer_float');
    const type = floatColor || gl.getExtension('EXT_color_buffer_half_float')
      ? T.HalfFloatType : T.UnsignedByteType;
    this.previewType = type;
    this.progressiveCamera = progressiveCamera;
    this.rasterPreview = rasterPreview;
    const splitLighting = typeof SPLIT_LIGHTING !== 'undefined' && SPLIT_LIGHTING && floatColor && !noBounce;
    this.tiles = new RayTiles(this.renderer, type, mobile ? MOBILE_DRAW_TILES * TILE_SIZE ** 2 : DESKTOP_DRAW_PIXELS,
      prioritizeNoise, splitLighting);
    this.uniforms = {
      ...this.tiles.uniforms,
      bvh:{value:new MeshBVHUniformStruct()}, colorAttribute:{value:new FloatVertexAttributeTexture()},
      uvLayerAttribute:{value:new FloatVertexAttributeTexture()}, diffuseTextures:{value:diffuseTextures},
      photonSurfaceAttribute:{value:new FloatVertexAttributeTexture()},
      cameraWorldMatrix:{value:new T.Matrix4()}, invProjectionMatrix:{value:new T.Matrix4()},
      lightData: { value: new T.DataTexture(new Float32Array(8), 2, 1, T.RGBAFormat, T.FloatType) },
      lightCount: { value: 0 }, visibleReceiverMax: { value: MAX_PHOTON_SURFACES },
      doorPoseBits: { value: 0 },
      shadeBottoms: { value: new Float32Array(MAX_LIVE_SHADES) },
      sunDirection: { value: new T.Vector3(0, -1, 0) },
      sunPower: { value: 0 }, skyPower: { value: 0 }, cloud: { value: .5 },
      skyGuide: { value: null }, skyGuideGrid: { value: new T.Vector2() },
      skyGuideBounds: { value: new T.Vector4() }, skyGuideTop: { value: 0 },
      usePhotonCache: { value: false }, useCachedSkylight: { value: false },
      photonIrradiance: { value: null },
      photonKeys: { value: null },
      photonMask: { value: 0 },
      maxPhotonProbes: { value: 0 },
      photonGrid: { value: new T.Vector3(1, 1, 1) },
      photonOrigin: { value: new T.Vector3() },
      photonCellSize: { value: 1 },
      previousFrame: { value: this.tiles.accumulation.texture },
      cameraStride: { value: 0 }, inheritCameraSamples: { value: false }, cameraSeedStride: { value: 0 },
      tiled: { value: false }, adaptiveSampling: { value: false }, modelView: { value: false },
      showCeilingUndersides: { value: showCeilingUndersides },
      radianceReference: { value: false }, classifyRooms: { value: false },
      roomMap: { value: null }, roomBounds: { value: new T.Vector4() }, roomHeights: { value: new T.Vector2() },
    };
    this.material = new T.ShaderMaterial({
      uniforms: this.uniforms, depthTest: false, depthWrite: false,
      defines: {
        ...(ios ? { RAY_THREADED_BVH: 1 } : {}),
        ...(noBounce ? { RAY_NO_BOUNCE: 1 } : {}),
        ...(noShadows ? { RAY_NO_SHADOWS: 1 } : {}),
        ...(this.guideSkylight ? { RAY_GUIDED_SKY: 1 } : {}),
      },
      vertexShader: fullscreenVertex, fragmentShader: rayFragment,
    });
    this.quad = new FullScreenQuad(this.material);
    if (splitLighting) {
      // Both draws use the same tile jobs and sample coordinates. Accumulate the
      // sum once, after adding the bounce to the unrounded direct radiance.
      const direct = this.material.clone();
      direct.uniforms = this.uniforms;
      direct.defines = { ...this.material.defines, RAY_DIRECT_FRAME: 1, RAY_NO_BOUNCE: 1 };
      this.directQuad = new FullScreenQuad(direct);
      const bounce = this.material.clone();
      bounce.uniforms = { ...this.uniforms, directFrame: { value: this.tiles.directFrame.texture } };
      bounce.defines = { ...this.material.defines, RAY_BOUNCE_FRAME: 1 };
      this.bounceQuad = new FullScreenQuad(bounce);
    }
    this.historyFrame = makeAccumulationTarget(type);
    this.historyScratch = makeAccumulationTarget(type);
    if (mobile) {
      for (const { texture } of [this.historyFrame, this.historyScratch]) {
        texture.minFilter = texture.magFilter = T.LinearFilter;
      }
    }
    this.previewFrame = new T.WebGLRenderTarget(1, 1, {
      type, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter,
    });
    this.referencePairReady = false;
    this.displayMaterial = new T.ShaderMaterial({
      uniforms: {
        image: { value: this.tiles.accumulation.texture }, coverage: { value: null },
        historyImage: { value: this.historyFrame.texture }, previewImage: { value: this.previewFrame.texture },
        cameraParent: { value: null }, cameraGuide: { value: null }, cameraDepth: { value: null },
        useCameraGuide: { value: false },
        cameraStride: { value: 0 }, cameraParentStride: { value: 0 }, cameraCoverage: { value: null },
        cameraClip: { value: new T.Vector2() }, refineCamera: { value: false },
        toneMap: { value: false }, exposure: this.uniforms.exposure, transitionProgress: { value: 0 },
        modelView: this.uniforms.modelView, skyPower: this.uniforms.skyPower, cloud: this.uniforms.cloud,
        cameraWorldMatrix: this.uniforms.cameraWorldMatrix, invProjectionMatrix: this.uniforms.invProjectionMatrix,
        encodeRadiance: this.uniforms.encodeRadiance,
        tiled: { value: false }, useHistory: { value: false }, usePreview: { value: false },
        liveHistory: { value: false },
        historyExposure: { value: 1 }, historyToneMap: { value: false },
        linearOutput: { value: false }, showActiveTiles: { value: false },
        sampleCounts: { value: null },
        cameraPreviewSamples: { value: 0 },
        showSampleHeatmap: { value: false }, sampleHeatExponent: { value: SAMPLE_HEATMAP_DEFAULT_EXPONENT },
        renderSize: this.tiles.uniforms.renderSize,
      },
      depthTest: false, depthWrite: false,
      vertexShader: fullscreenVertex, fragmentShader: displayFragment,
    });
    this.displayQuad = new FullScreenQuad(this.displayMaterial);
    this.setRoomLocalUpdates(roomLocalUpdates);
    this.cameraMoving = false;
    this.resizeObserver = new ResizeObserver(() => this.resize()); this.resizeObserver.observe(container);
    this.resize();
    this.recordDiagnostics('start');
  }
  setActive(active) {
    if (active === this.active) return;
    this.active = active;
    if (!active) {
      this.recordDiagnostics('pause');
      this.gpuQueue?.pause();
      cancelAnimationFrame(this.pending);
      this.pending = 0;
      return;
    }
    this.gpuQueue?.resume();
    this.recordDiagnostics('resume');
    if (this.graphics.checkLoss()) return;
    this.resize();
    this.scheduleFrame();
  }
  cameraPose() {
    return perspectivePose(this.camera, this.controls);
  }

  restoreCameraPose(pose) {
    restorePerspectivePose(this.camera, this.controls, pose);
    this.draw(false, 'camera');
  }

  setFieldOfView(fov) {
    if (setPerspectiveFieldOfView(this.camera, this.controls, fov)) this.cameraMoved();
  }

  setGeometry(geometry, bvh) {
    this.geometry?.dispose(); this.geometry = geometry;
    this.raster?.dispose();
    this.raster = null;
    this.triangleCount = geometry.index.count / 3;
    this.uniforms.bvh.value.updateFrom(bvh);
    if (this.material.defines.RAY_THREADED_BVH) threadBVHBounds(this.uniforms.bvh.value);
    this.uniforms.colorAttribute.value.updateFrom(geometry.attributes.color);
    this.uniforms.uvLayerAttribute.value.updateFrom(geometry.attributes.uvLayer);
    this.uniforms.photonSurfaceAttribute.value.updateFrom(geometry.attributes.photonSurface);
    this.bounds = geometry.boundingBox;
    this.rayBounds = rayFloorBounds(geometry);
    this.backgroundTiles = undefined;
    // Packed geometry is immutable. The GPU textures now own its data.
    geometry.setIndex(null);
    for (const name of Object.keys(geometry.attributes)) geometry.deleteAttribute(name);
    this.refreshScene('geometry');
  }
  setFloorView(levelId, pose) {
    const floors = this.geometry.userData.floors;
    const { floorElevation, receiverEnd } = floors.get(levelId);
    this.levelId = levelId;
    this.bounds = new T.Box3();
    for (const [id, floor] of floors) {
      this.bounds.union(floor.bounds);
      if (id === levelId) break;
    }
    this.floorElevation = floorElevation;
    this.uniforms.visibleReceiverMax.value = receiverEnd;
    if (this.guideSkylight) this.setSkylightFloor(this.skylightWindows[levelId]);
    // Loading a floor or restoring its saved pose does not start an orbit.
    clearTimeout(this.settleTimer);
    this.cameraMoving = false;
    // An interrupted orbit can still be refining after its timer fires.
    // Drop that preview request while preserving queued scene updates.
    this.pendingResetReasons.delete('camera');
    this.settingFloorView = true;
    try {
      if (pose) {
        restorePerspectivePose(this.camera, this.controls, pose);
        this.draw(false, 'floor');
      } else this.view('perspective', 'floor');
    } finally {
      this.settingFloorView = false;
    }
  }
  setGuidedSkylight(enabled) {
    const active = enabled && this.guidedSkylightSupported;
    if (active === this.guideSkylight) return;
    this.guideSkylight = active;
    for (const material of [this.material, this.bounceQuad?.material].filter(Boolean)) {
      if (active) material.defines.RAY_GUIDED_SKY = 1;
      else delete material.defines.RAY_GUIDED_SKY;
      material.needsUpdate = true;
    }
    this.setSkylightFloor(active ? this.skylightWindows[this.levelId] : undefined);
    this.refreshScene('skylight-sampling');
  }
  setShowCeilingUndersides(enabled) {
    if (this.uniforms.showCeilingUndersides.value === enabled) return;
    this.uniforms.showCeilingUndersides.value = enabled;
    this.refreshScene('ceiling-visibility');
  }
  setProgressiveCamera(enabled) {
    if (this.progressiveCamera === enabled) return;
    this.progressiveCamera = enabled;
    if (this.cameraMoving || (this.resetPending && this.cameraHierarchy?.stride)) this.draw(false, 'camera');
  }

  setGpuPassTrace(enabled) {
    this.gpuPassTrace = enabled;
    const tracing = enabled || this.traceRayTests;
    this.lastSubmission = this.mobile || tracing ? {} : null;
    if (!this.gpuQueue && (this.mobile || tracing)) {
      this.gpuQueue = limitGraphicsQueue(this.renderer.getContext(), this.mobile ? MOBILE_DRAW_INTERVAL_MS : 0, {
        sampleCooldownMs: this.mobile ? (this.presentation ? IOS_COPY_SAMPLE_COOLDOWN_MS : MOBILE_SAMPLE_COOLDOWN_MS) : 0,
      });
    }
    this.gpuQueue?.setPassTracing(tracing);
    if (!this.mobile && !tracing && this.gpuQueue) {
      this.gpuQueue.reset();
      this.gpuQueue = null;
    }
  }

  setRasterPreview(enabled) {
    this.rasterPreview = enabled;
    this.releaseUnusedPreview();
    if (this.cameraMoving) this.restartSampling('camera');
  }

  releaseUnusedPreview() {
    const display = this.displayMaterial.uniforms;
    // Resetting the tile queue clears presented, but the next display can
    // still depend on the current camera preview or its refinement guide.
    if (!display.tiled.value || display.usePreview.value || display.refineCamera.value) return;
    this.releaseCameraAtlases();
    if (this.rasterPreview || !this.raster) return;
    this.raster.dispose();
    this.raster = null;
    if (display.cameraGuide) {
      display.cameraGuide.value = null;
      display.cameraDepth.value = null;
    }
    this.displayMaterial.uniforms.previewImage.value = this.previewFrame.texture;
  }

  releaseCameraAtlases() {
    const display = this.displayMaterial.uniforms;
    if (!display.cameraStride.value) return;
    this.uniforms.cameraSeedStride.value = 0;
    this.cameraHierarchy.releaseTargets();
    display.cameraStride.value = display.cameraParentStride.value = 0;
    display.cameraParent.value = display.cameraCoverage.value = null;
    display.previewImage.value = this.previewFrame.texture;
  }

  rasterView() {
    this.raster ??= new RasterPreview(this.renderer, this.uniforms, this.previewType, this.triangleCount);
    this.raster.resize(Math.min(this.viewportWidth, this.maxRenderWidth),
      Math.min(this.viewportHeight, this.maxRenderHeight));
    return this.raster;
  }

  setSkylightFloor(guide) {
    const { skyGuide, skyGuideGrid, skyGuideBounds, skyGuideTop } = this.uniforms;
    skyGuide.value?.dispose();
    skyGuide.value = null;
    skyGuideGrid.value.set(0, 0);
    if (!guide) return;
    // The cell grid and window rectangles share one fragment texture unit.
    const { columns, rows, cells, windows } = guide;
    const width = Math.max(2, columns), height = rows + windows.length;
    if (height > this.renderer.capabilities.maxTextureSize) return;
    const data = new Float32Array(width * height * 4);
    for (let row = 0; row < rows; row++) {
      data.set(cells.slice(4 * columns * row, 4 * columns * (row + 1)), 4 * width * row);
    }
    windows.forEach((window, index) => data.set(window, 4 * width * (rows + index)));
    skyGuide.value = new T.DataTexture(data, width, height, T.RGBAFormat, T.FloatType);
    skyGuide.value.needsUpdate = true;
    skyGuideGrid.value.set(columns, rows);
    skyGuideBounds.value.fromArray(guide.bounds);
    skyGuideTop.value = guide.top;
  }
  view(mode, reason = 'camera') {
    if(!this.bounds) return;
    const c=this.bounds.getCenter(new T.Vector3()), s=this.bounds.getSize(new T.Vector3());
    const span = Math.max(s.x, s.z, s.y) * Math.max(1, 1 / this.camera.aspect)
      * framingScale(LEGACY_FIELD_OF_VIEW, this.camera.fov);
    this.controls.target.copy(c);
    if (mode === 'top') this.controls.target.y = this.floorElevation + .3;
    const target=this.controls.target;
    this.camera.position.copy(target).add(mode==='top'?new T.Vector3(0,span*1.55,.001):new T.Vector3(span*.72,span*.82,span*.82));
    this.controls.update();
    this.draw(false, reason);
  }
  setShadeBottoms(bottoms) {
    this.uniforms.shadeBottoms.value.set(bottoms);
    this.updateCachedSkylight();
    this.refreshScene('shades');
  }

  prepareSceneReferences() {
    if (this.sceneReferences) return;
    const { width, height } = this.previewFrame;
    this.sceneReferences = Array.from({ length: 2 }, () => {
      const target = makeAccumulationTarget(T.HalfFloatType, 2);
      target.setSize(width, height);
      return target;
    });
  }

  get roomLocalUpdatesSupported() {
    return Boolean(this.roomGraph && this.previewType === T.HalfFloatType);
  }


  setRoomLocalUpdates(enabled) {
    const active = Boolean(enabled && this.roomLocalUpdatesSupported);
    if (Boolean(this.roomLocalUpdates) === active) return;
    this.roomLocalUpdates = active;
    this.sceneReferenceReady = false;
    if (active) {
      const u = this.uniforms;
      if (!u.roomMap.value) {
        const { pixels, width, height, bounds } = roomGrid(this.roomGraph);
        u.roomMap.value = new T.DataTexture(pixels, width, height, T.RedFormat);
        u.roomMap.value.needsUpdate = true;
        u.roomBounds.value.fromArray(bounds);
        u.roomHeights.value.fromArray(this.roomGraph.heights);
      }
      this.prepareSceneReferences();
      this.tiles.prepareInfluence();
    } else if (this.tiles.queue?.retainedTiles) this.refreshScene('room-updates');
  }

  roomUpdateMask(lights, doorMask, allowUnmapped = false) {
    if (!this.roomLocalUpdates || !this.roomGraph) return 0;
    return affectedRooms(this.roomGraph, this.appliedLights, lights, this.uniforms.doorPoseBits.value, doorMask, allowUnmapped);
  }

  setLights(lights, doorMask) {
    const display = this.displayMaterial.uniforms;
    const localDoorChange = this.roomLocalUpdates && doorMask !== this.uniforms.doorPoseBits.value;
    const canReference = this.presented && !this.resetPending
      && !this.cameraMoving && !this.uniforms.modelView.value && display.tiled.value
      && (localDoorChange || ((display.useHistory.value || !this.tiles.queue.coverage.includes(0))
        && this.roomUpdateMask(lights, doorMask)));
    if (this.roomReferenceUpdate || canReference) {
      let stage = this.roomReferenceUpdate?.stage ?? 0;
      if (!this.roomReferenceUpdate && this.sceneReferenceReady) {
        // The previous update's "after" reference already describes the
        // currently visible scene. Reuse it as the next "before" reference.
        this.sceneReferences.reverse();
        this.sceneReferenceReady = false;
        stage = 1;
      }
      this.roomReferenceUpdate = { lights, doorMask, stage };
      this.scheduleFrame();
      return;
    }
    this.referencePairReady = false;
    this.applyLights(lights, doorMask);
  }

  applyLights(lights, doorMask) {
    const doorChanged = this.uniforms.doorPoseBits.value !== doorMask;
    this.uniforms.doorPoseBits.value = doorMask;
    this.appliedLights = lights;
    if (this.photonCache) {
      const started = performance.now();
      this.photonCache.update(lights, doorMask);
      this.metrics.photonUpdateMs += performance.now() - started;
    }
    lights = lights.filter(light => light.power > 0);
    let texture = this.uniforms.lightData.value;
    if (lights.length > texture.image.height) {
      if (lights.length > this.renderer.capabilities.maxTextureSize) throw new Error('Too many active light sources.');
      texture.dispose();
      texture = new T.DataTexture(new Float32Array(lights.length * 8), 2, lights.length, T.RGBAFormat, T.FloatType);
      this.uniforms.lightData.value = texture;
    }
    const { data } = texture.image;
    lights.forEach((light, i) => {
      data.set(light.position, i * 8);
      data[i * 8 + 3] = light.clearance;
      data[i * 8 + 4] = light.color.r * light.power;
      data[i * 8 + 5] = light.color.g * light.power;
      data[i * 8 + 6] = light.color.b * light.power;
      data[i * 8 + 7] = light.fixtureTag;
    });
    texture.needsUpdate = true;
    this.uniforms.lightCount.value = lights.length;
    if (!this.uniforms.modelView.value || doorChanged) this.refreshScene(doorChanged ? 'doors' : 'lights');
  }
  setPhotonCache(cache) {
    this.photonCache?.dispose();
    this.photonCache = cache;
    this.uniforms.usePhotonCache.value = Boolean(cache);
    this.uniforms.photonIrradiance.value = cache?.texture ?? null;
    this.uniforms.photonKeys.value = cache?.keyTexture ?? null;
    if (cache) {
      this.uniforms.photonMask.value = cache.mask;
      this.uniforms.maxPhotonProbes.value = cache.maxProbes;
      this.uniforms.photonGrid.value.fromArray(cache.layout.size);
      this.uniforms.photonOrigin.value.fromArray(cache.layout.min);
      this.uniforms.photonCellSize.value = cache.layout.cellSize;
      if (this.appliedLights) cache.update(this.appliedLights, this.uniforms.doorPoseBits.value);
    }
  }
  setCachedSkylight(enabled, shadeBottoms) {
    this.cachedSkylightShadeBottoms = enabled ? shadeBottoms : null;
    if (this.updateCachedSkylight() && this.uniforms.skyPower.value > 0) this.refreshScene('skylight-cache');
  }
  updateCachedSkylight() {
    const uniform = this.uniforms.useCachedSkylight;
    const active = Boolean(this.photonCache?.hasSkylight && this.cachedSkylightShadeBottoms
      ?.every((bottom, i) => Math.abs(bottom - this.uniforms.shadeBottoms.value[i]) <= .01));
    const changed = uniform.value !== active;
    uniform.value = active;
    return changed;
  }
  setExposure(stops) {
    const exposure = 2 ** stops;
    if (this.uniforms.exposure.value === exposure) return;
    this.uniforms.exposure.value = exposure;
    if (this.uniforms.modelView.value) return;
    // Float buffers retain linear radiance, so reuse the accumulated frame.
    // Byte buffers tone-map before accumulation and must be sampled again.
    if (this.uniforms.encodeRadiance.value) this.refreshScene('exposure');
    else if (this.presented) {
      if (this.tiles.queue.adaptive && !this.cameraMoving) this.reconsiderExposure = true;
      this.needsDisplay = true;
      this.scheduleFrame();
    }
  }
  setDaylight({ direction, sunPower, skyPower, cloud }) {
    const current = this.uniforms;
    const sun = current.sunDirection.value;
    const changed = skyPower !== current.skyPower.value || (skyPower > 0 && cloud !== current.cloud.value)
      || (!current.modelView.value && (sunPower !== current.sunPower.value
        || (sunPower > 0 && (sun.x !== direction[0] || sun.y !== direction[1] || sun.z !== direction[2]))));
    sun.fromArray(direction);
    current.sunPower.value = sunPower;
    current.skyPower.value = skyPower;
    current.cloud.value = cloud;
    if (changed) this.refreshScene('daylight');
  }
  setRenderIndicator(mode, onProgress) {
    this.renderIndicator = mode;
    this.onRenderProgress = mode === 'off' ? null : onProgress;
    const display = this.displayMaterial.uniforms;
    display.showActiveTiles.value = mode === 'tiles';
    display.showSampleHeatmap.value = mode === 'samples';
    if (this.presented) {
      this.needsDisplay = true;
      this.scheduleFrame();
    }
  }
  setSampleHeatExponent(exponent) {
    const display = this.displayMaterial.uniforms;
    if (display.sampleHeatExponent.value === exponent) return;
    display.sampleHeatExponent.value = exponent;
    if (this.presented && display.showSampleHeatmap.value) {
      this.needsDisplay = true;
      this.scheduleFrame();
    }
  }
  setResolutionMultiplier(multiplier) {
    this.resolutionMultiplier = multiplier;
    this.resize();
  }

  resize() {
    const viewport = this.viewportChange();
    // Initialization has no in-flight work and needs a tile queue before
    // the first animation frame can be scheduled.
    if (!this.mobile || !this.tiles.queue) {
      if (viewport) this.applyResize(viewport);
      return;
    }
    this.resizeAt = viewport ? performance.now() + MOBILE_RESIZE_SETTLE_MS : null;
    if (viewport) this.scheduleFrame();
  }

  viewportChange() {
    if (!this.active || this.graphics.lost) return null;
    const width = this.container.clientWidth, height = this.container.clientHeight;
    const multiplier = this.resolutionMultiplier;
    if (!width || !height
        || (width === this.viewportWidth && height === this.viewportHeight && multiplier === this.appliedResolution)) return null;
    return { width, height, multiplier };
  }

  applyResize({ width, height, multiplier }) {
    this.viewportRebuilds++;
    this.viewportWidth = width;
    this.viewportHeight = height;
    this.appliedResolution = multiplier;
    const scale = Math.min(multiplier, this.maxRenderWidth / width, this.maxRenderHeight / height);
    const renderWidth = Math.max(1, Math.round(width * scale));
    const renderHeight = Math.max(1, Math.round(height * scale));
    this.renderer.setSize(renderWidth, renderHeight, false);
    this.tiles.resize(renderWidth, renderHeight);
    // Only the transitional image needs the history buffers. At 3× on a
    // phone, keeping these at CSS resolution avoids two large GPU allocations.
    const historyWidth = this.mobile ? Math.min(width, renderWidth) : renderWidth;
    const historyHeight = this.mobile ? Math.min(height, renderHeight) : renderHeight;
    this.historyFrame.setSize(historyWidth, historyHeight);
    this.historyScratch.setSize(historyWidth, historyHeight);
    this.displayMaterial.uniforms.coverage.value = this.tiles.coverage;
    this.displayMaterial.uniforms.sampleCounts.value = null;
    const previewScale = PREVIEW_SCALE * (this.mobile
      ? Math.min(scale, 1, 440 / width, 520 / height) : Math.min(scale, 1, 900 / width, 620 / height));
    this.previewFrame.setSize(Math.max(1, Math.round(width * previewScale)),
      Math.max(1, Math.round(height * previewScale)));
    for (const target of this.sceneReferences ?? []) target.setSize(this.previewFrame.width, this.previewFrame.height);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.draw(false, 'resolution');
  }
  draw(keepPreview = false, reason = 'view') {
    if (!keepPreview) this.cameraHierarchy?.reset();
    this.sceneReferenceReady = false;
    this.referencePairReady = false;
    this.backgroundTiles = undefined;
    this.historyPending = false;
    this.historyFadeStartedAt = null;
    this.presented = false;
    this.displayMaterial.uniforms.usePreview.value = keepPreview;
    this.restartSampling(reason);
  }
  queueSceneUpdate(update) {
    this.sceneUpdate = update;
    this.scheduleFrame();
  }
  refreshScene(reason) {
    this.cameraHierarchy?.reset();
    this.sceneReferenceReady = false;
    if (this.presented && !this.cameraMoving && this.displayMaterial.uniforms.tiled.value) this.historyPending = true;
    this.restartSampling(reason);
  }
  captureHistory() {
    const display = this.displayMaterial.uniforms;
    const scale = this.mobile ? 1 : this.appliedResolution;
    this.historyScratch.setSize(Math.min(this.canvas.width, this.viewportWidth * scale),
      Math.min(this.canvas.height, this.viewportHeight * scale));
    const pending = {};
    for (const [name, value] of Object.entries(this.presentedDisplay ?? {})) {
      pending[name] = display[name].value;
      display[name].value = value;
    }
    this.capturedExposure = display.exposure.value;
    this.capturedToneMap = display.toneMap.value;
    display.linearOutput.value = true;
    const pass = 'history-capture';
    this.gpuQueue?.beginPass?.(pass);
    // Keep lighting updates offscreen. Only presentation needs to bind
    // the canvas, even when reference work spans multiple frames.
    this.renderer.setRenderTarget(this.historyScratch);
    try {
      this.displayQuad.render(this.renderer);
      this.gpuQueue?.checkpoint?.(pass);
    } finally {
      display.linearOutput.value = false;
      for (const [name, value] of Object.entries(pending)) display[name].value = value;
    }
  }

  useCapturedHistory() {
    const display = this.displayMaterial.uniforms;
    [this.historyFrame, this.historyScratch] = [this.historyScratch, this.historyFrame];
    display.historyImage.value = this.historyFrame.texture;
    display.historyExposure.value = this.capturedExposure;
    display.historyToneMap.value = this.capturedToneMap;
  }
  restartSampling(reason) {
    // Leave the old tile metadata intact until its displayed blend is captured.
    this.pendingResetReasons.add(reason);
    this.resetPending = true;
    this.scheduleFrame();
  }
  cameraMoved() {
    this.cameraMoving = true;
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(() => {
      this.cameraMoving = false;
      this.draw(this.presented && !this.displayMaterial.uniforms.tiled.value, 'camera');
    }, CAMERA_SETTLE_MS);
    this.draw(false, 'camera');
  }
  updateCameraUniforms() {
    this.camera.updateMatrixWorld();
    this.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld);
    this.uniforms.invProjectionMatrix.value.copy(this.camera.projectionMatrixInverse);
  }
  startTiles() {
    if (this.metrics) this.metrics.sceneResets++;
    this.lastReset = { at: Date.now(), reasons: [...this.pendingResetReasons] };
    this.pendingResetReasons.clear();
    const display = this.displayMaterial.uniforms;
    const cameraChanged = this.lastReset.reasons.includes('camera');
    const hierarchy = !this.rasterPreview && this.progressiveCamera && this.cameraHierarchy?.ready && cameraChanged
      ? this.cameraHierarchy : null;
    this.cameraFillUntil = 0;
    if (this.presentation && !hierarchy && display.usePreview.value && !this.historyPending && cameraChanged) {
      const now = performance.now();
      // A short burst fills in the new view. Space bursts apart even during repeated drags.
      if (now >= (this.nextCameraFillAt ?? 0)) {
        this.cameraFillUntil = now + CAMERA_FILL_DURATION_MS;
        this.nextCameraFillAt = now + CAMERA_FILL_INTERVAL_MS;
      }
    }
    const lit = this.uniforms.skyPower.value > 0 || this.uniforms.sunPower.value > 0 || this.uniforms.lightCount.value > 0;
    const adaptive = lit && !this.uniforms.modelView.value && this.fixedSamples === undefined;
    const liveChange = this.lastReset.reasons.some(reason => reason === 'lights' || reason === 'doors');
    const liveReferences = this.historyPending && this.referencePairReady
      && this.lastReset.reasons.every(reason => reason === 'lights' || reason === 'doors');
    const useRoomHints = Boolean(liveReferences && this.roomLocalUpdates && this.retainSceneTiles);
    if (this.historyPending) {
      this.captureHistory();
      this.useCapturedHistory();
      display.usePreview.value = false;
    }
    this.referencePairReady = false;
    display.useHistory.value = this.historyPending;
    display.liveHistory.value = display.useHistory.value && liveChange;
    this.daylightHandoff = display.useHistory.value && !liveChange && this.lastReset.reasons.includes('daylight');
    display.transitionProgress.value = 0;
    this.historyFadeStartedAt = null;
    display.tiled.value = true;
    this.uniforms.tiled.value = true;
    this.uniforms.adaptiveSampling.value = adaptive;
    this.updateCameraUniforms();
    if (this.rayBounds && this.backgroundTiles === undefined) {
      this.backgroundTiles = findBackgroundTiles(this.rayBounds, this.uniforms.visibleReceiverMax.value,
        this.camera, this.canvas.width, this.canvas.height) ?? null;
    }
    this.retainSceneTiles = false;
    const influence = useRoomHints
      ? this.tiles.readInfluence(this.backgroundTiles, useRoomHints, this.gpuQueue) : hierarchy?.finePriority;
    this.tiles.start(adaptive, this.fixedSamples, this.backgroundTiles, Number(useRoomHints), influence,
      useRoomHints ? this.tiles.retain : undefined);
    display.cameraPreviewSamples.value = !hierarchy && display.usePreview.value && cameraChanged
      ? Math.min(PREVIEW_BLEND_SAMPLES, this.tiles.queue.sampleLimit) : 0;
    if (this.uniforms.cameraSeedStride) {
      this.uniforms.cameraSeedStride.value = hierarchy?.stride ?? 0;
      display.refineCamera.value = Boolean(hierarchy);
      display.useCameraGuide.value = hierarchy?.stride === 2;
    }
    this.releaseUnusedPreview();
    this.reconsiderExposure = false;
    this.historyPending = false;
    this.resetPending = false;
  }
  renderPreview() {
    const display = this.displayMaterial.uniforms;
    this.releaseCameraAtlases();
    this.updateCameraUniforms();
    this.uniforms.tiled.value = false;
    this.uniforms.adaptiveSampling.value = false;
    let image = this.previewFrame.texture;
    const pass = this.rasterPreview ? 'raster-preview' : 'camera-preview';
    this.gpuQueue?.beginPass?.(pass);
    if (this.rasterPreview) image = this.rasterView().render(this.camera);
    else {
      this.renderer.setRenderTarget(this.previewFrame);
      this.quad.render(this.renderer);
      this.renderer.setRenderTarget(null);
    }
    this.gpuQueue?.checkpoint?.(pass);
    display.previewImage.value = image;
    display.tiled.value = false;
    this.resetPending = false;
  }
  renderCameraHierarchy() {
    this.cameraHierarchy ??= new CameraHierarchy();
    const hierarchy = this.cameraHierarchy;
    hierarchy.finalStride = this.presentation && this.appliedResolution > 1 ? 4 : 2;
    this.updateCameraUniforms();
    this.uniforms.tiled.value = false;
    let budget = this.mobileBudget ? this.mobileBudget.limit(this.gpuQueue?.paced) * TILE_SIZE ** 2 : DESKTOP_DRAW_PIXELS;
    if (this.presentation) budget = Math.min(budget, IOS_CAMERA_PREVIEW_PIXELS);
    const initialBudget = Math.min(budget, this.previewFrame.width * this.previewFrame.height);
    hierarchy.render(this.renderer, this.quad, this.uniforms, initialBudget, budget, this.gpuQueue);

    const display = this.displayMaterial.uniforms;
    display.tiled.value = false;
    display.previewImage.value = hierarchy.current.texture;
    display.cameraStride.value = hierarchy.stride;
    display.cameraParentStride.value = hierarchy.parentStride;
    display.cameraParent.value = hierarchy.parentStride ? hierarchy.parent.texture : null;
    display.cameraCoverage.value = hierarchy.coverage;
    if (hierarchy.ready && hierarchy.stride === 2) {
      this.gpuQueue?.beginPass?.('camera-guide');
      const guide = this.rasterView();
      display.cameraGuide.value = guide.render(this.camera);
      this.gpuQueue?.checkpoint?.('camera-guide');
      display.cameraDepth.value = guide.current.depthTexture;
      display.cameraClip.value.set(this.camera.near, this.camera.far);
    }
    this.resetPending = !this.cameraMoving || !hierarchy.complete;
  }

  prepareTiles() {
    if (this.resetPending) this.startTiles();

    if (this.tiles.complete(this.gpuQueue)) this.frameDirty = true;
    if (this.reconsiderExposure) {
      this.tiles.reconsider();
      this.reconsiderExposure = false;
    }
    if (!this.mobileBudget) return this.tiles.prepare(DESKTOP_DRAW_PIXELS);
    let limit = this.mobileBudget.limit(this.gpuQueue?.paced);
    if (this.presentation && this.uniforms.cameraSeedStride.value) limit = Math.min(limit, IOS_CAMERA_HANDOFF_TILES);
    return this.tiles.prepare(limit * TILE_SIZE ** 2);
  }

  renderRoomReferences() {
    const { lights, doorMask, stage } = this.roomReferenceUpdate;
    const doorChanged = doorMask !== this.uniforms.doorPoseBits.value;
    // A stacked view can include several floors outside the mapped room
    // graph. Preserve those tiles when the paired references agree.
    const retainUnmapped = this.roomLocalUpdates && doorChanged;
    const roomMask = this.roomUpdateMask(lights, doorMask, retainUnmapped);
    if ((!roomMask && !retainUnmapped) || this.cameraMoving || this.resetPending) {
      this.roomReferenceUpdate = null;
      this.referencePairReady = false;
      this.applyLights(lights, doorMask);
      return false;
    }
    const classify = this.roomLocalUpdates && Boolean(this.roomGraph);
    if (stage === 1) {
      this.applyLights(lights, doorMask);
    }
    this.uniforms.tiled.value = false;
    this.uniforms.radianceReference.value = true;
    if (classify) this.uniforms.classifyRooms.value = true;
    const pass = stage === 0 ? 'room-reference-before' : 'room-reference-after';
    this.gpuQueue?.beginPass?.(pass);
    this.renderer.setRenderTarget(this.sceneReferences[stage]);
    try {
      this.quad.render(this.renderer);
      this.gpuQueue?.checkpoint?.(pass);
    } finally {
      this.uniforms.tiled.value = true;
      this.uniforms.radianceReference.value = false;
      if (classify) this.uniforms.classifyRooms.value = false;
    }
    if (stage === 0) this.roomReferenceUpdate.stage = 1;
    else {
      this.roomReferenceUpdate = null;
      this.retainSceneTiles = true;
      this.tiles.renderInfluence(this.sceneReferences, this.gpuQueue, roomMask, retainUnmapped);
      this.referencePairReady = true;
      this.sceneReferenceReady = true;
    }
    this.gpuQueue?.submitted();
    return true;
  }

  renderFrame(now) {
    if (this.roomReferenceUpdate && this.renderRoomReferences()) return;
    const display = this.displayMaterial.uniforms;
    const forcePresent = this.needsDisplay || this.resetPending;
    const hierarchical = !this.rasterPreview && this.progressiveCamera
      && !this.uniforms.modelView.value && this.pendingResetReasons.has('camera');
    const cameraPreview = Boolean(this.resetPending && (hierarchical ? !this.cameraHierarchy?.ready
      : this.cameraMoving || (!display.usePreview.value && (this.pendingResetReasons.has('camera')
        || (this.rasterPreview && !this.historyPending && !this.presented)))));
    const tilesRestarted = Boolean(this.resetPending && !cameraPreview);
    const historyCapture = tilesRestarted && Boolean(this.historyPending);
    const probesBefore = this.lastSubmission && this.tiles.stats.probes;
    let prepared = false;
    if (cameraPreview) {
      if (hierarchical) this.renderCameraHierarchy();
      else this.renderPreview();
      if (!this.cameraMoving) {
        // A quick drag can end before a preview of the final pose is drawn.
        display.usePreview.value = true;
        this.resetPending = true;
      }
    } else if (!this.cameraMoving) {
      prepared = this.prepareTiles();
    }
    const liveHandoff = display.tiled.value && display.useHistory.value && display.liveHistory.value;
    const expedite = Boolean(prepared && (liveHandoff || now < this.cameraFillUntil));
    // Publishing the canvas also wakes the browser compositor. Sampling can
    // continue in offscreen buffers between visible updates.
    const fading = this.historyFadeStartedAt != null || display.refineCamera?.value;
    const present = forcePresent || ((prepared || this.frameDirty || fading)
      && (!this.mobile || (!prepared && !fading) || now >= this.nextPresentAt));
    if (prepared) {
      // Room classification only uses this sampler in the untiled reference pass.
      // Share it with camera inheritance to stay within the fragment texture budget.
      const roomMap = this.uniforms.roomMap;
      const rooms = roomMap?.value;
      if (this.uniforms.cameraSeedStride?.value) roomMap.value = this.cameraHierarchy.current.texture;
      try {
        this.tiles.render(this.bounceQuad ?? this.quad, this.gpuQueue, this.directQuad);
      } finally {
        if (roomMap) roomMap.value = rooms;
      }
    }
    if (present) {
      const presentStarted = performance.now();
      if (liveHandoff && !this.tiles.queue.coverage.includes(0)) {
        display.useHistory.value = false;
        display.liveHistory.value = false;
        this.releaseUnusedPreview();
      } else if (display.tiled.value && display.refineCamera?.value) {
        const { coverage, counts, sampleLimit } = this.tiles.queue;
        const covered = !coverage.includes(0);
        if (covered) {
          display.usePreview.value = false;
          this.releaseCameraAtlases();
        }
        if (covered && (!display.useCameraGuide.value
            || counts.every((count, i) => coverage[i] === BACKGROUND_TILE_COVERAGE || count >= Math.min(8, sampleLimit)))) {
          display.refineCamera.value = false;
          this.releaseUnusedPreview();
        }
      } else if (display.tiled.value && display.usePreview.value && display.cameraPreviewSamples.value) {
        if (this.tiles.queue.coverage.every(value => value >= display.cameraPreviewSamples.value)) {
          display.usePreview.value = false;
          this.releaseUnusedPreview();
        }
      } else if (display.tiled.value && display.useHistory.value && this.daylightHandoff) {
        // Fade the same amount across the frame. A slow tile should never
        // expose a noisy first estimate while its neighbors have refined.
        const { counts, coverage, sampleLimit } = this.tiles.queue;
        const target = Math.min(DAYLIGHT_BLEND_SAMPLES, sampleLimit);
        let ready = target;
        for (let tile = 0; tile < counts.length && ready > 0; tile++) {
          if (coverage[tile] !== BACKGROUND_TILE_COVERAGE) ready = Math.min(ready, counts[tile]);
        }
        display.transitionProgress.value = ready / target;
        if (ready === target) {
          this.daylightHandoff = false;
          display.useHistory.value = false;
          this.releaseUnusedPreview();
        }
      } else if (!liveHandoff && display.tiled.value && (display.useHistory.value || display.usePreview.value)) {
        // Wait for a coherent first ray image. Raster and low-resolution ray previews
        // can differ in brightness from each of the first few tile passes.
        const readyCoverage = display.usePreview.value
          ? Math.min(PREVIEW_BLEND_SAMPLES, this.tiles.queue.sampleLimit)
          : 1;
        if (this.historyFadeStartedAt == null && this.tiles.queue.coverage.every(value => value >= readyCoverage)) {
          this.historyFadeStartedAt = now;
        }
        if (this.historyFadeStartedAt != null) {
          const progress = Math.min(1, (now - this.historyFadeStartedAt) / HISTORY_FADE_MS);
          display.transitionProgress.value = progress;
          if (progress === 1) {
            display.useHistory.value = false;
            display.usePreview.value = false;
            this.historyFadeStartedAt = null;
            this.releaseUnusedPreview();
          }
        }
      }
      display.toneMap.value = !this.uniforms.modelView.value && !this.uniforms.encodeRadiance.value;
      if (display.tiled.value && (display.showSampleHeatmap.value
        || (display.refineCamera?.value && display.useCameraGuide.value))) {
        display.sampleCounts.value = this.tiles.sampleCountTexture();
      }
      this.gpuQueue?.beginPass?.('display');
      this.renderer.setRenderTarget(null);
      this.displayQuad.render(this.renderer);
      this.gpuQueue?.checkpoint?.('display');
      this.presentedDisplay ??= {};
      for (const name of HISTORY_DISPLAY_SETTINGS) this.presentedDisplay[name] = display[name].value;
      if (this.presentation) {
        this.gpuQueue?.beginPass?.('canvas-copy');
        const { width, height } = this.canvas;
        const canvas = this.presentation.canvas;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        this.presentation.drawImage(this.canvas, 0, 0);
        // The 2D canvas has its own graphics queue, so WebGL cannot fence it.
        this.gpuQueue?.checkpoint?.('canvas-copy', true);
      }
      this.presented = true;
      this.needsDisplay = false;
      const animating = expedite || this.historyFadeStartedAt != null || display.refineCamera?.value;
      const animatedInterval = liveHandoff || this.historyFadeStartedAt != null
        ? MOBILE_DRAW_INTERVAL_MS : ANIMATED_PRESENT_INTERVAL_MS;
      this.nextPresentAt = now + (animating ? animatedInterval : MOBILE_PRESENT_INTERVAL_MS);
      this.onRenderProgress?.(this.cameraMoving || cameraPreview ? null : this.tiles.queue.active);
      this.metrics.presents++;
      this.metrics.presentCpuMs = (this.metrics.presentCpuMs ?? 0) + performance.now() - presentStarted;
    }
    if (present) this.frameDirty = false;
    else if (prepared) this.frameDirty = true;
    if (present || prepared) {
      // Reuse the object and copy it only when recording a diagnostic event.
      if (this.lastSubmission) {
        const submission = this.lastSubmission;
        submission.at = performance.timeOrigin + now;
        submission.batchTiles = prepared || 0;
        submission.convergencePass = Boolean(prepared && this.tiles.queue.probe);
        submission.probeReadback = probesBefore !== this.tiles.stats.probes;
        submission.tilesRestarted = tilesRestarted;
        submission.historyCapture = historyCapture;
        submission.cameraPreview = cameraPreview;
        submission.present = present;
      }
      this.gpuQueue?.submitted(prepared || (cameraPreview && hierarchical) ? this.onTileCompletion : undefined, expedite);
    }
  }

  hasTileWork() { return !this.cameraMoving && this.tiles.queue.active > 0; }

  scheduleFrame() {
    if (this.pending || this.disposed || this.graphics.lost || !this.active || !this.geometry || !this.tiles.queue || document.hidden
        || !(this.resizeAt != null || this.sceneUpdate || this.roomReferenceUpdate || this.resetPending || this.hasTileWork()
          || this.needsDisplay || this.frameDirty
          || this.historyFadeStartedAt != null || this.gpuQueue?.pending)) return;
    this.pending = requestAnimationFrame(() => {
      this.pending = 0;
      if (this.disposed || !this.active || document.hidden || this.graphics.checkLoss()) return;
      try {
        if (this.gpuQueue && !this.gpuQueue.ready()) {
          this.diagnostics?.tick(this.readDiagnostics);
          this.scheduleFrame();
          return;
        }
        if (this.resizeAt != null) {
          // Keep the existing targets alive until the fence has signaled
          // and orientation/layout has stopped producing intermediate sizes.
          if (performance.now() < this.resizeAt) {
            this.scheduleFrame();
            return;
          }
          this.resizeAt = null;
          const viewport = this.viewportChange();
          if (viewport) this.applyResize(viewport);
        }
        // Apply the latest HA snapshot before resolving or submitting a tile batch.
        const update = this.sceneUpdate;
        this.sceneUpdate = null;
        if (update) {
          const started = performance.now();
          update();
          if (this.metrics) {
            this.metrics.sceneUpdates++;
            this.metrics.sceneUpdateMs += performance.now() - started;
          }
        }
        if (this.disposed) return;

        const started = performance.now();
        this.renderFrame(started);
        if (this.metrics) this.metrics.cpuDrawMs += performance.now() - started;
        this.diagnostics?.tick(this.readDiagnostics);
        this.scheduleFrame();
      } catch (error) {
        if (!this.graphics.checkLoss()) this.onError(error);
      }
    });
  }
  recordDiagnostics(event, detail) {
    this.diagnostics?.record(event, this.readDiagnostics, detail);
  }

  diagnosticSnapshot() {
    const { width, height } = this.canvas;
    const { queue, accumulation, scratch, probe, influenceTarget } = this.tiles;
    let maxSamples = 0;
    for (const count of queue?.counts ?? []) maxSamples = Math.max(maxSamples, count);
    const bytesPerColor = this.uniforms.encodeRadiance.value ? 4 : 8;
    const targets = [accumulation, scratch, this.previewFrame, this.historyFrame, this.historyScratch, ...(this.sceneReferences ?? [])];
    const directFrame = this.tiles.directFrame;
    if (this.cameraHierarchy) targets.push(this.cameraHierarchy.current, this.cameraHierarchy.parent);
    const targetBytes = targets.reduce((bytes, target) =>
      bytes + target.width * target.height * bytesPerColor * target.textures.length,
    4 * (probe.width * probe.height + (influenceTarget ? influenceTarget.width * influenceTarget.height : 0)));
    return {
      width, height, overlay: this.renderIndicator, activeTiles: queue?.active, maxSamples,
      textures: this.renderer.info.memory.textures, geometries: this.renderer.info.memory.geometries,
      programs: this.renderer.info.programs?.length,
      targetBytes: targetBytes + (this.raster?.targetBytes ?? 0)
        + (directFrame ? directFrame.width * directFrame.height * 16 : 0),
      splitLighting: Boolean(this.directQuad),
      jsHeapBytes: performance.memory?.usedJSHeapSize,
      lastReset: this.lastReset,
      lastSubmission: this.lastSubmission?.at ? { ...this.lastSubmission } : undefined,
      mobileTileLimit: this.mobileBudget?.limit(this.gpuQueue?.paced),
      viewportRebuilds: this.viewportRebuilds,
      roomLocalUpdates: this.roomLocalUpdates,
      guidedSkylight: this.guideSkylight,
      cachedSkylightActive: this.uniforms.useCachedSkylight.value,
      progressiveCamera: this.progressiveCamera, cameraLevels: this.cameraHierarchy?.levels,
      rasterPreview: this.rasterPreview,
      ...(this.diagnostics?.rayTest ? { adaptiveSampling: this.uniforms.adaptiveSampling.value, fixedSamples: this.fixedSamples } : {}),
      ...this.metrics, ...this.tiles.stats, retainedTiles: queue?.retainedTiles, gpuQueue: this.gpuQueue?.stats,
    };
  }

  dispose() {
    this.recordDiagnostics('dispose');
    this.disposed=true;cancelAnimationFrame(this.pending);clearTimeout(this.settleTimer);
    this.sceneUpdate = null;
    this.resizeObserver.disconnect();
    this.graphics.dispose();
    this.gpuQueue?.reset();
    this.tiles.dispose();
    this.historyFrame.dispose();
    this.historyScratch.dispose();
    this.previewFrame.dispose();
    this.cameraHierarchy?.dispose();
    this.raster?.dispose();
    for (const target of this.sceneReferences ?? []) target.dispose();
    this.photonCache?.dispose();
    this.displayQuad.dispose();
    this.displayMaterial.dispose();
    this.uniforms.uvLayerAttribute.value.dispose();
    this.uniforms.photonSurfaceAttribute.value.dispose();
    this.uniforms.roomMap.value?.dispose();
    this.uniforms.skyGuide?.value?.dispose();
    this.uniforms.diffuseTextures.value.dispose();
    this.uniforms.lightData.value.dispose();
    this.controls.dispose();
    this.directQuad?.material.dispose();
    this.directQuad?.dispose();
    this.bounceQuad?.material.dispose();
    this.bounceQuad?.dispose();
    this.quad.dispose();
    this.material.dispose();
    this.geometry?.dispose();
    this.uniforms.bvh.value.dispose();
    this.uniforms.colorAttribute.value.dispose();
    this.presentation?.canvas.remove();
    disposeHouseRenderer(this.renderer);
  }
}
