// A weak, broad neutral highlight over the diffuse surface.
export const softHighlight = `
  float softHighlight(float shine, vec3 normal, vec3 light, vec3 viewer) {
    if (shine <= 0.) return 0.;
    vec3 halfDirection = light + viewer;
    float cosine = dot(normal, halfDirection) * inversesqrt(max(dot(halfDirection, halfDirection), .001));
    return .25 * shine * pow(max(cosine, 0.), 18.);
  }
`;
