import { DataTexture, HalfFloatType, NearestFilter, RedFormat, ShaderMaterial, WebGLRenderTarget } from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { fullscreenVertex } from './ray-passes.js';
import { CAMERA_PATCH_SIZE, TILE_SIZE } from './sampling.js';
import { displayResponse, splitLuminance } from './visible-noise.js';

const MAX_PATCHES_PER_DRAW = 48;

export const cameraSampling = /* glsl */ `
  ivec2 cameraChild(ivec2 parent, ivec2 size, int stride) {
    uint hash = (uint(parent.x) * 73856093u ^ uint(parent.y) * 19349663u) + uint(stride) * 24697u;
    hash = (hash ^ (hash >> 16u)) * 0x7feb352du;
    hash ^= hash >> 15u;
    return min(2 * parent + ivec2(int(hash & 1u), int((hash >> 1u) & 1u)), size - 1);
  }
  ivec2 cameraDescendant(ivec2 cell, ivec2 size, int stride) {
    for (int step = stride / 2; step > 0; step /= 2) {
      cell = cameraChild(cell, (size + step - 1) / step, step);
    }
    return cell;
  }
`;

const noiseFragment = /* glsl */ `
  uniform sampler2D rays;
  uniform int patchSize;
  uniform bool encodeRadiance;
  uniform float exposure;
  ${displayResponse}
  ${splitLuminance}

  void main() {
    ivec2 size = textureSize(rays, 0);
    ivec2 start = ivec2(gl_FragCoord.xy) * patchSize;
    float sum = 0., groups = 0., peak = 0.;
    for (int y = 0; y < patchSize; y += 2) {
      for (int x = 0; x < patchSize; x += 2) {
        float total = 0., squares = 0., count = 0.;
        for (int i = 0; i < 4; i++) {
          ivec2 at = start + ivec2(x + i % 2, y + i / 2);
          if (any(greaterThanEqual(at, size))) continue;
          vec3 rgb = texelFetch(rays, at, 0).rgb;
          float luminance = noiseLuminance(displayResponse(rgb, !encodeRadiance, exposure));
          total += luminance;
          squares += luminance * luminance;
          count++;
        }
        if (count <= 1.) continue;
        float variance = max(0., squares - total * total / count) / (count - 1.);
        sum += variance;
        groups++;
        peak = max(peak, variance);
      }
    }
    // Rank by the spread of each parent's four strata in display space.
    // A rare sparkle should outrank a patch with no variation.
    float noise = sqrt(max(sum / max(groups, 1.), .08 * peak));
    gl_FragColor = vec4(noise / (.25 + noise), 0., 0., 1.);
  }
`;

export function firstCameraStride(width, height, budget) {
  let stride = 4;
  while (Math.ceil(width / stride) * Math.ceil(height / stride) > budget) stride *= 2;
  return stride;
}

export class CameraHierarchy {
  constructor() {
    const target = () => new WebGLRenderTarget(1, 1, {
      type: HalfFloatType, depthBuffer: false, minFilter: NearestFilter, magFilter: NearestFilter,
    });
    this.current = target();
    this.parent = target();
    this.noiseTarget = new WebGLRenderTarget(1, 1, { depthBuffer: false });
    this.noiseQuad = new FullScreenQuad(new ShaderMaterial({
      uniforms: { rays: { value: null }, patchSize: { value: 0 }, encodeRadiance: { value: false }, exposure: { value: 1 } },
      vertexShader: fullscreenVertex, fragmentShader: noiseFragment, depthTest: false, depthWrite: false,
    }));
    this.finalStride = 2;
    this.reset();
  }

  reset() {
    this.stride = 0;
    this.parentStride = 0;
    this.patches = null;
    this.nextPatch = 0;
    this.scoring = false;
    this.finePriority = null;
    this.levels = [];
  }

  get complete() { return this.patches && this.nextPatch === this.patches.length; }
  get ready() { return this.stride === this.finalStride && this.complete && Boolean(this.finePriority); }

  score(renderer, uniforms, stride, size, trace) {
    const { x, y } = uniforms.renderSize.value;
    this.noiseTarget.setSize(Math.ceil(x / (stride * size)), Math.ceil(y / (stride * size)));
    const noise = this.noiseQuad.material.uniforms;
    noise.rays.value = this.current.texture;
    noise.patchSize.value = size * stride / this.stride;
    noise.encodeRadiance.value = uniforms.encodeRadiance.value;
    noise.exposure.value = uniforms.exposure.value;
    trace?.beginPass?.('camera-noise');
    renderer.setRenderTarget(this.noiseTarget);
    try {
      this.noiseQuad.render(renderer);
      trace?.checkpoint?.('camera-noise');
    } finally {
      renderer.setRenderTarget(null);
      noise.rays.value = null;
    }
  }

  readScores(renderer) {
    const { width, height } = this.noiseTarget;
    const pixels = new Uint8Array(width * height * 4);
    renderer.readRenderTargetPixels(this.noiseTarget, 0, 0, width, height, pixels);
    return Uint8Array.from({ length: width * height }, (_, i) => pixels[i * 4]);
  }

  render(renderer, quad, uniforms, initialBudget, batchBudget, trace) {
    const { x, y } = uniforms.renderSize.value;
    if (!this.stride) {
      this.stride = firstCameraStride(x, y, initialBudget);
      this.current.setSize(Math.ceil(x / this.stride), Math.ceil(y / this.stride));
      this.patches = [{ x: 0, y: 0, width: this.current.width, height: this.current.height }];
    } else if (this.complete) {
      const stride = this.stride === this.finalStride ? 1 : this.stride / 2;
      const patchSize = stride === 1 ? TILE_SIZE : CAMERA_PATCH_SIZE;
      if (!this.scoring) {
        this.score(renderer, uniforms, stride, patchSize, trace);
        this.scoring = true;
        return;
      }
      this.scoring = false;
      trace?.beginPass?.('camera-noise-readback');
      const scores = this.readScores(renderer);
      trace?.checkpoint?.('camera-noise-readback');
      if (stride === 1) {
        this.finePriority = scores;
        this.parent.setSize(1, 1);
        this.parentStride = 0;
        this.releaseCoverage();
        return;
      }
      [this.current, this.parent] = [this.parent, this.current];
      this.parentStride = this.stride;
      this.stride = stride;
      this.current.setSize(Math.ceil(x / stride), Math.ceil(y / stride));
      const { width, height } = this.current;
      const columns = this.noiseTarget.width, rows = this.noiseTarget.height;
      this.releaseCoverage();
      const coverage = new Uint8Array(scores.length);
      this.coverage = new DataTexture(coverage, columns, rows, RedFormat);
      this.patches = Array.from(scores, (noise, index) => {
        const x = (index % columns) * patchSize, y = Math.floor(index / columns) * patchSize;
        return { index, x, y, width: Math.min(patchSize, width - x), height: Math.min(patchSize, height - y),
          noise, tie: Math.imul(index + 1, 0x9e3779b1) >>> 0 };
      }).sort((a, b) => b.noise - a.noise || a.tie - b.tie);
      this.nextPatch = 0;
    }
    const { width, height } = this.current;
    this.current.scissorTest = true;
    const previous = uniforms.previousFrame.value;
    uniforms.cameraStride.value = this.stride;
    uniforms.inheritCameraSamples.value = this.parentStride > 0;
    if (this.parentStride) uniforms.previousFrame.value = this.parent.texture;
    trace?.beginPass?.('camera-refine');
    try {
      let pixels = 0;
      for (let draws = 0; draws < MAX_PATCHES_PER_DRAW && this.nextPatch < this.patches.length; draws++) {
        const patch = this.patches[this.nextPatch];
        const area = patch.width * patch.height;
        if (draws && pixels + area > batchBudget) break;
        this.current.scissor.set(patch.x, patch.y, patch.width, patch.height);
        renderer.setRenderTarget(this.current);
        quad.render(renderer);
        if (this.coverage) this.coverage.image.data[patch.index] = 255;
        this.nextPatch++;
        pixels += area;
      }
      if (this.coverage) this.coverage.needsUpdate = true;
      trace?.checkpoint?.('camera-refine');
    } finally {
      renderer.setRenderTarget(null);
      this.current.scissorTest = false;
      uniforms.previousFrame.value = previous;
      uniforms.cameraStride.value = 0;
      uniforms.inheritCameraSamples.value = false;
    }
    if (this.complete) {
      const inherited = this.parentStride ? this.parent.width * this.parent.height : 0;
      this.levels.push({ stride: this.stride, sampled: width * height - inherited, inherited });
    }
  }

  releaseCoverage() {
    this.coverage?.dispose();
    this.coverage = null;
  }

  releaseTargets() {
    this.current.setSize(1, 1);
    this.parent.setSize(1, 1);
    this.noiseTarget.setSize(1, 1);
    this.releaseCoverage();
  }

  dispose() {
    this.current.dispose();
    this.parent.dispose();
    this.noiseTarget.dispose();
    this.noiseQuad.material.dispose();
    this.noiseQuad.dispose();
    this.releaseCoverage();
  }
}
