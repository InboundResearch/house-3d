import { Box3, Vector3 } from 'three';
import { buildFloor } from '../src/geometry.js';

function modelBounds(scene, item) {
  if (item.modelRotation || Number(item.pitch) || Number(item.roll)) {
    throw new Error(`Door pose requires a catalog model without a local rotation: ${item.name}`);
  }
  const vertices = scene.models[item.model]?.vertices;
  if (!vertices?.length) throw new Error(`Missing door mesh: ${item.name}`);
  return new Box3().setFromArray(vertices);
}

export function buildDoorPose(scene, binding) {
  const item = scene.furniture.find(candidate => candidate.id === binding.model_door_id);
  if (item?.kind !== 'doorOrWindow') throw new Error(`Missing door for ${binding.entity_id}`);
  const door = { entityId: binding.entity_id, label: binding.label, levelId: item.level,
    itemId: item.id, defaultOpen: false };
  if (binding.motion) {
    const { hinge_group: hinge, rail_group: rail, slide_cm: slide } = binding.motion;
    const model = scene.models[item.model];
    if (hinge && !model?.hingeFaces?.[hinge]?.length) {
      throw new Error(`Missing modeled hinge group for ${binding.entity_id}`);
    }
    if (rail && (!model?.railFaces?.[rail]?.length || !Number.isFinite(slide) || slide === 0)) {
      throw new Error(`Missing modeled sliding panel or travel for ${binding.entity_id}`);
    }
    return { ...door, open: { motion: binding.motion } };
  }
  const alternate = scene.furniture.find(candidate =>
    candidate.kind === 'doorOrWindow' && candidate.catalogId === binding.alternate_catalog_id);
  if (!alternate) throw new Error(`Missing alternate door mesh for ${binding.entity_id}`);
  // Paired eTeks catalog meshes share a frame in OBJ coordinates. Match the
  // raw origins and scale, since the leaf changes the overall bounds.
  const baseline = modelBounds(scene, item);
  const target = modelBounds(scene, alternate);
  const scale = new Vector3(+item.width, +item.height, +item.depth).divide(baseline.getSize(new Vector3()));
  const size = target.getSize(new Vector3()).multiply(scale);
  const offset = target.getCenter(new Vector3()).sub(baseline.getCenter(new Vector3())).multiply(scale);
  if (item.modelMirrored === 'true') offset.x *= -1;
  const angle = Number(item.angle ?? 0);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const pose = {
    model: alternate.model,
    x: +item.x + offset.x * cos - offset.z * sin,
    y: +item.y + offset.x * sin + offset.z * cos,
    elevation: Number(item.elevation ?? 0) + (target.min.y - baseline.min.y) * scale.y,
    width: size.x,
    height: size.y,
    depth: size.z,
  };
  return item.catalogId === 'eTeks#openDoor'
    ? { ...door, defaultOpen: true, closed: pose }
    : { ...door, open: pose };
}

export function buildPresencePoses(scene) {
  return scene.furniture.filter(item => item.presence).map(item => {
    const { entityId, state } = item.presence;
    if (!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(entityId) || !state || ['unknown', 'unavailable'].includes(state)) {
      throw new Error(`Invalid House 3D visibility properties on ${item.name} (${item.id}).`);
    }
    return { entityId, label: item.name, levelId: item.level, itemId: item.id, presentState: state };
  });
}

// Keep original doorway cutouts in the shell while rendering or ray-testing
// each movable model separately. Presence-controlled models have no closed mesh.
export function buildDoorGeometry(scene, door, pose, textured, receiverOffset = 0) {
  if (door.presentState && pose === 'closed') return null;
  const furniture = scene.furniture.map(item => item.id === door.itemId
    ? { ...item, ...door[pose] } : item);
  return buildFloor({ ...scene, furniture }, door.levelId,
    { textured, receiverOffset, architecture: false, includeFurniture: new Set([door.itemId]) });
}
