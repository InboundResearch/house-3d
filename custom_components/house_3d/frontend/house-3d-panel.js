var i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}).innerHTML=`
      <style>
        :host{display:block}
        .loading{padding:20px;color:var(--primary-text-color);font:14px system-ui}
        button{font:inherit;min-height:44px}
      </style>
      <slot><div class="loading">
        <p role="status">Loading House 3D\u2026</p>
        <button type="button" hidden>Reload renderer</button>
      </div></slot>`,this.shadowRoot.querySelector("button").onclick=()=>this.loadInitialView()}set hass(e){this._hass=e,this.view&&(this.view.hass=e)}set panel(e){this._panel=e,this.view&&(this.view.panel=e)}connectedCallback(){this.view||this.loadInitialView()}async loadInitialView(){let e=this.shadowRoot.querySelector("button"),t=this.shadowRoot.querySelector("[role=status]");e.hidden=!0,t.textContent="Loading House 3D\u2026";try{await this.loadRenderer()}catch(s){console.error("House 3D:",s),t.textContent="Could not load House 3D.",e.hidden=!1}}loadRenderer(){return this.loading??=this.replaceRenderer().finally(()=>{this.loading=null}),this.loading}async replaceRenderer(){let e=await fetch(new URL("renderer-release.json",import.meta.url),{cache:"no-store"});if(!e.ok)throw new Error(`Could not read the renderer release (${e.status}).`);let{revision:t}=await e.json();if(typeof t!="string"||!/^[a-f0-9]{16}$/.test(t))throw new Error("Invalid renderer release.");let s=`house-view-renderer-${t}`;if(!customElements.get(s)){let r=new URL(`${s}.js`,import.meta.url);this.failedRevision===t&&r.searchParams.set("retry",Date.now());try{let{HouseViewPanel:n}=await import(r.href);customElements.get(s)||customElements.define(s,n)}catch(n){throw this.failedRevision=t,n}}if(!this.isConnected)return;let o=document.createElement(s);o.reloadRenderer=()=>this.loadRenderer(),o.hass=this._hass,o.panel=this._panel,this.replaceChildren(o),this.view=o}};customElements.get("house-3d-panel")||customElements.define("house-3d-panel",i);
