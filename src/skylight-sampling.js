export const skylightSampling = /* glsl */ `
  #if defined(RAY_GUIDED_SKY) && !defined(RAY_NO_BOUNCE)
  uniform highp sampler2D skyGuide;
  uniform vec2 skyGuideGrid;
  uniform vec4 skyGuideBounds;
  uniform float skyGuideTop;

  vec3 sampleSkylightDirection(vec3 origin, vec3 normal, vec2 point, float selector,
                               float guideShare, out float throughput) {
    vec3 ray = hemisphere(normal, point);
    throughput = 1.;
    if (skyGuideGrid.x == 0. || origin.y < skyGuideBounds.w - .01 || origin.y > skyGuideTop + .01) {
      return ray;
    }
    ivec2 cell = ivec2(floor((origin.xz - skyGuideBounds.xy) * skyGuideBounds.z));
    if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(skyGuideGrid)))) {
      return ray;
    }
    ivec4 candidates = ivec4(texelFetch(skyGuide, cell, 0));
    vec4 weights = vec4(0.);
    vec4 centers[4], shapes[4];
    for (int i = 0; i < 4; i++) {
      if (candidates[i] == 0) break;
      int row = int(skyGuideGrid.y) + candidates[i] - 1;
      centers[i] = texelFetch(skyGuide, ivec2(0, row), 0);
      shapes[i] = texelFetch(skyGuide, ivec2(1, row), 0);
      vec3 offset = centers[i].xyz - origin;
      float distanceSquared = max(.01, dot(offset, offset));
      vec3 aim = offset * inversesqrt(distanceSquared);
      vec2 across = vec2(-shapes[i].y, shapes[i].x);
      float area = 4. * centers[i].w * shapes[i].z;
      weights[i] = area * abs(dot(across, aim.xz)) * max(0., dot(normal, aim)) / distanceSquared;
    }
    float total = dot(weights, vec4(1.));
    if (total <= 0.) return ray;

    // Use one visibility ray for the full mixture. Retain cosine sampling for
    // openings outside the guide, including stairwells and open doorways.
    if (selector < guideShare) {
      float remaining = selector / guideShare * total;
      for (int i = 0; i < 4; i++) {
        if (remaining < weights[i]) {
          vec2 uv = 2. * point - 1.;
          vec3 horizontal = vec3(shapes[i].x, 0., shapes[i].y);
          vec3 offset = centers[i].xyz - origin + horizontal * (uv.x * centers[i].w);
          offset.y += uv.y * shapes[i].z;
          ray = normalize(offset);
          break;
        }
        remaining -= weights[i];
      }
    }
    float cosinePdf = max(0., dot(normal, ray)) / 3.14159265;
    if (cosinePdf <= 0.) {
      throughput = 0.;
      return ray;
    }
    float portalPdf = 0.;
    for (int i = 0; i < 4; i++) {
      if (weights[i] <= 0.) continue;
      vec2 across = vec2(-shapes[i].y, shapes[i].x);
      float rayCosine = dot(across, ray.xz);
      if (abs(rayCosine) < .000001) continue;
      vec3 offset = centers[i].xyz - origin;
      float distance = dot(across, offset.xz) / rayCosine;
      vec3 at = distance * ray - offset;
      if (distance > 0. && abs(at.y) <= shapes[i].z && abs(dot(at.xz, shapes[i].xy)) <= centers[i].w) {
        float area = 4. * centers[i].w * shapes[i].z;
        portalPdf += (weights[i] / total) * distance * distance / (area * abs(rayCosine));
      }
    }
    throughput = cosinePdf / mix(cosinePdf, portalPdf, guideShare);
    return ray;
  }
  #endif
`;
