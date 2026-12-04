/* MEITOU protein · emitted from RNA petals/organism-pi-body.ts · do not hand-edit */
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

  // src/petals/organism-pi-body.ts
  var TAU = Math.PI * 2;
  var ORGANISM_IP = window.__GAIA_LOCALHOST__ || "o.69.0.96.O";
  var ORGANISM_GLYPH = "o . 6 9 . 0 . 9 6 . O";
  window.addEventListener("gaia-body-origin", function(ev) {
    if (ev && ev.detail && ev.detail.organism_ip) ORGANISM_IP = ev.detail.organism_ip;
  });
  var EARTH_R_FRAC = 0.42;
  var LAYERS = [
    { id: "core", r: 0.1, label: "@" },
    { id: "lan", r: 0.28, label: "LAN" },
    { id: "mesh", r: 0.48, label: "mesh" },
    { id: "vps", r: 0.7, label: "VPS\xB7Willis" },
    { id: "wan", r: 0.88, label: "WAN" },
    { id: "edge", r: 1, label: "boundary" }
  ];
  function ellipsePath(ctx, cx, cy, rx, ry) {
    ctx.beginPath();
    if (ctx.ellipse) {
      ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    } else {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.restore();
    }
  }
  function paint(ctx, W, H, opts) {
    if (!ctx || !W || !H) return;
    opts = opts || {};
    if (opts.clear) ctx.clearRect(0, 0, W, H);
    let mode = opts.mode || "snowglobe";
    let glass = mode === "snowglobe" || mode === "cross";
    let cx = opts.cx != null ? opts.cx : W / 2;
    let cy = opts.cy != null ? opts.cy : H / 2;
    let R = opts.R != null ? opts.R : Math.min(W, H) * EARTH_R_FRAC;
    if (R < 8) return;
    let squash = mode === "cross" ? 0.55 : mode === "snowglobe" ? 0.92 : 1;
    let tilt = mode === "cross" ? 0.18 : mode === "snowglobe" ? 0.06 : 0;
    let t = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1e3;
    let breath = 0.5 + 0.5 * Math.sin(t * Math.PI * 0.4);
    let heartRaw = Math.max(0, Math.sin(t * Math.PI * 2.4));
    let heartDup = Math.max(0, Math.sin(t * Math.PI * 2.4 - 0.35));
    let heart = 0.55 + 0.45 * heartRaw + 0.25 * heartDup;
    let heartKick = Math.pow(heartRaw, 1.6);
    let swirl = t * 2.8;
    let redOrigin = R;
    function ring(rx, alpha, width, color) {
      let ry = rx * squash;
      ctx.save();
      if (tilt) {
        ctx.translate(cx, cy);
        ctx.transform(1, 0, tilt, 1, 0, 0);
        ellipsePath(ctx, 0, 0, rx, ry);
      } else {
        ellipsePath(ctx, cx, cy, rx, ry);
      }
      ctx.strokeStyle = color.replace("A", alpha.toFixed(3));
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.restore();
    }
    if (!glass) {
      for (let li = LAYERS.length - 1; li >= 1; li--) {
        let outer = R * LAYERS[li].r;
        let inner = R * LAYERS[li - 1].r;
        let depthShade = ctx.createRadialGradient(cx, cy, inner, cx, cy, outer);
        let a0 = 0.16 * (1 - (li - 1) / (LAYERS.length - 1));
        let a1 = 0.05 * (1 - li / LAYERS.length);
        depthShade.addColorStop(0, "rgba(0, 8, 24," + a0.toFixed(3) + ")");
        depthShade.addColorStop(1, "rgba(0, 12, 32," + a1.toFixed(3) + ")");
        ctx.beginPath();
        ctx.arc(cx, cy, outer, 0, TAU);
        ctx.arc(cx, cy, inner, 0, TAU, true);
        ctx.fillStyle = depthShade;
        ctx.fill();
      }
    } else {
      let atm = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.06);
      atm.addColorStop(0, "rgba(88,166,255,0)");
      atm.addColorStop(0.75, "rgba(88,166,255," + (0.03 + 0.04 * breath).toFixed(3) + ")");
      atm.addColorStop(1, "rgba(121,192,255," + (0.08 + 0.06 * breath).toFixed(3) + ")");
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.06, 0, TAU);
      ctx.fillStyle = atm;
      ctx.fill();
    }
    let breathR = R * (0.12 + 0.88 * breath);
    let breathA = glass ? 0.12 + 0.2 * breath : 0.35 + 0.45 * breath;
    if (!glass) {
      let breathGlow = ctx.createRadialGradient(cx, cy, Math.max(1, breathR * 0.55), cx, cy, breathR);
      breathGlow.addColorStop(0, "rgba(88, 166, 255, 0)");
      breathGlow.addColorStop(0.7, "rgba(88, 166, 255," + (0.06 + 0.1 * breath).toFixed(3) + ")");
      breathGlow.addColorStop(1, "rgba(121, 192, 255," + (0.18 + 0.22 * breath).toFixed(3) + ")");
      ctx.beginPath();
      ctx.arc(cx, cy, breathR, 0, TAU);
      ctx.fillStyle = breathGlow;
      ctx.fill();
    }
    ring(breathR, breathA, 1.5 + breath, "rgba(88, 166, 255, A)");
    for (let i = 0; i < LAYERS.length; i++) {
      let L = LAYERS[i];
      if (L.id === "edge") continue;
      let lr = R * L.r;
      let la = glass ? 0.22 + 0.12 * breath : 0.18 + 0.12 * breath;
      if (L.id === "core") la = 0.45 + 0.25 * heart;
      ring(lr, la, L.id === "core" ? 1.2 : 1, "rgba(121, 192, 255, A)");
      if (L.id !== "core") {
        ctx.fillStyle = "rgba(139, 148, 158," + (glass ? "0.4" : "0.55") + ")";
        ctx.font = '8px "Courier New", ui-monospace, monospace';
        ctx.textAlign = "left";
        ctx.fillText(L.label, cx + lr + 4, cy - 2 - tilt * lr);
      }
    }
    if (glass) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - R);
      ctx.lineTo(cx, cy + R);
      ctx.strokeStyle = "rgba(201, 209, 217," + (0.08 + 0.06 * breath).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - R, cy);
      ctx.lineTo(cx + R, cy);
      ctx.strokeStyle = "rgba(201, 209, 217," + (0.06 + 0.05 * breath).toFixed(3) + ")";
      ctx.stroke();
    }
    ring(redOrigin, 0.55 + 0.25 * breath, 2.2, "rgba(248, 81, 73, A)");
    let beatR = redOrigin * (1 - 0.38 * heartKick);
    ctx.shadowColor = "rgba(248, 81, 73, 0.8)";
    ctx.shadowBlur = 10 * heartKick;
    ring(beatR, 0.2 + 0.75 * heartKick, 2 + 3 * heartKick, "rgba(248, 81, 73, A)");
    ctx.shadowBlur = 0;
    if (heartKick > 0.05) {
      ring((redOrigin + beatR) * 0.5, 0.08 + 0.28 * heartKick, 1 + heartKick, "rgba(248, 81, 73, A)");
    }
    if (heartKick > 0.15) {
      for (let sp = 0; sp < 8; sp++) {
        let sang = swirl * 0.15 + sp * (TAU / 8);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(sang) * redOrigin, cy + Math.sin(sang) * redOrigin * squash);
        ctx.lineTo(cx + Math.cos(sang) * beatR, cy + Math.sin(sang) * beatR * squash);
        ctx.strokeStyle = "rgba(248, 81, 73," + (0.08 + 0.25 * heartKick).toFixed(3) + ")";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    for (let bs = 0; bs < 6; bs++) {
      let bang = -swirl * 0.2 + bs * (TAU / 6);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(bang) * (R * 0.12), cy + Math.sin(bang) * (R * 0.12) * squash);
      ctx.lineTo(cx + Math.cos(bang) * breathR, cy + Math.sin(bang) * breathR * squash);
      ctx.strokeStyle = "rgba(88, 166, 255," + (0.05 + 0.12 * breath).toFixed(3) + ")";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    let coreR = Math.max(4, R * (glass ? 0.035 : 0.055)) * (1 + 0.12 * heartKick);
    let grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.2);
    grd.addColorStop(0, "rgba(0,0,0," + (glass ? "0.85" : "1") + ")");
    grd.addColorStop(0.45, "rgba(0,0,0," + (glass ? "0.55" : "0.95") + ")");
    grd.addColorStop(0.7, "rgba(56, 120, 220," + (0.35 + 0.3 * heart).toFixed(3) + ")");
    grd.addColorStop(1, "rgba(88, 166, 255, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, coreR * 3.2, 0, TAU);
    ctx.fillStyle = grd;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, TAU);
    ctx.fillStyle = "#000";
    ctx.fill();
    let atSize = Math.max(8, R * (glass ? 0.08 : 0.11) * (1 + 0.03 * breath));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(swirl * 0.4);
    ctx.shadowColor = "rgba(121, 192, 255, 0.9)";
    ctx.shadowBlur = 14;
    ctx.strokeStyle = "rgba(121, 192, 255, 0.98)";
    ctx.lineWidth = Math.max(1.4, atSize * 0.08);
    let ar = atSize * 0.38;
    ctx.beginPath();
    ctx.arc(0, 0, ar, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, ar * 0.45, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, ar, -0.2, Math.PI * 0.85);
    ctx.lineTo(ar * 1.15, ar * 0.55);
    ctx.stroke();
    ctx.restore();
    if (opts.captions === false) {
      ctx.shadowBlur = 0;
      return;
    }
    ctx.textAlign = "center";
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(121, 192, 255, 0.95)";
    ctx.font = 'bold 12px "Courier New", ui-monospace, monospace';
    ctx.fillText("GAIA@HOME", cx, cy - R * 0.72);
    ctx.fillStyle = "rgba(201, 209, 217, 0.95)";
    ctx.font = '11px "Courier New", ui-monospace, monospace';
    ctx.fillText(ORGANISM_GLYPH, cx, cy - R * 0.72 + 14);
    ctx.fillStyle = "rgba(139, 148, 158, 0.88)";
    ctx.font = '8px "Courier New", ui-monospace, monospace';
    ctx.fillText(
      glass ? "FRONT=GIS globe \xB7 BACK=\u03C0 cross \xB7 snowglobe volume" : "inner @ rot \xB7 nested shells \xB7 ONE image",
      cx,
      cy - R * 0.72 + 26
    );
    ctx.fillStyle = "rgba(88, 166, 255, 0.7)";
    ctx.fillText("blue breath OUT \u2192 glass rim", cx, cy + R * 0.72);
    ctx.fillStyle = "rgba(248, 81, 73, 0.7)";
    ctx.fillText("red beat IN \u2190 rim pushback", cx, cy + R * 0.72 + 11);
    if (opts.label) {
      ctx.fillStyle = "rgba(139, 148, 158, 0.65)";
      ctx.fillText(opts.label, cx, cy + R * 0.72 + 22);
    }
    ctx.textAlign = "start";
  }
  function mount(hostEl, opts) {
    opts = opts || {};
    if (!hostEl) return null;
    let cv = hostEl.querySelector("canvas.gaia-pi-body");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.className = "gaia-pi-body";
      cv.setAttribute("aria-label", "GAIA@HOME snowglobe");
      cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6;";
      let pos = window.getComputedStyle(hostEl).position;
      if (pos === "static" || !pos) hostEl.style.position = "relative";
      hostEl.appendChild(cv);
    }
    let running = true;
    function frame() {
      if (!running) return;
      let rect = hostEl.getBoundingClientRect();
      let dpr = window.devicePixelRatio || 1;
      let W = Math.max(1, Math.floor(rect.width * dpr));
      let H = Math.max(1, Math.floor(rect.height * dpr));
      if (cv.width !== W || cv.height !== H) {
        cv.width = W;
        cv.height = H;
      }
      let ctx = cv.getContext("2d");
      if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, W, H);
        let R = Math.min(W, H) * (opts.rFrac || EARTH_R_FRAC);
        let cx = W / 2;
        let cy = H / 2;
        let g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R);
        g.addColorStop(0, "#1a3a28");
        g.addColorStop(0.55, "#0a1628");
        g.addColorStop(1, "#050a14");
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, TAU);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = "rgba(100,200,140,0.12)";
        ctx.lineWidth = 1;
        for (let lat = -60; lat <= 60; lat += 30) {
          let ry = R * Math.cos(lat * Math.PI / 180) * 0.22 + R * 0.02;
          ellipsePath(ctx, cx, cy - R * Math.sin(lat * Math.PI / 180) * 0.85, R * 0.98, Math.max(2, ry));
          ctx.stroke();
        }
        for (let mer = 0; mer < 6; mer++) {
          let a = mer / 6 * Math.PI;
          ctx.beginPath();
          ctx.ellipse(cx, cy, R * Math.sin(a + 0.15) * 0.95 + 2, R * 0.98, 0, 0, TAU);
          ctx.stroke();
        }
        paint(ctx, W, H, {
          clear: false,
          mode: opts.mode || "snowglobe",
          R,
          label: opts.label,
          captions: opts.captions !== false
        });
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return {
      canvas: cv,
      stop: function() {
        running = false;
      }
    };
  }
  function boot() {
  }
  var api = {
    v: 2,
    rna: true,
    paint,
    mount,
    ORGANISM_IP,
    ORGANISM_GLYPH,
    EARTH_R_FRAC,
    LAYERS,
    boot,
    stack: STACK_LAW,
    legacyGlobal: "GaiaPiBody"
  };
  register("organism-pi-body", api);
  window.GaiaPiBody = api;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    boot();
  });
  else {
    boot();
  }
})();
