class HouseViewLoader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host{display:block}
        .loading{padding:20px;color:var(--primary-text-color);font:14px system-ui}
        button{font:inherit;min-height:44px}
      </style>
      <slot><div class="loading">
        <p role="status">Loading House 3D…</p>
        <button type="button" hidden>Reload renderer</button>
      </div></slot>`;
    this.shadowRoot.querySelector('button').onclick = () => this.loadInitialView();
  }

  set hass(value) {
    this._hass = value;
    if (this.view) this.view.hass = value;
  }

  set panel(value) {
    this._panel = value;
    if (this.view) this.view.panel = value;
  }

  connectedCallback() {
    if (!this.view) this.loadInitialView();
  }

  async loadInitialView() {
    const button = this.shadowRoot.querySelector('button');
    const status = this.shadowRoot.querySelector('[role=status]');
    button.hidden = true;
    status.textContent = 'Loading House 3D…';
    try {
      await this.loadRenderer();
    } catch (error) {
      console.error('House 3D:', error);
      status.textContent = 'Could not load House 3D.';
      button.hidden = false;
    }
  }

  loadRenderer() {
    this.loading ??= this.replaceRenderer().finally(() => { this.loading = null; });
    return this.loading;
  }

  async replaceRenderer() {
    const response = await fetch(new URL('renderer-release.json', import.meta.url), { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not read the renderer release (${response.status}).`);
    const { revision } = await response.json();
    if (typeof revision !== 'string' || !/^[a-f0-9]{16}$/.test(revision)) {
      throw new Error('Invalid renderer release.');
    }
    const tag = `house-view-renderer-${revision}`;
    if (!customElements.get(tag)) {
      const url = new URL(`${tag}.js`, import.meta.url);
      if (this.failedRevision === revision) url.searchParams.set('retry', Date.now());
      try {
        const { HouseViewPanel } = await import(url.href);
        if (!customElements.get(tag)) customElements.define(tag, HouseViewPanel);
      } catch (error) {
        // Module import failures can remain cached for this document.
        this.failedRevision = revision;
        throw error;
      }
    }
    if (!this.isConnected) return;
    const view = document.createElement(tag);
    view.reloadRenderer = () => this.loadRenderer();
    view.hass = this._hass;
    view.panel = this._panel;
    // Removing the old view saves the camera and disposes its GPU resources.
    this.replaceChildren(view);
    this.view = view;
  }
}

if (!customElements.get(HOUSE_3D_PANEL_TAG)) customElements.define(HOUSE_3D_PANEL_TAG, HouseViewLoader);
