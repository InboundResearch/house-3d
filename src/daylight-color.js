// The shader works in linear RGB. Keep the photopic scale stable as daylight
// color changes and normalize the sky's cosine-weighted horizontal integral.
export const daylightColor = /* glsl */ `
  const vec3 luma = vec3(.2126, .7152, .0722);

  vec3 daylightSunColor(float elevation) {
    // Elevation is the vertical component of the sun direction. Keep
    // blue strongly attenuated near the horizon, then fade to neutral sun.
    const vec3 horizon = vec3(1., .28, .035);
    const vec3 golden = vec3(1., .69, .26);
    vec3 lowSun = mix(horizon, golden, smoothstep(0., .174, elevation));
    vec3 tint = mix(lowSun, vec3(1.), smoothstep(.174, .643, elevation));
    return tint / dot(tint, luma);
  }

  vec3 daylightSkyColor(float height, float cloud) {
    const vec3 horizon = vec3(.92, .95, 1.);
    const vec3 zenith = vec3(.70, .81, 1.);
    const vec3 greySky = vec3(.91, .94, .98);
    // On a horizontal surface the cosine-weighted mean of sqrt(y) is .8,
    // and the mean of y is 2/3.
    vec3 clearSky = mix(horizon, zenith, sqrt(height)) / dot(mix(horizon, zenith, .8), luma);
    vec3 overcast = greySky * (.65 + .35 * height) / ((.65 + .35 * 2. / 3.) * dot(greySky, luma));
    return mix(clearSky, overcast, cloud);
  }
`;

export const skyBackground = /* glsl */ `
  vec3 skyBackground(float imageY, float rayY, float skyPower, float cloud) {
    vec3 gradient = mix(vec3(.012, .019, .030), vec3(.028, .042, .062), imageY);
    return gradient + .14 * skyPower * daylightSkyColor(max(0., -rayY), cloud);
  }
`;
