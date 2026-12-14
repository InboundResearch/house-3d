import { gunzipSync } from 'node:zlib';
import { buildDoorPose, buildPresencePoses } from './door-pose.mjs';
import { withSiteScene, withStackedCeilings } from '../src/site-scene.js';
import { withIncomingStairs } from '../src/stairs.js';
import { buildPlan } from './plan.mjs';
import { buildSkylightWindows } from './skylight-windows.mjs';
import { buildLiteFloor } from './lite.mjs';
import { buildPhotonMap } from './photon-map.mjs';
import { stackedCeilings } from './stacked-ceilings.mjs';
import { withJoinedRoomSurfaces } from './architecture-joins.mjs';
import { bakeStackGeometry } from './stack-geometry.mjs';
import { mobileStackScene } from './mobile-mesh.mjs';
import { buildLiveShades, shadeBottom, withLiveShades } from '../src/shade-position.js';
import { resolveFloorLights, resolveLightSources } from '../src/lighting.js';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
import { withoutExcludedFurniture } from './model-bindings.mjs';
import { existsSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { readFile, mkdir, copyFile, writeFile, readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values, positionals } = parseArgs({
  options: {
    assets: { type: 'string' },
    'panel-tag': { type: 'string', default: 'house-view-panel' },
    'ios-canvas-copy': { type: 'boolean' },
    'split-lighting': { type: 'boolean' },
    'authenticated-model': { type: 'boolean' },
    'panel-only': { type: 'boolean' },
  },
  allowPositionals: true,
});
const panelTag = values['panel-tag'];
if (!values.assets || !/^[a-z][a-z0-9-]*-[a-z0-9-]+$/.test(panelTag) || ![0, 2].includes(positionals.length)) {
  throw new Error('Use --assets DIR and optionally provide both output directories and a valid --panel-tag.');
}
const assets = path.resolve(values.assets);
const out = path.resolve(positionals[0] ?? path.join(root, 'dist'));
const media = path.resolve(positionals[1] ?? path.join(out, 'media'));
const authenticatedModel = Boolean(values['authenticated-model']);
if (authenticatedModel && out === media) throw new Error('Authenticated model assets need a separate media directory.');
const modelOut = authenticatedModel ? media : out;
const bundle = `${panelTag}.js`;
const roomGraphFile = path.join(assets, 'room-connectivity.json');
const roomGraph = existsSync(roomGraphFile) ? JSON.parse(await readFile(roomGraphFile, 'utf8')) : null;
const revision = bytes => createHash('sha256').update(bytes).digest('hex');
await mkdir(out, { recursive: true });
const buildOptions = {
  bundle: true,
  format: 'esm',
  target: ['es2022'],
  minify: true,
  legalComments: 'eof',
};
const renderer = await build({
  ...buildOptions,
  entryPoints: [path.join(root, 'src/panel.js')],
  outfile: path.join(out, bundle),
  write: !authenticatedModel,
  define: {
    HOUSE_3D_PANEL_TAG: JSON.stringify(authenticatedModel ? null : panelTag),
    HOUSE_3D_ROOM_GRAPH: JSON.stringify(authenticatedModel ? null : roomGraph),
    HOUSE_3D_AUTHENTICATED_MODEL: JSON.stringify(authenticatedModel),
    IOS_CANVAS_COPY: JSON.stringify(Boolean(values['ios-canvas-copy'])),
    SPLIT_LIGHTING: JSON.stringify(Boolean(values['split-lighting'])),
  },
});
if (authenticatedModel) {
  const bytes = renderer.outputFiles[0].contents;
  const release = revision(bytes).slice(0, 16);
  const filename = `house-view-renderer-${release}.js`;
  await writeFile(path.join(out, filename), bytes);
  await build({
    ...buildOptions,
    entryPoints: [path.join(root, 'src/panel-loader.js')],
    outfile: path.join(out, bundle),
    define: { HOUSE_3D_PANEL_TAG: JSON.stringify(panelTag) },
  });
  await writeFile(path.join(out, 'renderer-release.json'), JSON.stringify({ revision: release }) + '\n');
  for (const old of await readdir(out)) {
    if (old !== filename && /^house-view-renderer-[a-f0-9]{16}\.js$/.test(old)) await unlink(path.join(out, old));
  }
}
if (values['panel-only']) process.exit(0);

const sourceBindings = await readFile(path.join(assets, 'bindings.json'));
const { excluded_furniture_ids: excludedFurniture, ...manifest } = JSON.parse(await readFile(
  path.join(assets, 'manifest.json'), 'utf8'));
const rawBindings = JSON.parse(sourceBindings);
const bindings = withoutExcludedFurniture(rawBindings, excludedFurniture);
const bindingsBytes = bindings === rawBindings ? sourceBindings : Buffer.from(JSON.stringify(bindings, null, 2) + '\n');
manifest.bindings_sha256 = revision(bindingsBytes);
const localPython = path.join(root, process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python');
const python = process.env.HOUSE_VIEW_PYTHON ?? (existsSync(localPython) ? localPython : process.platform === 'win32' ? 'python' : 'python3');
const sourceScene = JSON.parse(gunzipSync(await readFile(path.join(assets, 'house.json.gz'))));
const importedScene = withSiteScene(sourceScene, bindings);
resolveLightSources(importedScene, bindings, (binding, source) =>
  console.warn(`Unmapped light ${binding.entity_id}: no Sweet Home 3D light or group named "${source.model_light_name ?? source.model_light_group}".`));

await mkdir(media, { recursive: true });
for (const name of ['house.json.gz', 'model-licenses.txt']) {
  await copyFile(path.join(assets, name), path.join(modelOut, name));
}
await writeFile(path.join(modelOut, 'bindings.json'), bindingsBytes);
await copyFile(path.join(assets, 'textures.webp'), path.join(media, 'textures.webp'));
const plan = buildPlan(importedScene, bindings);
if (!plan.floors.length) throw new Error('The model has no visible floors with rooms, walls, or furniture.');
const floorIds = [...plan.floors].sort((a, b) =>
  importedScene.levels.find(level => level.id === a.id).elevation
  - importedScene.levels.find(level => level.id === b.id).elevation).map(floor => floor.id);
const scene = withJoinedRoomSurfaces(importedScene, floorIds);
const planBytes = JSON.stringify(plan);
manifest.plan_sha256 = revision(planBytes);
await writeFile(path.join(modelOut, 'house-plan.json'), planBytes);
const sceneWithStairs = withIncomingStairs(scene, bindings.incoming_stairs);
const shades = buildLiveShades(scene, bindings);
if (shades.length) manifest.shades = shades;
const rasterScene = withLiveShades(sceneWithStairs, shades);
async function bakeMobile(id, suffix, doors) {
  const filename = `house-mobile-${suffix}.mesh.gz`;
  const { asset, lights, layers, partsLayout } = buildLiteFloor(rasterScene, bindings, id, doors);
  await writeFile(path.join(modelOut, filename), asset);
  let atlas;
  if (layers.length) {
    const size = 128, gutter = 8;
    const columns = Math.ceil(Math.sqrt(layers.length)), rows = Math.ceil(layers.length / columns);
    const filename = `mobile-textures-${suffix}.webp`;
    const target = path.join(media, filename);
    execFileSync(python, [path.join(root, 'tools/mobile_atlas.py'), path.join(assets, 'textures.webp'), target,
      JSON.stringify({ size, gutter, columns, rows, source_size: scene.textures.size,
        source_columns: scene.textures.columns, layers })]);
    atlas = { filename, sha256: revision(await readFile(target)), size, gutter, columns, rows };
  }
  return { filename, sha256: revision(asset), lights, atlas, partsLayout };
}

const doors = [...(bindings.door_poses ?? []).map(binding => buildDoorPose(sceneWithStairs, binding)),
  ...buildPresencePoses(importedScene)];
if (new Set(doors.map(door => door.itemId)).size !== doors.length) {
  throw new Error('More than one live state is mapped to the same modeled item.');
}
manifest.door_floors = {};
manifest.mobile_floors = [];
for (const [index, floor] of plan.floors.entries()) {
  const { id, name } = floor;
  const floorDoors = doors.filter(door => door.levelId === id);
  if (floorDoors.length) manifest.door_floors[id] = floorDoors;
  manifest.mobile_floors.push({ id, name, ...await bakeMobile(id, index, floorDoors) });
  console.log(`Baked ${name} (${floorDoors.length} live model bindings)`);
}
if (Object.values(manifest.door_floors).flat().length !== doors.length) {
  throw new Error('A live model binding has no rendered floor.');
}
const layout = stackedCeilings(scene, floorIds, bindings.stair_ceiling_rooms);
const filename = 'house-photons-stack.bin.gz';
const physicalScene = withStackedCeilings(scene, layout);
const bake = buildPhotonMap(physicalScene, bindings, { doors, floorIds });
if (!bake) throw new Error('The whole-house photon cache exceeds the asset budget.');
const { asset, ...photons } = bake;
await writeFile(path.join(modelOut, filename), asset);
const skylight = buildPhotonMap(physicalScene, bindings, { bakeSky: true, diffuseBounces: 1, doors, floorIds });
if (!skylight) throw new Error('The whole-house skylight bake exceeds the asset budget.');
const { asset: skyAsset, ...skyLayout } = skylight;
const skyFile = 'house-skylight-stack.bin.gz';
await writeFile(path.join(modelOut, skyFile), skyAsset);
console.log(`Baked diffuse skylight (${skyAsset.length} bytes)`);
const geometryFile = 'house-stack.mesh.gz';
const { asset: mesh, ...geometry } = bakeStackGeometry(withLiveShades(physicalScene, shades), floorIds, doors);
await writeFile(path.join(modelOut, geometryFile), mesh);
const phoneFile = 'house-stack-mobile.mesh.gz';
const phoneScene = mobileStackScene(physicalScene, floorIds, bindings.mobile_ray_simplify_furniture);
const { asset: phoneMesh, ...mobileGeometry } = bakeStackGeometry(withLiveShades(phoneScene, shades), floorIds, doors);
if (mobileGeometry.floors.some(({ receiverEnd }, index) => receiverEnd !== geometry.floors[index].receiverEnd)) {
  throw new Error('The compact building mesh does not match the photon receivers.');
}
await writeFile(path.join(modelOut, phoneFile), phoneMesh);
const lights = resolveFloorLights(physicalScene, bindings).map(({ binding, ...light }) =>
  ({ ...light, entityId: binding.entity_id }));
manifest.stacked_ray_view = {
  levels: floorIds.map(id => physicalScene.levels.find(level => level.id === id)),
  textures: physicalScene.textures, lights, doorIds: doors.map(door => door.itemId),
  photons: { filename, sha256: revision(asset), ...photons },
  skylight: { filename: skyFile, sha256: revision(skyAsset), ...skyLayout,
    shadeBottoms: shades.map(shade => shadeBottom(shade)) },
  geometry: { filename: geometryFile, sha256: revision(mesh), ...geometry },
  mobileGeometry: { filename: phoneFile, sha256: revision(phoneMesh), ...mobileGeometry },
  skylightWindows: buildSkylightWindows(importedScene),
};
console.log(`Baked the building (${doors.length} live model bindings, ${asset.length} bytes)`);
console.log(`Packed building geometry (${mesh.length} bytes)`);
console.log(`Packed compact building geometry (${phoneMesh.length} bytes)`);
if (authenticatedModel && roomGraph) manifest.room_connectivity = roomGraph;
await writeFile(path.join(modelOut, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
for (const [directory, pattern] of [
  [modelOut, /^house-mobile-(\d+)\.mesh\.gz$/],
  [media, /^mobile-textures-(\d+)\.webp$/],
]) {
  for (const filename of await readdir(directory)) {
    const match = pattern.exec(filename);
    const retiredCache = /^house-photons-\d+\.bin\.gz$/.test(filename);
    if (retiredCache || (match && Number(match[1]) >= plan.floors.length)) await unlink(path.join(directory, filename));
  }
}
const licenses = await Promise.all(['three', 'three-mesh-bvh'].map(async name =>
  `${name}\n${await readFile(path.join(root, 'node_modules', name, 'LICENSE'), 'utf8')}`));
await writeFile(path.join(out, 'THIRD-PARTY-LICENSES.txt'), licenses.join('\n\n'));
if (authenticatedModel) {
  const formerPublicAssets = /^(?:bindings\.json|manifest\.json|model-licenses\.txt|room-connectivity\.json|house-plan\.json|house\.json\.gz|house-.*\.(?:mesh|bin)\.gz|.*textures.*\.webp)$/;
  for (const filename of await readdir(out)) {
    if (formerPublicAssets.test(filename)) await unlink(path.join(out, filename));
  }
}
console.log(`Built frontend at ${out} and media at ${media}`);
