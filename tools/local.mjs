import http from 'node:http';
import { createReadStream, createWriteStream, existsSync } from 'node:fs';
import { mkdir, readFile, writeFile, rename, rm, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { parseArgs } from 'node:util';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defaultBindings } from './default-bindings.mjs';

const venvPython = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python';
const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.gz': 'application/gzip',
  '.webp': 'image/webp', '.zip': 'application/zip', '.txt': 'text/plain; charset=utf-8' };

function run(command, args, onOutput) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd: project });
    child.stdout.on('data', bytes => onOutput(bytes.toString()));
    child.stderr.on('data', bytes => onOutput(bytes.toString()));
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve() : reject(new Error(`Build process exited with code ${code}.`)));
  });
}

const previewHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>House 3D preview</title>
<style>html,body{margin:0;height:100%;background:#101923}house-view-panel{display:block;height:100dvh}
#error{color:#ffb5ac;font:16px system-ui;padding:30px}</style></head><body>
<div id="error" role="alert" hidden></div><script type="module">
import { previewState } from '/local/preview-state.js';
try {
  const bindings = await (await fetch('./bindings.json')).json();
  await import('./house-view-panel.js');
  const panel = document.createElement('house-view-panel');
  panel.panel = {config: {standalone: true}};
  panel.hass = previewState(bindings, new URL('./media/', location.href));
  document.body.append(panel);
} catch (error) {
  const message = document.querySelector('#error');
  message.textContent = error.message; message.hidden = false;
}
</script></body></html>`;

export async function createLocalServer({ data = path.join(project, '.local/first-run'),
  python = process.env.HOUSE_VIEW_PYTHON ?? (existsSync(path.join(project, venvPython))
    ? path.join(project, venvPython) : process.platform === 'win32' ? 'python' : 'python3'), execute = run } = {}) {
  data = path.resolve(data);
  await mkdir(data, { recursive: true });
  let current = null, job = null;
  try { current = JSON.parse(await readFile(path.join(data, 'current.json'), 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }

  const json = (res, code, value) => {
    res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(value));
  };
  async function serve(res, filename) {
    try {
      if (!(await stat(filename)).isFile()) throw Object.assign(new Error(), { code: 'ENOENT' });
      res.writeHead(200, { 'Content-Type': types[path.extname(filename)] ?? 'application/octet-stream',
        'Cache-Control': 'no-store' });
      await pipeline(createReadStream(filename), res);
    } catch (error) {
      if (!res.headersSent) json(res, error.code === 'ENOENT' ? 404 : 500, { error: 'File unavailable.' });
      else res.destroy();
    }
  }

  async function build(candidate, directory) {
    const assets = path.join(directory, 'assets'), output = path.join(directory, 'dist');
    let log = '';
    const report = text => { log = (log + text).slice(-6000); candidate.detail = log; };
    try {
      candidate.phase = 'importing';
      await execute(python, [path.join(project, 'tools/import_sh3d.py'),
        path.join(directory, 'source.sh3d'), '--output', assets], report);
      const scene = JSON.parse(gunzipSync(await readFile(path.join(assets, 'house.json.gz'))));
      const bindings = defaultBindings(scene, candidate.title);
      await writeFile(path.join(assets, 'bindings.json'), JSON.stringify(bindings, null, 2) + '\n');
      candidate.phase = 'building';
      await execute(process.execPath, [path.join(project, 'tools/build.mjs'),
        '--assets', assets, output, path.join(output, 'media')], report);
      const bundle = path.join(output, 'house-3d-model.zip');
      await execute(python, [path.join(project, 'tools/pack_model.py'), output, bundle], report);
      const manifest = JSON.parse(await readFile(path.join(output, 'manifest.json'), 'utf8'));
      const next = { id: candidate.id, title: candidate.title, fileName: candidate.fileName,
        previewUrl: `/preview/${candidate.id}/`, counts: manifest.counts,
        bundleUrl: existsSync(bundle) ? `/preview/${candidate.id}/house-3d-model.zip` : null,
        missingTextures: manifest.missing_obj_maps ?? [], proxyModels: manifest.proxy_models ?? [] };
      await writeFile(path.join(data, 'current.json.tmp'), JSON.stringify(next, null, 2));
      await rename(path.join(data, 'current.json.tmp'), path.join(data, 'current.json'));
      current = next;
      candidate.phase = 'ready';
      candidate.detail = '';
    } catch (error) {
      candidate.phase = 'error';
      candidate.error = error.message;
      // Failed drafts can be retried without replacing the accepted preview.
      await rm(directory, { recursive: true, force: true });
    }
  }

  const server = http.createServer(async (req, res) => {
    try {
      const hostname = (req.headers.host ?? '').split(':')[0];
      if (!['localhost', '127.0.0.1'].includes(hostname)) {
        json(res, 403, { error: 'This preview is available on localhost only.' }); return;
      }
      const url = new URL(req.url, `http://${req.headers.host}`);
      if (req.method === 'GET' && url.pathname === '/api/status') {
        json(res, 200, { current, job }); return;
      }
      if (req.method === 'POST' && url.pathname === '/api/import') {
        if (req.headers.origin && req.headers.origin !== url.origin) {
          json(res, 403, { error: 'Upload from the local House 3D page.' }); return;
        }
        if (job && !['ready', 'error'].includes(job.phase)) {
          json(res, 409, { error: 'An import is already running.' }); return;
        }
        const fileName = path.basename(decodeURIComponent(req.headers['x-model-name'] ?? ''));
        if (!fileName.toLowerCase().endsWith('.sh3d')) {
          json(res, 400, { error: 'Choose a Sweet Home 3D (.sh3d) file.' }); return;
        }
        const candidate = job = { id: randomUUID(), fileName,
          title: fileName.slice(0, -5), phase: 'uploading', detail: '' };
        const directory = path.join(data, candidate.id);
        await mkdir(directory);
        let bytes = 0;
        const limit = new Transform({ transform(chunk, encoding, callback) {
          bytes += chunk.length;
          callback(bytes > 512 * 1024 * 1024 ? new Error('The model exceeds 512 MB.') : null, chunk);
        } });
        try { await pipeline(req, limit, createWriteStream(path.join(directory, 'source.sh3d'))); }
        catch (error) {
          candidate.phase = 'error'; candidate.error = error.message;
          await rm(directory, { recursive: true, force: true });
          if (!res.destroyed) json(res, 400, { error: error.message });
          return;
        }
        candidate.phase = 'importing';
        json(res, 202, { id: candidate.id });
        void build(candidate, directory);
        return;
      }
      if (req.method !== 'GET') { json(res, 405, { error: 'Method not allowed.' }); return; }
      if (url.pathname === '/') { await serve(res, path.join(project, 'local/index.html')); return; }
      const localFiles = { '/local/app.js': 'local/app.js', '/local/style.css': 'local/style.css',
        '/local/preview-state.js': 'src/preview-state.js' };
      if (Object.hasOwn(localFiles, url.pathname)) {
        await serve(res, path.join(project, localFiles[url.pathname])); return;
      }
      const match = /^\/preview\/([a-f0-9-]{36})\/(.*)$/.exec(url.pathname);
      if (match) {
        const root = path.join(data, match[1], 'dist');
        if (!match[2]) {
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(previewHtml); return;
        }
        const file = path.resolve(root, decodeURIComponent(match[2]));
        if (!file.startsWith(root + path.sep)) { json(res, 403, { error: 'Invalid asset path.' }); return; }
        await serve(res, file); return;
      }
      json(res, 404, { error: 'Not found.' });
    } catch (error) {
      if (!res.headersSent && !res.destroyed) json(res, 500, { error: error.message });
    }
  });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { values } = parseArgs({ options: { port: { type: 'string', default: '8767' }, data: { type: 'string' } } });
  const server = await createLocalServer({ data: values.data });
  server.listen(Number(values.port), '127.0.0.1', () =>
    console.log(`House 3D local import: http://localhost:${server.address().port}`));
}
