/* MEITOU protein · emitted from RNA petals/selective-perm.ts · do not hand-edit */
"use strict";
(() => {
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

  // src/petals/selective-perm.ts
  function root() {
    return document.documentElement;
  }
  function setPerm(id) {
    root().dataset.perm = id;
    try {
      window.dispatchEvent(new CustomEvent("gaia-perm", { detail: { id } }));
    } catch {
    }
  }
  function stamp(zone) {
    root().dataset.zone = zone;
  }
  var api = { root, setPerm, stamp, legacyGlobal: "GaiaPerm", v: 2 };
  register("selective-perm", api);
  var w = window;
  if (!w.GaiaPerm) w.GaiaPerm = api;
})();
