// Alpha stores (sumA - sumB) / count. For equal halves that is half the
// difference of their luminance means. RGB keeps the full radiance average.
export const splitLuminance = `
  float noiseLuminance(vec3 color) {
    return dot(color, vec3(.2126, .7152, .0722));
  }

  float splitSign(uint index) {
    // Split the Halton sequence by bit parity. Simple odd/even assignment
    // would put each half on a different side of the pixel along base 2.
    index ^= index >> 8u;
    index ^= index >> 4u;
    index ^= index >> 2u;
    index ^= index >> 1u;
    return (index & 1u) == 0u ? 1. : -1.;
  }

  float decodeSplitLuminance(float stored, bool byteEncoded) {
    if (!byteEncoded) return stored;
    float level = (floor(stored * 255. + .5) - 128.) / 127.;
    return level * abs(level);
  }
`;

export const encodeSplitLuminance = `
  float encodeSplitByte(float value, float dither) {
    float magnitude = clamp(abs(value), 0., 1.);
    float level = floor(127. * sqrt(magnitude));
    float lo = level / 127.;
    float hi = min(1., (level + 1.) / 127.);
    // Round in linear space while storing more precision near zero.
    float chance = (magnitude - lo * lo) / max(hi * hi - lo * lo, .000001);
    return (128. + sign(value) * (level + float(dither < chance))) / 255.;
  }
`;

export const displayResponse = `
  vec3 displayResponse(vec3 result, bool toneMap, float exposure) {
    if (toneMap) {
      result *= exposure;
      result /= vec3(1.) + result;
    }
    return mix(12.92 * result, 1.055 * pow(result, vec3(1. / 2.4)) - .055,
      step(vec3(.0031308), result));
  }
`;

export const visibleNoise = `
  ${splitLuminance}
  float visibleNoise(vec4 accumulated, float count, bool byteEncoded, float exposure) {
    float center = noiseLuminance(accumulated.rgb);
    if (center <= 0.) return 0.;
    float delta = decodeSplitLuminance(accumulated.a, byteEncoded);
    float imbalance = mod(count, 2.) == 0. ? 0. : splitSign(uint(count) - 1u) / count;
    // Reconstruct the two luminance estimates. Use the mean hue for both so
    // the comparison follows the actual tone mapping without a second RGB buffer.
    vec3 colorA = accumulated.rgb * (max(0., 1. + delta / center) / (1. + imbalance));
    vec3 colorB = accumulated.rgb * (max(0., 1. - delta / center) / (1. - imbalance));
    return .5 * abs(noiseLuminance(displayResponse(colorA, !byteEncoded, exposure)) -
      noiseLuminance(displayResponse(colorB, !byteEncoded, exposure)));
  }
`;
