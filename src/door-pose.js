export function doorPoseMask(doors, states) {
  return doors.reduce((mask, door, index) => {
    const state = states?.[door.entityId]?.state;
    const open = door.presentState ? state === door.presentState
      : state === 'on' || state === 'open' || state === 'opening' || state === 'closing'
        || (state !== 'off' && state !== 'closed' && door.defaultOpen);
    return open ? mask | (1 << index) : mask;
  }, 0);
}

export function withDoorPoses(scene, doors, mask) {
  if (!doors.length) return scene;
  const placements = new Map(doors.map((door, index) => [
    door.itemId, mask & (1 << index) ? door.open : door.presentState ? null : door.closed,
  ]));
  return {
    ...scene,
    furniture: scene.furniture.flatMap(item => {
      const pose = placements.get(item.id);
      if (pose === null) return [];
      return [pose ? { ...item, ...pose, wallOpening: item } : item];
    }),
  };
}
