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
  function P(n, v = 4) {
    return `/static/js/redox/emitted/${n}.js?v=${v}`;
  }
  function loadEarth() {
    loadWave([
      P("earth-amalgam"),
      P("membrane-earth"),
      P("pi-senses-globe"),
      P("mercator-globe"),
      P("hubble-nadir"),
      P("atlas-geodesic"),
      P("gaia-athome"),
      P("minimap-compass")
    ]);
  }
  function loadDesk() {
    loadWave([
      P("ide-tri"),
      P("desks-eyes"),
      P("mesh-crosstalk-ide"),
      P("litho-data", 1),
      P("litho-table", 1),
      P("litho-rhythm", 1),
      P("litho-desk")
    ]);
  }
  function loadGut() {
    loadWave([
      P("vine-gossip-deck"),
      P("signal-atomic"),
      P("ectoderm-skin"),
      P("ectoderm-lightbox"),
      P("tube-renvois"),
      P("rain-surface"),
      P("guidestone-spectrum"),
      P("anderson-rebalance")
    ]);
  }
  function loadBody() {
    loadWave([
      P("mobile-anchor"),
      P("mic-petaltongue-chipmunk"),
      P("io-bus")
    ]);
  }
  function loadWood() {
    loadWave([
      P("campfire-skin", 1),
      P("campfire-stories", 4),
      P("senses-shell"),
      P("desk-p-np", 1),
      P("nest-unify", 1),
      P("peace-trefoil"),
      P("selective-perm"),
      P("pi-windows"),
      P("aperture-pair"),
      P("aperture-shannon"),
      P("desk-book", 1),
      P("desk-knn"),
      P("kevin-desk"),
      P("kenshi-desk"),
      P("hud-head", 1),
      P("epitope-sort", 1),
      P("footprint-live", 4),
      P("earth-goggles", 1),
      P("surface-walk", 1),
      P("detroit-desk", 3),
      P("gis-vcad"),
      P("hibiscus"),
      P("history-atlas"),
      P("layers-data", 1),
      P("nestgate-corona"),
      P("planet-water"),
      P("read-type", 1),
      P("reagent-mise"),
      P("reedit", 4),
      P("street-town"),
      P("tetra-knn", 1),
      P("tube-feet"),
      P("core-wheel"),
      P("bench-cicd", 1),
      P("cad-osint", 1)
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
