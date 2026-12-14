import { MAX_LIGHTING_SAMPLES } from './sampling.js';

export const SAMPLE_HEATMAP_DEFAULT_EXPONENT = 12;
export const SAMPLE_HEATMAP_MIN_SAMPLES = 24;
export const SAMPLE_HEATMAP_MIN_EXPONENT = Math.ceil(Math.log2(SAMPLE_HEATMAP_MIN_SAMPLES));
export const SAMPLE_HEATMAP_MAX_EXPONENT = Math.log2(MAX_LIGHTING_SAMPLES);

const colors = [[36, 90, 235], [25, 195, 184], [255, 218, 45], [240, 30, 43]];
export const sampleHeatmapGradient = `linear-gradient(to right, ${colors.map(rgb => `rgb(${rgb.join(',')})`).join(', ')})`;

const [blue, teal, yellow, red] = colors.map(rgb => `vec3(${rgb.map(channel => `${channel}.`).join(', ')}) / 255.`);
export const sampleHeatmapGLSL = /* glsl */ `
  vec3 sampleHeatColor(float count, float redExponent) {
    const float blueExponent = log2(${SAMPLE_HEATMAP_MIN_SAMPLES}.);
    float band = 3. * clamp((log2(max(1., count)) - blueExponent) / (redExponent - blueExponent), 0., 1.);
    if (band < 1.) return mix(${blue}, ${teal}, band);
    if (band < 2.) return mix(${teal}, ${yellow}, band - 1.);
    return mix(${yellow}, ${red}, band - 2.);
  }
`;
