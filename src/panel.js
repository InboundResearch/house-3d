import { doorPoseMask } from './door-pose.js';
import { HouseLite } from './lite-view.js';
import { decodeLiteGeometry } from './lite-geometry.js';
import { initialView, mobileDevice, VIEW_LABELS } from './view-mode.js';
import { watchViewActivity } from './view-activity.js';
import { MIN_FIELD_OF_VIEW, MAX_FIELD_OF_VIEW } from './camera-perspective.js';
import { readViewSelection, readViewPose, saveViewState, readResolutionMultiplier, saveResolutionMultiplier,
  readFieldOfView, saveFieldOfView,
  rendererFeatures, readRenderExperiments, saveRenderExperiments } from './view-state.js';
import { readGzip } from './read-gzip.js';
import { RenderDiagnostics } from './render-diagnostics.js';
import { SAMPLE_HEATMAP_DEFAULT_EXPONENT, SAMPLE_HEATMAP_MIN_SAMPLES, SAMPLE_HEATMAP_MIN_EXPONENT,
  SAMPLE_HEATMAP_MAX_EXPONENT, sampleHeatmapGradient } from './sample-heatmap.js';
import { shadeBottom } from './shade-position.js';
import { decodeStackGeometry } from './stack-geometry.js';
import { roomConnectivity } from './room-connectivity.js';
import { HouseTracer } from './tracer.js';
import { GraphicsContextError } from './webgl.js';
import { PhotonCache } from './photon-cache.js';
import { daylightChanged, daylightState } from './daylight.js';
import { localDate, previewSun } from './solar-preview.js';
import { previewDaylight } from './preview-state.js';
import { DEFAULT_HOUSING_CLEARANCE, lightState } from './lighting.js';
import { createTextureArray, loadMobileAtlas, loadTexturePixels } from './textures.js';

const base = new URL('.',import.meta.url);
const roomGraphConfig = typeof HOUSE_3D_ROOM_GRAPH === 'undefined' ? null : HOUSE_3D_ROOM_GRAPH;
const authenticatedModel = typeof HOUSE_3D_AUTHENTICATED_MODEL !== 'undefined' && HOUSE_3D_AUTHENTICATED_MODEL;
const viewStateKey = `house-view:${base.pathname}`;
const MIN_EXPOSURE = -12;
const MAX_EXPOSURE = 3;
const EXPOSURE_STEP = .5;
const TRACER_RELEASE_MS = 3 * 60_000;
const GRAPHICS_RELEASE_MS = 750;
const RAY_TESTS = {
  baseline: {},
  'no-shadows': { noShadows: true },
  fixed: { fixedSamples: 128 },
  'no-shadows-fixed': { noShadows: true, fixedSamples: 128 },
};
export class HouseViewPanel extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});}
  set hass(value) {
    this._hass = value;
    if (value) this.resolveHass?.(value);
    if (!this.renderActive) return;
    if (this.tracer) this.tracer.queueSceneUpdate(() => this.updateFromHass());
    else this.updateFromHass();
  }

  updateFromHass() {
    if (this.tracer || this.liteView) {
      try {
        this.updateTitle();
        this.updateDoorPoses();
        this.updateShades();
        this.updateLights();
        this.updateDaylight();
      } catch (error) {
        this.handleViewError(error, this.generation);
      }
    }
  }
  setViewActive(active) {
    // A frozen background tab may skip the timer until it becomes visible.
    if (active && this.tracerReleaseAt && Date.now() >= this.tracerReleaseAt) {
      this.releaseInactiveTracer();
    }
    this.renderActive = active;
    if (active) {
      this.clearTracerRelease();
      if (this.tracerSuspended) {
        this.changeView('tracer');
        return;
      }
    } else if (this.viewMode === 'tracer' && this.viewAbort && !this.viewAbort.signal.aborted) {
      this.tracerReleaseAt = Date.now() + TRACER_RELEASE_MS;
      this.tracerReleaseTimer = setTimeout(() => this.releaseInactiveTracer(), TRACER_RELEASE_MS);
    }
    (this.tracer ?? this.liteView)?.setActive(active);
    if (active) {
      if (this.tracer) this.tracer.queueSceneUpdate(() => this.updateFromHass());
      else this.updateFromHass();
    }
  }

  clearTracerRelease() {
    clearTimeout(this.tracerReleaseTimer);
    this.tracerReleaseTimer = null;
    this.tracerReleaseAt = null;
  }

  releaseInactiveTracer() {
    if (this.renderActive || this.viewMode !== 'tracer') return;
    this.saveView();
    this.generation++;
    this.disposeView();
    this.tracerSuspended = true;
  }
  get hass(){return this._hass;}
  set panel(value){this._panel=value;}
  get poseKey() {
    const model = this._panel?.config?.assets_url;
    return model ? `${viewStateKey}:${model}` : viewStateKey;
  }
  connectedCallback(){this.initialize();}
  disconnectedCallback(){
    this.saveView();
    this.generation++;
    this.abort?.abort();
    this.disposeView();
    this.activity?.dispose();
    this.daylightPreview = null;
    this.tracerSuspended = false;
  }

  saveView() {
    if (!this.floorLights || !this.levelId) return;
    this.cameraPose = (this.tracer ?? this.liteView)?.cameraPose();
    saveViewState(this.poseKey, this.viewMode, this.levelId, this.cameraPose);
  }

  disposeView() {
    if (this.renderProgress) this.renderProgress.hidden = true;
    this.clearTracerRelease();
    this.viewAbort?.abort();
    this.floorAbort?.abort();
    this.tracer?.dispose();
    this.liteView?.dispose();
    this.tracer = null;
    this.failedSkylight = null;
    this.liteView = null;
    this.exposureView = null;
    this.stackDoors = null;
    this.floorLights = null;
    this.floorDoors = null;
    this.lightSignature = null;
    this.shadeSignature = null;
    this.rasterFloors = null;
    this.rasterDoorUpdate = null;
    this.appliedDaylight = null;
    this.appliedPreview = null;
    this.textureNotice = '';
  }
  async initialize(){
    const generation=this.generation=(this.generation??0)+1;
    this.abort = new AbortController();
    const query = new URLSearchParams(location.search);
    this.prioritizeNoise = query.get('tile-order') !== 'fifo';
    this.fieldOfView = readFieldOfView(viewStateKey);
    this.renderExperiments = readRenderExperiments(viewStateKey);
    const moduleURL = new URL(import.meta.url);
    const revision = /\/house-view-renderer-([a-f0-9]+)\.js$/.exec(moduleURL.pathname)?.[1];
    this.renderDiagnostics ??= new RenderDiagnostics(`${viewStateKey}:diagnostics-v1`,
      revision ?? moduleURL.searchParams.get('v') ?? undefined);
    this.shadowRoot.innerHTML=`<style>
      :host{display:block;height:100dvh;background:#101923;color:#e6edf5;font:14px var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
      *{box-sizing:border-box}
      [hidden]{display:none!important}
      .viewport{position:relative;height:100%;overflow:hidden;isolation:isolate}
      .render{position:absolute;inset:0;touch-action:none}
      .render canvas{display:block}
      .loading{position:absolute;z-index:3;inset:0;display:grid;place-content:center;text-align:center;padding:30px;color:#b8cde1;pointer-events:none}
      .error{color:#ffb5ac}
      .reset-graphics{position:absolute;z-index:4;top:calc(50% + 42px);left:50%;transform:translateX(-50%)}
      button,select,input[type=date],input[type=time]{font:inherit;color:inherit;background:#223347;border:1px solid #40556e;border-radius:7px;padding:7px 10px;min-height:40px;max-width:100%}
      select{appearance:none;padding-inline-end:28px;background-image:linear-gradient(45deg,transparent 50%,#b9cee2 50%),linear-gradient(135deg,#b9cee2 50%,transparent 50%);background-position:calc(100% - 14px) 50%,calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat}
      button,select,summary,input[type=range]{cursor:pointer}
      button:hover,summary:hover{background:#304862}
      :is(button,select,input,summary):focus-visible{outline:2px solid #84c9ff;outline-offset:2px}
      button[disabled]{opacity:.55;cursor:default}
      label{display:flex;align-items:center;gap:7px;min-height:32px}
      input[type=checkbox]{width:17px;height:17px;accent-color:#85bfff}
      .floor-control{position:absolute;z-index:1;inset-inline-start:max(4px,env(safe-area-inset-left));top:18%;width:44px;height:clamp(112px,34dvh,220px);touch-action:none}
      .floor-slider{position:absolute;inset:0;margin:0;width:100%;height:100%;writing-mode:vertical-lr;direction:rtl;appearance:none;background:transparent;touch-action:none}
      .floor-slider::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border:2px solid #101923;border-radius:50%;background:#c7e3ff;box-shadow:0 0 0 1px #91b8db}
      .floor-slider::-moz-range-thumb{width:14px;height:14px;border:2px solid #101923;border-radius:50%;background:#c7e3ff;box-shadow:0 0 0 1px #91b8db}
      .floor-slider:focus-visible{outline:none}
      .floor-slider:focus-visible::-webkit-slider-thumb{outline:2px solid #84c9ff;outline-offset:2px}
      .floor-slider:focus-visible::-moz-range-thumb{outline:2px solid #84c9ff;outline-offset:2px}
      .floor-ticks{position:absolute;inset:9px 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;pointer-events:none}
      .floor-ticks::before{content:'';position:absolute;inset:-3px auto;width:4px;border-radius:2px;background:#152437;box-shadow:0 0 0 1px #7694b2}
      .floor-ticks span{z-index:0;width:8px;height:2px;border-radius:1px;background:#91acc9}
      .view-options{position:absolute;z-index:2;top:0;right:max(6px,env(safe-area-inset-right))}
      .view-options>summary{display:grid;place-items:start center;margin-inline-start:auto;list-style:none;width:44px;height:44px;border-radius:8px}
      .view-options>summary::-webkit-details-marker{display:none}
      .arrow{display:grid;place-items:center;width:25px;height:25px;border-radius:6px;background:#101923;color:#ddebfa}
      .arrow::before{content:'';width:7px;height:7px;border-right:1.5px solid;border-bottom:1.5px solid;transform:translateY(-2px) rotate(45deg)}
      .view-options[open] .arrow::before{transform:translateY(2px) rotate(225deg)}
      .controls{position:absolute;top:calc(100% + 3px);right:0;width:min(278px,calc(100vw - 20px));max-height:calc(100dvh - 64px - env(safe-area-inset-top));padding:10px;display:grid;gap:8px;overflow:auto;overscroll-behavior:contain;background:#101923;border:1px solid #40556e;border-radius:9px;box-shadow:0 6px 24px #0005}
      .control-group{display:grid;gap:6px;min-width:0;padding-top:8px;border-top:1px solid #30445a}
      .control-heading{margin:0;font-size:12px;font-weight:600;color:#b8cde1}
      .camera-buttons,.exposure,.daylight-custom{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .camera-buttons button{flex:1}
      .exposure{flex-wrap:nowrap}
      .select-control{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .select-control select{min-width:70px}
      .sample-scale-heading,.sample-legend,.fov-heading{display:flex;justify-content:space-between;align-items:center}
      .sample-scale input,.fov-control input{display:block;width:100%;height:32px;margin:0;accent-color:#85bfff}
      .fov-control output{font-variant-numeric:tabular-nums}
      .sample-legend{position:relative;padding-top:9px;font-size:12px;color:#b8cde1;font-variant-numeric:tabular-nums}
      .sample-legend::before{content:'';position:absolute;inset:0 0 auto;height:5px;border-radius:3px;background:${sampleHeatmapGradient}}
      .render-progress{position:absolute;z-index:1;top:2px;right:calc(max(6px,env(safe-area-inset-right)) + 48px);padding:4px 7px;border-radius:5px;background:#101923df;color:#e6edf5;font-size:12px;font-variant-numeric:tabular-nums;pointer-events:none}
      .exposure>span{margin-inline-end:auto}
      .exposure button{touch-action:manipulation;min-width:40px}
      .exposure-reset{font-variant-numeric:tabular-nums}
      .daylight-controls{display:grid;gap:7px}
      .daylight-custom input{color-scheme:dark;min-width:0;flex:1 1 100px}
      .status{margin:0;color:#b8cde1}
      .diagnostics-output{width:100%;min-height:84px;resize:vertical;color:#e6edf5;background:#101923;border:1px solid #40556e;border-radius:5px;padding:6px}
    </style><main class="viewport" aria-label="House 3D">
      <div class="render"></div><div class="loading" role="status">Loading house geometry…</div>
      <button class="reset-graphics" hidden>Restart graphics</button>
      <span class="render-progress" hidden></span>
      <div class="floor-control" hidden>
        <div class="floor-ticks" aria-hidden="true"></div>
        <input class="floor-slider" type="range" min="0" step="1" aria-label="Floor" aria-orientation="vertical" disabled>
      </div>
      <details class="view-options">
        <summary aria-label="View options"><span class="arrow" aria-hidden="true"></span></summary>
        <div class="controls">
          <select class="view-select" aria-label="View" disabled>
            ${Object.entries(VIEW_LABELS).map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}
          </select>

          <section class="control-group" aria-labelledby="camera-controls-heading" data-orbit hidden>
            <h2 class="control-heading" id="camera-controls-heading">Camera</h2>
            <div class="camera-buttons">
              <button class="perspective">Orbit view</button><button class="top">Top view</button>
            </div>
            <div class="fov-control">
              <div class="fov-heading"><label for="camera-fov">Vertical field of view</label><output for="camera-fov"></output></div>
              <input type="range" id="camera-fov" min="${MIN_FIELD_OF_VIEW}" max="${MAX_FIELD_OF_VIEW}" step="1">
            </div>
            <label data-tracer hidden><input class="raster-preview" type="checkbox">Raster preview</label>
          </section>

          <section class="control-group" aria-labelledby="render-controls-heading" data-tracer hidden>
            <h2 class="control-heading" id="render-controls-heading">Rendering</h2>
            <label><input class="model-view" type="checkbox">Model view</label>
            <div class="select-control">
              <label for="ray-resolution">Resolution</label>
              <select class="resolution-scale" id="ray-resolution">
                <option value="1">1×</option>
                <option value="2">2×</option>
                <option value="3">3×</option>
              </select>
            </div>
            <div class="select-control">
              <label for="ray-tile-order">Tile order</label>
              <select id="ray-tile-order">
                <option value="noise">Noise priority</option>
                <option value="fifo">FIFO</option>
              </select>
            </div>
            <div class="select-control">
              <label for="ray-indicator">Render indicator</label>
              <select class="render-indicator" id="ray-indicator">
                <option value="off">Off</option>
                <option value="tiles">Active tiles</option>
                <option value="samples">Sample count</option>
              </select>
            </div>
            <div class="sample-scale" hidden>
              <div class="sample-scale-heading">
                <label for="ray-sample-exponent">Red threshold</label><span class="sample-power" aria-hidden="true"></span>
              </div>
              <input type="range" id="ray-sample-exponent" min="${SAMPLE_HEATMAP_MIN_EXPONENT}" max="${SAMPLE_HEATMAP_MAX_EXPONENT}" step="1">
              <div class="sample-legend"><span>≤ ${SAMPLE_HEATMAP_MIN_SAMPLES} spp</span><span class="sample-threshold"></span></div>
            </div>
          </section>

          <section class="control-group" aria-labelledby="lighting-controls-heading" data-orbit hidden>
            <h2 class="control-heading" id="lighting-controls-heading">Lighting</h2>
            <div class="exposure" role="group" aria-label="Exposure">
              <span aria-hidden="true">Exposure</span>
              <button class="exposure-step exposure-down" type="button" aria-label="Decrease exposure">−</button>
              <button class="exposure-reset" type="button" title="Reset automatic exposure" aria-label="Reset automatic exposure (0 EV)">Auto 0 EV</button>
              <button class="exposure-step exposure-up" type="button" aria-label="Increase exposure">+</button>
            </div>
            <div class="daylight-controls">
              <select class="daylight-mode" aria-label="Daylight">
                <option value="live">Live daylight</option>
                <option value="sunny">Sunny · 2 PM</option>
                <option value="cloudy">Cloudy · 2 PM</option>
                <option value="sunrise">Sunrise</option>
                <option value="night">10 PM</option>
                <option value="custom">Custom time</option>
              </select>
              <div class="daylight-custom" hidden>
                <input class="daylight-date" type="date" aria-label="Preview date">
                <input class="daylight-time" type="time" value="14:00" aria-label="Preview time">
                <select class="daylight-clouds" aria-label="Preview sky">
                  <option value="0">Sunny</option>
                  <option value="50">Partly cloudy</option>
                  <option value="100">Cloudy</option>
                </select>
              </div>
            </div>
          </section>

          <div class="control-group">
            <p class="status" role="status" hidden></p>
            <label data-tracer hidden><input class="gpu-pass-trace" type="checkbox">GPU pass trace</label>
            <button class="copy-diagnostics" type="button">Copy renderer diagnostics</button>
            <textarea class="diagnostics-output" aria-label="Renderer diagnostics" readonly hidden></textarea>
            <button class="reload-renderer" type="button" hidden>Reload renderer</button>
            <p class="status reload-renderer-status" role="status" hidden></p>
            <button class="menu">Open sidebar</button>
          </div>
        </div>
      </details>
    </main>`;
    const $=s=>this.shadowRoot.querySelector(s);
    $('.reset-graphics').onclick = () => this.reloadGraphics();
    $('.copy-diagnostics').onclick = () => this.copyRenderDiagnostics();
    const reload = $('.reload-renderer');
    reload.hidden = !this.reloadRenderer;
    reload.onclick = async () => {
      const status = $('.reload-renderer-status');
      reload.disabled = true;
      reload.textContent = 'Reloading…';
      status.hidden = true;
      try {
        await this.reloadRenderer();
      } catch (error) {
        console.error('House 3D:', error);
        status.textContent = 'Could not reload the renderer. Try again.';
        status.hidden = false;
      } finally {
        reload.textContent = 'Reload renderer';
        reload.disabled = false;
      }
    };
    const viewport = $('.viewport');
    const options = $('.view-options');
    if (query.get('debug') === '1') options.open = true;
    const render = $('.render');
    this.renderProgress = $('.render-progress');
    const indicator = $('.render-indicator');
    indicator.value = this.renderIndicator ?? 'off';
    indicator.onchange = () => {
      this.renderIndicator = indicator.value;
      this.updateRenderIndicator();
    };
    const sampleExponent = $('#ray-sample-exponent');
    this.sampleHeatExponent ??= SAMPLE_HEATMAP_DEFAULT_EXPONENT;
    sampleExponent.value = this.sampleHeatExponent;
    const updateSampleScale = () => {
      this.sampleHeatExponent = sampleExponent.valueAsNumber;
      const redCount = (2 ** this.sampleHeatExponent).toLocaleString();
      $('.sample-power').textContent = `2^${this.sampleHeatExponent}`;
      $('.sample-threshold').textContent = `≥ ${redCount} spp`;
      sampleExponent.setAttribute('aria-valuetext', `${redCount} samples per pixel`);
      this.tracer?.setSampleHeatExponent(this.sampleHeatExponent);
    };
    sampleExponent.oninput = updateSampleScale;
    updateSampleScale();
    const fov = $('#camera-fov');
    fov.value = this.fieldOfView;
    const updateFov = () => {
      this.fieldOfView = fov.valueAsNumber;
      $('.fov-control output').value = `${this.fieldOfView}°`;
      fov.setAttribute('aria-valuetext', `${this.fieldOfView} degrees`);
      (this.tracer ?? this.liteView)?.setFieldOfView(this.fieldOfView);
    };
    fov.oninput = updateFov;
    fov.onchange = fov.ontouchend = () => {
      updateFov();
      saveFieldOfView(viewStateKey, this.fieldOfView);
      this.saveView();
    };
    updateFov();
    const tileOrder = $('#ray-tile-order');
    tileOrder.value = this.prioritizeNoise ? 'noise' : 'fifo';
    tileOrder.onchange = () => {
      this.saveView();
      const url = new URL(location.href);
      url.searchParams.set('debug', '1');
      if (tileOrder.value === 'fifo') url.searchParams.set('tile-order', 'fifo');
      else url.searchParams.delete('tile-order');
      location.assign(url.href);
    };
    for (const [selector, option, apply] of [
      ['.raster-preview', 'rasterPreview', enabled => this.tracer?.setRasterPreview(enabled)],
      ['.gpu-pass-trace', 'gpuPassTrace', enabled => this.tracer?.setGpuPassTrace(enabled)],
    ]) {
      const control = $(selector);
      control.checked = this.renderExperiments[option];
      control.onchange = () => {
        this.renderExperiments[option] = control.checked;
        saveRenderExperiments(viewStateKey, this.renderExperiments);
        apply(control.checked);
      };
    }
    const resolution = $('.resolution-scale');
    this.resolutionMultiplier = readResolutionMultiplier(viewStateKey);
    resolution.value = this.resolutionMultiplier;
    resolution.onchange = () => {
      this.resolutionMultiplier = Number(resolution.value);
      saveResolutionMultiplier(viewStateKey, this.resolutionMultiplier);
      try {
        this.tracer?.setResolutionMultiplier(this.resolutionMultiplier);
      } catch (error) {
        this.handleViewError(error, this.generation);
      }
    };
    const adjustCamera = action => () => {
      const view = this.tracer ?? this.liteView;
      if (!view || !this.floorLights) return;
      action(view);
      this.saveView();
    };
    $('.top').onclick = adjustCamera(view => view.view('top'));
    $('.perspective').onclick = adjustCamera(view => view.view('perspective'));
    window.addEventListener('pagehide', () => this.saveView(), { signal: this.abort.signal });
    this.activity = watchViewActivity(render, active => this.setViewActive(active));
    viewport.onpointerdown = event => {
      if (!options.contains(event.target)) options.open = false;
    };
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && options.open && this.renderActive) {
        event.preventDefault();
        options.open = false;
        $('summary').focus();
      }
    }, { signal: this.abort.signal });
    // Touch gestures on the model should stay inside the dashboard.
    for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
      render.addEventListener(type, event => event.stopPropagation(), { passive: true });
    }
    $('.menu').onclick = () => {
      options.open = false;
      this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
    };
    try {
      const signal = this.abort.signal;
      // Fetch a fresh small manifest because Home Assistant serves /local with
      // a long cache lifetime. All larger assets have a content revision.
      this.manifest = await (await this.readAsset(`manifest.json?refresh=${Date.now()}`, signal, true)).json();
      const { asset_sha256, bindings_sha256, schema } = this.manifest;
      if (schema !== 3 || !bindings_sha256) {
        throw new Error('The House 3D asset version is out of date.');
      }
      this.bindings = await (await this.readAsset(`bindings.json?v=${bindings_sha256}`, signal)).json();
      if (generation !== this.generation) return;
      this.updateTitle();
      this.features = rendererFeatures(this.bindings.renderer, this._panel?.config?.renderer);
      this.renderDiagnostics.modelRevision = asset_sha256;
      this.bindingsById = new Map(this.bindings.lights.map(binding => [binding.entity_id, binding]));
      const requestedView = query.get('view');
      this.setupRayTest(query.get('ray-test'));
      this.noBounce = Boolean(this.rayTest) || query.get('ray-debug') === 'no-bounce';
      this.renderDiagnostics.rayMode = this.noBounce ? 'no-bounce' : 'full';
      const coarse = matchMedia('(pointer: coarse) and (max-width: 1000px)').matches;
      this.mobile = mobileDevice(navigator, coarse);
      const select = $('.view-select');
      select.onchange = () => this.changeView(select.value);
      select.disabled = false;
      this.setupDaylightControls();
      this.setupExposureControls();
      const saved = readViewSelection(this.poseKey);
      this.levelId = saved?.levelId ?? this.levelId;
      this.cameraPose = readViewPose(this.poseKey, saved) ?? this.cameraPose;
      await this.changeView(initialView(this.rayTest ? 'tracer' : requestedView, saved?.mode));
    } catch (error) {
      if (generation === this.generation) this.error(error);
    }
  }

  async readAsset(name, signal, fresh = false) {
    const hass = authenticatedModel ? await this.getHass(signal) : null;
    signal.throwIfAborted();
    const options = { signal, cache: fresh ? 'no-store' : authenticatedModel ? 'no-cache' : 'default' };
    const response = authenticatedModel
      ? await hass.fetchWithAuth(`${this._panel?.config?.assets_url ?? '/api/house-view/assets/'}${name}`, options)
      : await fetch(new URL(name, base), options);
    if (!response.ok) throw new Error(`Could not load ${name.split('?')[0]} (${response.status}).`);
    return response;
  }

  readTexture(name, hass, signal) {
    return this._panel?.config?.assets_url ? this.readAsset(name, signal)
      : hass.fetchWithAuth(`/media/local/house-view/${name}`, { signal, cache: 'no-cache' });
  }

  getHass(signal) {
    if (signal.aborted) return null;
    if (this._hass) return this._hass;
    return new Promise(resolve => {
      const cancel = () => finish(null);
      const finish = value => {
        signal.removeEventListener('abort', cancel);
        if (this.resolveHass === finish) this.resolveHass = null;
        resolve(value);
      };
      this.resolveHass = finish;
      signal.addEventListener('abort', cancel, { once: true });
    });
  }

  setupRayTest(preset) {
    this.rayTest = Object.hasOwn(RAY_TESTS, preset) ? preset : undefined;
    this.renderDiagnostics.rayTest = this.rayTest;
    if (!this.rayTest) return;
    this.shadowRoot.querySelector('.copy-diagnostics').textContent = 'Copy ray test results';
  }

  async copyRenderDiagnostics() {
    const output = this.shadowRoot.querySelector('.diagnostics-output');
    const button = this.shadowRoot.querySelector('.copy-diagnostics');
    const report = JSON.stringify(this.renderDiagnostics.report({ testsOnly: Boolean(this.rayTest) }), null, 2);
    try {
      await navigator.clipboard.writeText(report);
      output.hidden = true;
      button.textContent = this.rayTest ? 'Copy ray test results ✓' : 'Copy renderer diagnostics ✓';
    } catch {
      output.value = report;
      output.hidden = false;
      output.focus();
      output.select();
    }
  }

  reloadGraphics() {
    return this.changeView(this.viewMode, { recoverGraphics: true });
  }

  async changeView(mode, { recoverGraphics = false } = {}) {
    this.saveView();
    if (recoverGraphics && mode === 'tracer') {
      this.conservativeTracer = true;
      if (this.mobile) {
        this.resolutionMultiplier = 1;
        this.shadowRoot.querySelector('.resolution-scale').value = '1';
      }
    }
    const generation = ++this.generation;
    this.disposeView();
    this.tracerSuspended = false;
    this.viewAbort = new AbortController();
    const signal = this.viewAbort.signal;
    this.viewMode = mode;
    this.viewNotice = recoverGraphics && this.mobile && mode === 'tracer' ? 'Restarted graphics at 1×.' : '';
    const $ = selector => this.shadowRoot.querySelector(selector);
    $('.view-select').value = mode;
    $('.floor-slider').disabled = true;
    $('.floor-control').hidden = true;
    $('.reset-graphics').hidden = true;
    this.shadowRoot.querySelectorAll('[data-orbit], [data-tracer]').forEach(control => {
      control.hidden = true;
    });
    this.updateViewNotice();
    const loading = $('.loading');
    loading.classList.remove('error');
    loading.textContent = recoverGraphics ? 'Restarting graphics…' : 'Loading 3D view…';
    loading.hidden = false;
    try {
      // The old renderer has been disposed. Give WebKit a turn to release its
      // canvas and GPU resources before allocating another context.
      if (recoverGraphics) await new Promise(resolve => setTimeout(resolve, GRAPHICS_RELEASE_MS));
      await this.activity.whenActive(signal);
      if (signal.aborted) return;
      if (mode === 'lite') this.startLite(generation);
      else await this.startTracer(generation);
    } catch (error) {
      this.handleViewError(error, generation);
    }
  }

  handleViewError(error, generation) {
    if (generation !== this.generation) return;
    if (this.viewMode === 'tracer') {
      const detail = error instanceof GraphicsContextError ? error.message : error.name;
      if (this.tracer) this.tracer.recordDiagnostics('error', detail);
      else this.renderDiagnostics?.record('error', () => ({ graphicsStartup: error.graphicsStartup }), detail);
    }
    this.saveView();
    this.generation++;
    this.disposeView();
    const $ = selector => this.shadowRoot.querySelector(selector);
    $('.floor-slider').disabled = true;
    $('.floor-control').hidden = true;
    $('.reset-graphics').hidden = false;
    $('.view-options').open = false;
    this.shadowRoot.querySelectorAll('[data-orbit], [data-tracer]').forEach(control => {
      control.hidden = true;
    });
    this.error(error);
  }

  handleContextChange(lost, generation) {
    if (lost) this.handleViewError(new GraphicsContextError('The graphics context stopped.'), generation);
  }

  async startTracer(generation) {
    const signal = this.viewAbort.signal;
    const stack = this.manifest.stacked_ray_view;
    if (!stack) throw new Error('The building ray-tracing assets need to be rebuilt.');
    const { levels, textures: textureLayout } = stack;
    const doorsById = new Map(Object.values(this.manifest.door_floors).flat().map(door => [door.itemId, door]));
    this.stackDoors = stack.doorIds.map(id => {
      const door = doorsById.get(id);
      if (!door) throw new Error('The building photon cache references an unknown door.');
      return door;
    });
    const hass = await this.getHass(signal);
    if (generation !== this.generation || !hass) return;
    let tileSize = this.mobile ? Math.min(128, textureLayout.size) : textureLayout.size;
    let pixels;
    try {
      const response = await this.readTexture(`textures.webp?v=${textureLayout.sha256}`, hass, signal);
      await this.activity.whenActive(signal);
      if (signal.aborted) return;
      pixels = await loadTexturePixels(response, textureLayout, tileSize);
    } catch (error) {
      if (signal.aborted) return;
      console.warn('House 3D textures unavailable:', error);
      this.textureNotice = 'House textures unavailable. Geometry and live lighting are available.';
      tileSize = 1;
      pixels = new Uint8Array(4 * Math.max(1, textureLayout.count)).fill(255);
    }
    await this.activity.whenActive(signal);
    if (signal.aborted || generation !== this.generation) return;

    const $ = selector => this.shadowRoot.querySelector(selector);
    const textures = createTextureArray(pixels, { ...textureLayout, size: tileSize });
    const safeRetry = this.mobile && this.conservativeTracer;
    try {
      this.tracer = new HouseTracer($('.render'), textures,
        error => this.handleViewError(error, generation),
        lost => this.handleContextChange(lost, generation), this.mobile, this.conservativeTracer,
        this.resolutionMultiplier, this.renderDiagnostics, {
          ...RAY_TESTS[this.rayTest], noBounce: this.noBounce, prioritizeNoise: this.prioritizeNoise,
          fieldOfView: this.fieldOfView,
          roomGraph: roomConnectivity(this.manifest, this.manifest.room_connectivity ?? roomGraphConfig),
          roomLocalUpdates: this.features.roomLocalUpdates,
          skylightWindows: stack.skylightWindows, guideSkylight: !safeRetry && this.features.guidedSkylight,
          showCeilingUndersides: this.features.showCeilingUndersides,
          ...this.renderExperiments,
          progressiveCamera: !safeRetry && this.features.progressiveCamera,
        });
    } catch (error) {
      textures.dispose();
      throw error;
    }
    this.setupTracerControls();
    this.useFloors(levels, 'tracer');
    this.updateRenderIndicator();
  }

  setupTracerControls() {
    const model = this.shadowRoot.querySelector('.model-view');
    const updateModel = () => {
      if (!this.tracer) return;
      if (this.tracer.uniforms.modelView.value !== model.checked) {
        this.tracer.uniforms.modelView.value = model.checked;
        this.tracer.refreshScene('model-view');
      }
      this.updateRenderIndicator();
      this.updateExposure();
    };
    model.onchange = updateModel;
    updateModel();
  }

  updateRenderIndicator() {
    const progress = this.renderProgress;
    progress.hidden = true;
    this.shadowRoot.querySelector('.sample-scale').hidden = !this.tracer || this.renderIndicator !== 'samples';
    this.tracer?.setSampleHeatExponent(this.sampleHeatExponent);
    this.tracer?.setRenderIndicator(this.renderIndicator ?? 'off', active => {
      progress.hidden = active === null;
      if (active === null) return;
      const text = `${active.toLocaleString()} active ${active === 1 ? 'tile' : 'tiles'}`;
      if (progress.textContent !== text) progress.textContent = text;
    });
  }

  setupExposureControls() {
    const $ = selector => this.shadowRoot.querySelector(selector);
    const step = direction => {
      this.manualExposure = this.exposureStops + direction * EXPOSURE_STEP;
      this.updateExposure();
    };
    $('.exposure-down').onclick = () => step(-1);
    $('.exposure-up').onclick = () => step(1);
    $('.exposure-reset').onclick = () => {
      this.manualExposure = null;
      this.updateExposure();
    };
  }

  updateExposure() {
    const view = this.tracer ?? this.liteView;
    if (!view) return;
    const $ = selector => this.shadowRoot.querySelector(selector);
    const automatic = this.manualExposure == null;
    const stops = Math.max(MIN_EXPOSURE, Math.min(MAX_EXPOSURE,
      this.manualExposure ?? this.daylightExposure ?? 0));
    const modelView = this.tracer?.uniforms.modelView.value === true;
    const label = `${stops > 0 ? '+' : ''}${stops} EV`;
    const reset = $('.exposure-reset');
    reset.textContent = automatic ? `Auto ${label}` : label;
    reset.setAttribute('aria-label', `Reset automatic exposure (${label})`);
    $('.exposure-down').disabled = modelView || stops === MIN_EXPOSURE;
    $('.exposure-up').disabled = modelView || stops === MAX_EXPOSURE;
    reset.disabled = modelView;
    if (this.exposureView !== view || this.exposureStops !== stops) {
      this.exposureView = view;
      this.exposureStops = stops;
      view.setExposure(stops);
    }
  }

  setupDaylightControls() {
    const $ = selector => this.shadowRoot.querySelector(selector);
    const mode = $('.daylight-mode'), custom = $('.daylight-custom');
    if (this._panel?.config?.standalone || this._panel?.config?.demo) {
      mode.replaceChildren(...[['sunny', 'Sunny preview'], ['cloudy', 'Cloudy preview'],
        ['dusk', 'Dusk preview'], ['night', 'Night preview']]
        .map(([value, label]) => new Option(label, value)));
      mode.onchange = () => {
        this.daylightPreview = previewDaylight(mode.value);
        this.updateDaylight();
      };
      if (this._panel.config.demo) mode.value = 'dusk';
      mode.onchange();
      $('.menu').hidden = Boolean(this._panel.config.standalone);
      return;
    }
    const date = $('.daylight-date'), time = $('.daylight-time'), cloud = $('.daylight-clouds');
    const updatePreview = () => {
      const config = this._hass?.config ?? this.bindings.daylight?.preview_location;
      const { latitude, longitude, time_zone: timeZone } = config ?? {};
      custom.hidden = mode.value !== 'custom';
      if (mode.value !== 'live' && ![latitude, longitude].every(Number.isFinite)) {
        mode.value = 'live';
        this.daylightPreview = null;
        custom.hidden = true;
        this.previewNotice = 'Daylight preview needs a site location.';
        this.updateViewNotice();
        this.updateDaylight();
        return;
      }
      this.previewNotice = '';
      this.updateViewNotice();
      if (!custom.hidden && !date.value) date.value = localDate(timeZone);
      this.daylightPreview = mode.value === 'live' ? null : previewSun({
        mode: mode.value,
        date: mode.value === 'custom' && date.value ? date.value : localDate(timeZone),
        time: time.value || '14:00', cloud: Number(cloud.value), timeZone,
        latitude, longitude,
      });
      this.updateDaylight();
    };
    for (const input of [mode, date, time, cloud]) input.onchange = updatePreview;
  }

  startLite(generation) {
    const floors = this.manifest.mobile_floors;
    if (!floors?.length) throw new Error('The raster 3D floors are unavailable.');
    const $ = selector => this.shadowRoot.querySelector(selector);
    this.liteView = new HouseLite($('.render'), error => this.handleViewError(error, generation),
      lost => this.handleContextChange(lost, generation), this.mobile, this.fieldOfView);
    this.rasterFloors = new Map();
    this.useFloors(floors, 'lite');
  }

  useFloors(levels, mode) {
    this.levels = levels;
    this.appliedDaylight = null;
    this.appliedPreview = null;
    (this.tracer ?? this.liteView)?.controls.addEventListener('end', () => this.saveView());
    const $ = selector => this.shadowRoot.querySelector(selector);
    const slider = $('.floor-slider');
    const floorControl = $('.floor-control');
    const floorIndex = [this.levelId, this.bindings.default_level]
      .map(id => levels.findIndex(level => level.id === id)).find(index => index >= 0) ?? 0;
    this.levelId = levels[floorIndex]?.id;
    slider.max = Math.max(0, levels.length - 1);
    slider.value = floorIndex;
    slider.disabled = levels.length < 2;
    floorControl.hidden = !levels.length;
    $('.floor-ticks').replaceChildren(...levels.map(() => document.createElement('span')));
    const announceFloor = () => slider.setAttribute('aria-valuetext', levels[slider.valueAsNumber]?.name ?? '');
    announceFloor();
    // Both views use the same world-space elevations, including split levels.
    const floors = this.manifest.stacked_ray_view?.geometry?.floors;
    const elevation = id => floors?.find(floor => floor.id === id)?.floorElevation;
    const selectFloor = () => {
      announceFloor();
      const selected = levels[slider.valueAsNumber]?.id;
      if (selected === this.levelId) return;
      this.saveView();
      // Keep the pose relative to the selected floor even if a previous
      // selection is still loading when the slider crosses the next tick.
      const rise = elevation(selected) - elevation(this.levelId);
      if (this.cameraPose && Number.isFinite(rise)) {
        const shift = ([x, y, z]) => [x, y + rise, z];
        const { position, target } = this.cameraPose;
        this.cameraPose = { ...this.cameraPose, position: shift(position), target: shift(target) };
      }
      this.levelId = selected;
      this.changeFloor();
    };
    slider.oninput = selectFloor;
    slider.onchange = selectFloor;
    // WebKit can update the range on touch without emitting a change event.
    slider.ontouchend = selectFloor;
    this.shadowRoot.querySelectorAll('[data-orbit]').forEach(element => { element.hidden = false; });
    this.shadowRoot.querySelectorAll('[data-tracer]').forEach(element => { element.hidden = mode !== 'tracer'; });
    if (this.rayTest) $('.model-view').closest('label').hidden = true;
    this.changeFloor();
    this.updateDaylight();
  }

  async changeFloor(){
    const generation = this.generation, levelId = this.levelId;
    const loading = this.shadowRoot.querySelector('.loading');
    this.floorDoors = null;
    this.floorLights = null;
    this.floorAbort?.abort();
    this.floorAbort = new AbortController();
    const signal = this.floorAbort.signal;
    let photonCache;
    try{
      await this.activity.whenActive(signal);
      if (signal.aborted) return;
      const level = this.levels.find(item => item.id === levelId);
      const doors = this.stackDoors ?? this.manifest.door_floors?.[levelId] ?? [];
      if (this.liteView) {
        loading.textContent = 'Loading 3D floors…';
        loading.hidden = false;
        const shown = this.levels.slice(0, this.levels.indexOf(level) + 1);
        for (const id of this.rasterFloors.keys()) {
          if (shown.some(floor => floor.id === id)) continue;
          this.liteView.removeFloor(id);
          this.rasterFloors.delete(id);
        }
        for (const floor of shown) {
          if (!this.rasterFloors.has(floor.id)) await this.loadRasterFloor(floor, signal);
          if (signal.aborted) return;
        }
        this.floorLights = this.rasterFloors.get(levelId).lights;
        this.liteView.selectFloor(shown.map(floor => floor.id), this.cameraPose);
        this.textureNotice = [...this.rasterFloors.values()].some(floor => floor.missingTexture)
          ? 'Some floor textures are unavailable.' : '';
      } else {
        const stack = this.manifest.stacked_ray_view;
        const lights = stack.lights.map(({ entityId, ...light }) => ({ ...light, binding: this.bindingsById.get(entityId) }));
        if (!this.tracer.geometry) {
          loading.textContent = 'Loading 3D house…';
          loading.hidden = false;
          const mesh = (this.mobile && stack.mobileGeometry) || stack.geometry;
          const response = await this.readAsset(`${mesh.filename}?v=${mesh.sha256}`, signal);
          const buffer = await readGzip(response);
          if (signal.aborted || generation !== this.generation) return;
          photonCache = await this.loadPhotonCache(stack.photons, lights, signal);
          if (signal.aborted || generation !== this.generation) return;
          if (!photonCache) throw new Error('The building photon cache is unavailable.');
          if (signal.aborted || generation !== this.generation) return;
          const { geometry, bvh } = decodeStackGeometry(buffer, mesh);
          this.tracer.setGeometry(geometry, bvh);
          this.tracer.setPhotonCache(photonCache);
          photonCache = null;
        }
        this.doorMask = doorPoseMask(doors, this._hass?.states);
        this.tracer.setFloorView(levelId, this.cameraPose);
        this.floorLights = lights;
      }
      this.floorDoors = doors;
      if (this.liteView) this.updateRasterDoors();
      this.updateShades();
      if (!this.stackDoors) this.lightSignature = null;
      this.updateLights();
      if (this.features.cachedSkylight) this.loadCachedSkylight();
      this.updateViewNotice();
      loading.hidden = true;
      this.saveView();
    } catch (error) {
      if (generation !== this.generation || signal.aborted) return;
      this.handleViewError(error, generation);
    } finally {
      photonCache?.dispose();
    }
  }

  async readPackedAsset({ filename, sha256 }, signal) {
    return readGzip(await this.readAsset(`${filename}?v=${sha256}`, signal));
  }

  async loadRasterFloor(level, signal) {
    const buffer = await this.readPackedAsset(level, signal);
    if (signal.aborted) return;
    let texture;
    try {
      if (level.atlas) {
        const hass = await this.getHass(signal);
        if (signal.aborted || !hass) return;
        const { filename, sha256 } = level.atlas;
        try {
          const response = await this.readTexture(`${filename}?v=${sha256}`, hass, signal);
          await this.activity.whenActive(signal);
          if (signal.aborted) return;
          texture = await loadMobileAtlas(response, level.atlas);
        } catch (error) {
          if (!signal.aborted) console.warn('House 3D floor textures unavailable:', error);
        }
      }
      await this.activity.whenActive(signal);
      if (signal.aborted) return;
      const doors = this.manifest.door_floors?.[level.id] ?? [];
      const mask = doorPoseMask(doors, this._hass?.states);
      const geometry = decodeLiteGeometry(buffer, level.partsLayout, mask);
      const lights = level.lights.map(({ entityId, positions, powers, colorTemperatures }) => ({
        binding: this.bindingsById.get(entityId), positions, powers, colorTemperatures,
      }));
      this.liteView.addFloor(level.id, geometry, texture, level.atlas);
      this.rasterFloors.set(level.id, { level, doors, mask, lights, missingTexture: Boolean(level.atlas && !texture) });
      texture = null; // The renderer now owns the texture.
    } finally {
      texture?.dispose();
      texture?.image.close?.();
    }
  }

  updateViewNotice() {
    const status = this.shadowRoot.querySelector('.status');
    const photonNotice = this.tracer && !this.tracer.photonCache ? 'Photon cache unavailable.' : '';
    status.textContent = [this.viewNotice, this.textureNotice, this.previewNotice, photonNotice].filter(Boolean).join(' ');
    status.hidden = !status.textContent;
  }

  updateDoorPoses() {
    if (this.liteView) return this.updateRasterDoors();
    if (!this.floorDoors?.length) return;
    const mask = doorPoseMask(this.floorDoors, this._hass?.states);
    if (mask === this.doorMask) return;
    this.doorMask = mask;
    this.lightSignature = null;
  }

  updateRasterDoors() {
    if (!this.floorLights || this.rasterDoorUpdate) return;
    const states = this._hass?.states;
    const changed = [...this.rasterFloors.values()].filter(floor => doorPoseMask(floor.doors, states) !== floor.mask);
    if (!changed.length) return;
    const generation = this.generation, signal = this.viewAbort.signal;
    this.rasterDoorUpdate = this.refreshRasterDoors(changed, signal).catch(error => {
      if (!signal.aborted) this.handleViewError(error, generation);
    }).finally(() => {
      if (signal.aborted) return;
      this.rasterDoorUpdate = null;
      if (this.renderActive) this.updateRasterDoors();
    });
  }

  async refreshRasterDoors(changed, signal) {
    // Keep only the decoded meshes while idle and re-read affected floors one at a time.
    for (const floor of changed) {
      const { level, doors } = floor;
      if (signal.aborted) return;
      if (this.rasterFloors.get(level.id) !== floor) continue;
      const buffer = await this.readPackedAsset(level, signal);
      await this.activity.whenActive(signal);
      if (signal.aborted) return;
      if (this.rasterFloors.get(level.id) !== floor) continue;
      const mask = doorPoseMask(doors, this._hass?.states);
      if (mask === floor.mask) continue;
      this.liteView.replaceFloorGeometry(level.id, decodeLiteGeometry(buffer, level.partsLayout, mask));
      floor.mask = mask;
    }
  }

  updateShades() {
    const view = this.tracer ?? this.liteView;
    const shades = this.manifest?.shades;
    if (!view || !this.floorLights || !shades?.length) return;
    const bottoms = shades.map(shade => shadeBottom(shade, this._hass?.states));
    const signature = bottoms.join(',');
    if (signature === this.shadeSignature) return;
    view.setShadeBottoms(bottoms);
    this.shadeSignature = signature;
  }

  async loadCachedSkylight() {
    const tracer = this.tracer;
    const sky = this.manifest?.stacked_ray_view?.skylight;
    const base = tracer?.photonCache;
    if (this.noBounce || !sky || !base || base.hasSkylight || this.failedSkylight === tracer) return;
    if (this.loadingSkylight === tracer) return;
    this.loadingSkylight = tracer;
    const { signal } = this.viewAbort;
    try {
      const { layout } = base;
      if (sky.counts.length !== 1 || sky.recordSize !== layout.recordSize || sky.cellSize !== layout.cellSize
        || sky.surfaceBits !== layout.surfaceBits || sky.min.some((value, i) => value !== layout.min[i])
        || sky.size.some((value, i) => value !== layout.size[i])) {
        throw new Error('The skylight bake does not match the lamp cache.');
      }
      const buffer = await this.readPackedAsset(sky, signal);
      await this.activity.whenActive(signal);
      if (signal.aborted || tracer !== this.tracer) return;
      const lamps = new Uint8Array(base.deposits.buffer);
      const merged = new Uint8Array(lamps.length + buffer.byteLength);
      merged.set(lamps);
      merged.set(new Uint8Array(buffer), lamps.length);
      tracer.setPhotonCache(new PhotonCache({ ...layout, hasSkylight: true, counts: [...layout.counts, ...sky.counts] },
        merged.buffer));
      tracer.setCachedSkylight(true, sky.shadeBottoms);
    } catch (error) {
      if (signal.aborted || tracer !== this.tracer) return;
      console.warn('House 3D skylight bake unavailable:', error);
      this.failedSkylight = tracer;
    } finally {
      if (this.loadingSkylight === tracer) this.loadingSkylight = null;
    }
  }

  async loadPhotonCache(layout, lights, signal) {
    const emitterCount = lights.reduce((sum, light) => sum + light.positions.length, 0);
    if (layout?.counts.length !== emitterCount) return null;
    try {
      const response = await this.readAsset(`${layout.filename}?v=${layout.sha256}`, signal);
      const buffer = await readGzip(response);
      await this.activity.whenActive(signal);
      return signal.aborted ? null : new PhotonCache(layout, buffer);
    } catch (error) {
      if (!signal.aborted) console.warn('House 3D photon cache unavailable:', error);
      return null;
    }
  }

  updateLights() {
    if (!this.floorLights) return;
    if (this.liteView) {
      for (const [id, floor] of this.rasterFloors) {
        const { lights, signature } = this.readLights(floor.lights, floor.mask);
        if (signature === floor.lightSignature) continue;
        floor.lightSignature = signature;
        this.liteView.setLights(id, lights);
      }
      return;
    }
    if (!this.tracer) return;
    const { lights, signature } = this.readLights(this.floorLights, this.doorMask);
    if (signature === this.lightSignature) return;
    this.lightSignature = signature;
    this.tracer.setLights(lights, this.doorMask);
  }

  readLights(floorLights, doorMask) {
    const lights = [];
    const keys = [doorMask];
    for (const { binding, positions, powers, fixtureTags, colorTemperatures } of floorLights) {
      const mapped = this._panel?.config?.light_entities?.[binding.entity_id];
      const state = this._hass?.states?.[mapped ?? binding.entity_id]
        ?? (!mapped && binding.entity_id.startsWith('model.') ? { state: 'on', attributes: {} } : undefined);
      const { color, brightness } = lightState(state, binding);
      keys.push(brightness ? `${brightness}:${color.r}:${color.g}:${color.b}` : '0');
      positions.forEach((position, index) => {
        const kelvin = colorTemperatures?.[index];
        const emitterColor = kelvin == null ? color : lightState(state, binding, kelvin).color;
        lights.push({ position, color: emitterColor, power: brightness * powers[index], clearance: binding.shadow_radius ?? DEFAULT_HOUSING_CLEARANCE,
          fixtureTag: fixtureTags?.[index] ?? 0 });
      });
    }
    return { lights, signature: keys.join(';') };
  }
  updateTitle() {
    const title = this.bindings?.title ?? this._hass?.config?.location_name ?? 'House 3D';
    const viewport = this.shadowRoot.querySelector('.viewport');
    if (viewport.getAttribute('aria-label') !== title) viewport.setAttribute('aria-label', title);
  }

  updateDaylight() {
    const states = this._hass?.states;
    const { sun_entity = 'sun.sun', weather_entity, north_azimuth = 0,
      render_ev = 0, sun_render_ev = render_ev, horizon } = this.bindings.daylight ?? {};
    const preview = (this.tracer || this.liteView) ? this.daylightPreview : null;
    const weather = preview?.weather ?? states?.[weather_entity];
    const liveSun = this._panel?.config?.assets_url && sun_entity === 'sun.preview' ? 'sun.sun' : sun_entity;
    const daylight = daylightState(preview?.sun ?? states?.[liveSun], weather,
      north_azimuth, preview?.renderEV ?? render_ev, sun_render_ev, horizon);
    if (this.daylightExposure !== daylight.autoExposure || this.exposureView !== (this.tracer ?? this.liteView)) {
      this.daylightExposure = daylight.autoExposure;
      this.updateExposure();
    }
    if (preview !== this.appliedPreview || daylightChanged(this.appliedDaylight, daylight)) {
      this.tracer?.setDaylight(daylight);
      this.liteView?.setDaylight(daylight);
      this.appliedDaylight = daylight;
      this.appliedPreview = preview;
    }
  }
  error(error){
    console.error('House 3D:',error);
    const loading = this.shadowRoot.querySelector('.loading');
    if (loading) {
      loading.classList.add('error');
      loading.hidden = false;
      loading.textContent = error.message;
    }
  }
}
const panelTag = typeof HOUSE_3D_PANEL_TAG === 'undefined' ? 'house-view-panel' : HOUSE_3D_PANEL_TAG;
if (panelTag && !customElements.get(panelTag)) customElements.define(panelTag, HouseViewPanel);
