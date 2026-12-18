/* one.js - the one state every face of the HUD keeps between them on this device.

   The HUD is one system with several faces: the HUD's own page (hud.primals.eco / senses.html),
   nestgate.io (the Klein 8-layer corona), nestgate.io/chipmunk (the membrane sorter), the atlas,
   and the house drawn as a world. What makes them one is this: they hold the same clock, stand on
   the same place, and share the same 8-layer Klein fold, woken organ bubbles, active cron rings (O),
   and ? / ?? / ??? hook pulls over BroadcastChannel + postMessage. */
(function (root) {
  'use strict';
  var me = Math.random().toString(36).slice(2), chan = null, hushed = false, wait = 0, heard = [], pending = {}, carried = [];
  var KIN = /^https?:\/\/([\w-]+\.)*(primals\.eco|primal\.eco|nestgate\.io)(:\d+)?$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
  var state = {
    ahead: 0,
    place: null,
    klein: false,
    woken: [],
    front: null,
    crons: [],
    hook: null
  };
  function same(a, b) { return a === b || (!!a && !!b && a.id === b.id); }
  function sameArr(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function clean(p) {
    if (!p || typeof p.id !== 'string' || !/^[\w-]{1,64}$/.test(p.id) || !isFinite(p.lat) || !isFinite(p.lon)) return null;
    return {id: p.id, name: String(p.name || p.id).slice(0, 120), lat: +p.lat, lon: +p.lon};
  }
  function cleanNames(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (x) { return typeof x === 'string' && /^[\w-]{1,32}$/.test(x); }).slice(0, 24);
  }
  function cleanCrons(list) {
    if (!Array.isArray(list)) return [];
    return list.map(function (x) { return String(x).slice(0, 24); }).slice(0, 16);
  }
  function cleanHook(h) {
    if (!h || typeof h !== 'object') return null;
    var m = String(h.mark || '?').slice(0, 4);
    if (!/^(\?{1,4}|O|○|◉|◯)$/.test(m)) return null;
    return {
      mark: m,
      target: String(h.target || '').slice(0, 40),
      layer: String(h.layer || '').slice(0, 24),
      mode: String(h.mode || '').slice(0, 24),
      ts: +h.ts || Date.now()
    };
  }
  function snapshotMsg(all) {
    var m = {from: me};
    if (all || pending.ahead) m.ahead = state.ahead;
    if (all || pending.place) m.place = state.place;
    if (all || pending.klein) m.klein = state.klein;
    if (all || pending.woken) m.woken = state.woken.slice();
    if (all || pending.front) m.front = state.front;
    if (all || pending.crons) m.crons = state.crons.slice();
    if (all || pending.hook) m.hook = state.hook;
    return m;
  }
  function tell(all) {
    wait = 0;
    if (!chan || hushed) { pending = {}; return; }
    var m = snapshotMsg(all);
    pending = {};
    try { chan.postMessage(m); } catch (e) {}
  }
  function kin(origin) { return origin === root.location.origin || KIN.test(origin); }
  function hand(f) {
    try {
      var raw = f.getAttribute('src') || '';
      if (!raw || raw === 'about:blank') return;
      var to = new URL(raw, root.location.href).origin;
      if (kin(to) && f.contentWindow) {
        f.contentWindow.postMessage({
          gaiaOne: {
            ahead: state.ahead,
            place: state.place,
            klein: state.klein,
            woken: state.woken.slice(),
            front: state.front,
            crons: state.crons.slice(),
            hook: state.hook
          }
        }, to);
      }
    } catch (e) {}
  }
  function fire(changed, wasHeard) { heard.forEach(function (fn) { try { fn(state, changed, !!wasHeard); } catch (e) { if (root.console) console.error(e); } }); }
  function set(part, opts) {
    var changed = {}, any = false, quiet = opts && opts.heard;
    if (!part || typeof part !== 'object') return false;
    if (typeof part.ahead === 'number' && isFinite(part.ahead)) {
      var a = Math.abs(part.ahead) < 1000 ? 0 : part.ahead;
      if (a !== state.ahead) { state.ahead = a; changed.ahead = any = true; }
    }
    if ('place' in part) {
      var p = clean(part.place);
      if (!same(p, state.place)) { state.place = p; changed.place = any = true; }
    }
    if ('klein' in part) {
      var kl = !!part.klein;
      if (kl !== state.klein) { state.klein = kl; changed.klein = any = true; }
    }
    if ('woken' in part) {
      var wk = cleanNames(part.woken);
      if (!sameArr(wk, state.woken)) { state.woken = wk; changed.woken = any = true; }
    }
    if ('front' in part) {
      var fr = (typeof part.front === 'string' && /^[\w-]{1,32}$/.test(part.front)) ? part.front : null;
      if (fr !== state.front) { state.front = fr; changed.front = any = true; }
    }
    if ('crons' in part) {
      var cr = cleanCrons(part.crons);
      if (!sameArr(cr, state.crons)) { state.crons = cr; changed.crons = any = true; }
    }
    if ('hook' in part) {
      var hk = cleanHook(part.hook);
      if (hk && (!state.hook || state.hook.ts !== hk.ts || state.hook.mark !== hk.mark || state.hook.target !== hk.target)) {
        state.hook = hk; changed.hook = any = true;
      }
    }
    if (!any) return false;
    if (!quiet) { for (var k in changed) pending[k] = true; if (!wait) wait = setTimeout(tell, 60); }
    fire(changed, quiet);
    carried.forEach(hand);
    return true;
  }
  try {
    chan = new BroadcastChannel('gaia-atlas');
    chan.onmessage = function (e) {
      var d = e.data || {};
      if (d.from === me) return;
      if (d.ask) {
        if (!hushed && (state.ahead || state.place || state.klein || state.woken.length || state.front || state.crons.length)) tell(true);
        return;
      }
      var part = {};
      if (typeof d.ahead === 'number' && Math.abs(d.ahead - state.ahead) > 500) part.ahead = d.ahead;
      if ('place' in d) part.place = d.place;
      if ('klein' in d) part.klein = d.klein;
      if ('woken' in d) part.woken = d.woken;
      if ('front' in d) part.front = d.front;
      if ('crons' in d) part.crons = d.crons;
      if ('hook' in d) part.hook = d.hook;
      set(part, {heard: true});
    };
    chan.postMessage({from: me, ask: 1});
  } catch (e) { chan = null; }
  if (root.addEventListener) root.addEventListener('message', function (e) {
    var d = e.data && e.data.gaiaOne, part = {};
    if (!kin(e.origin) || !d || typeof d !== 'object') return;
    if (typeof d.ahead === 'number') part.ahead = d.ahead;
    if ('place' in d) part.place = d.place;
    if ('klein' in d) part.klein = d.klein;
    if ('woken' in d) part.woken = d.woken;
    if ('front' in d) part.front = d.front;
    if ('crons' in d) part.crons = d.crons;
    if ('hook' in d) part.hook = d.hook;
    set(part, {heard: true});
  });
  root.gaiaOne = {
    id: me, state: state, set: set,
    on: function (fn) { heard.push(fn); },
    hush: function (on) { hushed = !!on; },
    carry: function (f) { if (f && carried.indexOf(f) < 0) { carried.push(f); f.addEventListener('load', function () { hand(f); }); } if (f) hand(f); },
    now: function () { return Date.now() + state.ahead; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
