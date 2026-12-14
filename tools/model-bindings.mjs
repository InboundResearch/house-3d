// Ignore explicitly excluded items while retaining validation for unknown IDs.
export function withoutExcludedFurniture(bindings, excludedIds = []) {
  if (!excludedIds.length) return bindings;
  const excluded = new Set(excludedIds);
  const lights = bindings.lights.flatMap(binding => {
    if (!binding.sources) return excluded.has(binding.model_light_id) ? [] : [binding];
    const sources = binding.sources.filter(source => !excluded.has(source.model_light_id));
    if (sources.length === binding.sources.length) return [binding];
    return sources.length ? [{ ...binding, sources }] : [];
  });
  const doorPoses = bindings.door_poses?.filter(door => !excluded.has(door.model_door_id));
  const shadeCovers = bindings.shade_covers?.filter(shade =>
    !excluded.has(shade.model_item_id) && !excluded.has(shade.window_item_id));
  if (lights.length === bindings.lights.length && lights.every((light, index) => light === bindings.lights[index])
      && doorPoses?.length === bindings.door_poses?.length
      && shadeCovers?.length === bindings.shade_covers?.length) return bindings;
  return { ...bindings, lights, door_poses: doorPoses, shade_covers: shadeCovers };
}
