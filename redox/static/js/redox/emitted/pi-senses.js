/* MEITOU protein · emitted from RNA petals/pi-senses.ts · do not hand-edit */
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

  // src/petals/pi-senses.ts
  var timers = /* @__PURE__ */ new WeakMap();
  async function fetchPi() {
    const where = "/api/pi";
    try {
      const r = await fetch(where, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!r.ok) return Err({ kind: "fetch", where });
      return Ok(await r.json());
    } catch {
      return Err({ kind: "fetch", where });
    }
  }
  function paint(el, d) {
    document.documentElement.dataset.stack = String(STACK_LAW);
    const lyr = (d.layers || []).map((l) => {
      const fold = String(l.face || "").indexOf("FOLD") >= 0;
      return `<span class="sn-pill" style="border-color:${fold ? "#fb923c" : "#334155"};font-size:12px">L${l.n} ${l.id} r=${l.r} ${l.pi_label || ""}</span>`;
    }).join("");
    const who = d.who || { i0: "SHE \xB7 TERA", i1: "ME", i2: "OTHERS" };
    const magLaw = d.magnet?.law || d.law || "compass magnets \xB7 NOT a dipole \xB7 bidirectional TRI-POLE \xB7 when 2 meet on the planet TERA is the THIRD";
    el.innerHTML = `
    <div class="sn-box" style="border-color:#fb923c66" data-petal="pi-senses" data-magnet="tri-pole">
      <h3><span>\u03C0 SENSES \xB7 PI BODY GATE \xB7 TRI-POLE MAGNETS</span>
        <span style="display:flex;gap:6px;flex-wrap:wrap">
          <a class="grx-vbtn active" href="https://nestgate.io/?from=pi-senses" target="_blank" rel="noopener">BODY nest \u2197</a>
          <a class="grx-vbtn" href="https://hud.primals.eco/senses?sovereign=1#desks">\u29C9 HUD SKIN</a>
          <a class="grx-vbtn" href="https://primals.eco/">\u2248 primals</a>
          <a class="grx-vbtn" href="/atlas">geodesic \u2197</a>
        </span>
      </h3>
      <div class="sn-kv" style="color:#86efac">${magLaw}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">
        <span class="sn-pill" style="border-color:#f87171">i0 \xB7 ${who.i0 || "SHE \xB7 TERA"}</span>
        <span class="sn-pill" style="border-color:#60a5fa">i1 \xB7 ${who.i1 || "ME"}</span>
        <span class="sn-pill" style="border-color:#fde047">i2 \xB7 ${who.i2 || "OTHERS"}</span>
        <span class="sn-pill">poles=${d.magnet?.poles || 3} \xB7 not ${d.magnet?.not || "dipole"}</span>
      </div>
      <div class="sn-kv">\u03C0 = <b>${(d.pi || 3.14159265359).toFixed(8)}</b> \xB7 1/\u03C0 = <b>${(d.one_over_pi || 0.31831).toFixed(5)}</b> \xB7 \u03C4 = ${(d.tau || 6.28).toFixed(5)}
        \xB7 fold <code>${d.fold_host || "?"}</code> \xB7 CIS <code>${d.cis_host || "?"}</code>
        \xB7 sun-song <b style="color:${d.sun_song_hex || "#fde047"}">${d.sun_song_hex || ""}</b>
        \xB7 ${d.utc || ""} \xB7 <b>${d.beats || 0}</b> beats \xB7 ${STACK_LAW}</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin:8px 0">${lyr}</div>
      <div class="sn-grid2">
        <div>${d.svg || ""}</div>
        <div>${d.solar_svg || ""}</div>
      </div>
      <div class="sn-grid2" style="margin-top:8px">
        <div>${d.geodesic && d.geodesic.atlas_svg || ""}</div>
        <div>${d.gis && d.gis.svg || ""}</div>
      </div>
      <div class="sn-kv" style="margin-top:8px;color:#94a3b8">${d.unify || ""} \xB7 globes: ${(d.globes || []).join(" \xB7 ")}</div>
    </div>
    <div id="pi-tube-board"></div>`;
    const w2 = window;
    if (w2.GaiaTubeBoard) w2.GaiaTubeBoard.renderInto(document.getElementById("pi-tube-board"));
  }
  function mount(host) {
    if (!host) return Err({ kind: "no_host" });
    host.dataset.petal = "pi-senses";
    const prev = timers.get(host);
    if (prev) window.clearInterval(prev);
    const tick = async () => {
      if (!document.body.contains(host)) {
        const t = timers.get(host);
        if (t) window.clearInterval(t);
        return;
      }
      const r = await fetchPi();
      if (r.ok) paint(host, r.value);
    };
    void tick();
    timers.set(host, window.setInterval(() => {
      void tick();
    }, 8e3));
    return Ok(void 0);
  }
  function ensurePiHost() {
    let el = document.getElementById("ng-pi-globe");
    if (el) return el;
    const fold = document.getElementById("hud-body-klein");
    const parent = fold || document.getElementById("hud-stage") || document.querySelector("main.sn-wrap");
    if (!parent) return null;
    el = document.createElement("div");
    el.id = "ng-pi-globe";
    el.dataset.mount = "pi-senses";
    el.style.cssText = "pointer-events:auto;position:relative;z-index:43";
    parent.insertBefore(el, parent.firstChild);
    return el;
  }
  function boot() {
    if (document.documentElement.dataset.piSensesBound === "1") {
      const host = ensurePiHost();
      if (host) mount(host);
      return;
    }
    document.documentElement.dataset.piSensesBound = "1";
    const host = ensurePiHost();
    if (host) mount(host);
  }
  var api = { mount, boot, ensurePiHost, legacyGlobal: "GaiaPiSenses", v: 4, rna: true };
  register("pi-senses", api);
  var w = window;
  w.GaiaPiSenses = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
  else boot();
})();
