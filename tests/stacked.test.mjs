import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { Color, DataUtils, DoubleSide, Ray, Vector3 } from 'three';
import { PhotonCache } from '../src/photon-cache.js';
import { PHOTON_SURFACE_BITS, STACK_PHOTON_RECORD_BYTES } from '../src/photon-grid.js';
import { withStackedCeilings } from '../src/site-scene.js';
import { decodeStackGeometry, threadBVHBounds } from '../src/stack-geometry.js';
import { stackedCeilings } from '../tools/stacked-ceilings.mjs';
import { withJoinedRoomSurfaces } from '../tools/architecture-joins.mjs';
import { bakeStackGeometry } from '../tools/stack-geometry.mjs';
import { buildPhotonMap } from '../tools/photon-map.mjs';
import { resolveFloorLights } from '../src/lighting.js';
import { buildFloor, buildStackGeometry } from '../src/geometry.js';
import { wallFootprints, wallPlanPoint } from '../src/wall-footprints.js';
import { MeshBVH } from 'three-mesh-bvh';

const floorIds = ['lower', 'upper'];
const rooms = floorIds.map(level => ({ level, points: [[0, 0], [400, 0], [400, 400], [0, 400]] }));
rooms[1].holes = [[[100, 100], [300, 100], [300, 300], [100, 300]]];
const sample = {
  levels: [{ id: 'lower', elevation: 0, height: 250 }, { id: 'upper', elevation: 260, height: 250 }],
  rooms, walls: [], lights: [], models: { door: { proxy: true } },
  // The footprint is wider than the opening. It must leave the ceiling under the landing intact.
  furniture: [{ id: 'stair', level: 'lower', x: 200, y: 200, width: 300, depth: 240,
    height: 270, staircaseCutOutShape: 'M0,0 v1 h1 v-1 z' }],
};

test('GPU BVH escape links skip complete subtrees', () => {
  const leaf = 0xffff0001;
  // Root splits into a three-node subtree and a leaf. The nested split
  // stores its right child relative to the split node.
  const contents = Uint32Array.of(0, 4, 1, 2, leaf, 0, leaf, 1, leaf, 2);
  const bounds = new Float32Array(40).fill(-3);
  const bvhBounds = { image: { data: bounds } };
  threadBVHBounds({ bvhBounds, bvhContents: { image: { data: contents } } });
  assert.deepEqual([...bounds.filter((_, i) => i % 8 === 3)], [0, 4, 3, 4, 0]);
  assert.ok(bounds.every((value, i) => i % 8 === 3 || value === -3));
  assert.equal(bvhBounds.needsUpdate, true);
});

test('Both miters on a short wall return preserve its diagonal faces', () => {
  const walls = [
    { id: 'study', thickness: 8, xStart: 0, yStart: 100, xEnd: 0, yEnd: 0, wallAtEnd: 'return' },
    { id: 'entry', thickness: 8, xStart: 6, yStart: 0, xEnd: 6, yEnd: -100, wallAtStart: 'return' },
    { id: 'return', thickness: 8, xStart: 0, yStart: 0, xEnd: 6, yEnd: 0,
      wallAtStart: 'study', wallAtEnd: 'entry' },
  ];
  const footprints = wallFootprints(walls);
  const view = footprints.map(footprint => footprint.points.map(point => wallPlanPoint(footprint, point)));
  assert.deepEqual(view[2], [[-4, -4], [2, -4], [10, 4], [4, 4]]);
  assert.deepEqual(view[0].slice(1, 3), [[-4, -4], [4, 4]]);
  assert.deepEqual([view[1][0], view[1][3]], [[2, -4], [10, 4]]);
});

test('The floor finish covers slab and frame faces at a doorway', () => {
  const level = { id: 'hall', elevation: 260, height: 250 };
  const room = { ...rooms[0], level: level.id, floorTexture: { layer: 1, width: 100, height: 100 } };
  const wall = { level: level.id, xStart: 200, yStart: 0, xEnd: 200, yEnd: 400, thickness: 10 };
  const opening = { kind: 'doorOrWindow', level: level.id, x: 200, y: 200, angle: Math.PI / 2,
    width: 90, depth: 15, height: 210, model: 'door' };
  const scene = { ...sample, levels: [level], rooms: [room], walls: [wall], furniture: [opening] };
  const geometry = buildFloor(scene, level.id, { floorDepth: 10 });
  try {
    const tree = new MeshBVH(geometry);
    const ray = new Ray(new Vector3(2, 2.7, 2), new Vector3(0, -1, 0));
    const hits = tree.raycast(ray, DoubleSide, 0, .15);
    const floor = hits.filter(hit => geometry.attributes.uvLayer.getZ(hit.face.a) === 2);
    const slab = hits.filter(hit => geometry.attributes.uvLayer.getZ(hit.face.a) === 0);
    assert.ok(floor.length && slab.length);
    assert.ok(Math.min(...floor.map(hit => hit.point.y)) > Math.max(...slab.map(hit => hit.point.y)));
  } finally {
    geometry.dispose();
  }
});

test('Stacked geometry keeps real openings and indexes both door poses as the same receiver', () => {
  const item = { id: 'door', level: 'upper', x: 50, y: 200, model: 'door', width: 20, depth: 10, height: 210 };
  const door = { itemId: 'door', levelId: 'upper', open: { x: 70 } };
  const scene = withStackedCeilings({ ...sample, furniture: [...sample.furniture, item] }, stackedCeilings(sample, floorIds));
  const { asset, ...layout } = bakeStackGeometry(scene, floorIds, [door]);
  const { geometry, bvh } = decodeStackGeometry(Uint8Array.from(gunzipSync(asset)).buffer, layout);
  const down = (x, y, z) => bvh.raycastFirst(new Ray(new Vector3(x, y, z), new Vector3(0, -1, 0)), DoubleSide);
  const { photonSurface, uvLayer } = geometry.attributes;
  const lowerLimit = geometry.userData.floors.get('lower').receiverEnd;
  assert.equal(down(2, 2.7, 2).point.y, 0);
  assert.ok(Math.abs(down(.8, 2.55, 2).point.y - 2.5) < 1e-5);
  assert.ok(photonSurface.getX(down(.8, 3, 2).face.a) > lowerLimit);
  assert.ok(photonSurface.getX(down(2, 2.7, 2).face.a) <= lowerLimit);
  const closedFace = down(.5, 5, 2).face.a, openFace = down(.7, 5, 2).face.a;
  assert.equal(uvLayer.getW(closedFace), 2);
  assert.equal(uvLayer.getW(openFace), 3);
  assert.equal(photonSurface.getX(closedFace), photonSurface.getX(openFace));
  geometry.dispose();
});

test('An upstairs emitter reaches a lower receiver through the stair opening', () => {
  const scene = withStackedCeilings(sample, stackedCeilings(sample, floorIds));
  const bindings = { lights: [{ entity_id: 'light.stairs', sources: [{ level: 'upper', position: [2, 3, 2],
    visible_on: ['lower'] }] }] };
  assert.equal(resolveFloorLights(scene, bindings).flatMap(light => light.positions).length, 1);
  const { asset, size, counts, recordSize } = buildPhotonMap(scene, bindings, { floorIds, diffuseBounces: 0 });
  assert.ok(size[1] > 10 && counts[0] > 0);
  const bytes = gunzipSync(asset);
  const receivers = new Set();
  for (let offset = 0; offset < bytes.length; offset += recordSize) {
    receivers.add(bytes.readUInt32LE(offset) & ((1 << PHOTON_SURFACE_BITS) - 1));
  }
  assert.ok(receivers.has(1), 'Photons should reach the lower room floor');
  assert.ok(receivers.has(4), 'Photons should reach the upper room floor');
});

test('A stair meeting a solid landing has distinct photon receivers across the floor joint', () => {
  const stair = { ...sample.furniture[0], model: 'riser' };
  const riser = {
    vertices: [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0],
    indices: [0, 1, 2, 0, 2, 3], materials: ['riser', 'riser'], colors: {}, maps: {},
  };
  const source = { ...sample, furniture: [stair], models: { riser } };
  const layout = stackedCeilings(source, floorIds);
  assert.equal(layout.stairLandingElevations.stair, 2.6);
  const scene = withStackedCeilings(source, layout);
  const geometry = buildStackGeometry(scene, floorIds);
  const bvh = new MeshBVH(geometry);
  const { photonSurface } = geometry.attributes;
  const hitAt = height => bvh.raycastFirst(
    new Ray(new Vector3(2.1, height, 2.4), new Vector3(0, 0, -1)), DoubleSide);
  const lower = hitAt(2.599), upper = hitAt(2.601);
  assert.equal(lower.point.z, upper.point.z);
  const limit = geometry.userData.floors.get('lower').receiverEnd;
  const lowReceiver = photonSurface.getX(lower.face.a);
  const highReceiver = photonSurface.getX(upper.face.a);
  assert.notEqual(lowReceiver, highReceiver);
  assert.ok(lowReceiver <= limit && highReceiver <= limit, 'Both portions stay on their original display floor');
  const open = bvh.raycastFirst(new Ray(new Vector3(2.1, 3, 2.4), new Vector3(0, -1, 0)), DoubleSide);
  assert.equal(open.point.y, 0, 'Partitioning the cache leaves the opening clear');
  geometry.dispose();

  const remoteLanding = { ...rooms[1], points: [[0, 0], [20, 0], [20, 400], [0, 400]], holes: [] };
  assert.equal(stackedCeilings({ ...source, rooms: [rooms[0], remoteLanding] }, floorIds)
    .stairLandingElevations.stair, undefined);
});

test('Slab edges and wall extensions separate stair-opening photon receivers', () => {
  const levels = [sample.levels[0], { ...sample.levels[1], floorThickness: 12 }];
  const landing = { level: 'upper', points: [[200, 0], [400, 0], [400, 400], [200, 400]] };
  const wall = { level: 'upper', xStart: 200, yStart: 0, xEnd: 200, yEnd: 400, thickness: 10 };
  for (const walls of [[], [wall]]) {
    const source = { ...sample, levels, rooms: [rooms[0], landing], walls };
    const scene = withStackedCeilings(source, stackedCeilings(source, floorIds));
    const geometry = buildStackGeometry(scene, floorIds);
    const bvh = new MeshBVH(geometry);
    const edgeAt = z => bvh.raycastFirst(
      new Ray(new Vector3(1.8, 2.55, z), new Vector3(1, 0, 0)), DoubleSide);
    const outside = edgeAt(.7), opening = edgeAt(1);
    assert.equal(outside.point.x, opening.point.x);
    assert.equal(outside.point.x < 2, walls.length > 0);
    const { photonSurface } = geometry.attributes;
    assert.notEqual(photonSurface.getX(outside.face.a), photonSurface.getX(opening.face.a));
    geometry.dispose();
  }
});

test('Stacked walls cover the slab edge and keep the doorway above it clear', () => {
  const levels = [sample.levels[0], { ...sample.levels[1], elevation: 264, floorThickness: 12 }];
  const walls = floorIds.map(level => ({ level, xStart: 0, yStart: 0, xEnd: 400, yEnd: 0, thickness: 10 }));
  const door = { level: 'upper', kind: 'doorOrWindow', x: 200, y: 0, width: 90, height: 210, depth: 10 };
  const scene = { ...sample, levels, walls, furniture: [...sample.furniture, door] };
  const geometry = buildStackGeometry(scene, floorIds);
  const bvh = new MeshBVH(geometry);
  const fromOutside = (x, y) => bvh.raycastFirst(new Ray(new Vector3(x, y, -1), new Vector3(0, 0, 1)), DoubleSide);
  for (const y of [2.5005, 2.51, 2.56, 2.62]) {
    const hit = fromOutside(2, y);
    assert.ok(hit && Math.abs(hit.point.z + .05) < 1e-6);
    const receiver = geometry.attributes.photonSurface.getX(hit.face.a);
    assert.equal(receiver, geometry.userData.floors.get('upper').receiverEnd,
      'Wall faces below the floor share the slab receiver');
  }
  const upstairsWall = fromOutside(1, 3.2);
  assert.ok(upstairsWall);
  assert.ok(geometry.attributes.photonSurface.getX(upstairsWall.face.a) < geometry.userData.floors.get('upper').receiverEnd,
    'The wall above the floor has its own receiver');
  assert.equal(fromOutside(2, 3), null);
  geometry.dispose();
});

test('Short wall-to-wall joins close at a T intersection and keep the doorway open', () => {
  const level = floorIds[0];
  const walls = [
    { level, xStart: 0, yStart: 0, xEnd: 400, yEnd: 0, thickness: 10 },
    { level, xStart: 200, yStart: 6.5, xEnd: 200, yEnd: 400, thickness: 10 },
  ];
  const door = { level, kind: 'doorOrWindow', x: 200, y: 180, width: 90, height: 210,
    depth: 10, angle: Math.PI / 2 };
  const geometry = buildFloor({ ...sample, rooms: [], walls, furniture: [door] }, level);
  const bvh = new MeshBVH(geometry);
  const across = z => bvh.raycastFirst(new Ray(new Vector3(1.8, 1, z), new Vector3(1, 0, 0)), DoubleSide, 0, .4);
  assert.ok(across(.06), 'A ray cannot pass through the former branch gap');
  assert.equal(across(1.8), null, 'The intended door opening remains clear');
  geometry.dispose();
});

test('Room and slab joins seal narrow seams under doors and beside supporting walls', () => {
  const level = floorIds[1];
  const lower = floorIds[0];
  const underWall = { level: lower, xStart: 0, yStart: 0, xEnd: 400, yEnd: 0, thickness: 10 };
  const stair = sample.furniture[0];
  const split = [
    { level, points: [[0, 6.5], [199, 6.5], [199, 400], [0, 400]] },
    { level, points: [[200, 6.5], [400, 6.5], [400, 400], [200, 400]] },
  ];
  // Retain an explicit stair opening on one side of the threshold.
  split[1].holes = [[[225, 130], [280, 130], [280, 260], [225, 260]]];
  const input = {
    ...sample, levels: [sample.levels[0], { ...sample.levels[1], elevation: 262, floorThickness: 12 }],
    rooms: [sample.rooms[0], ...split], walls: [underWall], furniture: [stair],
  };
  function drop(scene, x, z) {
    const corrected = withStackedCeilings(scene, stackedCeilings(scene, floorIds));
    const geometry = buildStackGeometry(corrected, floorIds);
    const bvh = new MeshBVH(geometry);
    const hit = bvh.raycastFirst(new Ray(new Vector3(x, 3, z), new Vector3(0, -1, 0)), DoubleSide);
    geometry.dispose();
    return hit?.point.y;
  }
  const joined = withJoinedRoomSurfaces(input, floorIds);
  for (const [x, z] of [[1.995, 3.6], [.8, .058]]) {
    assert.ok(drop(input, x, z) < 2.6);
    assert.ok(Math.abs(drop(joined, x, z) - 2.621) < 1e-5);
  }
  assert.ok(drop(joined, 2.5, 1.6) < 2.6, 'The authored stairwell cutout remains clear');
  assert.ok(drop(joined, 1.995, 2) < 2.6, 'A stair cut is preserved when it crosses a candidate join');
  assert.equal(joined.rooms[1].points, input.rooms[1].points);
});

test('An open deck has a visible slab edge and keeps its stair opening', () => {
  const levels = [sample.levels[0], { ...sample.levels[1], floorThickness: 12 }];
  const scene = { ...sample, levels };
  const stack = withStackedCeilings(scene, stackedCeilings(scene, floorIds));
  const geometry = buildStackGeometry(stack, floorIds);
  const bvh = new MeshBVH(geometry);
  const edge = bvh.raycastFirst(new Ray(new Vector3(2, 2.54, -1), new Vector3(0, 0, 1)), DoubleSide);
  assert.ok(edge && Math.abs(edge.point.z) < 1e-6);
  const throughStairs = bvh.raycastFirst(new Ray(new Vector3(2, 2.7, 2), new Vector3(0, -1, 0)), DoubleSide);
  assert.equal(throughStairs.point.y, 0);
  geometry.dispose();
});

test('Stair cutouts leave a neighboring room covered when the stair bounds overlap it', () => {
  const neighbor = { level: 'lower', points: [[400, 0], [700, 0], [700, 400], [400, 400]] };
  const stair = { ...sample.furniture[0], x: 250, width: 400 };
  const scene = { ...sample, rooms: [sample.rooms[0], neighbor, sample.rooms[1]], furniture: [stair] };
  const stack = withStackedCeilings(scene, stackedCeilings(scene, floorIds));
  const geometry = buildStackGeometry(stack, floorIds);
  const bvh = new MeshBVH(geometry);
  const up = x => bvh.raycastFirst(new Ray(new Vector3(x, 2, 2), new Vector3(0, 1, 0)), DoubleSide, 0, .55);
  assert.equal(up(2), null);
  assert.ok(Math.abs(up(4.25).point.y - 2.5) < 1e-5);
  geometry.dispose();
});

test('A stair can cut a specifically listed adjacent ceiling while leaving its floor intact', () => {
  const neighbor = { id: 'neighbor', level: 'lower', points: [[400, 0], [700, 0], [700, 400], [400, 400]] };
  const stair = { ...sample.furniture[0], x: 320, width: 400 };
  const scene = { ...sample, rooms: [sample.rooms[0], neighbor, rooms[1]], furniture: [stair] };
  const stack = withStackedCeilings(scene, stackedCeilings(scene, floorIds, { [stair.id]: [neighbor.id] }));
  const geometry = buildStackGeometry(stack, floorIds);
  try {
    const tree = new MeshBVH(geometry);
    const hit = (x, direction) => tree.raycastFirst(new Ray(new Vector3(x, 2, 2),
      new Vector3(0, direction, 0)), DoubleSide, 0, direction > 0 ? .55 : 2.1);
    assert.equal(hit(4.8, 1), null);
    assert.ok(Math.abs(hit(5.5, 1).point.y - 2.5) < 1e-5);
    assert.ok(Math.abs(hit(4.8, -1).point.y) < 1e-5);
  } finally {
    geometry.dispose();
  }
});

test('A photon record can track the seventeenth door independently', () => {
  const record = new ArrayBuffer(STACK_PHOTON_RECORD_BYTES);
  const view = new DataView(record);
  view.setUint32(0, 1, true);
  view.setUint16(4, DataUtils.toHalfFloat(1), true);
  view.setUint32(10, 1 << 16, true);
  view.setUint32(14, 1 << 16, true);
  const cache = new PhotonCache({ size: [1, 1, 1], counts: [1], surfaceBits: PHOTON_SURFACE_BITS,
    recordSize: STACK_PHOTON_RECORD_BYTES }, record);
  const lights = [{ power: 1, color: new Color(1, 1, 1) }];
  cache.update(lights, 1);
  assert.equal(cache.merged[4 * cache.findSlot(1)], 0);
  cache.update(lights, (1 << 16) | 1);
  assert.equal(cache.merged[4 * cache.findSlot(1)], 1);
  cache.dispose();
});
