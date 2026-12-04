/* MEITOU protein · emitted from RNA petals/ectoderm-lightbox.ts · do not hand-edit */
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

  // src/petals/ectoderm-lightbox.ts
  function mount(host) {
    if (host) host.dataset.petal = "ectoderm-lightbox";
  }
  var api = { mount, legacyGlobal: "GaiaEctodermLightbox", v: 2 };
  register("ectoderm-lightbox", api);
  var w = window;
  if (!w["GaiaEctodermLightbox"]) w["GaiaEctodermLightbox"] = api;
})();
