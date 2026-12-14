import { BACKGROUND_TILE_COVERAGE, CAMERA_PATCH_SIZE, TILE_SIZE, PEAK_NOISE_WEIGHT, RETIRED_TILE_COVERAGE } from './sampling.js';
import { daylightColor, skyBackground } from './daylight-color.js';
import { sampleHeatmapGLSL } from './sample-heatmap.js';
import { displayResponse, visibleNoise } from './visible-noise.js';

export const fullscreenVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

export const TILE_TOUCHES_AFFECTED_ROOM = 1;
export const TILE_IN_UNCHANGED_ROOM = 2;

const referenceSurface = `
  bool sameReferenceSurface(float before, float after) {
    float depthTolerance = .02 + .005 * max(before, after);
    return (before > 0. && after > 0. && abs(after - before) < depthTolerance)
      || (before == 0. && after == 0.);
  }
`;

export const displayFragment = `
  uniform sampler2D image, historyImage, coverage, previewImage, sampleCounts;
  uniform sampler2D cameraParent, cameraGuide, cameraDepth, cameraCoverage;
  uniform int cameraStride, cameraParentStride;
  uniform bool refineCamera, useCameraGuide;
  uniform bool toneMap, linearOutput, tiled, useHistory, usePreview, liveHistory, showActiveTiles;
  uniform bool showSampleHeatmap;
  uniform bool encodeRadiance, modelView;
  uniform float exposure, transitionProgress, skyPower, cloud, cameraPreviewSamples;
  uniform float sampleHeatExponent, historyExposure;
  uniform bool historyToneMap;
  uniform mat4 cameraWorldMatrix, invProjectionMatrix;
  uniform vec2 renderSize, cameraClip;
  varying vec2 vUv;

  ${displayResponse}
  ${daylightColor}
  ${skyBackground}
  ${sampleHeatmapGLSL}
  vec3 displayColor(vec3 result) {
    return displayResponse(result, toneMap, exposure);
  }

  ivec2 imagePixel() {
    ivec2 size = ivec2(renderSize);
    return min(ivec2(vUv * vec2(size)), size - 1);
  }

  vec3 backgroundColor() {
    vec4 viewRay = invProjectionMatrix * vec4(2. * vUv - 1., .5, 1.);
    vec3 ray = mat3(cameraWorldMatrix) * (viewRay.xyz / viewRay.w);
    vec3 background = skyBackground(vUv.y, ray.y, skyPower, cloud);
    return encodeRadiance && !modelView ? (background * exposure) / (1. + background * exposure) : background;
  }

  vec3 historyColor() {
    vec3 before = texture2D(historyImage, vUv).rgb;
    // The displayed settings can change while the old image is still on
    // screen. Preserve its response in the new frame's radiance space.
    if (historyToneMap && toneMap) return before * historyExposure / exposure;
    if (historyToneMap) {
      before *= historyExposure;
      return before / (1. + before);
    }
    if (toneMap) return before / (max(vec3(.0001), 1. - before) * exposure);
    return before;
  }

  vec3 cameraLevel(sampler2D rays, ivec2 pixel, int stride) {
    ivec2 size = textureSize(rays, 0);
    ivec2 base = 2 * (pixel / (2 * stride));
    vec3 color = vec3(0.);
    float total = 0.;
    for (int i = 0; i < 4; i++) {
      ivec2 at = base + ivec2(i % 2, i / 2);
      if (any(greaterThanEqual(at, size))) continue;
      ivec2 extent = min(ivec2(stride), ivec2(renderSize) - at * stride);
      float area = float(extent.x * extent.y);
      color += area * texelFetch(rays, at, 0).rgb;
      total += area;
    }
    return color / max(total, 1.);
  }

  vec3 hierarchyColor(ivec2 pixel) {
    // Each 2×2 parent becomes visible once all of its child rays can contribute.
    if (cameraParentStride > 0 &&
        texelFetch(cameraCoverage, pixel / (cameraStride * ${CAMERA_PATCH_SIZE}), 0).r < .5) {
      return cameraLevel(cameraParent, pixel, cameraParentStride);
    }
    return cameraLevel(previewImage, pixel, cameraStride);
  }

  float cameraDistance(vec2 uv) {
    float depth = texture2D(cameraDepth, uv).r;
    return cameraClip.x * cameraClip.y / mix(cameraClip.y, cameraClip.x, depth);
  }

  vec3 refinedCameraColor(ivec2 pixel, float tileCoverage) {
    if (tileCoverage < .5) return hierarchyColor(pixel);
    vec3 fresh = texelFetch(image, pixel, 0).rgb;
    if (!useCameraGuide) return fresh;
    float count = texelFetch(sampleCounts, pixel / ${TILE_SIZE}, 0).r;
    float weight = 1. - smoothstep(1., 8., count);
    if (weight <= 0.) return fresh;

    vec2 uv = (vec2(pixel) + .5) / renderSize;
    vec3 guide = texture2D(cameraGuide, uv).rgb;
    float depth = cameraDistance(uv);
    vec3 total = vec3(0.);
    float sum = 0.;
    // The first four leaves refine their parent together. As each leaf gains
    // samples its own estimate takes over. Depth and color keep edges sharp.
    ivec2 base = (pixel / 2) * 2;
    for (int i = 0; i < 4; i++) {
      ivec2 at = base + ivec2(i % 2, i / 2);
      if (any(greaterThanEqual(at, ivec2(renderSize)))) continue;
      vec2 other = (vec2(at) + .5) / renderSize;
      if (abs(cameraDistance(other) - depth) > .015 + .02 * depth) continue;
      vec3 delta = texture2D(cameraGuide, other).rgb - guide;
      float confidence = exp2(-80. * dot(delta, delta));
      total += confidence * texelFetch(image, at, 0).rgb;
      sum += confidence;
    }
    return mix(fresh, total / max(sum, 1.e-4), weight);
  }

  vec3 presentedColor(ivec2 pixel, float tileCoverage, bool background) {
    if (!tiled) return cameraStride > 0 ? hierarchyColor(pixel) : texture2D(previewImage, vUv).rgb;
    if (refineCamera) return background ? backgroundColor() : refinedCameraColor(pixel, tileCoverage);
    if (usePreview && cameraPreviewSamples > 0.) {
      vec3 preview = texture2D(previewImage, vUv).rgb;
      if (tileCoverage < .5) return preview;
      vec3 fresh = background ? backgroundColor() : texelFetch(image, pixel, 0).rgb;
      return mix(preview, fresh, smoothstep(0., cameraPreviewSamples, tileCoverage));
    }
    if (useHistory || usePreview) {
      if (tileCoverage < .5 || (!liveHistory && transitionProgress == 0.)) {
        return useHistory ? historyColor() : texture2D(previewImage, vUv).rgb;
      }
      vec3 fresh = background ? backgroundColor() : texelFetch(image, pixel, 0).rgb;
      // Live controls show the newest affected tile as soon as it can be
      // presented. Only tiles still waiting for a sample keep the old image.
      if (liveHistory) return fresh;
      vec3 before = useHistory ? historyColor() : texture2D(previewImage, vUv).rgb;
      return mix(before, fresh, smoothstep(0., 1., transitionProgress));
    }
    if (background || tileCoverage < .5) return backgroundColor();
    return texelFetch(image, pixel, 0).rgb;
  }

  const float HEATMAP_TINT = .68;

  void main() {
    ivec2 pixel = imagePixel();
    ivec2 tile = pixel / ${TILE_SIZE};
    float tileCoverage = tiled ? texelFetch(coverage, tile, 0).r * 255. : 0.;
    bool background = abs(tileCoverage - ${BACKGROUND_TILE_COVERAGE}.) < .5;
    vec3 result = presentedColor(pixel, tileCoverage, background);
    if (!linearOutput) {
      result = displayColor(result);
      if (tiled && showActiveTiles && !background && tileCoverage < ${RETIRED_TILE_COVERAGE - .5}) {
        result = mix(result, vec3(1., .08, .12), .24);
      }
      if (tiled && showSampleHeatmap && !background && tileCoverage > .5) {
        float count = texelFetch(sampleCounts, tile, 0).r;
        result = mix(result, sampleHeatColor(count, sampleHeatExponent), HEATMAP_TINT);
      }
    }
    gl_FragColor = vec4(result, 1.);
  }
`;

export const tileCopyVertex = `
  uniform highp usampler2D jobTexture;
  uniform vec2 renderSize;
  flat varying ivec2 batchOrigin;
  void main() {
    int columns = textureSize(jobTexture, 0).x;
    ivec2 slot = ivec2(gl_InstanceID % columns, gl_InstanceID / columns);
    ivec2 tile = ivec2(texelFetch(jobTexture, slot, 0).xy);
    batchOrigin = (slot - tile) * ${TILE_SIZE};
    vec2 pixel = (vec2(tile) + position.xy) * ${TILE_SIZE}.;
    gl_Position = vec4(2. * pixel / renderSize - 1., 0., 1.);
  }
`;

export const tileCopyFragment = `
  uniform sampler2D batchImage;
  flat varying ivec2 batchOrigin;
  void main() {
    gl_FragColor = texelFetch(batchImage, ivec2(gl_FragCoord.xy) + batchOrigin, 0);
  }
`;

export const tileInfluenceFragment = `
  uniform sampler2D beforeReference, afterReference, beforePhotons, afterPhotons;
  uniform bool retainUnmapped;
  uniform uint affectedRooms;
  uniform vec2 renderSize;
  uniform float exposure;

  ${referenceSurface}
  ${displayResponse}

  float change(vec3 before, vec3 after) {
    vec3 difference = abs(displayResponse(before, true, exposure) - displayResponse(after, true, exposure));
    return max(difference.r, max(difference.g, difference.b));
  }

  void main() {
    ivec2 size = textureSize(beforeReference, 0);
    vec2 scale = vec2(size) / renderSize;
    vec2 start = vec2(ivec2(gl_FragCoord.xy) * ${TILE_SIZE});
    ivec2 lo = ivec2(floor(start * scale));
    ivec2 hi = min(size, ivec2(ceil((start + ${TILE_SIZE}.) * scale)));
    float direct = 0., photons = 0.;
    bool unchanged = true;
    bool touchesAffected = false;
    if (retainUnmapped || affectedRooms != 0u) {
      // Include neighboring reference pixels when testing tile boundaries.
      lo = max(ivec2(0), lo - 1);
      hi = min(size, hi + 1);
    }
    for (int y = lo.y; y < hi.y; y++) {
      for (int x = lo.x; x < hi.x; x++) {
        ivec2 at = ivec2(x, y);
        vec4 before = texelFetch(beforeReference, at, 0);
        vec4 after = texelFetch(afterReference, at, 0);
        vec4 oldPhotons = texelFetch(beforePhotons, at, 0);
        vec4 newPhotons = texelFetch(afterPhotons, at, 0);
        direct = sameReferenceSurface(before.a, after.a) ? max(direct, change(before.rgb, after.rgb)) : 1.;
        photons = max(photons, change(oldPhotons.rgb, newPhotons.rgb));
        if (retainUnmapped || affectedRooms != 0u) {
          uint coverage = (1u << uint(oldPhotons.a)) | (1u << uint(newPhotons.a));
          touchesAffected = touchesAffected || (coverage & affectedRooms) != 0u;
          unchanged = unchanged && (retainUnmapped || oldPhotons.a > 0.) && oldPhotons.a == newPhotons.a
            && all(equal(before, after)) && all(equal(oldPhotons.rgb, newPhotons.rgb));
        }
      }
    }
    // Keep peaks so a thin edge can promote a tile even if most pixels agree.
    direct = smoothstep(.02, .35, direct);
    photons = smoothstep(.02, .35, photons);
    float roomHint = touchesAffected ? ${TILE_TOUCHES_AFFECTED_ROOM}.
      : (retainUnmapped || affectedRooms != 0u) && unchanged ? ${TILE_IN_UNCHANGED_ROOM}. : 0.;
    gl_FragColor = vec4(max(direct, photons), photons, direct, roomHint / 255.);
  }
`;

export const tileNoiseFragment = `
  uniform sampler2D batchImage;
  uniform highp usampler2D jobTexture;
  uniform int jobCount;
  uniform vec2 renderSize;
  uniform float exposure;
  uniform bool encodeRadiance;
  ${displayResponse}
  ${visibleNoise}
  void main() {
    ivec2 slot = ivec2(gl_FragCoord.xy);
    if (slot.x + slot.y * textureSize(jobTexture, 0).x >= jobCount) discard;
    uvec4 job = texelFetch(jobTexture, slot, 0);
    if (job.w == 0u) discard;
    ivec2 size = min(ivec2(${TILE_SIZE}), ivec2(renderSize) - ivec2(job.xy) * ${TILE_SIZE});
    ivec2 origin = slot * ${TILE_SIZE};
    float count = float(job.z + 1u);
    float sumSquares = 0., peak = 0.;
    for (int y = 0; y < size.y; y++) {
      for (int x = 0; x < size.x; x++) {
        float error = visibleNoise(texelFetch(batchImage, origin + ivec2(x, y), 0), count, encodeRadiance, exposure);
        sumSquares += error * error;
        peak = max(peak, error);
      }
    }
    float rms = sqrt(sumSquares / float(size.x * size.y));
    // Broad grain gets a full vote. A strong isolated sparkle can still keep a tile active.
    gl_FragColor = vec4(max(rms, peak * ${PEAK_NOISE_WEIGHT}), rms, peak, 1.);
  }
`;
