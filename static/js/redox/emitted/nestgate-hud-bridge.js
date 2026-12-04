/* MEITOU protein · emitted from RNA petals/nestgate-hud-bridge.ts · do not hand-edit */
"use strict";
(() => {
  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // shim:amalgam-shim
  function register(id, api2) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api2.rna = true;
    api2.emit = true;
    return w.GaiaAmalgam.register(id, api2);
  }

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/nestgate-hud-bridge.ts
  var MODULES = [
    "/static/one.js",
    "/static/js/redox/bus.js",
    "/static/js/redox/hooks.js",
    "/static/js/redox/desk-io.js",
    "/static/js/redox/litho-edge.js",
    "/static/js/redox/nest-trail.js",
    "/static/js/redox/cross-fade.js",
    "/static/js/redox/text-mass.js",
    "/static/js/redox/round-term.js",
    "/static/js/redox/yggdrasil-tree.js",
    "/static/js/redox/layers-data.js",
    "/static/js/redox/emitted/pi-windows.js",
    "/static/js/redox/emitted/selective-perm.js",
    "/static/js/redox/styles.js",
    "/static/js/redox/url-anatomy.js",
    "/static/js/redox/neural-client.js",
    "/static/js/redox/cross-pole-svg.js",
    "/static/js/redox/neural-deck.js",
    "/static/js/redox/emitted/ectoderm-lightbox.js",
    "/static/js/redox/emitted/ectoderm-skin.js",
    "/static/js/redox/vantage-prism.js",
    "/static/js/redox/tube-board.js"
  ];
  function meshV() {
    const w = window;
    return String(w.GAIA_MESH_V || Date.now());
  }
  function loadSeq(idx, done) {
    if (idx >= MODULES.length) {
      done();
      return;
    }
    const tip = MODULES[idx].split("/").pop()?.split("?")[0] || MODULES[idx];
    if (document.querySelector(`script[src*="${tip}"]`)) {
      loadSeq(idx + 1, done);
      return;
    }
    const s = document.createElement("script");
    s.src = `${MODULES[idx]}?v=${meshV()}`;
    s.async = false;
    s.onload = () => loadSeq(idx + 1, done);
    s.onerror = () => loadSeq(idx + 1, done);
    document.head.appendChild(s);
  }
  function finishBoot() {
    document.documentElement.dataset.stack = String(STACK_LAW);
    const w = window;
    if (w.GaiaVantagePrism) w.GaiaVantagePrism.mount();
    if (w.GaiaTubeBoard) w.GaiaTubeBoard.mountAll();
    const ectHost = document.getElementById("hud-ectoderm");
    if (ectHost && w.GaiaEctodermSkin) w.GaiaEctodermSkin.mount(ectHost);
    const Bus = w.GaiaRedoxBus;
    const api2 = {
      getState: () => Bus ? Bus.state : {},
      setVantage: (m) => Bus && Bus.setVantage(m),
      setKleinInversion: (f) => Bus && Bus.setKlein(f),
      stepCrossPole: (d) => Bus && Bus.stepPole(d),
      toggleHook: (k) => w.GaiaHooks ? w.GaiaHooks.pull(k) : Bus && Bus.toggleHook(k),
      toggleCronRing: (r) => Bus && Bus.toggleCron(r),
      focusLayer: (id) => Bus && Bus.focusLayer(id),
      mountInto: (el) => w.GaiaTubeBoard && w.GaiaTubeBoard.renderInto(el),
      v: 3,
      rna: true,
      stack: STACK_LAW
    };
    window.GaiaNestGateBridge = api2;
    window.dispatchEvent(new CustomEvent("gaia:bridge-ready"));
  }
  function boot() {
    if (window.__gaiaRedoxBridgeLoading) {
      return Ok(void 0);
    }
    window.__gaiaRedoxBridgeLoading = true;
    const go = () => loadSeq(0, finishBoot);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
    else go();
    return Ok(void 0);
  }
  var api = { boot, legacyGlobal: "GaiaNestGateBridgeRNA", v: 3, rna: true };
  register("nestgate-hud-bridge", api);
  boot();
})();
