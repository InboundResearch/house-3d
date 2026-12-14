// Build the installable Home Assistant integration with the original Pocket House demo.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultBindings } from './default-bindings.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const component = path.join(root, 'custom_components/house_3d');
const demo = path.join(component, 'demo');
const source = path.join(demo, 'Pocket House.sh3d');
const venv = path.join(root, process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python');
const python = process.env.HOUSE_VIEW_PYTHON ?? (existsSync(venv) ? venv : process.platform === 'win32' ? 'python' : 'python3');
const assets = await mkdtemp(path.join(os.tmpdir(), 'house-3d-demo-'));
try {
  await copyFile(path.join(root, 'LICENSE'), path.join(component, 'LICENSE'));
  execFileSync(python, ['tools/create_demo_house.py', source], { cwd: root, stdio: 'inherit' });
  execFileSync(python, ['tools/import_sh3d.py', source, '--output', assets], { cwd: root, stdio: 'inherit' });
  const scene = JSON.parse(gunzipSync(await readFile(path.join(assets, 'house.json.gz'))));
  await writeFile(path.join(assets, 'bindings.json'), JSON.stringify(defaultBindings(scene, 'Pocket House'), null, 2) + '\n');
  execFileSync(process.execPath, ['tools/build.mjs', '--assets', assets, '--authenticated-model',
    '--panel-tag', 'house-3d-panel', '--ios-canvas-copy', '--split-lighting',
    path.join(component, 'frontend'), demo], { cwd: root, stdio: 'inherit' });
  execFileSync(python, ['tools/package_marketplace.py'], { cwd: root, stdio: 'inherit' });
} finally {
  await rm(assets, { recursive: true, force: true });
}
