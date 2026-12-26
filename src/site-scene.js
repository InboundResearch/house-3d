export function withSiteScene(scene, bindings) {
  const { level_labels: levels, room_labels: rooms, separate_closed_door_light_sides: doors,
    ceiling_details: ceilingDetails } = bindings;
  if (!levels && !rooms && !doors?.length && !ceilingDetails?.length) return scene;
  const separated = new Set(doors);
  const overhead = new Set(ceilingDetails);
  return {
    ...scene,
    furniture: separated.size || overhead.size ? scene.furniture.map(item => {
      if (overhead.has(item.id)) return { ...item, ceilingDetail: true };
      if (separated.has(item.id)) return { ...item, separateClosedDoorLightSides: true };
      return item;
    }) : scene.furniture,
    levels: scene.levels.map(level => levels?.[level.id] ? { ...level, name: levels[level.id] } : level),
    rooms: scene.rooms.map(room => rooms?.[room.id] ? { ...room, name: rooms[room.id] } : room),
  };
}

export function withStackedCeilings(scene, { ceilings, floorSlabs, stairSlabOpenings, stairLandingElevations }) {
  const roomCounts = new Map();
  return {
    ...scene,
    floorSlabs,
    stairSlabOpenings,
    stairLandingElevations,
    rooms: scene.rooms.map(room => {
      const index = roomCounts.get(room.level) ?? 0;
      roomCounts.set(room.level, index + 1);
      const ceilingShapes = ceilings[room.level]?.[index];
      if (room.ceilingVisible === false) return { ...room, ceilingVisible: 'false' };
      return ceilingShapes == null ? room : { ...room, ceilingShapes };
    }),
  };
}
