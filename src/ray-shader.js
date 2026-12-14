import { daylightColor, skyBackground } from './daylight-color.js';
import { photonLookup } from './photon-lookup.js';
import { BVHShaderGLSL } from 'three-mesh-bvh';
import { softHighlight } from './surface-shading.js';
import { TILE_SIZE } from './sampling.js';
import { splitLuminance, encodeSplitLuminance } from './visible-noise.js';
import { BULB_RADIUS } from './lighting.js';
import { MAX_LIVE_SHADES, SHADE_TAG } from './shade-position.js';
import { skylightSampling } from './skylight-sampling.js';
import { cameraSampling } from './camera-hierarchy.js';

export const rayFragment = `
    precision highp isampler2D;
    precision highp usampler2D;
    ${BVHShaderGLSL.common_functions}
    ${BVHShaderGLSL.bvh_struct_definitions}
    ${BVHShaderGLSL.bvh_ray_functions}
    uniform BVH bvh;
    uniform sampler2D colorAttribute, uvLayerAttribute, photonSurfaceAttribute, previousFrame;
    #ifdef RAY_BOUNCE_FRAME
    uniform highp sampler2D directFrame;
    #endif
    uniform highp sampler2DArray diffuseTextures;
    uniform mat4 cameraWorldMatrix, invProjectionMatrix;
    uniform vec3 sunDirection;
    uniform sampler2D lightData;
    uniform float sunPower, skyPower, cloud, exposure;
    uniform vec2 renderSize;
    uniform sampler2D sampleSequence;
    uniform highp usampler2D jobTexture;
    uniform int lightCount, jobCount;
    uniform bool tiled, adaptiveSampling, inheritCameraSamples;
    uniform int cameraStride, cameraSeedStride;
    uniform uint visibleReceiverMax, doorPoseBits;
    uniform float shadeBottoms[${MAX_LIVE_SHADES}];
    uniform bool modelView, encodeRadiance, usePhotonCache, useCachedSkylight, radianceReference, classifyRooms, showCeilingUndersides;
    uniform sampler2D roomMap;
    uniform vec4 roomBounds;
    uniform vec2 roomHeights;
    layout(location = 1) out highp vec4 referencePhotons;
    varying vec2 vUv;

    ${softHighlight}

    const float EPSILON = .002;
    struct Hit {
      vec3 point;
      vec3 normal;
      vec3 shadingNormal;
      vec3 albedo;
      float shine;
      uint receiver;
    };

    bool includesSurface(float tag, bool cameraRay, float originY, float directionY, float distance) {
      if (tag >= ${SHADE_TAG}.) return originY + directionY * distance >= shadeBottoms[int(tag) - ${SHADE_TAG}];
      if (tag < 1.5) return !cameraRay || tag <= .5 || (showCeilingUndersides && directionY > 0.);
      uint pose = uint(tag) - 2u;
      uint open = (doorPoseBits >> (pose >> 2u)) & 1u;
      return open == (pose & 1u) && (!cameraRay || (pose & 2u) == 0u);
    }

    // Boolean shadow rays can prune anything beyond the lamp and return on
    // the first blocker. Node layout and intersection helpers are from three-mesh-bvh (MIT).
    bool shadowHit(sampler2D positions, usampler2D indices, sampler2D bounds, usampler2D nodes,
                   vec3 origin, vec3 direction, float limit, float skipFixture, float skipFrom) {
      #ifdef RAY_NO_SHADOWS
      return false;
      #else
      #ifdef RAY_THREADED_BVH
      uint next = 0u;
      do {
        uint node = next;
        next = uint(texelFetch1D(bounds, node * 2u).w);
      #else
      uint stack[BVH_STACK_DEPTH];
      stack[0] = 0u;
      int next = 1;
      while (next > 0 && next < BVH_STACK_DEPTH) {
        uint node = stack[--next];
      #endif
        float distance;
        if (!intersectsBVHNodeBounds(origin, direction, bounds, node, distance) || distance >= limit) continue;
        uvec2 info = uTexelFetch1D(nodes, node).xy;
        if ((info.x & 0xffff0000u) != 0u) {
          uint end = info.y + (info.x & 0xffffu);
          for (uint i = info.y; i < end; i++) {
            uvec3 face = uTexelFetch1D(indices, i).xyz;
            vec3 a = texelFetch1D(positions, face.x).xyz;
            vec3 b = texelFetch1D(positions, face.y).xyz;
            vec3 c = texelFetch1D(positions, face.z).xyz;
            vec3 bary, normal;
            float side;
            if (intersectsTriangle(origin, direction, a, b, c, bary, normal, distance, side)
                && distance < limit) {
              float tag = texelFetch1D(uvLayerAttribute, face.x).w;
              if (!includesSurface(tag, false, origin.y, direction.y, distance) || (tag == skipFixture && skipFixture < 0. && distance >= skipFrom)) continue;
              return true;
            }
          }
        } else {
          #ifdef RAY_THREADED_BVH
          next = node + 1u;
          #else
          uint left = node + 1u, right = node + info.y;
          bool forward = direction[info.x & 0xffffu] >= 0.;
          stack[next++] = forward ? right : left;
          stack[next++] = forward ? left : right;
          #endif
        }
      #ifdef RAY_THREADED_BVH
      } while (next != 0u);
      #else
      }
      #endif
      return false;
      #endif
    }

    bool blocked(vec3 origin, vec3 direction, float limit) {
      return limit > EPSILON && shadowHit(bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,
                                         origin, direction, limit, 0., limit);
    }

    // Eye rays skip hidden floors. Every ray skips the inactive door poses.
    bool firstVisibleHit(vec3 origin, vec3 direction, bool cameraRay, out uvec4 face,
                         out vec3 normal, out vec3 bary, out float distance) {
      bool found = false;
      distance = INFINITY;
      #ifdef RAY_THREADED_BVH
      uint next = 0u;
      do {
        uint node = next;
        next = uint(texelFetch1D(bvh.bvhBounds, node * 2u).w);
      #else
      uint stack[BVH_STACK_DEPTH];
      stack[0] = 0u;
      int next = 1;
      while (next > 0 && next < BVH_STACK_DEPTH) {
        uint node = stack[--next];
      #endif
        float candidate;
        if (!intersectsBVHNodeBounds(origin, direction, bvh.bvhBounds, node, candidate)
            || candidate >= distance) continue;
        uvec2 info = uTexelFetch1D(bvh.bvhContents, node).xy;
        if ((info.x & 0xffff0000u) != 0u) {
          uint end = info.y + (info.x & 0xffffu);
          for (uint i = info.y; i < end; i++) {
            uvec3 indices = uTexelFetch1D(bvh.index, i).xyz;
            vec3 a = texelFetch1D(bvh.position, indices.x).xyz;
            vec3 b = texelFetch1D(bvh.position, indices.y).xyz;
            vec3 c = texelFetch1D(bvh.position, indices.z).xyz;
            vec3 nextBary, nextNormal;
            float side;
            if (intersectsTriangle(origin, direction, a, b, c, nextBary, nextNormal, candidate, side)
                && candidate < distance) {
              if (!includesSurface(texelFetch1D(uvLayerAttribute, indices.x).w,
                    cameraRay, origin.y, direction.y, candidate)
                  || (cameraRay
                    && uint(texelFetch1D(photonSurfaceAttribute, indices.x).r) > visibleReceiverMax)) continue;
              found = true;
              face = uvec4(indices, i);
              normal = nextNormal;
              bary = nextBary;
              distance = candidate;
            }
          }
        } else {
          #ifdef RAY_THREADED_BVH
          next = node + 1u;
          #else
          uint left = node + 1u, right = node + info.y;
          bool forward = direction[info.x & 0xffffu] >= 0.;
          stack[next++] = forward ? right : left;
          stack[next++] = forward ? left : right;
          #endif
        }
      #ifdef RAY_THREADED_BVH
      } while (next != 0u);
      #else
      }
      #endif
      return found;
    }

    bool traceSurface(vec3 origin, vec3 direction, bool cameraRay, out Hit hit) {
      uvec4 face;
      vec3 normal, bary;
      float distance;
      bool found = firstVisibleHit(origin, direction, cameraRay, face, normal, bary, distance);
      if (!found) return false;
      vec4 surface = textureSampleBarycoord(uvLayerAttribute, bary, face.xyz);
      hit.point = origin + direction * distance;
      hit.normal = normal;
      vec4 finish = textureSampleBarycoord(colorAttribute, bary, face.xyz);
      hit.albedo = finish.rgb;
      hit.shine = finish.a;
      hit.shadingNormal = normal;
      bool posed = surface.w >= 2. && surface.w < ${SHADE_TAG}.;
      if (posed && fract(surface.w) > .1) {
        hit.shine = floor(finish.a) / 255.;
        vec3 smoothed = normalize(fract(vec3(surface.zw, finish.a)) - .25);
        hit.shadingNormal = dot(smoothed, normal) < 0. ? -smoothed : smoothed;
      }
      hit.receiver = cameraRay && !radianceReference ? 0u : uint(texelFetch1D(photonSurfaceAttribute, face.x).r);
      if (surface.z > .5) {
        vec3 coordinates = vec3(surface.xy, round(surface.z) - 1.);
        // Secondary rays diverge per pixel, so screen derivatives do not
        // describe their footprints. A fixed mip keeps bounced color stable.
        hit.albedo *= cameraRay ? texture(diffuseTextures, coordinates).rgb
          : textureLod(diffuseTextures, coordinates, 4.).rgb;
      }
      return true;
    }

    uint rng;
    float random01() {
      rng = rng * 1664525u + 1013904223u;
      uint word = ((rng >> ((rng >> 28u) + 4u)) ^ rng) * 277803737u;
      return float((word >> 22u) ^ word) / 4294967296.;
    }

    vec3 aroundAxis(vec3 normal, float phi, float sine, float cosine) {
      vec3 axis = abs(normal.y) > .9 ? vec3(1., 0., 0.) : vec3(0., 1., 0.);
      vec3 tangent = normalize(cross(axis, normal));
      return tangent * (sine * cos(phi)) + cross(normal, tangent) * (sine * sin(phi)) + normal * cosine;
    }

    vec3 hemisphere(vec3 normal, vec2 point) {
      return aroundAxis(normal, 6.2831853 * point.x, sqrt(point.y), sqrt(1. - point.y));
    }

    ${daylightColor}
    ${skyBackground}

    vec3 skyRadiance(vec3 direction) {
      // A dim ground contribution approximates the exterior below the model.
      return skyPower * (direction.y >= 0. ? daylightSkyColor(direction.y, cloud) : vec3(.12, .13, .13));
    }

    vec3 directSun(Hit hit) {
      vec3 origin = hit.point + hit.normal * EPSILON;
      float sunCosine = dot(hit.normal, sunDirection);
      if (sunPower > 0. && sunCosine > 0. && !blocked(origin, sunDirection, 1000.)) {
        return daylightSunColor(sunDirection.y) * sunPower * max(0., dot(hit.shadingNormal, sunDirection));
      }
      return vec3(0.);
    }

    vec3 areaLight(Hit hit, vec3 viewer, vec2 sequence) {
      vec3 origin = hit.point + hit.normal * EPSILON;
      vec3 light = vec3(0.);
      const float radiusSquared = ${BULB_RADIUS * BULB_RADIUS};
      for (int i = 0; i < lightCount; i++) {
        vec4 placement = texelFetch(lightData, ivec2(0, i), 0);
        vec3 offset = placement.xyz - origin;
        float distanceSquared = dot(offset, offset);
        if (distanceSquared <= radiusSquared) continue;
        float distance = sqrt(distanceSquared);
        vec3 axis = offset / distance;
        float size = radiusSquared / distanceSquared;
        float cosMax = sqrt(1. - size);
        // The light texture is compacted when fixtures switch off. Use the bulb's
        // position to keep the shadow samples paired across lighting changes.
        vec2 phase = vec2(dot(placement.xyz, vec3(.618, .337, .754)),
                          dot(placement.xyz, vec3(.438, .754, .271)));
        vec2 point = fract(sequence + phase);
        // Uniform solid angle over the bulb's visible spherical cap.
        float delta = point.y * size / (1. + cosMax);
        float sine = sqrt(delta * (2. - delta));
        float cosAngle = 1. - delta;
        vec3 direction = aroundAxis(axis, 6.2831853 * point.x, sine, cosAngle);
        if (dot(hit.normal, direction) <= 0.) continue;
        float cosine = max(0., dot(hit.shadingNormal, direction));
        float centerDistance = distance * cosAngle;
        float lateralSquared = distanceSquared * sine * sine;
        float nearBulb = centerDistance - sqrt(max(0., radiusSquared - lateralSquared));
        float clearance = placement.w;
        float skipFrom = centerDistance - sqrt(max(0., clearance * clearance - lateralSquared));
        vec4 emission = texelFetch(lightData, ivec2(1, i), 0);
        if (!shadowHit(bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents, origin, direction,
                       nearBulb - EPSILON, emission.w, skipFrom)) {
          // Sphere solid angle divided by its projected area, normalized to
          // the same far-field power as the point light.
          vec3 response = hit.albedo + softHighlight(hit.shine, hit.shadingNormal, direction, viewer);
          light += response * emission.rgb * cosine * (2. / (distanceSquared * (1. + cosMax)));
        }
      }
      return light;
    }

    ${photonLookup}

    vec4 photonLight(Hit hit) {
      return cachedIrradiance(hit.point, hit.normal, hit.receiver);
    }

    vec3 bakedSkyRadiance(float irradiance) {
      return irradiance * skyPower * daylightSkyColor(.5, cloud);
    }

    vec3 visibleSky(vec3 origin, vec3 direction) {
      if (skyPower <= 0. || blocked(origin, direction, 1000.)) return vec3(0.);
      return skyRadiance(direction);
    }

    ${skylightSampling}

    vec3 gatherPhotonLight(Hit primary, vec4 lighting, vec2 finalSkySample, int sampleIndex) {
      vec3 origin = primary.point + primary.normal * EPSILON;
      float throughput = 1.;
      vec3 direction;
      #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
        // Spend the early passes on likely sky paths and return to cosine
        // sampling as the image settles. Each sample uses its own mixture PDF.
        float guideStrength = 1. - smoothstep(16., 48., float(sampleIndex));
        if (skyPower > 0. && guideStrength > 0.) {
          direction = sampleSkylightDirection(origin, primary.normal, lighting.xy, lighting.w, .55 * guideStrength, throughput);
          if (throughput == 0.) return vec3(0.);
        } else direction = hemisphere(primary.normal, lighting.xy);
      #else
        direction = hemisphere(primary.normal, lighting.xy);
      #endif
      Hit bounce;
      if (!traceSurface(origin, direction, false, bounce)) {
        return throughput * skyRadiance(direction);
      }

      vec3 incoming = directSun(bounce);
      vec4 cached = vec4(0.);
      if (usePhotonCache && (lightCount > 0 || useCachedSkylight)) cached = photonLight(bounce);
      if (lightCount > 0) incoming += cached.rgb;
      if (useCachedSkylight && cached.a > 0.) {
        incoming += bakedSkyRadiance(cached.a);
      } else if (skyPower > 0.) {
        vec2 skyPoint = fract(finalSkySample + vec2(random01(), random01()));
        vec3 bounceOrigin = bounce.point + bounce.normal * EPSILON;
        #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
          if (guideStrength > 0.) {
            float weight;
            vec3 skyRay = sampleSkylightDirection(bounceOrigin, bounce.normal, skyPoint, lighting.z, .60 * guideStrength, weight);
            if (weight > 0.) incoming += weight * visibleSky(bounceOrigin, skyRay);
          } else incoming += visibleSky(bounceOrigin, hemisphere(bounce.normal, skyPoint));
        #else
          incoming += visibleSky(bounceOrigin, hemisphere(bounce.normal, skyPoint));
        #endif
      }
      return throughput * bounce.albedo * incoming;
    }

    float referenceRoom(vec3 point) {
      if (point.y < roomHeights.x || point.y > roomHeights.y) return 0.;
      ivec2 cell = ivec2(floor((point.xz - roomBounds.xy) * roomBounds.zw));
      if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, textureSize(roomMap, 0)))) return 0.;
      return round(texelFetch(roomMap, cell, 0).r * 255.);
    }

    vec3 sceneColor(vec3 origin, vec3 direction, vec4 lighting, vec2 finalSkySample, int sampleIndex, float imageY,
        out float depth, out vec4 photons) {
      Hit primary;
      depth = 0.;
      photons = vec4(0.);
      #ifdef RAY_BOUNCE_FRAME
      vec3 direct = texelFetch(directFrame, ivec2(gl_FragCoord.xy), 0).rgb;
      if (!traceSurface(origin, direction, true, primary)) return direct;
      #else
      if (!traceSurface(origin, direction, true, primary)) return skyBackground(imageY, direction.y, skyPower, cloud);
      #endif
      if (radianceReference) {
        depth = length(primary.point - origin);
        if (classifyRooms) photons.a = referenceRoom(primary.point);
      }
      if (modelView) {
        return primary.albedo * (.62 + .38 * max(0., dot(primary.shadingNormal, normalize(vec3(-.5, 1., .6)))));
      }
      // Keep dark surfaces faintly legible without adding ambient energy to the bounce.
      vec3 ambient = primary.albedo * .012;
      if (skyPower <= 0. && sunPower <= 0. && lightCount == 0) return ambient;
      #ifndef RAY_BOUNCE_FRAME
      float sunHighlight = softHighlight(primary.shine, primary.shadingNormal, sunDirection, -direction);
      vec3 direct = ambient + (primary.albedo + sunHighlight) * directSun(primary)
        + areaLight(primary, -direction, lighting.zw);
      #endif
      if (radianceReference) {
        // Use the photon cache to estimate influence on visible receivers.
        // The direct-light seed remains independent of this coarse estimate.
        if (usePhotonCache && (lightCount > 0 || useCachedSkylight)) {
          vec4 cached = photonLight(primary);
          photons.rgb = primary.albedo * (cached.rgb + (useCachedSkylight ? bakedSkyRadiance(cached.a) : vec3(0.)));
        }
        return direct;
      }
      #ifdef RAY_NO_BOUNCE
        return direct;
      #else
        return direct + primary.albedo * gatherPhotonLight(primary, lighting, finalSkySample, sampleIndex);
      #endif
    }

    ${splitLuminance}
    ${encodeSplitLuminance}
    ${cameraSampling}

    void main() {
      ivec2 pixel = ivec2(gl_FragCoord.xy);
      int sampleIndex = 0;
      vec2 imageUv = vUv;
      if (tiled) {
        ivec2 slot = pixel / ${TILE_SIZE};
        if (slot.x + slot.y * textureSize(jobTexture, 0).x >= jobCount) discard;
        uvec4 job = texelFetch(jobTexture, slot, 0);
        pixel = ivec2(job.xy) * ${TILE_SIZE} + pixel % ${TILE_SIZE};
        if (any(greaterThanEqual(pixel, ivec2(renderSize)))) discard;
        sampleIndex = int(job.z);
        imageUv = (vec2(pixel) + .5) / renderSize;
        if (sampleIndex == 0 && cameraSeedStride > 0) {
          ivec2 cell = pixel / cameraSeedStride;
          if (pixel == cameraDescendant(cell, ivec2(renderSize), cameraSeedStride)) {
            #ifdef RAY_DIRECT_FRAME
            gl_FragColor = vec4(0.);
            #else
            gl_FragColor = texelFetch(roomMap, cell, 0);
            #endif
            return;
          }
        }
      }
      #ifndef RAY_DIRECT_FRAME
      else if (cameraStride > 0) {
        ivec2 size = ivec2(renderSize);
        if (inheritCameraSamples && pixel == cameraChild(pixel / 2, (size + cameraStride - 1) / cameraStride, cameraStride)) {
          gl_FragColor = texelFetch(previousFrame, pixel / 2, 0);
          return;
        }
        // Descend to the actual final pixel. Each promotion keeps the same ray in
        // the one child that contains it and traces the remaining child cells.
        pixel = cameraDescendant(pixel, size, cameraStride);
        imageUv = (vec2(pixel) + .5) / renderSize;
      }
      #endif

      vec4 previous = vec4(0.);
      if (sampleIndex > 0) previous = texelFetch(previousFrame, pixel, 0);
      int sequenceColumns = textureSize(sampleSequence, 0).x / 2;
      ivec2 coordinate = ivec2(2 * (sampleIndex % sequenceColumns), sampleIndex / sequenceColumns);
      vec4 first = texelFetch(sampleSequence, coordinate, 0);
      vec4 second = texelFetch(sampleSequence, coordinate + ivec2(1, 0), 0);
      vec2 pixelOffset = tiled || cameraStride > 0 ? first.xy / renderSize : vec2(0.);
      vec4 lightingSample = vec4(first.zw, second.xy);

      // Use the image pixel so its lighting sequence stays fixed across batches.
      uint pixelSeed = uint(pixel.x) * 1237u + uint(pixel.y) * 31337u;
      rng = pixelSeed;
      vec4 phase;
      for (int i = 0; i < 4; i++) phase[i] = random01();
      vec3 origin, direction;
      ndcToCameraRay(2. * (imageUv + pixelOffset) - 1., cameraWorldMatrix, invProjectionMatrix, origin, direction);
      float depth;
      vec4 photons;
      vec3 radiance = sceneColor(origin, direction, fract(lightingSample + phase), second.zw, sampleIndex, imageUv.y, depth, photons);
      #ifdef RAY_DIRECT_FRAME
      gl_FragColor = vec4(radiance, 1.);
      #else
      if (radianceReference) {
        gl_FragColor = vec4(radiance, depth);
        referencePhotons = photons;
        return;
      }
      if (encodeRadiance && !modelView) {
        radiance *= exposure;
        radiance /= vec3(1.) + radiance;
      }
      float weight = 1. / (float(sampleIndex) + 1.);
      vec3 mapped = mix(previous.rgb, radiance, weight);
      float split = 0.;
      if (adaptiveSampling || cameraStride > 0) {
        float previousSplit = sampleIndex > 0 ? decodeSplitLuminance(previous.a, encodeRadiance) : 0.;
        split = mix(previousSplit, splitSign(uint(sampleIndex)) * noiseLuminance(radiance), weight);
      }
      if (encodeRadiance) {
        // Stochastic rounding lets sub-byte changes in the running average
        // accumulate on devices without floating-point color buffers.
        rng = pixelSeed + uint(sampleIndex) * 721169u;
        float dither = random01();
        mapped = floor(clamp(mapped, 0., 1.) * 255. + dither) / 255.;
        split = encodeSplitByte(split, random01());
      } else if (sampleIndex >= 1024) {
        // A late sample can move the running mean by less than half a
        // Float16 step. Construct exact powers of two so writing the rounded
        // value to a half-float texture cannot introduce another rounding step.
        vec4 result = vec4(mapped, split);
        uvec4 exponent = (floatBitsToUint(abs(result)) >> 23u) & 255u;
        // Float16 spacing is 2^(exponent - 10), with a floor at 2^-24 for subnormals.
        const uint floatBias = 127u;
        uvec4 stepExponent = max(exponent, uvec4(floatBias - 14u)) - 10u;
        vec4 stepSize = uintBitsToFloat(stepExponent << 23u);
        vec4 inverseStep = uintBitsToFloat((2u * floatBias - stepExponent) << 23u);
        rng = pixelSeed + uint(sampleIndex) * 721169u;
        vec4 dither;
        for (int i = 0; i < 4; i++) dither[i] = min(random01(), .99999994);
        vec4 lattice = result * inverseStep;
        result = (floor(lattice) + step(vec4(1.) - fract(lattice), dither)) * stepSize;
        mapped = result.rgb;
        split = result.a;
      }
      gl_FragColor = vec4(mapped, split);
      #endif
    }
  `;
