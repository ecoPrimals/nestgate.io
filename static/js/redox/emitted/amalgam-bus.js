/* MEITOU protein · emitted from RNA amalgam-bus.ts · do not hand-edit */
"use strict";
var GaiaAmalgamRNA = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/amalgam-bus.ts
  var amalgam_bus_exports = {};
  __export(amalgam_bus_exports, {
    bus: () => bus,
    cutover: () => cutover,
    ensureScript: () => ensureScript,
    get: () => get,
    list: () => list,
    loadBody: () => loadBody,
    loadDesk: () => loadDesk,
    loadEarth: () => loadEarth,
    loadEmitted: () => loadEmitted,
    loadGut: () => loadGut,
    loadWave: () => loadWave,
    loadWood: () => loadWood,
    mount: () => mount,
    petalId: () => petalId,
    register: () => register
  });

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }
  function match(result, handlers) {
    return result.ok ? handlers.ok(result.value) : handlers.err(result.error);
  }

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  function Some(value) {
    return { some: true, value };
  }
  var NONE = Object.freeze({ some: false });
  function None() {
    return NONE;
  }
  function isSome(opt) {
    return opt.some;
  }
  function fromNullable(value) {
    return value != null ? Some(value) : None();
  }

  // src/amalgam-bus.ts
  function petalId(id) {
    return id;
  }
  var registry = /* @__PURE__ */ new Map();
  function register(id, api) {
    const pid = petalId(id);
    if (registry.has(pid)) return Err({ kind: "dup", id: pid });
    registry.set(pid, api);
    const w = window;
    const legacy = api.legacyGlobal;
    if (legacy && !w[legacy]) w[legacy] = api;
    w.GaiaAmalgam = bus;
    return Ok(pid);
  }
  function get(id) {
    return fromNullable(registry.get(petalId(id)) ?? null);
  }
  function mount(id, host) {
    const pid = petalId(id);
    const p = registry.get(pid);
    if (!p) return Err({ kind: "missing", id: pid });
    if (host && p.mount) p.mount(host);
    return Ok(void 0);
  }
  function list() {
    return Array.from(registry.keys());
  }
  function ensureScript(src) {
    const tip = src.split("/").pop()?.split("?")[0] ?? src;
    if (document.querySelector(`script[src*="${tip}"]`)) return;
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    document.head.appendChild(s);
  }
  function loadWave(urls) {
    urls.forEach(ensureScript);
  }
  function loadEarth() {
    loadWave([
      "/static/js/redox/earth-amalgam.js?v=2",
      "/static/js/redox/membrane-earth.js?v=2",
      "/static/js/redox/pi-senses-globe.js?v=2",
      "/static/js/redox/mercator-globe.js?v=2",
      "/static/js/redox/hubble-nadir.js?v=2",
      "/static/js/redox/atlas-geodesic.js?v=2",
      "/static/js/redox/gaia-athome.js?v=2",
      "/static/js/redox/minimap-compass.js?v=2"
    ]);
  }
  function loadDesk() {
    loadWave([
      "/static/js/redox/ide-tri.js?v=2",
      "/static/js/redox/desks-eyes.js?v=2",
      "/static/js/redox/mesh-crosstalk-ide.js?v=2",
      "/static/js/redox/litho-data.js?v=1",
      "/static/js/redox/litho-table.js?v=1",
      "/static/js/redox/litho-rhythm.js?v=1",
      "/static/js/redox/litho-desk.js?v=2"
    ]);
  }
  function loadGut() {
    loadWave([
      "/static/js/redox/vine-gossip-deck.js?v=2",
      "/static/js/redox/signal-atomic.js?v=2",
      "/static/js/redox/ectoderm-skin.js?v=2",
      "/static/js/redox/ectoderm-lightbox.js?v=2",
      "/static/js/redox/tube-renvois.js?v=2",
      "/static/js/redox/rain-surface.js?v=2",
      "/static/js/redox/guidestone-spectrum.js?v=2",
      "/static/js/redox/anderson-rebalance.js?v=2"
    ]);
  }
  function loadBody() {
    loadWave([
      "/static/js/redox/mobile-anchor.js?v=2",
      "/static/js/redox/mic-petaltongue-chipmunk.js?v=2",
      "/static/js/redox/io-bus.js?v=2"
    ]);
  }
  function loadWood() {
    const R = (n, v = 2) => `/static/js/redox/${n}.js?v=${v}`;
    loadWave([
      R("campfire-skin", 1),
      R("campfire-stories", 4),
      R("senses-shell"),
      R("desk-p-np", 1),
      R("nest-unify", 1),
      R("peace-trefoil"),
      R("selective-perm"),
      R("pi-windows"),
      R("aperture-pair"),
      R("aperture-shannon"),
      R("desk-book", 1),
      R("desk-knn"),
      R("kevin-desk"),
      R("kenshi-desk"),
      R("hud-head", 1),
      R("epitope-sort", 1),
      R("footprint-live", 3),
      R("earth-goggles", 1),
      R("surface-walk", 1),
      R("detroit-desk", 3),
      R("gis-vcad"),
      R("hibiscus"),
      R("history-atlas"),
      R("layers-data", 1),
      R("nestgate-corona"),
      R("planet-water"),
      R("read-type", 1),
      R("reagent-mise"),
      R("reedit"),
      R("street-town"),
      R("tetra-knn", 1),
      R("tube-feet"),
      R("core-wheel"),
      R("bench-cicd", 1),
      R("cad-osint", 1)
    ]);
  }
  function loadEmitted() {
    ensureScript("/static/js/redox/emitted/_all.js?v=4");
  }
  function cutover(mode = "meitou") {
    const totality = mode === "hard";
    document.documentElement.dataset.amalgam = mode;
    document.documentElement.dataset.totality = totality ? "hard" : "dual";
    return { ok: true, mode, totality };
  }
  var bus = {
    register,
    get,
    mount,
    list,
    ensureScript,
    loadWave,
    loadEarth,
    loadDesk,
    loadGut,
    loadBody,
    loadWood,
    loadEmitted,
    cutover,
    matchResult: match,
    isSome,
    v: 10
  };
  return __toCommonJS(amalgam_bus_exports);
})();
if (typeof window !== "undefined" && GaiaAmalgamRNA && GaiaAmalgamRNA.bus) { window.GaiaAmalgamRNA = GaiaAmalgamRNA.bus; }
