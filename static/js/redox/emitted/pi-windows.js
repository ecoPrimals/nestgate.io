/* MEITOU protein · emitted from RNA petals/pi-windows.ts · do not hand-edit */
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

  // src/petals/pi-windows.ts
  function chiral(k, v) {
    document.documentElement.dataset[k] = v;
  }
  function setWindow(id) {
    chiral("piwin", id);
    chiral("window", id);
  }
  function split(on) {
    chiral("split", on ? "1" : "0");
  }
  var api = { chiral, setWindow, split, legacyGlobal: "GaiaPiWindows", v: 2 };
  register("pi-windows", api);
  var w = window;
  if (!w.GaiaPiWindows) w.GaiaPiWindows = api;
})();
