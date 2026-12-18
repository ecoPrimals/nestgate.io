/* MEITOU protein · emitted from RNA petals/nestgate-corona.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // shim:amalgam-shim
  function register(id, api2) {
    const w2 = window;
    if (!w2.GaiaAmalgam || !w2.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w2.GaiaAmalgam.register(id, api2);
  }

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/nestgate-corona.ts
  var PLANET_ART = [
    "125-gallery-pisort-reality.jpg",
    "132-backscan-eye-evolution.jpg",
    "135-backscan-mushroom-taxonomy.jpg",
    "124-gallery-engagement-engine.jpg",
    "129-smell-animal-kingdom.jpg",
    "131-smell-gut-is-instinct.jpg",
    "126-gallery-background-painter.jpg",
    "134-backscan-same-tree.jpg"
  ];
  var st = {
    klein: false,
    data: null,
    artIdx: 0,
    timer: null,
    host: null
  };
  async function fetchCorona() {
    const where = `/api/nestgate/corona?klein=${st.klein ? "1" : "0"}`;
    try {
      const r = await fetch(where, { cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch", where });
      const d = await r.json();
      if (!d.primals_alive) {
        try {
          const s = await fetch("/api/senses", { cache: "no-store" });
          if (s.ok) {
            const j = await s.json();
            if (j.primals_alive) d.primals_alive = j.primals_alive;
          }
        } catch {
        }
        try {
          const p = await fetch("/api/primals", { cache: "no-store" });
          if (p.ok) {
            const j = await p.json();
            if (j.primals_alive) d.primals_alive = Math.max(d.primals_alive || 0, j.primals_alive);
          }
        } catch {
        }
      }
      return Ok(d);
    } catch {
      return Err({ kind: "fetch", where });
    }
  }
  function ensureHost() {
    let host = st.host || document.getElementById("ng-corona-stage");
    if (host) {
      st.host = host;
      return host;
    }
    const fold = document.getElementById("hud-body-klein");
    const stage = document.getElementById("hud-stage") || document.querySelector("main.sn-wrap");
    const parent = fold || stage || document.body;
    host = document.createElement("div");
    host.id = "ng-corona-stage";
    host.dataset.mount = "nestgate-corona";
    host.dataset.organ = "body";
    host.style.cssText = "pointer-events:auto;position:relative;z-index:43";
    parent.appendChild(host);
    st.host = host;
    return host;
  }
  function ensurePiHost() {
    let el = document.getElementById("ng-pi-globe");
    if (el) return el;
    const fold = document.getElementById("hud-body-klein");
    const parent = fold || document.getElementById("hud-stage") || document.querySelector("main.sn-wrap") || document.body;
    el = document.createElement("div");
    el.id = "ng-pi-globe";
    el.dataset.mount = "pi-senses";
    el.style.cssText = "pointer-events:auto;position:relative;z-index:43";
    parent.insertBefore(el, parent.firstChild);
    return el;
  }
  function paint() {
    const host = ensureHost();
    if (!host || !st.data) return;
    const d = st.data;
    const clk = document.getElementById("sn-utc");
    const hrt = document.getElementById("sn-heart");
    if (clk && d.utc) clk.textContent = d.utc;
    if (hrt) hrt.textContent = `\u2665 GUT \xB7 ${d.beats || 0} beats`;
    document.documentElement.dataset.nestBeats = String(d.beats || 0);
    document.documentElement.dataset.stack = String(STACK_LAW);
    document.documentElement.dataset.organBody = "nestgate";
    const artFile = PLANET_ART[st.artIdx % PLANET_ART.length];
    const wanderPills = (d.wander || []).map((w3) => `<span class="sn-pill" style="font-size:12px">${w3.body}: ${w3.lon}\xB0</span>`).join(" ");
    host.innerHTML = `
    <div class="sn-box" style="border-color:#3dcf6a66" data-organ="body" data-petal="nestgate-corona">
      <h3>
        <span>\u2B06 NESTGATE \xB7 BODY \xB7 GLOBE\xB7BODY RHYTHM (${st.klein ? "TRANS \u21C6 INVERTED" : "CIS \u21C4 NORMAL"})</span>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <a href="https://hud.primals.eco/senses?sovereign=1&up=1#desks" class="grx-mini-btn on">\u29C9 HUD SKIN</a>
          <button class="grx-mini-btn ${st.klein ? "on" : ""}" data-ng-klein="1">Klein Flip (${st.klein ? "TRANS" : "CIS"})</button>
          <button class="grx-mini-btn" data-ng-art="1">4th-Seat Planet</button>
          <a href="https://primals.eco/" class="grx-mini-btn">\u2248 primals</a>
        </div>
      </h3>
      <div class="sn-kv" style="margin-bottom:6px;color:#e0b45a">BODY tube \xB7 SKIN above \xB7 ${STACK_LAW}</div>
      <div class="sn-kv" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">
        <span>\u{1F319} <b>${d.moon_phase || "?"}</b> (${d.moon_lit_pct ?? 0}% lit)</span>
        ${wanderPills}
      </div>
      <div class="sn-grid2">
        <div>${d.corona_svg || ""}</div>
        <div class="sn-box" style="display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <h3><span>\u{1F3A8} 4th-Seat Planetary Ectoderm</span><span class="sn-pill">#${st.artIdx + 1}/${PLANET_ART.length}</span></h3>
            <img src="/paintings/${artFile}" alt="${artFile}" style="width:100%;height:190px;object-fit:cover;border-radius:8px;border:1px solid #334155"/>
          </div>
          <div class="sn-kv" style="margin-top:6px">8 layers \xB7 <code>nestgate.io</code> BODY \xB7 <b>${d.primals_alive ?? 0}/15</b> Rust Primals \xB7 <a href="/senses#primals" style="color:#86efac">dogfood roster</a></div>
        </div>
      </div>
    </div>
    <div id="sn-primals-dogfood" style="margin-top:10px"></div>
    <div id="ng-tube-layers" style="margin-top:10px"></div>`;
    const w2 = window;
    if (w2.GaiaPrimalsDogfood?.mount) w2.GaiaPrimalsDogfood.mount(document.getElementById("sn-primals-dogfood"));
    if (w2.GaiaTubeBoard) w2.GaiaTubeBoard.renderInto(document.getElementById("ng-tube-layers"));
  }
  async function load() {
    const r = await fetchCorona();
    if (!r.ok) return r;
    st.data = r.value;
    paint();
    return Ok(void 0);
  }
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "nestgate-corona";
    host.dataset.organ = "body";
    st.host = host;
    void load();
    return Ok(void 0);
  }
  function boot() {
    st.klein = location.hash.includes("klein") || document.documentElement.dataset.klein === "1";
    ensureHost();
    if (document.documentElement.dataset.ngCoronaBound === "1") {
      void load();
      return;
    }
    document.documentElement.dataset.ngCoronaBound = "1";
    document.addEventListener("click", (ev) => {
      const t = ev.target;
      if (!t) return;
      if (t.closest("[data-ng-klein]")) {
        st.klein = !st.klein;
        document.documentElement.dataset.klein = st.klein ? "1" : "0";
        const bus = window.GaiaRedoxBus;
        if (bus) bus.setKlein(st.klein);
        void load();
      }
      if (t.closest("[data-ng-art]")) {
        st.artIdx += 1;
        paint();
      }
    });
    void load();
    if (st.timer) window.clearInterval(st.timer);
    st.timer = window.setInterval(() => {
      void load();
    }, 15e3);
    const pi = window.GaiaPiSenses;
    if (pi) pi.mount(ensurePiHost());
  }
  var api = {
    mount,
    load,
    paint,
    ensureHost,
    legacyGlobal: "GaiaNestGateCorona",
    v: 4,
    rna: true
  };
  register("nestgate-corona", api);
  var w = window;
  w.GaiaNestGateCorona = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
