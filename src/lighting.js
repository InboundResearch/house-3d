import { Color, SRGBColorSpace } from 'three';
import { lightFixtureTags, lightPositions } from './geometry.js';

export const MAX_LIGHTS = 64;
export const BULB_RADIUS = .0381; // Half of a 3-inch diameter, in metres.
export const DEFAULT_HOUSING_CLEARANCE = .12;
export const FULL_MODELED_LIGHT_POWER = 10; // 100 W equivalent.
export const REFERENCE_BULB_LUMENS = 1600;
// At one metre a neutral isotropic source illuminates a facing surface by flux / 4π.
export const LUX_PER_LIGHT_UNIT = REFERENCE_BULB_LUMENS / (4 * Math.PI * FULL_MODELED_LIGHT_POWER);

export function resolveLightSources(scene, bindings, onMissingName) {
  const fixtures = new Map(scene.lights.map(light => [light.id, light]));
  const byName = new Map(), byGroup = new Map();
  for (const light of scene.lights) {
    for (const [key, index] of [[light.name, byName], [light.group, byGroup]]) {
      const name = key?.trim().toLowerCase();
      if (!name) continue;
      if (!index.has(name)) index.set(name, []);
      index.get(name).push(light);
    }
  }
  return bindings.lights.map(binding => ({
    binding,
    sources: (binding.sources ?? [binding]).flatMap(source => {
      if (source.model_light_id) {
        const fixture = fixtures.get(source.model_light_id);
        if (!fixture) throw new Error(`Missing model light: ${source.model_light_id}`);
        return [{ source, fixture }];
      }
      if (source.model_light_name) {
        const matches = byName.get(source.model_light_name.trim().toLowerCase()) ?? [];
        if (matches.length > 1) throw new Error(`Ambiguous model light name: ${source.model_light_name}`);
        if (!matches.length) onMissingName?.(binding, source);
        return matches.map(fixture => ({ source, fixture }));
      }
      if (source.model_light_group) {
        const matches = byGroup.get(source.model_light_group.trim().toLowerCase()) ?? [];
        if (new Set(matches.map(fixture => fixture.group_id)).size > 1) {
          throw new Error(`Ambiguous model light group: ${source.model_light_group}`);
        }
        if (!matches.length) onMissingName?.(binding, source);
        return matches.map(fixture => ({ source, fixture }));
      }
      if (bindings.require_modeled_lights) {
        throw new Error(`Light ${binding.entity_id} must reference a Sweet Home 3D fixture by ID, name, or group.`);
      }
      return [{ source }];
    }),
  }));
}

export function opaqueLightFixtures(scene, bindings) {
  return new Set(resolveLightSources(scene, bindings)
    .filter(({ binding }) => binding.shadow_radius === 0)
    .flatMap(({ sources }) => sources.flatMap(({ fixture }) => fixture ? [fixture.id] : [])));
}

function kelvinToRgb(kelvin) {
  const t = Math.max(1000, Math.min(40000, kelvin)) / 100;
  const red = t <= 66 ? 255 : 329.6987 * Math.pow(t - 60, -.1332048);
  const green = t <= 66 ? 99.4708 * Math.log(t) - 161.1196 : 288.1222 * Math.pow(t - 60, -.07551485);
  const blue = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177 * Math.log(t - 10) - 305.0448;
  return [red, green, blue].map(value => Math.max(0, Math.min(255, value)));
}

export function lightState(state, binding, modelTemperature) {
  const attributes = binding.always_on ? {} : state?.attributes ?? {};
  const on = binding.on_states?.includes(state?.state) ?? (state?.state === 'on');
  const brightness = binding.always_on || on
    ? Math.max(0, Math.min(1, (attributes.brightness ?? 255) / 255))
    : 0;
  // HA also publishes a derived rgb_color in color_temp mode. Honor the
  // active Kelvin setting, and use HA's RGB conversion for RGBW, HS and XY.
  const kelvin = attributes.color_temp_kelvin;
  const fixedTemperature = modelTemperature ?? binding.color_temp_kelvin;
  const rgb = fixedTemperature || (attributes.color_mode === 'color_temp' && kelvin)
    ? kelvinToRgb(fixedTemperature ?? kelvin)
    : attributes.rgb_color ?? kelvinToRgb(kelvin ?? 3200);
  const color = new Color().setRGB(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, SRGBColorSpace);
  return { color, brightness };
}

function modelPowerScale(fixture) {
  if (fixture?.power == null || fixture.power === '') return 1;
  const power = Number(fixture.power);
  return Number.isFinite(power) ? Math.max(0, Math.min(1, power)) : 1;
}

// A modeled fixture sets its own output, split among its emitter points.
// Coordinate sources share their circuit's configured power on each mounting floor.
export function resolveFloorLights(scene, bindings, levelId) {
  const levels = new Map(scene.levels.map(level => [level.id, level]));
  if (levelId != null && !levels.has(levelId)) throw new Error(`Unknown lighting floor: ${levelId}`);
  const tags = lightFixtureTags(scene);
  const floorLights = [];

  for (const { binding, sources } of resolveLightSources(scene, bindings)) {
    const positions = [];
    const emitters = [];
    const fixtureTags = [];
    const colorTemperatures = [];
    const coordinateCountByFloor = new Map();
    for (const { source, fixture } of sources) {
      const mountingFloor = fixture?.level ?? source.level;
      const level = levels.get(mountingFloor);
      if (!level) continue;
      const points = fixture ? lightPositions(fixture, level) : [source.position];
      if (!fixture) {
        coordinateCountByFloor.set(mountingFloor, (coordinateCountByFloor.get(mountingFloor) ?? 0) + points.length);
      }
      if (levelId != null && mountingFloor !== levelId && !source.visible_on?.includes(levelId)) continue;
      const ceiling = (Number(level.elevation) + Number(level.height)) / 100;
      const offset = source.offset ?? [0, 0, 0];
      const power = fixture ? FULL_MODELED_LIGHT_POWER * modelPowerScale(fixture) / points.length : undefined;
      for (const point of points) {
        const position = point.map((coordinate, axis) => coordinate + offset[axis]);
        if (source.ceiling_clearance != null) {
          position[1] = Math.min(position[1], ceiling - source.ceiling_clearance);
        }
        positions.push(position);
        fixtureTags.push(tags.get(fixture?.id) ?? 0);
        colorTemperatures.push(fixture?.color_temperature_kelvin ?? null);
        emitters.push({ mountingFloor, power });
      }
    }
    if (positions.length) {
      const powers = emitters.map(({ mountingFloor, power }) =>
        power ?? (binding.power ?? 9) / coordinateCountByFloor.get(mountingFloor));
      const light = { binding, positions, fixtureTags, powers };
      if (colorTemperatures.some(kelvin => kelvin != null)) light.colorTemperatures = colorTemperatures;
      floorLights.push(light);
    }
  }
  return floorLights;
}
