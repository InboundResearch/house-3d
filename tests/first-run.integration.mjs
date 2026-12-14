import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { createLocalServer } from '../tools/local.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const python = process.env.HOUSE_VIEW_PYTHON ?? path.join(root, '.venv/bin/python');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('The authenticated build keeps every layout asset out of the public directory', { timeout: 120_000 }, async t => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'house-view-authenticated-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const source = path.join(directory, 'Model.sh3d');
  const assets = path.join(directory, 'assets');
  const web = path.join(directory, 'www');
  const media = path.join(directory, 'media');
  execFileSync(python, [path.join(root, 'tests/fixtures/create_first_run.py'), source]);
  execFileSync(python, [path.join(root, 'tools/import_sh3d.py'), source, '--output', assets]);
  await writeFile(path.join(assets, 'bindings.json'), '{"lights":[]}');
  const roomGraph = { rooms: [{ name: 'Private room fixture' }] };
  await writeFile(path.join(assets, 'room-connectivity.json'), JSON.stringify(roomGraph));
  await mkdir(web);
  await writeFile(path.join(web, 'house-plan.json'), 'Former public export');
  execFileSync(process.execPath, [path.join(root, 'tools/build.mjs'), '--assets', assets,
    '--authenticated-model', web, media], { env: { ...process.env, HOUSE_VIEW_PYTHON: python } });

  const release = JSON.parse(await readFile(path.join(web, 'renderer-release.json'), 'utf8'));
  assert.match(release.revision, /^[0-9a-f]{16}$/);
  const bundleName = `house-view-renderer-${release.revision}.js`;
  assert.deepEqual((await readdir(web)).sort(), [
    'THIRD-PARTY-LICENSES.txt', 'house-view-panel.js', bundleName, 'renderer-release.json',
  ].sort());
  const bundle = await readFile(path.join(web, bundleName), 'utf8');
  assert.equal(hash(bundle).slice(0, 16), release.revision);
  assert.doesNotMatch(bundle, /Private room fixture/);
  assert.match(bundle, /\/api\/house-view\/assets\//);
  const manifest = JSON.parse(await readFile(path.join(media, 'manifest.json'), 'utf8'));
  assert.deepEqual(manifest.room_connectivity, roomGraph);
  for (const filename of ['house-plan.json', 'bindings.json', 'house.json.gz', 'textures.webp',
    manifest.mobile_floors[0].filename, manifest.stacked_ray_view.mobileGeometry.filename,
    manifest.stacked_ray_view.skylight.filename]) {
    assert.ok((await readFile(path.join(media, filename))).length > 0, filename);
  }
});

test('Upload a fresh .sh3d through the real pipeline, reload, then preserve it on failed replacement', { timeout: 120_000 }, async t => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'house-view-first-run-'));
  const data = path.join(directory, 'data'), source = path.join(directory, 'Fresh model.sh3d');
  let server;
  t.after(async () => {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  execFileSync(python, [path.join(root, 'tests/fixtures/create_first_run.py'), source]);
  const bytes = await readFile(source), before = hash(bytes);
  server = await createLocalServer({ data, python });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  let base = `http://127.0.0.1:${server.address().port}`;
  const status = async () => (await fetch(`${base}/api/status`)).json();
  async function finished() {
    for (let i = 0; i < 1100; i++) {
      const state = await status();
      if (['ready', 'error'].includes(state.job?.phase)) return state;
      await delay(100);
    }
    throw new Error('Import did not finish.');
  }
  const upload = body => fetch(`${base}/api/import`, { method: 'POST',
    headers: { 'X-Model-Name': encodeURIComponent('Fresh model.sh3d') }, body });
  assert.equal((await status()).current, null);
  assert.equal((await fetch(base)).status, 200);
  const accepted = await upload(bytes);
  assert.equal(accepted.status, 202);
  assert.equal((await upload(bytes)).status, 409);
  const ready = await finished();
  assert.equal(ready.job.phase, 'ready', ready.job.detail ?? ready.job.error);
  assert.equal(ready.current.title, 'Fresh model');
  assert.equal(ready.current.counts.levels, 1);
  assert.equal(ready.current.counts.lights, 4);
  assert.equal(ready.current.missingTextures.length, 1);
  const preview = `${base}${ready.current.previewUrl}`;
  assert.equal((await fetch(preview)).status, 200);
  const manifest = await (await fetch(preview + 'manifest.json')).json();
  assert.equal(manifest.source_sha256, before);
  const bindings = await (await fetch(preview + 'bindings.json')).json();
  assert.equal(bindings.lights.length, 4);
  assert.equal(new Set(bindings.lights.map(light => light.entity_id)).size, 4);
  for (const asset of ['house-view-panel.js', 'house-plan.json', 'media/textures.webp',
    manifest.stacked_ray_view.geometry.filename, manifest.stacked_ray_view.mobileGeometry.filename,
    manifest.stacked_ray_view.photons.filename, manifest.stacked_ray_view.skylight.filename]) {
    const response = await fetch(preview + asset);
    assert.equal(response.status, 200, asset);
    assert.ok((await response.arrayBuffer()).byteLength > 0, asset);
  }
  const download = await fetch(`${base}${ready.current.bundleUrl}`);
  assert.equal(download.headers.get('content-type'), 'application/zip');
  const archive = path.join(directory, 'model.zip');
  await writeFile(archive, Buffer.from(await download.arrayBuffer()));
  const packValidation = `
from pathlib import Path
import sys
sys.path.insert(0, sys.argv[1])
from model import install_bundle
model_id, bindings = install_bundle(Path(sys.argv[2]), Path(sys.argv[3]))
assert bindings['title'] == 'Fresh model'
assert not (Path(sys.argv[3]) / model_id / 'house-view-panel.js').exists()
`;
  execFileSync(python, ['-c', packValidation, path.join(root, 'custom_components/house_3d'), archive,
    path.join(directory, 'installed-models')]);
  const scene = JSON.parse(gunzipSync(await (await fetch(preview + 'house.json.gz')).arrayBuffer()));
  assert.equal(scene.levels[0].height, '260');
  assert.ok([...scene.rooms, ...scene.walls, ...scene.furniture, ...scene.lights]
    .every(item => item.level === 'level-default'));
  assert.equal(hash(await readFile(source)), before);

  await new Promise(resolve => server.close(resolve));
  server = await createLocalServer({ data, python });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await status()).current.id, ready.current.id);
  assert.equal((await upload('not a zip archive')).status, 202);
  const failed = await finished();
  assert.equal(failed.job.phase, 'error');
  assert.match(failed.job.detail, /BadZipFile/);
  assert.equal(failed.current.id, ready.current.id);
  assert.equal((await fetch(`${base}${failed.current.previewUrl}manifest.json`)).status, 200);
});
