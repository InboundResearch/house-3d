import { MeshoptSimplifier } from 'meshoptimizer';

await MeshoptSimplifier.ready;

function simplifyMaterial(model, faces, hasUV, target, error) {
  const remap = new Map();
  const sourcePositions = [], sourceUVs = [], positions = [], uvs = [], indices = [];
  for (const face of faces) {
    for (let corner = face * 3; corner < face * 3 + 3; corner++) {
      const position = model.indices[corner], uv = hasUV ? model.uvIndices[corner] : -1;
      const [x, y, z] = model.vertices.slice(position * 3, position * 3 + 3);
      const [u, v] = hasUV ? model.uvs.slice(uv * 2, uv * 2 + 2) : [0, 0];
      const key = `${x},${y},${z},${u},${v}`;
      if (!remap.has(key)) {
        remap.set(key, sourcePositions.length);
        sourcePositions.push(position);
        sourceUVs.push(uv);
        positions.push(x, y, z);
        uvs.push(u, v);
      }
      indices.push(remap.get(key));
    }
  }

  const vertices = Float32Array.from(positions);
  const index = Uint32Array.from(indices);
  const limit = Math.min(index.length, target * 3);
  const [simplified] = MeshoptSimplifier.simplifyWithAttributes(
    index, vertices, 3, Float32Array.from(uvs), 2, [.12, .12], null, limit, error, ['Permissive'],
  );
  // Some imported meshes have many disconnected pieces or nonmanifold edges.
  // Use a positional pass on those groups, with an error bound still in place.
  const [reduced] = simplified.length > limit * 2
    ? MeshoptSimplifier.simplifySloppy(simplified, vertices, 3, null, limit, error)
    : [simplified];
  const output = reduced.length ? reduced : simplified.length ? simplified : index;
  return {
    indices: Array.from(output, index => sourcePositions[index]),
    uvIndices: Array.from(output, index => sourceUVs[index]),
  };
}

function simplifyModel(model, target, error) {
  const groups = new Map();
  const panes = new Set(model.paneFaces);
  const glass = new Set(model.glassMaterials);
  const railsByFace = new Map();
  for (const [rail, faces] of Object.entries(model.railFaces ?? {})) {
    for (const face of faces) {
      if (!railsByFace.has(face)) railsByFace.set(face, []);
      railsByFace.get(face).push(rail);
    }
  }
  for (let face = 0; face < model.indices.length / 3; face++) {
    const material = model.materials[face];
    if (panes.has(face) || glass.has(material)) continue;
    const index = face * 3;
    const hasUV = model.uvIndices?.length >= index + 3 &&
      model.uvIndices[index] >= 0 && model.uvIndices[index + 1] >= 0 && model.uvIndices[index + 2] >= 0;
    const rails = railsByFace.get(face) ?? [];
    const key = JSON.stringify([material, hasUV, rails]);
    if (!groups.has(key)) groups.set(key, { material, hasUV, rails, faces: [] });
    groups.get(key).faces.push(face);
  }
  const faceCount = [...groups.values()].reduce((count, group) => count + group.faces.length, 0);
  const indices = [], uvIndices = [], materials = [];
  const railFaces = {};
  function appendMaterial(material, rails) {
    for (const rail of rails) (railFaces[rail] ??= []).push(materials.length);
    materials.push(material);
  }
  for (const { material, hasUV, rails, faces } of groups.values()) {
    const allotment = Math.max(8, Math.round(target * faces.length / faceCount));
    if (faces.length <= allotment) {
      for (const face of faces) {
        const offset = face * 3;
        indices.push(...model.indices.slice(offset, offset + 3));
        uvIndices.push(...(hasUV ? model.uvIndices.slice(offset, offset + 3) : [-1, -1, -1]));
        appendMaterial(material, rails);
      }
      continue;
    }
    const reduced = simplifyMaterial(model, faces, hasUV, allotment, error);
    for (let i = 0; i < reduced.indices.length; i += 3) {
      indices.push(reduced.indices[i], reduced.indices[i + 1], reduced.indices[i + 2]);
      uvIndices.push(reduced.uvIndices[i], reduced.uvIndices[i + 1], reduced.uvIndices[i + 2]);
      appendMaterial(material, rails);
    }
  }
  const simplified = { ...model, indices, uvIndices, materials, paneFaces: [], glassMaterials: [] };
  if (model.railFaces) simplified.railFaces = railFaces;
  return simplified;
}

export function mobileFloorScene(scene, levelId, detail = 1, simplifiedFurniture = new Set()) {
  const models = { ...scene.models };
  const furniture = scene.furniture.filter(item => item.level === levelId).map(item => {
    if (item.keepMobileMesh) return item;
    const model = scene.models[item.model];
    if (!model?.indices?.length) return item;
    const extent = Math.max(1, Number(item.width ?? 0), Number(item.depth ?? 0), Number(item.height ?? 0));
    // Devote detail to larger fixtures and the outlines of incoming stairs.
    const compact = simplifiedFurniture.has(item.id);
    const target = compact ? 250 : Math.round(detail * (model.railFaces ? 1800
      : item.incomingStair ? 1000 : Math.min(950, 125 + extent * 1.7)));
    if (model.indices.length <= target * 3) return item;
    const error = compact ? .09 : Math.min(.12, Math.min(.09, Math.max(.02, 1.6 / extent)) / detail);
    const key = `${item.model}:mobile:${target}:${error}`;
    models[key] ??= simplifyModel(model, target, error);
    return { ...item, model: key };
  });
  return { ...scene, furniture, models };
}

export function mobileStackScene(scene, floorIds, simplifiedFurnitureIds = []) {
  const models = { ...scene.models };
  const replacements = new Map();
  const simplifiedFurniture = new Set(simplifiedFurnitureIds);
  for (const id of floorIds) {
    const source = scene.furniture.filter(item => item.level === id);
    // Ray tracing keeps more furnishing detail than the vertex-lit view.
    const floor = mobileFloorScene({ ...scene, models }, id, 2, simplifiedFurniture);
    Object.assign(models, floor.models);
    source.forEach((item, index) => replacements.set(item, floor.furniture[index]));
  }
  // Keep the original object ordering so both ray meshes address the same photon receivers.
  return { ...scene, models, furniture: scene.furniture.map(item => replacements.get(item) ?? item) };
}
