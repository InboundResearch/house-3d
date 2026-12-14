import * as T from 'three';
import { DEFAULT_FIELD_OF_VIEW, perspectivePose, restorePerspectivePose,
  setPerspectiveFieldOfView } from './camera-perspective.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { softHighlight } from './surface-shading.js';
import { MAX_LIGHTS } from './lighting.js';
import { daylightColor } from './daylight-color.js';
import { createHouseRenderer, disposeHouseRenderer, watchGraphicsContext } from './webgl.js';
import { MAX_LITE_TEXTURES } from './lite-geometry.js';
import { MAX_LIVE_SHADES } from './shade-position.js';

const MIN_NEAR = .03;
const DEPTH_MARGIN = .1;

function overheadPose({ position, target }) {
  const height = position[1] - target[1];
  return height > 0 && Math.hypot(position[0] - target[0], position[2] - target[2]) < height * .01;
}

export function fitDepthRange(camera, bounds, direction) {
  const { min, max } = bounds;
  const { x, y, z } = direction;
  const center = x * ((min.x + max.x) / 2 - camera.position.x)
    + y * ((min.y + max.y) / 2 - camera.position.y)
    + z * ((min.z + max.z) / 2 - camera.position.z);
  const radius = (Math.abs(x) * (max.x - min.x) + Math.abs(y) * (max.y - min.y)
    + Math.abs(z) * (max.z - min.z)) / 2;
  const near = Math.max(MIN_NEAR, center - radius - DEPTH_MARGIN);
  const far = Math.max(near + 1, center + radius + DEPTH_MARGIN);
  if (camera.near === near && camera.far === far) return;
  camera.near = near;
  camera.far = far;
  camera.updateProjectionMatrix();
}

const vertexShader = /* glsl */`
  in uvec2 lightMask;
  in vec3 surfaceUV;
  in float surfaceShine;
  uniform vec3 lightPosition[${MAX_LIGHTS}];
  uniform vec3 lightEnergy[${MAX_LIGHTS}];
  uniform int lightCount;
  uniform int activeLightSlots[${MAX_LIGHTS}];
  uniform vec3 sunDirection;
  uniform float sunPower;
  uniform float skyPower;
  uniform float cloud;
  uniform float backFaceDepthBias;
  flat out float textureSlot;
  out vec2 textureUV;
  out vec3 radiance;
  out vec3 highlights;
  out float height;

  ${softHighlight}
  ${daylightColor}

  void main() {
    textureSlot = surfaceUV.z;
    height = position.y;
    textureUV = surfaceUV.xy;
    vec3 n = normalize(normal);
    // Keep the shape legible after dark and shade vertical faces differently.
    vec3 illumination = vec3(.105) * (.72 + .28 * n.y);
    // The vertex view approximates sky view and direct sun visibility.
    illumination += daylightSkyColor(max(n.y, 0.), cloud) * skyPower * (.38 + .62 * max(n.y, 0.));
    vec3 viewer = normalize(cameraPosition - position);
    vec3 sunlight = daylightSunColor(sunDirection.y) * sunPower * .15 * max(dot(n, sunDirection), 0.);
    illumination += sunlight;
    highlights = sunlight * softHighlight(surfaceShine, n, sunDirection, viewer);
    for (int i = 0; i < lightCount; i++) {
      int slot = activeLightSlots[i];
      if ((lightMask[slot / 32] & (1u << uint(slot % 32))) == 0u) continue;
      vec3 energy = lightEnergy[slot];
      vec3 delta = lightPosition[slot] - position;
      float distanceSquared = dot(delta, delta);
      vec3 direction = delta * inversesqrt(max(distanceSquared, .001));
      float incidence = max(dot(n, direction), 0.);
      vec3 incident = energy * incidence * .62 / (.28 + distanceSquared);
      illumination += incident;
      highlights += incident * softHighlight(surfaceShine, n, direction, viewer);
    }
    radiance = color * illumination;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * viewPosition;
    // Some OBJ surfaces have two coincident sides. Let the side facing the
    // camera win the depth test without removing genuinely two-sided geometry.
    if (dot(normalMatrix * n, viewPosition.xyz) > 0.) {
      gl_Position.z += backFaceDepthBias * gl_Position.w;
    }
  }
`;

const fragmentShader = /* glsl */`
  uniform sampler2D atlas;
  uniform float exposure;
  uniform bool hasAtlas;
  uniform vec2 atlasGrid;
  uniform float atlasInset;
  flat in float textureSlot;
  in vec2 textureUV;
  in vec3 radiance;
  in vec3 highlights;
  in float height;
  uniform float shadeBottoms[${MAX_LIVE_SHADES}];
  out vec4 outputColor;
  void main() {
    vec3 shaded = radiance;
    if (textureSlot > ${MAX_LITE_TEXTURES}.) {
      if (height < shadeBottoms[int(textureSlot) - ${MAX_LITE_TEXTURES + 1}]) discard;
    } else if (hasAtlas && textureSlot > 0.) {
      float slot = textureSlot - 1.;
      vec2 tile = vec2(mod(slot, atlasGrid.x), floor(slot / atlasGrid.x));
      vec2 scale = (1. - 2. * atlasInset) / atlasGrid;
      vec2 sampleUV = (tile + atlasInset) / atlasGrid + fract(textureUV) * scale;
      // Derivatives come from unwrapped UVs. Limit the mip footprint to the
      // padded border so no adjacent material leaks into the sample.
      vec2 limit = 4. / vec2(textureSize(atlas, 0));
      shaded *= textureGrad(atlas, sampleUV,
        clamp(dFdx(textureUV) * scale, -limit, limit),
        clamp(dFdy(textureUV) * scale, -limit, limit)).rgb;
    }
    shaded = (shaded + highlights) * exposure;
    outputColor = linearToOutputTexel(vec4(shaded / (vec3(.65) + shaded), 1.));
  }
`;

export class HouseLite {
  constructor(container, onError, onContextChange, mobile = false, fieldOfView = DEFAULT_FIELD_OF_VIEW) {
    this.container = container;
    this.onError = onError;
    this.active = true;
    this.maxPixels = mobile ? 240000 : 320000;
    this.renderer = createHouseRenderer(!mobile);
    this.renderer.setPixelRatio(1);
    this.renderer.debug.onShaderError = () => queueMicrotask(() => {
      if (!this.disposed && !this.renderer.getContext().isContextLost()) {
        onError(new Error('The browser could not compile the raster 3D shader.'));
      }
    });
    const gl = this.renderer.getContext();
    this.canvas = this.renderer.domElement;
    this.canvas.setAttribute('aria-label', 'Interactive 3D house. Drag to orbit, pinch to zoom, or drag with two fingers to pan.');
    this.canvas.style.width = this.canvas.style.height = '100%';
    this.graphics = watchGraphicsContext(this.canvas, gl, lost => {
      if (lost) {
        cancelAnimationFrame(this.pending);
        this.pending = 0;
      } else {
        this.resize();
        this.draw();
      }
      onContextChange(lost);
    });
    container.append(this.canvas);

    this.camera = new T.PerspectiveCamera(fieldOfView, 1, MIN_NEAR, 200);
    this.viewDirection = new T.Vector3();
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.maxPolarAngle = Math.PI * .495;
    this.controls.minDistance = .6;
    this.controls.maxDistance = 130;
    this.controls.addEventListener('change', () => this.draw());
    this.scene = new T.Scene();
    this.scene.background = new T.Color('#101923');
    this.floors = new Map();
    this.depthBounds = new T.Box3();
    const depthBits = Math.min(24, gl.getParameter(gl.DEPTH_BITS) || 16);
    this.uniforms = {
      backFaceDepthBias: { value: 8 / (2 ** depthBits - 1) },
      sunDirection: { value: new T.Vector3(0, -1, 0) },
      sunPower: { value: 0 },
      skyPower: { value: 0 },
      cloud: { value: 0 },
      exposure: { value: 1 }, shadeBottoms: { value: new Float32Array(MAX_LIVE_SHADES) },
    };
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
  }

  setActive(active) {
    if (active === this.active) return;
    this.active = active;
    if (!active) {
      cancelAnimationFrame(this.pending);
      this.pending = 0;
      return;
    }
    if (this.graphics.checkLoss()) return;
    this.resize();
    this.scheduleFrame();
  }

  addFloor(id, geometry, texture, atlas) {
    // The atlas and the bit positions in the baked light masks are floor-specific.
    const material = new T.ShaderMaterial({
      uniforms: {
        ...this.uniforms,
        lightPosition: { value: Array.from({ length: MAX_LIGHTS }, () => new T.Vector3()) },
        lightEnergy: { value: Array.from({ length: MAX_LIGHTS }, () => new T.Vector3()) },
        lightCount: { value: 0 },
        activeLightSlots: { value: new Int32Array(MAX_LIGHTS) },
        atlas: { value: texture ?? null },
        hasAtlas: { value: Boolean(texture) },
        atlasGrid: { value: new T.Vector2(atlas?.columns ?? 1, atlas?.rows ?? 1) },
        atlasInset: { value: atlas ? atlas.gutter / atlas.size : 0 },
      },
      glslVersion: T.GLSL3, vertexColors: true, side: T.DoubleSide, vertexShader, fragmentShader,
    });
    const mesh = new T.Mesh(geometry, material);
    mesh.visible = false;
    this.floors.set(id, mesh);
    this.scene.add(mesh);
  }

  replaceFloorGeometry(id, geometry) {
    const mesh = this.floors.get(id);
    mesh.geometry.dispose();
    mesh.geometry = geometry;
    this.draw();
  }

  removeFloor(id) {
    const mesh = this.floors.get(id);
    const texture = mesh.material.uniforms.atlas.value;
    texture?.dispose();
    texture?.image.close?.();
    mesh.geometry.dispose();
    mesh.material.dispose();
    this.scene.remove(mesh);
    this.floors.delete(id);
  }

  selectFloor(ids, pose) {
    for (const [id, mesh] of this.floors) mesh.visible = ids.includes(id);
    this.selectedFloor = ids.at(-1);
    if (!pose) this.view('perspective');
    else if (overheadPose(pose)) this.view('top');
    else this.restoreCameraPose(pose);
  }

  cameraPose() {
    return perspectivePose(this.camera, this.controls);
  }

  restoreCameraPose(pose) {
    this.fittedView = null;
    restorePerspectivePose(this.camera, this.controls, pose);
    this.draw();
  }

  setFieldOfView(fov) {
    if (setPerspectiveFieldOfView(this.camera, this.controls, fov)) this.draw();
  }

  view(mode) {
    const floor = this.floors.get(this.selectedFloor);
    if (!floor) return;
    this.fittedView = mode;
    const top = mode === 'top';
    const fit = top ? floor.geometry.boundingBox : this.visibleBounds();
    const { min, max } = fit;
    const target = fit.getCenter(this.controls.target);
    const size = new T.Vector3().subVectors(max, min);
    const longX = size.x >= size.z;
    const back = (top ? new T.Vector3(0, 1, .001)
      : new T.Vector3(longX ? .94 : .48, .95, longX ? .48 : .94)).normalize();
    const right = new T.Vector3(0, 1, 0).cross(back).normalize();
    const up = back.clone().cross(right);
    const tanY = Math.tan(T.MathUtils.degToRad(this.camera.fov / 2));
    const tanX = tanY * this.camera.aspect;
    let distance = 0;
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
      const corner = new T.Vector3(x, y, z).sub(target);
      const extent = Math.max(Math.abs(corner.dot(right)) / tanX, Math.abs(corner.dot(up)) / tanY);
      distance = Math.max(distance, corner.dot(back) + 1.07 * extent);
    }
    this.camera.position.copy(target).addScaledVector(back, distance);
    this.controls.update();
    this.draw();
  }

  visibleBounds() {
    this.depthBounds.makeEmpty();
    for (const mesh of this.floors.values()) {
      if (mesh.visible) this.depthBounds.union(mesh.geometry.boundingBox);
    }
    return this.depthBounds;
  }

  setShadeBottoms(bottoms) {
    this.uniforms.shadeBottoms.value.set(bottoms);
    this.draw();
  }

  setLights(id, lights) {
    const { uniforms } = this.floors.get(id).material;
    // Keep original baked mask slots and skip inactive lamps in the shader.
    let count = 0;
    lights.forEach(({ position, color, power }, slot) => {
      if (power <= 0) return;
      uniforms.activeLightSlots.value[count++] = slot;
      uniforms.lightPosition.value[slot].fromArray(position);
      uniforms.lightEnergy.value[slot].set(color.r * power, color.g * power, color.b * power);
    });
    uniforms.lightCount.value = count;
    this.draw();
  }

  setExposure(stops) {
    this.uniforms.exposure.value = 2 ** stops;
    this.draw();
  }

  setDaylight({ direction, sunPower, skyPower, cloud }) {
    this.uniforms.sunDirection.value.fromArray(direction);
    this.uniforms.sunPower.value = sunPower;
    this.uniforms.skyPower.value = skyPower;
    this.uniforms.cloud.value = cloud;
    this.draw();
  }

  resize() {
    const width = this.container.clientWidth, height = this.container.clientHeight;
    if (!this.active || this.graphics.lost || !width || !height || (width === this.viewportWidth && height === this.viewportHeight)) return;
    this.viewportWidth = width;
    this.viewportHeight = height;
    const scale = Math.min(1, 720 / width, 620 / height, Math.sqrt(this.maxPixels / (width * height)));
    this.renderer.setSize(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)), false);
    const aspect = width / height;
    const refit = Math.abs(aspect - this.camera.aspect) > .05;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    if (refit && this.fittedView) this.view(this.fittedView);
    this.draw();
  }

  draw() {
    this.needsFrame = true;
    this.scheduleFrame();
  }

  scheduleFrame() {
    if (this.pending || this.disposed || this.graphics.lost || !this.active || !this.needsFrame || document.hidden) return;
    this.pending = requestAnimationFrame(() => {
      this.pending = 0;
      if (document.hidden || this.disposed || !this.active || this.graphics.checkLoss()) return;
      this.needsFrame = false;
      try {
        const bounds = this.visibleBounds();
        if (!bounds.isEmpty()) {
          const direction = this.viewDirection.subVectors(this.controls.target, this.camera.position).normalize();
          fitDepthRange(this.camera, bounds, direction);
        }
        this.renderer.render(this.scene, this.camera);
      } catch (error) {
        if (!this.graphics.checkLoss()) this.onError(error);
      }
    });
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.pending);
    this.resizeObserver.disconnect();
    this.graphics.dispose();
    this.controls.dispose();
    for (const id of this.floors.keys()) this.removeFloor(id);
    disposeHouseRenderer(this.renderer);
  }
}
