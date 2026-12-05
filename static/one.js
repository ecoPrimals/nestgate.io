/* MEITOU protein · emitted from RNA petals/one.ts · do not hand-edit */
"use strict";
(() => {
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

  // ../../../../../../Development/FORGE/sporeGarden/rustscript/src/option.ts
  var NONE = Object.freeze({ some: false });

  // src/types/common.ts
  var STACK_LAW = "github>hud-skin>nest-body~primals";

  // src/petals/one.ts
  var boot = () => {
  };
  (function() {
    let root = window;
    let me = Math.random().toString(36).slice(2), chan = null, hushed = false, wait = 0, heard = [], pending = {}, carried = [];
    let KIN = /^https:\/\/([\w-]+\.)*(primals\.eco|primal\.eco|nestgate\.io)$/;
    let state = { ahead: 0, place: null };
    function same(a, b) {
      return a === b || !!a && !!b && a.id === b.id;
    }
    function clean(p) {
      if (!p || typeof p.id !== "string" || !/^[\w-]{1,64}$/.test(p.id) || !isFinite(p.lat) || !isFinite(p.lon)) return null;
      return { id: p.id, name: String(p.name || p.id).slice(0, 120), lat: +p.lat, lon: +p.lon };
    }
    function tell(all) {
      wait = 0;
      if (!chan || hushed) {
        pending = {};
        return;
      }
      let m = { from: me };
      if (all || pending.ahead) m.ahead = state.ahead;
      if (all || pending.place) m.place = state.place;
      pending = {};
      try {
        chan.postMessage(m);
      } catch (e) {
      }
    }
    function kin(origin) {
      return origin === root.location.origin || KIN.test(origin);
    }
    function hand(f) {
      try {
        let to = new URL(f.getAttribute("src") || "", root.location.href).origin;
        if (f.getAttribute("src") && kin(to) && f.contentWindow) f.contentWindow.postMessage({ gaiaOne: { ahead: state.ahead, place: state.place } }, to);
      } catch (e) {
      }
    }
    function fire(changed, wasHeard) {
      heard.forEach(function(fn) {
        try {
          fn(state, changed, !!wasHeard);
        } catch (e) {
          if (root.console) console.error(e);
        }
      });
    }
    function set(part, opts) {
      let changed = {}, any = false, quiet = opts && opts.heard;
      if (part && typeof part.ahead === "number" && isFinite(part.ahead)) {
        let a = Math.abs(part.ahead) < 1e3 ? 0 : part.ahead;
        if (a !== state.ahead) {
          state.ahead = a;
          changed.ahead = any = true;
        }
      }
      if (part && "place" in part) {
        let p = clean(part.place);
        if (!same(p, state.place)) {
          state.place = p;
          changed.place = any = true;
        }
      }
      if (!any) return false;
      if (!quiet) {
        for (let k in changed) pending[k] = true;
        if (!wait) wait = setTimeout(tell, 80);
      }
      fire(changed, quiet);
      carried.forEach(hand);
      return true;
    }
    try {
      chan = new BroadcastChannel("gaia-atlas");
      chan.onmessage = function(e) {
        let d = e.data || {};
        if (d.from === me) return;
        if (d.ask) {
          if (!hushed && (state.ahead || state.place)) tell(true);
          return;
        }
        let part = {};
        if (typeof d.ahead === "number" && Math.abs(d.ahead - state.ahead) > 500) part.ahead = d.ahead;
        if ("place" in d) part.place = d.place;
        set(part, { heard: true });
      };
      chan.postMessage({ from: me, ask: 1 });
    } catch (e) {
      chan = null;
    }
    if (root.addEventListener && root.parent && root.parent !== root) root.addEventListener("message", function(e) {
      let d = e.data && e.data.gaiaOne, part = {};
      if (e.source !== root.parent || !kin(e.origin) || !d || typeof d !== "object") return;
      if (typeof d.ahead === "number") part.ahead = d.ahead;
      if ("place" in d) part.place = d.place;
      set(part, { heard: true });
    });
    root.gaiaOne = {
      id: me,
      state,
      set,
      on: function(fn) {
        heard.push(fn);
      },
      hush: function(on) {
        hushed = !!on;
      },
      carry: function(f) {
        if (carried.indexOf(f) < 0) {
          carried.push(f);
          f.addEventListener("load", function() {
            hand(f);
          });
        }
        hand(f);
      },
      now: function() {
        return Date.now() + state.ahead;
      }
    };
    if (typeof init === "function") boot = init;
    else if (typeof set === "function") boot = set;
  })();
  var api = { v: 2, rna: true, boot: () => {
    try {
      boot();
    } catch (e) {
    }
  }, stack: STACK_LAW };
  register("one", api);
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
    else api.boot();
  }
})();
