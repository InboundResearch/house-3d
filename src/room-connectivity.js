const CELL = .1;
const GUARD = .2 + CELL * Math.SQRT1_2;

function inside(outline, x, z, margin) {
  let result = false;
  let [ax, az] = outline.at(-1);
  for (const [bx, bz] of outline) {
    if ((az > z) !== (bz > z) && x < ax + (z - az) * (bx - ax) / (bz - az)) result = !result;
    if (margin) {
      const dx = bx - ax, dz = bz - az;
      const length = dx * dx + dz * dz;
      const t = length ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / length)) : 0;
      if ((x - ax - t * dx) ** 2 + (z - az - t * dz) ** 2 < margin ** 2) return false;
    }
    ax = bx;
    az = bz;
  }
  return result;
}

export function roomConnectivity(manifest, graph) {
  const stack = manifest.stacked_ray_view;
  if (!graph || !stack || manifest.asset_sha256 !== graph.modelRevision || stack.photons?.sha256 !== graph.photonRevision
      || ![stack.geometry, stack.mobileGeometry].every(layout => graph.geometryRevisions.includes(layout?.sha256))) return;
  const doors = graph.doors.map(([id, a, b]) => {
    const index = stack.doorIds.indexOf(id);
    return { bit: index < 0 ? 0 : 1 << index, endpoints: (1 << a) | (1 << b) };
  });
  if (doors.some(door => !door.bit)) return;
  return { ...graph, doors };
}

function roomAt(rooms, x, z, margin) {
  let match = 0;
  for (const [index, room] of rooms.entries()) {
    if (!room.outlines.some(outline => inside(outline, x, z, margin))) continue;
    if (match) return 0;
    match = index + 1;
  }
  return match;
}

export function roomGrid({ rooms }) {
  const points = rooms.flatMap(room => room.outlines.flat());
  const minX = Math.min(...points.map(point => point[0]));
  const minZ = Math.min(...points.map(point => point[1]));
  const width = Math.ceil((Math.max(...points.map(point => point[0])) - minX) / CELL);
  const height = Math.ceil((Math.max(...points.map(point => point[1])) - minZ) / CELL);
  const pixels = new Uint8Array(width * height);
  for (let z = 0; z < height; z++) {
    for (let x = 0; x < width; x++) {
      pixels[x + z * width] = roomAt(rooms, minX + (x + .5) * CELL, minZ + (z + .5) * CELL, GUARD);
    }
  }
  return { pixels, width, height, bounds: [minX, minZ, 1 / CELL, 1 / CELL] };
}

function reachable(doors, pose, seeds) {
  let rooms = seeds;
  for (;;) {
    let next = rooms;
    for (const { bit, endpoints } of doors) {
      if ((pose & bit) && (rooms & endpoints)) next |= endpoints;
    }
    if (next === rooms) return rooms;
    rooms = next;
  }
}

export function affectedRooms(graph, previous, lights, oldPose, newPose, allowUnmapped = false) {
  if (previous?.length !== lights.length) return 0;
  const changedDoors = oldPose ^ newPose;
  const supported = graph.doors.reduce((mask, door) => mask | door.bit, 0);
  if (!allowUnmapped && (changedDoors & ~supported)) return 0;
  let seeds = 0;
  for (const { bit, endpoints } of graph.doors) {
    if (changedDoors & bit) seeds |= endpoints;
  }
  for (const [index, light] of lights.entries()) {
    const before = previous[index];
    if (['r', 'g', 'b'].every(channel => before.color[channel] * before.power === light.color[channel] * light.power)) continue;
    const [x, y, z] = light.position;
    const room = y >= graph.heights[0] && y <= graph.heights[1] && roomAt(graph.rooms, x, z, 0);
    if (room) seeds |= 1 << room;
    else if (!allowUnmapped) return 0;
  }
  return reachable(graph.doors, oldPose, seeds) | reachable(graph.doors, newPose, seeds);
}
