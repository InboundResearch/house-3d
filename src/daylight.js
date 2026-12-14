import { LUX_PER_LIGHT_UNIT } from './lighting.js';

const radians = degrees => degrees * Math.PI / 180;
const clamp = value => Math.max(0, Math.min(1, value));
const wrapDegrees = degrees => ((degrees % 360) + 360) % 360;
const MIN_DIRECTION_DOT = Math.cos(radians(.5));
const conditionCloud = {
  sunny: 0, 'clear-night': 0, partlycloudy: .5, cloudy: 1,
  rainy: 1, pouring: 1, lightning: 1, 'lightning-rainy': 1,
  fog: 1, hail: 1, snowy: .95, 'snowy-rainy': 1, 'windy-variant': .65,
};

function diffuseFraction(clearness) {
  // Erbs et al. (1982), hourly global-to-diffuse correlation.
  if (clearness <= .22) return 1 - .09 * clearness;
  if (clearness >= .8) return .165;
  return .9511 + clearness * (-.1604 + clearness * (4.388 + clearness * (-16.638 + clearness * 12.336)));
}

function horizonBeam(direct, elevation, azimuth, sunUp, cloudTransmission, horizon) {
  const { azimuth_range: range, elevation: skyline, low_sun_optical_depth: opticalDepth } = horizon ?? {};
  if (!Array.isArray(range) || range.length !== 2 || !range.every(Number.isFinite) || !Number.isFinite(skyline)
      || wrapDegrees(azimuth - range[0]) > wrapDegrees(range[1] - range[0])) return direct;
  const visible = clamp((elevation - skyline) / .5);
  if (visible === 0) return 0;
  if (elevation >= 7 || !Number.isFinite(opticalDepth) || opticalDepth <= 0) return direct * visible;

  // Kasten–Young air mass stays finite at the horizon. Estimate the beam
  // directly there and blend back to the daytime model between 2° and 7°.
  const airMass = 1 / (sunUp + .50572 * (elevation + 6.07995) ** -1.6364);
  const lowBeam = 1361 * Math.exp(-opticalDepth * airMass) * cloudTransmission;
  const blend = clamp((elevation - 2) / 5);
  const weight = blend * blend * (3 - 2 * blend);
  return (lowBeam * (1 - weight) + direct * weight) * visible;
}

export function daylightState(sun, weather, northAzimuth = 0, renderEV = 0, sunRenderEV = renderEV, horizon) {
  const elevation = sun?.attributes?.elevation;
  const azimuth = sun?.attributes?.azimuth;
  const hasSun = Number.isFinite(elevation) && Number.isFinite(azimuth);
  const altitude = radians(hasSun ? elevation : -18);
  // Home Assistant azimuth turns clockwise from north. Model plan Y is renderer Z.
  const heading = radians((hasSun ? azimuth : 0) + northAzimuth);
  const direction = [
    Math.cos(altitude) * Math.cos(heading), Math.sin(altitude),
    Math.cos(altitude) * Math.sin(heading),
  ];
  const coverage = weather?.attributes?.cloud_coverage;
  const cloud = Number.isFinite(coverage) ? clamp(coverage / 100) : conditionCloud[weather?.state] ?? .5;
  const sunUp = Math.max(0, direction[1]);
  // Haurwitz clear-sky global horizontal irradiance, then Kasten–Czeplak cloud attenuation.
  const clearHorizontal = sunUp > 0 ? 1098 * sunUp * Math.exp(-.059 / sunUp) : 0;
  const cloudTransmission = 1 - .75 * cloud ** 3.4;
  const globalHorizontal = clearHorizontal * cloudTransmission;
  const extraterrestrialHorizontal = 1361 * Math.max(.065, sunUp);
  const clearness = clamp(globalHorizontal / extraterrestrialHorizontal);
  const beamRamp = hasSun ? clamp(elevation / 5) : 0;
  const cloudBeam = clamp((1 - cloud) / .15);
  const beamFraction = (1 - diffuseFraction(clearness)) * cloudBeam * beamRamp;
  const directHorizontal = hasSun ? globalHorizontal * beamFraction : 0;

  // Approximate photopic efficacies in lm/W, within the ranges reported by Littlefair.
  const directNormal = sunUp > 0 ? horizonBeam(directHorizontal / sunUp, elevation, azimuth, sunUp,
    cloudTransmission * cloudBeam, horizon) : 0;
  const sunLux = directNormal * (70 + 35 * Math.sqrt(sunUp));
  const twilightLux = hasSun ? 250 * clamp((elevation + 9) / 9) ** 3 * (1 - clamp(elevation / 6)) : 0;
  const skyLux = (globalHorizontal - directHorizontal) * (130 - 20 * cloud) + twilightLux * cloudTransmission;
  // Apply rendering gains independently of the outdoor illuminance estimates.
  const skyGain = Number.isFinite(renderEV) ? 2 ** renderEV : 1;
  const sunGain = Number.isFinite(sunRenderEV) ? 2 ** sunRenderEV : skyGain;
  const sunPower = sunGain * sunLux / LUX_PER_LIGHT_UNIT;
  const skyPower = skyGain * skyLux / LUX_PER_LIGHT_UNIT;

  // Use the clear-sky beam/diffuse mix so equal-time weather previews share Auto exposure.
  const clearBeamFraction = (1 - diffuseFraction(clamp(clearHorizontal / extraterrestrialHorizontal))) * beamRamp;
  const referenceGain = skyGain + clearBeamFraction * (sunGain - skyGain);
  const referencePower = (100 * clearHorizontal * referenceGain + twilightLux * skyGain) / LUX_PER_LIGHT_UNIT;
  const autoExposure = -Math.round(2 * Math.log2(Math.max(1, referencePower / 40))) / 2 || 0;
  return { direction, sunPower, skyPower, sunLux, skyLux, autoExposure, cloud, elevation: hasSun ? elevation : null };
}

export function daylightChanged(previous, next) {
  if (!previous || previous.autoExposure !== next.autoExposure) return true;
  if ((previous.sunPower === 0) !== (next.sunPower === 0)
      || (previous.skyPower === 0) !== (next.skyPower === 0)) return true;
  if (['sunPower', 'skyPower'].some(key =>
    Math.abs(previous[key] - next[key]) >= Math.max(.025, .02 * previous[key]))) return true;
  if (next.skyPower > 0 && Math.abs(previous.cloud - next.cloud) >= .01) return true;
  return next.sunPower > 0 && next.direction.reduce((dot, value, axis) =>
    dot + value * previous.direction[axis], 0) < MIN_DIRECTION_DOT;
}
