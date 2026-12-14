// Model identity stays independent of any future Home Assistant entity mapping.
export function defaultBindings(scene, title = 'My house') {
  const levels = [...scene.levels].sort((a, b) => Number(a.elevation) - Number(b.elevation));
  const populated = level => [...scene.rooms, ...scene.walls, ...scene.furniture]
    .some(item => item.level === level.id);
  return {
    title,
    default_level: levels.find(populated)?.id,
    require_modeled_lights: true,
    daylight: {
      sun_entity: 'sun.preview', weather_entity: 'weather.preview', north_azimuth: 0,
      render_ev: -7, sun_render_ev: -9,
    },
    lights: scene.lights.map(light => ({
      entity_id: `model.${light.id}`, model_light_id: light.id,
      label: light.name || 'Modeled light',
    })),
  };
}
