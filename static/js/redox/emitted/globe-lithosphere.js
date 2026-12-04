/* MEITOU protein · emitted from RNA petals/globe-lithosphere.ts · do not hand-edit */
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

  // src/petals/globe-lithosphere.ts
  var DEG = Math.PI / 180;
  var TAU = Math.PI * 2;
  var LITHO_URL = "/data/lithosphere.json";
  var SCENE_URL = "/data/scenes/earth-lithosphere.json";
  var CRUST_URL = "/data/lansing-crust.geojson";
  function homeUrls() {
    let G = window.GaiaBodyOrigin;
    let api2 = G && G.fpApiHome && G.fpApiHome() || "http://192.168.4.248:3002/api/projects/southgate-samantha";
    let brain = "http://192.168.4.244:3002/api/projects/southgate-samantha";
    return [api2, brain, "https://footprint.primals.eco/api/projects/southgate-samantha"];
  }
  var HOME_URLS = homeUrls();
  window.addEventListener("gaia-body-origin", function() {
    HOME_URLS = homeUrls();
  });
  var state = {
    litho: null,
    scene: null,
    crust: null,
    home: null,
    liveQuakes: [],
    rotY: 0.35,
    rotX: 0.25,
    dragging: false,
    lastX: 0,
    lastY: 0,
    frame: 0,
    wasmPaintOk: false,
    breathRaf: 0,
    lastSphere2d: null,
    lastSphereGl: null
  };
  function typeColor(t, litho) {
    let c = litho && litho.type_colors || {};
    return c[t] || "#58a6ff";
  }
  function projectSphere(lat, lon, cx, cy, R, rotX, rotY) {
    let phi = lat * DEG;
    let lam = lon * DEG;
    let cp = Math.cos(phi);
    let sp = Math.sin(phi);
    let cl = Math.cos(lam + rotY);
    let sl = Math.sin(lam + rotY);
    let x = cp * sl;
    let y = sp * Math.cos(rotX) - cp * cl * Math.sin(rotX);
    let z = sp * Math.sin(rotX) + cp * cl * Math.cos(rotX);
    let perspD = 2.6;
    let scale = perspD / (perspD - z * 0.75);
    return {
      x: cx + x * R * scale,
      y: cy - y * R * scale,
      z,
      scale,
      visible: z > -0.15,
      depth: (1 + z) / 2
    };
  }
  async function fetchJson(url) {
    try {
      let r = await fetch(url, { cache: "no-store" });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      return null;
    }
  }
  async function loadHomeSeed() {
    for (let i = 0; i < HOME_URLS.length; i++) {
      let data = await fetchJson(HOME_URLS[i]);
      if (!data) continue;
      let seed = data.realitySeed || null;
      let br = seed && seed.cornerBR ? seed.cornerBR : null;
      if (!br && seed && seed.colorLock && seed.colorLock.red) {
        br = { lat: seed.colorLock.red.lat, lon: seed.colorLock.red.lon };
      }
      if (br && typeof br.lat === "number") {
        state.home = {
          lat: br.lat,
          lon: br.lon,
          label: br.place || data.name || "Southgate\xD7Samantha",
          meters: seed && seed.meters ? seed.meters : null,
          href: "https://footprint.primals.eco/"
        };
        return state.home;
      }
    }
    if (state.litho && state.litho.home) {
      state.home = {
        lat: state.litho.home.lat,
        lon: state.litho.home.lon,
        label: state.litho.home.label || "home",
        href: "https://footprint.primals.eco/"
      };
    }
    return state.home;
  }
  async function loadLiveQuakes() {
    let feed = state.litho && state.litho.quakes && state.litho.quakes.live_feed || "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_hour.geojson";
    let eq = await fetchJson(feed);
    if (!eq || !eq.features) return;
    state.liveQuakes = eq.features.slice(0, 12).map(function(f) {
      let c = f.geometry.coordinates;
      return {
        lon: c[0],
        lat: c[1],
        depth_km: c[2],
        mag: f.properties.mag,
        place: f.properties.place || ""
      };
    });
  }
  function bindDrag(canvas) {
    if (!canvas || canvas._lithoDrag) return;
    canvas._lithoDrag = true;
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", function(e) {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", function(e) {
      if (!state.dragging) return;
      state.rotY += (e.clientX - state.lastX) * 5e-3;
      state.rotX = Math.max(-1.2, Math.min(1.2, state.rotX + (e.clientY - state.lastY) * 5e-3));
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });
    canvas.addEventListener("pointerup", function(e) {
      state.dragging = false;
      canvas.style.cursor = "grab";
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (err) {
      }
    });
  }
  function drawEmergencyCanvas(ctx, W, H) {
    let cx = W / 2;
    let cy = H / 2;
    let R = Math.min(W, H) * 0.42;
    let litho = state.litho;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#05080f";
    ctx.fillRect(0, 0, W, H);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.fillStyle = "rgba(30,60,100,0.5)";
    ctx.fill();
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillStyle = "#f85149";
    ctx.fillText("NON-WASM EMERGENCY \xB7 petalTongue offline", 12, 20);
    if (!litho) return;
    function proj(lat, lon) {
      return projectSphere(lat, lon, cx, cy, R, state.rotX, state.rotY);
    }
    litho.plates.forEach(function(pl) {
      ctx.beginPath();
      let started = false;
      pl.coords.forEach(function(c) {
        let p = proj(c[1], c[0]);
        if (!p.visible) {
          started = false;
          return;
        }
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = typeColor(pl.type, litho);
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }
  function badge(ctx, W, H, mode) {
    ctx.font = "10px ui-monospace, monospace";
    ctx.fillStyle = mode === "wasm" ? "#3fb950" : "#f85149";
    ctx.fillText(
      mode === "wasm" ? "SPHERE \xB7 NODE atomic \xB7 petalTongue WASM LIVE \xB7 GAIA@HOME" : "SPHERE \xB7 NON-WASM emergency \xB7 GAIA@HOME",
      10,
      H - 12
    );
  }
  function paintAtHomeOverlay(ctx, W, H) {
    if (!ctx) return;
    let cx = W / 2;
    let cy = H / 2;
    let R = Math.min(W, H) * 0.42;
    let t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1e3;
    let breath = 0.5 + 0.5 * Math.sin(t * Math.PI * 0.4);
    let heart = 0.55 + 0.45 * Math.max(0, Math.sin(t * Math.PI * 2.4)) + 0.25 * Math.max(0, Math.sin(t * Math.PI * 2.4 - 0.35));
    let pulse = breath * 0.55 + heart * 0.45;
    let drain = t * 0.32 % 1;
    let drainEase = drain * drain * drain;
    let swirl = t * 4.2;
    let ax = cx;
    let ay = cy;
    ctx.beginPath();
    ctx.arc(cx, cy, R * (0.98 + 0.02 * breath), 0, TAU);
    ctx.strokeStyle = "rgba(88, 166, 255," + (0.22 + 0.28 * breath).toFixed(3) + ")";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    for (let ring = 0; ring < 4; ring++) {
      let ringU = ring / 3;
      let ringR = R * (0.42 - ringU * 0.28) * (1 - drainEase * 0.92) * (1 + 0.03 * breath) + R * 0.02;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2, ringR), 0, TAU);
      ctx.strokeStyle = "rgba(88, 166, 255," + (0.45 - ringU * 0.1) * (1 - drainEase * 0.7) * pulse + ")";
      ctx.lineWidth = 1.4 - ringU * 0.25;
      ctx.stroke();
    }
    for (let arm = 0; arm < 5; arm++) {
      ctx.beginPath();
      for (let s = 0; s <= 36; s++) {
        let u = s / 36;
        let ang = swirl + arm * (TAU / 5) + u * 4.5;
        let rr = R * (0.55 * (1 - u) * (1 - drainEase * 0.55) + 0.015);
        let x = cx + Math.cos(ang) * rr;
        let y = cy + Math.sin(ang) * rr;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(121, 192, 255," + (0.1 + 0.28 * pulse * (1 - drainEase)).toFixed(3) + ")";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    for (let m = 0; m < 48; m++) {
      let mu = (m * 0.618 + t * 0.15) % 1;
      let mDrain = Math.pow(mu, 1.4);
      let mang = swirl * 0.55 + m * 0.9;
      let mr = R * (0.5 * (1 - mDrain) * (1 - drainEase * 0.4) + 0.01);
      let mx = cx + Math.cos(mang) * mr;
      let my = cy + Math.sin(mang) * mr;
      ctx.beginPath();
      ctx.arc(mx, my, 1.1 + (1 - mDrain) * 1.4, 0, TAU);
      ctx.fillStyle = "rgba(201, 209, 217," + (0.15 + 0.55 * (1 - mDrain) * (1 - drainEase * 0.5)).toFixed(3) + ")";
      ctx.fill();
    }
    let coreR = Math.max(7, R * 0.05) * (1 + 0.18 * heart) * (0.85 + 0.35 * drainEase);
    let grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.6);
    grd.addColorStop(0, "rgba(0,0,0,1)");
    grd.addColorStop(0.28, "rgba(0, 0, 0, 1)");
    grd.addColorStop(0.45, "rgba(8, 16, 36, 0.98)");
    grd.addColorStop(0.62, "rgba(56, 120, 220," + (0.5 + 0.4 * heart).toFixed(3) + ")");
    grd.addColorStop(1, "rgba(88, 166, 255, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, coreR * 3.6, 0, TAU);
    ctx.fillStyle = grd;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, TAU);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, coreR * 1.2, 0, TAU);
    ctx.strokeStyle = "rgba(121, 192, 255," + (0.75 + 0.25 * heart).toFixed(3) + ")";
    ctx.lineWidth = 1.6 + heart;
    ctx.stroke();
    let atAlpha = Math.max(0, 1 - drainEase * 1.15);
    let atSize = Math.round(R * (0.22 + 0.05 * pulse) * (1 - drainEase * 0.92));
    if (atSize >= 3 && atAlpha > 0.04) {
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(swirl * 0.55);
      ctx.globalAlpha = atAlpha;
      ctx.shadowColor = "rgba(88, 166, 255, 0.9)";
      ctx.shadowBlur = 18 * (1 - drainEase);
      ctx.fillStyle = "rgba(121, 192, 255, 0.98)";
      ctx.font = "bold " + atSize + "px ui-monospace, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("@", 0, 1);
      ctx.restore();
    }
    ctx.textAlign = "center";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(121, 192, 255, 0.95)";
    ctx.font = "bold 14px ui-monospace, monospace";
    ctx.fillText("GAIA@HOME", cx, cy - R * 0.62);
    ctx.fillStyle = "rgba(201, 209, 217, 0.95)";
    ctx.font = "13px ui-monospace, monospace";
    ctx.fillText("o . 6 9 . 0 . 9 6 . O", cx, cy - R * 0.62 + 18);
    ctx.fillStyle = "rgba(139, 148, 158, 0.9)";
    ctx.font = "9px ui-monospace, monospace";
    ctx.fillText("\u03C0-body \xB7 shared localhost \xB7 LAN \xB7 VPS \xB7 mesh \xB7 ALL", cx, cy - R * 0.62 + 32);
    ctx.fillText("breath \xB7 heartbeat \xB7 @ drains into null", cx, cy + R * 0.58);
    if (state.home && state.home.label) {
      ctx.fillText(state.home.label, cx, cy + R * 0.58 + 12);
    }
    ctx.textAlign = "start";
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }
  function paintBreathOverlayOnly() {
    let canvas2d = state.lastSphere2d;
    if (!canvas2d || !state.home) return;
    let ctx = canvas2d.getContext("2d");
    if (!ctx) return;
    if (!state.irOn2d) {
      ctx.clearRect(0, 0, canvas2d.width, canvas2d.height);
      let cx = canvas2d.width / 2;
      let cy = canvas2d.height / 2;
      let R = Math.min(canvas2d.width, canvas2d.height) * 0.42;
      if (state.litho && state.litho.quakes && state.litho.quakes.memory) {
        state.litho.quakes.memory.forEach(function(q) {
          let p = projectSphere(q.lat, q.lon, cx, cy, R, state.rotX, state.rotY);
          if (!p.visible) return;
          ctx.fillStyle = "rgba(248,81,73,0.9)";
          ctx.font = "9px ui-monospace, monospace";
          ctx.fillText("M" + q.mag.toFixed(1), p.x + 6, p.y);
        });
      }
      paintAtHomeOverlay(ctx, canvas2d.width, canvas2d.height);
      badge(ctx, canvas2d.width, canvas2d.height, state.wasmPaintOk ? "wasm" : "emergency");
    } else {
      if (state.frame % 4 === 0) renderSphereFace(state.lastSphere2d, state.lastSphereGl);
    }
  }
  function ensureBreathLoop() {
    if (state.breathRaf) return;
    function tick() {
      state.breathRaf = requestAnimationFrame(tick);
      if (document.hidden) return;
      if (!state.lastSphere2d) return;
      paintBreathOverlayOnly();
    }
    state.breathRaf = requestAnimationFrame(tick);
  }
  function renderSphereFace(canvas2d, canvasGl) {
    state.frame++;
    if (canvas2d) state.lastSphere2d = canvas2d;
    if (canvasGl) state.lastSphereGl = canvasGl;
    let target = canvas2d || canvasGl;
    if (!target) return;
    bindDrag(canvas2d || canvasGl);
    ensureBreathLoop();
    let W = target.clientWidth || 640;
    let H = target.clientHeight || 520;
    if (canvas2d && (canvas2d.width !== W || canvas2d.height !== H)) {
      canvas2d.width = W;
      canvas2d.height = H;
    }
    if (canvasGl && (canvasGl.width !== W || canvasGl.height !== H)) {
      canvasGl.width = W;
      canvasGl.height = H;
    }
    let Pt = window.GaiaPtHost;
    let usedWasm = false;
    let irOn2d = false;
    if (Pt && Pt.ready && state.litho) {
      let binding = Pt.sphereBinding(state.litho, state.home, state.liveQuakes, state.crust);
      if (state.dragging || state.frame % 8 === 0 || !state.wasmPaintOk) {
        let ir = Pt.renderWebgl(binding, "lithosphere");
        if (ir) {
          let glOk = false;
          if (canvasGl && !canvasGl._gaia2d) {
            let probe = canvasGl._gaiaGl || canvasGl.getContext("webgl", { alpha: true, antialias: true, preserveDrawingBuffer: true });
            if (probe) {
              canvasGl._gaiaGl = probe;
              glOk = !!Pt.paintWebglCanvas(canvasGl, ir);
              usedWasm = glOk;
            } else {
              canvasGl._gaia2d = true;
            }
          }
          if (!glOk && canvas2d) {
            usedWasm = !!(Pt.paintIrCanvas2d ? Pt.paintIrCanvas2d(canvas2d, ir) : Pt.paintWebglCanvas(canvas2d, ir));
            irOn2d = usedWasm;
          } else if (glOk) {
            irOn2d = false;
          }
        }
        state.wasmPaintOk = usedWasm;
        state.irOn2d = irOn2d;
      } else {
        usedWasm = state.wasmPaintOk;
        irOn2d = !!state.irOn2d;
      }
    }
    if (canvas2d) {
      let ctx = canvas2d.getContext("2d");
      if (!usedWasm) {
        drawEmergencyCanvas(ctx, canvas2d.width, canvas2d.height);
        paintAtHomeOverlay(ctx, canvas2d.width, canvas2d.height);
        badge(ctx, canvas2d.width, canvas2d.height, "emergency");
      } else if (!irOn2d) {
        let proj2 = function(lat, lon) {
          return projectSphere(lat, lon, cx, cy, R, state.rotX, state.rotY);
        };
        var proj = proj2;
        ctx.clearRect(0, 0, canvas2d.width, canvas2d.height);
        let cx = canvas2d.width / 2;
        let cy = canvas2d.height / 2;
        let R = Math.min(canvas2d.width, canvas2d.height) * 0.42;
        if (state.litho && state.litho.quakes && state.litho.quakes.memory) {
          state.litho.quakes.memory.forEach(function(q) {
            let p = proj2(q.lat, q.lon);
            if (!p.visible) return;
            ctx.fillStyle = "rgba(248,81,73,0.9)";
            ctx.font = "9px ui-monospace, monospace";
            ctx.fillText("M" + q.mag.toFixed(1), p.x + 6, p.y);
          });
        }
        paintAtHomeOverlay(ctx, canvas2d.width, canvas2d.height);
        badge(ctx, canvas2d.width, canvas2d.height, "wasm");
      } else {
        paintAtHomeOverlay(ctx, canvas2d.width, canvas2d.height);
      }
    }
  }
  function renderMercatorPt(mercCanvas) {
    let Pt = window.GaiaPtHost;
    if (!Pt || !Pt.ready || !state.litho || !mercCanvas) return false;
    let w = mercCanvas.clientWidth || 820;
    let h = mercCanvas.clientHeight || 400;
    let binding = Pt.mercatorBinding(state.litho, state.home, state.liveQuakes, w, h);
    let svg = Pt.renderSvg(binding, "lithosphere");
    if (!svg) {
      let ir = Pt.renderWebgl(binding, "lithosphere");
      if (!ir) return false;
    }
    return Pt.injectSvg(mercCanvas.parentElement || mercCanvas, svg || "");
  }
  function drawModule(G, ctx) {
    if (!G || !ctx) return;
    let Pt = window.GaiaPtHost;
    if (Pt && Pt.ready) {
      ctx.font = "8px monospace";
      ctx.fillStyle = "rgba(63,185,80,0.5)";
      ctx.fillText("PT WASM", G.cx - 20, G.cy + G.R * 0.92);
      return;
    }
    if (!state.litho) return;
    state.litho.plates.forEach(function(pl) {
      ctx.beginPath();
      let started = false;
      pl.coords.forEach(function(c) {
        let p = projectSphere(c[1], c[0], G.cx, G.cy, G.R, G.rotX || 0, G.rotY || 0);
        if (!p.visible) {
          started = false;
          return;
        }
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = typeColor(pl.type, state.litho);
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }
  async function init() {
    if (window.GaiaPtHost && window.GaiaPtHost.init) await window.GaiaPtHost.init();
    state.litho = await fetchJson(LITHO_URL);
    state.scene = await fetchJson(SCENE_URL);
    state.crust = await fetchJson(CRUST_URL);
    await loadHomeSeed();
    await loadLiveQuakes();
    if (window.G && Array.isArray(window.G.drawModules)) {
      window.G.drawModules.push(drawModule);
    }
    console.log(
      "[lithosphere] NODE atomic \xB7 plates",
      state.litho ? state.litho.plates.length : 0,
      "\xB7 crust",
      state.crust && state.crust.features ? state.crust.features.length : 0,
      "\xB7 PT",
      window.GaiaPtHost && window.GaiaPtHost.status,
      "\xB7 home",
      state.home ? state.home.label : "\u2014"
    );
  }
  var api = {
    v: 2,
    rna: true,
    state,
    projectSphere,
    renderSphereFace,
    renderMercatorPt,
    reloadHome: loadHomeSeed,
    reloadQuakes: loadLiveQuakes,
    boot: init,
    stack: STACK_LAW,
    legacyGlobal: "GaiaLithosphere"
  };
  register("globe-lithosphere", api);
  window.GaiaLithosphere = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    init();
  });
  else {
    init();
  }
})();
