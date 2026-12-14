import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BoxGeometry, DoubleSide, Ray, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { buildFloor } from '../src/geometry.js';
import { withSiteScene } from '../src/site-scene.js';

test('A closed door can isolate cached light on the two sides of the leaf', () => {
  const box = new BoxGeometry(1, 1, 1);
  const model = { vertices: [...box.attributes.position.array], indices: [...box.index.array],
    materials: Array(box.index.count / 3).fill('paint'), colors: {} };
  box.dispose();
  const door = { id: 'front', kind: 'doorOrWindow', model: 'door', level: 'main',
    x: 300, y: 200, angle: Math.PI / 2, width: 90, depth: 8, height: 200 };
  const scene = { levels: [{ id: 'main', elevation: 0, height: 250 }],
    rooms: [], walls: [], lights: [], furniture: [door], models: { door: model } };
  const receivers = bindings => {
    const geometry = buildFloor(withSiteScene(scene, bindings), 'main');
    try {
      const bvh = new MeshBVH(geometry);
      const hitReceiver = x => {
        const ray = new Ray(new Vector3(x, 1, 2), new Vector3(x < 3 ? 1 : -1, 0, 0));
        const hit = bvh.raycastFirst(ray, DoubleSide);
        return geometry.attributes.photonSurface.getX(hit.face.a);
      };
      return [hitReceiver(2), hitReceiver(4)];
    } finally {
      geometry.dispose();
    }
  };

  const shared = receivers({});
  assert.equal(shared[0], shared[1]);
  const separate = receivers({ separate_closed_door_light_sides: [door.id] });
  assert.notEqual(separate[0], separate[1]);
});
