import * as T from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { BVHShaderGLSL } from 'three-mesh-bvh';
import { daylightColor, skyBackground } from './daylight-color.js';
import { photonLookup } from './photon-lookup.js';
import { fullscreenVertex } from './ray-passes.js';
import { MAX_LIVE_SHADES, SHADE_TAG } from './shade-position.js';

const geometryVertex = /* glsl */`
  precision highp usampler2D;
  ${BVHShaderGLSL.common_functions}
  ${BVHShaderGLSL.bvh_struct_definitions}
  uniform BVH bvh;
  uniform sampler2D colorAttribute, uvLayerAttribute, photonSurfaceAttribute;
  uniform uint visibleReceiverMax, doorPoseBits;
  out vec3 point, tint, smoothNormal;
  out vec2 uvAt;
  flat out float tag, textureLayer;
  flat out uint receiver;
  flat out uint hasSmoothNormal;

  void main() {
    uvec3 face = uTexelFetch1D(bvh.index, uint(gl_InstanceID)).xyz;
    uint index = face[gl_VertexID];
    vec4 surface = texelFetch1D(uvLayerAttribute, index);
    float baseTag = texelFetch1D(uvLayerAttribute, face.x).w;
    receiver = uint(texelFetch1D(photonSurfaceAttribute, face.x).r);
    tag = floor(baseTag);
    bool visible = receiver <= visibleReceiverMax;
    if (tag >= 2. && tag < ${SHADE_TAG}.) {
      uint pose = uint(tag) - 2u;
      visible = visible && (pose & 2u) == 0u && ((doorPoseBits >> (pose >> 2u)) & 1u) == (pose & 1u);
    }
    if (!visible) {
      gl_Position = vec4(2., 2., 2., 1.);
      return;
    }
    vec4 color = texelFetch1D(colorAttribute, index);
    tint = color.rgb;
    uvAt = surface.xy;
    textureLayer = round(surface.z);
    hasSmoothNormal = tag >= 2. && tag < ${SHADE_TAG}. && fract(baseTag) > .1 ? 1u : 0u;
    smoothNormal = fract(vec3(surface.zw, color.a)) - .25;
    point = texelFetch1D(bvh.position, index).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.);
  }
`;

const geometryFragment = /* glsl */`
  in vec3 point, tint, smoothNormal;
  in vec2 uvAt;
  flat in float tag, textureLayer;
  flat in uint receiver;
  flat in uint hasSmoothNormal;
  uniform highp sampler2DArray diffuseTextures;
  uniform vec3 sunDirection;
  uniform float sunPower, skyPower, cloud, exposure;
  uniform bool modelView, encodeRadiance, showCeilingUndersides, usePhotonCache;
  uniform float shadeBottoms[${MAX_LIVE_SHADES}];
  out vec4 outputColor;
  ${daylightColor}
  ${photonLookup}

  void main() {
    if (tag >= ${SHADE_TAG}.) {
      if (point.y < shadeBottoms[int(tag) - ${SHADE_TAG}]) discard;
    } else if (tag == 1. && (!showCeilingUndersides || point.y <= cameraPosition.y)) discard;
    vec3 geometric = normalize(cross(dFdx(point), dFdy(point)));
    if (dot(geometric, cameraPosition - point) < 0.) geometric = -geometric;
    vec3 normal = geometric;
    if (hasSmoothNormal == 1u) {
      normal = normalize(smoothNormal);
      if (dot(normal, geometric) < 0.) normal = -normal;
    }
    vec3 albedo = tint;
    if (textureLayer > .5) albedo *= texture(diffuseTextures, vec3(uvAt, textureLayer - 1.)).rgb;
    if (modelView) {
      outputColor = vec4(albedo * (.62 + .38 * max(0., dot(normal, normalize(vec3(-.5, 1., .6))))), 1.);
      return;
    }
    vec4 cached = usePhotonCache ? cachedIrradiance(point, geometric, receiver) : vec4(0.);
    float diffuse = .045 + .07 * max(0., normal.y);
    vec3 sky = skyPower * diffuse * daylightSkyColor(.5, cloud);
    vec3 sun = .07 * sunPower * max(0., dot(normal, sunDirection)) * daylightSunColor(sunDirection.y);
    vec3 radiance = albedo * (vec3(.012) + sky + sun + cached.rgb);
    if (encodeRadiance) radiance = exposure * radiance / (vec3(1.) + exposure * radiance);
    outputColor = vec4(radiance, 1.);
  }
`;

const backgroundFragment = /* glsl */`
  uniform float skyPower, cloud, exposure;
  uniform bool encodeRadiance, modelView;
  uniform mat4 cameraWorldMatrix, invProjectionMatrix;
  varying vec2 vUv;
  ${daylightColor}
  ${skyBackground}
  void main() {
    vec4 view = invProjectionMatrix * vec4(vUv * 2. - 1., 1., 1.);
    vec3 direction = normalize(mat3(cameraWorldMatrix) * view.xyz);
    vec3 color = skyBackground(vUv.y, direction.y, skyPower, cloud);
    if (encodeRadiance && !modelView) color = exposure * color / (vec3(1.) + exposure * color);
    gl_FragColor = vec4(color, 1.);
  }
`;

export class RasterPreview {
  constructor(renderer, uniforms, type, triangles) {
    this.renderer = renderer;
    this.type = type;
    this.scene = new T.Scene();
    const geometry = new T.InstancedBufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(9), 3));
    geometry.instanceCount = triangles;
    const material = new T.ShaderMaterial({
      uniforms, glslVersion: T.GLSL3, side: T.DoubleSide,
      vertexShader: geometryVertex, fragmentShader: geometryFragment,
    });
    this.mesh = new T.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
    this.background = new FullScreenQuad(new T.ShaderMaterial({
      uniforms, depthTest: false, depthWrite: false,
      vertexShader: fullscreenVertex, fragmentShader: backgroundFragment,
    }));
    this.current = new T.WebGLRenderTarget(1, 1, {
      type, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
      minFilter: T.LinearFilter, magFilter: T.LinearFilter,
    });
  }

  resize(width, height) {
    if (width === this.current.width && height === this.current.height) return;
    this.current.setSize(width, height);
  }

  render(camera) {
    this.renderer.setRenderTarget(this.current);
    this.renderer.clearDepth();
    this.background.render(this.renderer);
    this.renderer.render(this.scene, camera);
    this.renderer.setRenderTarget(null);
    return this.current.texture;
  }

  get targetBytes() {
    const colorBytes = this.type === T.HalfFloatType ? 8 : 4;
    return this.current.width * this.current.height * (colorBytes + 4);
  }

  dispose() {
    this.mesh.material.dispose();
    this.mesh.geometry.dispose();
    this.background.material.dispose();
    this.background.dispose();
    this.current.dispose();
  }
}
