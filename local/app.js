const $ = selector => document.querySelector(selector);
let currentId, uploading = false, polling = false;
const phases = { uploading: 'Uploading your model…', importing: 'Reading your model…', building: 'Building your preview…' };

function showCurrent(current) {
  if (!current || currentId === current.id) return;
  $('#model-summary').hidden = false;
  $('#model-title').textContent = current.title;
  const c = current.counts;
  $('#model-counts').textContent = `${c.levels} ${c.levels === 1 ? 'floor' : 'floors'} · ${c.rooms} ${c.rooms === 1 ? 'room' : 'rooms'} · ${c.lights} modeled lights`;
  $('#open-preview').href = current.previewUrl;
  $('#download-bundle').hidden = !current.bundleUrl;
  $('#bundle-note').hidden = Boolean(current.bundleUrl);
  if (current.bundleUrl) $('#download-bundle').href = current.bundleUrl;
  else $('#bundle-note').textContent = current.bundleUrl === null
    ? 'The model is too large for Home Assistant upload. The local preview is still available.'
    : 'Import this file again to download a Home Assistant bundle.';
  const warnings = $('#warnings');
  warnings.replaceChildren();
  const notes = [
    ...current.missingTextures.map(([material, texture]) => `Missing texture: ${texture} (${material}). Using material color.`),
    ...current.proxyModels.map(model => `Simplified model: ${model}. Using a box proxy.`),
  ];
  warnings.hidden = !notes.length;
  if (notes.length) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = `${notes.length} import ${notes.length === 1 ? 'note' : 'notes'}`;
    const list = document.createElement('ul');
    for (const note of notes) { const item = document.createElement('li'); item.textContent = note; list.append(item); }
    details.append(summary, list); warnings.append(details);
  }
  currentId = current.id;
  $('#empty').hidden = true;
  $('#viewer').hidden = false;
  $('#viewer').src = current.previewUrl;
  $('#viewer').title = `${current.title} · House 3D preview`;
}

function showError(message, detail = '') {
  $('#error').hidden = false;
  $('#error-message').textContent = message;
  $('#error-detail').textContent = detail;
  $('#error details').hidden = !detail;
}

async function refresh() {
  if (polling) return;
  polling = true;
  try {
    const response = await fetch('/api/status');
    if (!response.ok) throw new Error('The local preview service is unavailable.');
    const { current, job } = await response.json();
    showCurrent(current);
    const active = uploading || Boolean(job && phases[job.phase]);
    $('#choose').disabled = active;
    $('#choose').firstChild.textContent = current ? 'Choose another .sh3d file ' : 'Choose a .sh3d file ';
    $('#progress').hidden = !active;
    $('#phase').textContent = uploading ? phases.uploading : phases[job?.phase] ?? '';
    $('#file-hint').textContent = job && active ? job.fileName : 'Or drop your file into the preview area.';
    if (job?.phase === 'error' && !uploading) showError(job.error, job.detail);
  } catch (error) { showError(error.message); }
  finally { polling = false; }
}

async function upload(file) {
  if (!file || uploading || $('#choose').disabled) return;
  if (!file.name.toLowerCase().endsWith('.sh3d')) { showError('Choose a Sweet Home 3D (.sh3d) file.'); return; }
  uploading = true;
  $('#choose').disabled = true;
  $('#error').hidden = true;
  $('#progress').hidden = false;
  $('#phase').textContent = phases.uploading;
  $('#file-hint').textContent = file.name;
  try {
    const response = await fetch('/api/import', { method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream', 'X-Model-Name': encodeURIComponent(file.name) }, body: file });
    if (!response.ok) throw new Error((await response.json()).error);
  } catch (error) { showError(error.message); }
  finally { uploading = false; $('#file').value = ''; await refresh(); }
}

$('#choose').onclick = () => $('#file').click();
$('#file').onchange = event => upload(event.target.files[0]);
let dragDepth = 0;
document.addEventListener('dragenter', event => {
  event.preventDefault(); dragDepth++; $('#drop-overlay').hidden = false;
});
document.addEventListener('dragover', event => event.preventDefault());
document.addEventListener('dragleave', () => { if (--dragDepth <= 0) { dragDepth = 0; $('#drop-overlay').hidden = true; } });
document.addEventListener('drop', event => {
  event.preventDefault(); dragDepth = 0; $('#drop-overlay').hidden = true;
  upload(event.dataTransfer.files[0]);
});
await refresh();
setInterval(refresh, 1000);
