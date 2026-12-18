/* MEITOU protein · emitted from RNA petals/sky.ts · do not hand-edit */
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

  // src/petals/sky.ts
  var boot = () => {
  };
  (function() {
    let root = window;
    let DEG = Math.PI / 180, DAY = 864e5;
    let REFORM = Date.UTC(1582, 9, 15);
    let MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function rev(x) {
      return x - Math.floor(x / 360) * 360;
    }
    function kepler(M, e) {
      let E = M + e * Math.sin(M) * (1 + e * Math.cos(M)), k = 0, dE;
      do {
        dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
        E -= dE;
      } while (Math.abs(dE) > 1e-9 && ++k < 30);
      return E;
    }
    function deltaT(y) {
      let u, t;
      if (y < -500) {
        u = (y - 1820) / 100;
        return -20 + 32 * u * u;
      }
      if (y < 500) {
        u = y / 100;
        return 10583.6 - 1014.41 * u + 33.78311 * u * u - 5.952053 * Math.pow(u, 3) - 0.1798452 * Math.pow(u, 4) + 0.022174192 * Math.pow(u, 5) + 0.0090316521 * Math.pow(u, 6);
      }
      if (y < 1600) {
        u = (y - 1e3) / 100;
        return 1574.2 - 556.01 * u + 71.23472 * u * u + 0.319781 * Math.pow(u, 3) - 0.8503463 * Math.pow(u, 4) - 5050998e-9 * Math.pow(u, 5) + 0.0083572073 * Math.pow(u, 6);
      }
      if (y < 1700) {
        t = y - 1600;
        return 120 - 0.9808 * t - 0.01532 * t * t + Math.pow(t, 3) / 7129;
      }
      if (y < 1800) {
        t = y - 1700;
        return 8.83 + 0.1603 * t - 59285e-7 * t * t + 13336e-8 * Math.pow(t, 3) - Math.pow(t, 4) / 1174e3;
      }
      if (y < 1860) {
        t = y - 1800;
        return 13.72 - 0.332447 * t + 68612e-7 * t * t + 41116e-7 * Math.pow(t, 3) - 37436e-8 * Math.pow(t, 4) + 121272e-10 * Math.pow(t, 5) - 1699e-10 * Math.pow(t, 6) + 875e-12 * Math.pow(t, 7);
      }
      if (y < 1900) {
        t = y - 1860;
        return 7.62 + 0.5737 * t - 0.251754 * t * t + 0.01680668 * Math.pow(t, 3) - 4473624e-10 * Math.pow(t, 4) + Math.pow(t, 5) / 233174;
      }
      if (y < 1920) {
        t = y - 1900;
        return -2.79 + 1.494119 * t - 0.0598939 * t * t + 61966e-7 * Math.pow(t, 3) - 197e-6 * Math.pow(t, 4);
      }
      if (y < 1941) {
        t = y - 1920;
        return 21.2 + 0.84493 * t - 0.0761 * t * t + 20936e-7 * Math.pow(t, 3);
      }
      if (y < 1961) {
        t = y - 1950;
        return 29.07 + 0.407 * t - t * t / 233 + Math.pow(t, 3) / 2547;
      }
      if (y < 1986) {
        t = y - 1975;
        return 45.45 + 1.067 * t - t * t / 260 - Math.pow(t, 3) / 718;
      }
      if (y < 2005) {
        t = y - 2e3;
        return 63.86 + 0.3345 * t - 0.060374 * t * t + 17275e-7 * Math.pow(t, 3) + 651814e-9 * Math.pow(t, 4) + 2373599e-11 * Math.pow(t, 5);
      }
      if (y < 2050) {
        t = y - 2e3;
        return 62.92 + 0.32217 * t + 5589e-6 * t * t;
      }
      if (y < 2150) {
        u = (y - 1820) / 100;
        return -20 + 32 * u * u - 0.5628 * (2150 - y);
      }
      u = (y - 1820) / 100;
      return -20 + 32 * u * u;
    }
    function turn(ms) {
      let du = ms / DAY - 10957.5, Tu = du / 36525;
      return rev(280.46061837 + 360.98564736629 * du + 387933e-9 * Tu * Tu - Tu * Tu * Tu / 3871e4);
    }
    function sky(ms) {
      let dt = deltaT(2e3 + (ms - 9466848e5) / (365.2425 * DAY));
      let d = (ms + dt * 1e3) / DAY - 10956;
      let T = (d - 1.5) / 36525, T2 = T * T;
      let ws = 282.9404 + 470935e-10 * d + 4569e-7 * T2, es = 0.016709 - 1151e-12 * d, Ms = rev(356.047 + 0.9856002585 * d - 1537e-7 * T2), ecl = (23.4393 - 3563e-10 * d) * DEG;
      let E = kepler(Ms * DEG, es), lonS = Math.atan2(Math.sqrt(1 - es * es) * Math.sin(E), Math.cos(E) - es) + ws * DEG;
      let Ls = rev(Ms + ws);
      let gmst = turn(ms);
      function over(lon, lat) {
        let x = Math.cos(lat) * Math.cos(lon), y = Math.cos(lat) * Math.sin(lon), z = Math.sin(lat);
        let ye = y * Math.cos(ecl) - z * Math.sin(ecl), ze = y * Math.sin(ecl) + z * Math.cos(ecl);
        return { lat: Math.asin(ze) / DEG, lon: rev(Math.atan2(ye, x) / DEG - gmst + 180) - 180 };
      }
      let Nm = (125.1228 - 0.0529538083 * d + 20754e-7 * T2) * DEG, im = 5.1454 * DEG, wm = 318.0634 + 0.1643573223 * d - 0.0123954 * T2, Mm = rev(115.3654 + 13.0649929509 * d + 87414e-7 * T2), em = 0.0549;
      let Em = kepler(Mm * DEG, em), xv = 60.2666 * (Math.cos(Em) - em), yv = 60.2666 * Math.sqrt(1 - em * em) * Math.sin(Em);
      let r = Math.sqrt(xv * xv + yv * yv), u = Math.atan2(yv, xv) + wm * DEG;
      let xh = r * (Math.cos(Nm) * Math.cos(u) - Math.sin(Nm) * Math.sin(u) * Math.cos(im)), yh = r * (Math.sin(Nm) * Math.cos(u) + Math.cos(Nm) * Math.sin(u) * Math.cos(im)), zh = r * Math.sin(u) * Math.sin(im);
      let lonM = Math.atan2(yh, xh) / DEG, latM = Math.atan2(zh, Math.sqrt(xh * xh + yh * yh)) / DEG;
      let Lm = rev(Nm / DEG + wm + Mm), D = (Lm - Ls) * DEG, F = (Lm - Nm / DEG) * DEG, a = Mm * DEG, b = Ms * DEG;
      lonM += -1.274 * Math.sin(a - 2 * D) + 0.658 * Math.sin(2 * D) - 0.186 * Math.sin(b) - 0.059 * Math.sin(2 * a - 2 * D) - 0.057 * Math.sin(a - 2 * D + b) + 0.053 * Math.sin(a + 2 * D) + 0.046 * Math.sin(2 * D - b) + 0.041 * Math.sin(a - b) - 0.035 * Math.sin(D) - 0.031 * Math.sin(a + b) - 0.015 * Math.sin(2 * F - 2 * D) + 0.011 * Math.sin(a - 4 * D);
      latM += -0.173 * Math.sin(F - 2 * D) - 0.055 * Math.sin(a - F - 2 * D) - 0.046 * Math.sin(a + F - 2 * D) + 0.033 * Math.sin(F + 2 * D) + 0.017 * Math.sin(2 * a + F);
      r += -0.58 * Math.cos(a - 2 * D) - 0.46 * Math.cos(2 * D);
      let elong = rev(lonM - lonS / DEG);
      return {
        sun: over(lonS, 0),
        moon: over(lonM * DEG, latM * DEG),
        far: r,
        elong,
        lit: (1 - Math.cos(elong * DEG)) / 2,
        moonLat: latM,
        deltaT: dt,
        sunLon: rev(lonS / DEG),
        moonLon: rev(lonM),
        sunFar: Math.sqrt(Math.pow(Math.cos(E) - es, 2) + (1 - es * es) * Math.pow(Math.sin(E), 2))
      };
    }
    let ORBITS = {
      // for d days from 1999 Dec 31: node, tilt, the near point's place, size (earth = 1), how far from round, how far along
      mercury: function(d) {
        return [48.3313 + 324587e-10 * d, 7.0047 + 5e-8 * d, 29.1241 + 101444e-10 * d, 0.387098, 0.205635 + 559e-12 * d, 168.6562 + 4.0923344368 * d];
      },
      venus: function(d) {
        return [76.6799 + 24659e-9 * d, 3.3946 + 275e-10 * d, 54.891 + 138374e-10 * d, 0.72333, 6773e-6 - 1302e-12 * d, 48.0052 + 1.6021302244 * d];
      },
      mars: function(d) {
        return [49.5574 + 211081e-10 * d, 1.8497 - 178e-10 * d, 286.5016 + 292961e-10 * d, 1.523688, 0.093405 + 2516e-12 * d, 18.6021 + 0.5240207766 * d];
      },
      jupiter: function(d) {
        return [100.4542 + 276854e-10 * d, 1.303 - 1557e-10 * d, 273.8777 + 164505e-10 * d, 5.20256, 0.048498 + 4469e-12 * d, 19.895 + 0.0830853001 * d];
      },
      saturn: function(d) {
        return [113.6634 + 23898e-9 * d, 2.4886 - 1081e-10 * d, 339.3939 + 297661e-10 * d, 9.55475, 0.055546 - 9499e-12 * d, 316.967 + 0.0334442282 * d];
      },
      uranus: function(d) {
        return [74.0005 + 13978e-9 * d, 0.7733 + 19e-9 * d, 96.6612 + 30565e-9 * d, 19.18171 - 155e-10 * d, 0.047318 + 745e-11 * d, 142.5905 + 0.011725806 * d];
      },
      neptune: function(d) {
        return [131.7806 + 30173e-9 * d, 1.77 - 255e-9 * d, 272.8461 - 6027e-9 * d, 30.05826 + 3313e-11 * d, 8606e-6 + 215e-11 * d, 260.2471 + 5995147e-9 * d];
      }
    };
    function wander(ms, lonEast) {
      let s = sky(ms), d = (ms + s.deltaT * 1e3) / DAY - 10956, ecl = (23.4393 - 3563e-10 * d) * DEG;
      let xs = s.sunFar * Math.cos(s.sunLon * DEG), ys = s.sunFar * Math.sin(s.sunLon * DEG);
      let Mj = ORBITS.jupiter(d)[5] * DEG, Mt = ORBITS.saturn(d)[5] * DEG, Mu = ORBITS.uranus(d)[5] * DEG;
      let pull = {
        // degrees along its own path that the others pull each one
        jupiter: -0.332 * Math.sin(2 * Mj - 5 * Mt - 67.6 * DEG) - 0.056 * Math.sin(2 * Mj - 2 * Mt + 21 * DEG) + 0.042 * Math.sin(3 * Mj - 5 * Mt + 21 * DEG) - 0.036 * Math.sin(Mj - 2 * Mt) + 0.022 * Math.cos(Mj - Mt) + 0.023 * Math.sin(2 * Mj - 3 * Mt + 52 * DEG) - 0.016 * Math.sin(Mj - 5 * Mt - 69 * DEG),
        saturn: 0.812 * Math.sin(2 * Mj - 5 * Mt - 67.6 * DEG) - 0.229 * Math.cos(2 * Mj - 4 * Mt - 2 * DEG) + 0.119 * Math.sin(Mj - 2 * Mt - 3 * DEG) + 0.046 * Math.sin(2 * Mj - 6 * Mt - 69 * DEG) + 0.014 * Math.sin(Mj - 3 * Mt + 32 * DEG),
        uranus: 0.04 * Math.sin(Mt - 2 * Mu + 6 * DEG) + 0.035 * Math.sin(Mt - 3 * Mu + 33 * DEG) - 0.015 * Math.sin(Mj - Mu + 20 * DEG)
      };
      // Earth-centric AU · Luna closest (WP Lunar distance 0.00257) · Sun ≈ sunFar au · planets = geocentric range
      // FootPrint META.meanAu + Wikipedia AU / Lunar distance. far is Earth-radii; 1 au ≈ 23454.8 R⊕.
      let au = {
        moon: Math.max(1e-6, s.far / 23454.8),
        sun: Math.max(1e-6, s.sunFar)
      };
      let out = { sun: s.sunLon, moon: s.moonLon, elong: s.elong, lit: s.lit, au: au };
      Object.keys(ORBITS).forEach(function(n) {
        let q = ORBITS[n](d), e = q[4], E = kepler(rev(q[5]) * DEG, e), xv = q[3] * (Math.cos(E) - e), yv = q[3] * Math.sqrt(1 - e * e) * Math.sin(E);
        let r = Math.sqrt(xv * xv + yv * yv), u = Math.atan2(yv, xv) + q[2] * DEG, N = q[0] * DEG, i = q[1] * DEG;
        let x = r * (Math.cos(N) * Math.cos(u) - Math.sin(N) * Math.sin(u) * Math.cos(i)), y = r * (Math.sin(N) * Math.cos(u) + Math.cos(N) * Math.sin(u) * Math.cos(i));
        if (pull[n]) {
          let flat = Math.sqrt(x * x + y * y), lon = Math.atan2(y, x) + pull[n] * DEG;
          x = flat * Math.cos(lon);
          y = flat * Math.sin(lon);
        }
        let gx = x + xs, gy = y + ys;
        out[n] = rev(Math.atan2(gy, gx) / DEG);
        au[n] = Math.max(1e-6, Math.sqrt(gx * gx + gy * gy));
      });
      let lst = (turn(ms) + (lonEast || 0)) * DEG;
      out.meridian = rev(Math.atan2(Math.sin(lst), Math.cos(lst) * Math.cos(ecl)) / DEG);
      out.au = au;
      return out;
    }
    // mean Earth→body AU (teaching rings) · FootPrint META + Wikipedia
    let AU_EARTH_MEAN = {
      moon: 0.00257,
      sun: 1,
      mercury: 1.039,
      venus: 1.138,
      mars: 1.688,
      jupiter: 5.203,
      saturn: 9.555,
      uranus: 19.182,
      neptune: 30.058
    };
    function mapAuRadius(au, outerAu) {
      outerAu = outerAu == null ? 40 : outerAu;
      return Math.log(1 + Math.max(0, au)) / Math.log(1 + outerAu);
    }
    function auFromEarth(name, skyOut) {
      if (skyOut && skyOut.au && skyOut.au[name] != null) return skyOut.au[name];
      return AU_EARTH_MEAN[name] != null ? AU_EARTH_MEAN[name] : 1;
    }
    function apart(p, q) {
      let c = Math.sin(p.lat * DEG) * Math.sin(q.lat * DEG) + Math.cos(p.lat * DEG) * Math.cos(q.lat * DEG) * Math.cos((p.lon - q.lon) * DEG);
      return Math.acos(Math.max(-1, Math.min(1, c))) / DEG;
    }
    function bearing(p, q) {
      let a = p.lat * DEG, b = q.lat * DEG, d = (q.lon - p.lon) * DEG;
      return (Math.atan2(Math.sin(d) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)) / DEG + 360) % 360;
    }
    function look(place, ms, s) {
      s = s || sky(ms);
      let sunUp = 90 - apart(place, s.sun), moonUp = 90 - apart(place, s.moon);
      moonUp -= Math.asin(Math.cos(moonUp * DEG) / s.far) / DEG;
      let tilt = ((bearing(s.moon, place) - bearing(s.moon, s.sun)) % 360 + 360) % 360;
      return {
        sun: { up: sunUp, way: bearing(place, s.sun) },
        moon: { up: moonUp, way: bearing(place, s.moon), tilt },
        lit: s.lit,
        elong: s.elong,
        far: s.far
      };
    }
    let EDGE = { sun: -0.833, moon: 0.125 };
    function height(place, ms, body) {
      let l = look(place, ms);
      return l[body].up - EDGE[body];
    }
    function next(place, ms, body, what) {
      let step = 10 * 6e4, rise = what !== "set", a = height(place, ms, body), t, b, lo, hi, mid;
      for (t = ms + step; t <= ms + 2 * DAY; t += step) {
        b = height(place, t, body);
        if (rise ? a < 0 && b >= 0 : a >= 0 && b < 0) {
          lo = t - step;
          hi = t;
          for (let i = 0; i < 22; i++) {
            mid = (lo + hi) / 2;
            if (height(place, mid, body) >= 0 === rise) hi = mid;
            else lo = mid;
          }
          return hi;
        }
        a = b;
      }
      return null;
    }
    function moonFace(ctx, x, y, r, lit, tilt, dark, light2) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(((tilt == null ? 90 : tilt) - 90) * DEG);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 2 * Math.PI);
      ctx.fillStyle = dark || "#161c24";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
      let w = r * Math.abs(1 - 2 * lit);
      if (lit >= 0.5) ctx.ellipse(0, 0, w, r, 0, Math.PI / 2, 1.5 * Math.PI);
      else ctx.ellipse(0, 0, w, r, 0, Math.PI / 2, -Math.PI / 2, true);
      ctx.closePath();
      ctx.fillStyle = light2 || "#dfe3e9";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 2 * Math.PI);
      ctx.strokeStyle = "rgba(200,214,229,.55)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    function moonName(e) {
      return ["new", "waxing crescent", "first quarter", "waxing gibbous", "full", "waning gibbous", "last quarter", "waning crescent"][Math.floor((e + 22.5) % 360 / 45)];
    }
    function stars(cat, ms) {
      let n = cat.n, s = cat.s, k = cat._k, i, j;
      if (!k) {
        k = cat._k = { n, lat: new Float32Array(n), lon: new Float32Array(n), ra: new Float32Array(n), mag: new Float32Array(n), bv: new Float32Array(n), at: null };
        for (i = 0; i < n; i++) {
          k.mag[i] = s[i * 6 + 2] / 100;
          k.bv[i] = s[i * 6 + 3] / 100;
        }
      }
      if (k.at == null || Math.abs(ms - k.at) > 30 * DAY) {
        let yrs = (ms - 946728e6) / (365.25 * DAY), T = yrs / 100, AS = DEG / 3600;
        let zeta = (2306.2181 * T + 0.30188 * T * T + 0.017998 * T * T * T) * AS, z = (2306.2181 * T + 1.09468 * T * T + 0.018203 * T * T * T) * AS, th = (2004.3109 * T - 0.42665 * T * T - 0.041833 * T * T * T) * AS, ct = Math.cos(th), st = Math.sin(th);
        for (i = 0; i < n; i++) {
          j = i * 6;
          let d0 = s[j + 1] / 1e3 * DEG, d = Math.max(-89.9999, Math.min(89.9999, s[j + 1] / 1e3 + s[j + 5] / 36e5 * yrs)) * DEG;
          let a = (s[j] / 1e3 + s[j + 4] / 36e5 * yrs / Math.cos(d0)) * DEG + zeta, cd = Math.cos(d);
          let A = cd * Math.sin(a), B = ct * cd * Math.cos(a) - st * Math.sin(d), C = st * cd * Math.cos(a) + ct * Math.sin(d);
          k.ra[i] = rev((Math.atan2(A, B) + z) / DEG);
          k.lat[i] = Math.asin(Math.max(-1, Math.min(1, C))) / DEG;
        }
        k.at = ms;
      }
      let g = turn(ms);
      for (i = 0; i < n; i++) k.lon[i] = rev(k.ra[i] - g + 180) - 180;
      return k;
    }
    function tint(bv) {
      return bv < 0 ? "#b9ccff" : bv < 0.3 ? "#dbe6ff" : bv < 0.62 ? "#fbf6ee" : bv < 1 ? "#ffe7bf" : bv < 1.4 ? "#ffd29a" : "#ffbc84";
    }
    function faintest(sunUp) {
      return sunUp > -1 ? -9 : Math.min(5, 1.5 + (-sunUp - 6) * 0.5);
    }
    function light(sunUp) {
      return sunUp > -1 ? "day" : sunUp > -12 ? "twilight" : "night";
    }
    function nearPole(cat, k) {
      let best = null;
      Object.keys(cat.names).forEach(function(j) {
        let off = 90 - k.lat[+j];
        if (!best || off < best.off) best = { name: cat.names[j], off };
      });
      return best;
    }
    function blue(f, a, b) {
      return "rgb(" + Math.round(a[0] + (b[0] - a[0]) * f) + "," + Math.round(a[1] + (b[1] - a[1]) * f) + "," + Math.round(a[2] + (b[2] - a[2]) * f) + ")";
    }
    function dome(g, size, at, ms, cat) {
      let l = look(at, ms), u = size / 300, c = size / 2, Rd = 132 * u, sunUp = l.sun.up, f = Math.max(0, Math.min(1, (sunUp + 12) / 12));
      let out = { stars: 0, pole: null, light: light(sunUp), look: l }, lim = faintest(sunUp), named = 0, q, i;
      function spot(up, way) {
        let r = Rd * (90 - Math.max(0, up)) / 90;
        return { x: c - r * Math.sin(way * DEG), y: c - r * Math.cos(way * DEG) };
      }
      g.clearRect(0, 0, size, size);
      g.beginPath();
      g.arc(c, c, Rd, 0, 7);
      g.fillStyle = blue(f * f, [7, 11, 18], [52, 98, 150]);
      g.fill();
      if (cat) {
        let k = stars(cat, ms);
        g.font = Math.round(10 * u) + "px 'Courier New',monospace";
        g.textBaseline = "middle";
        for (i = 0; i < k.n && k.mag[i] <= lim; i++) {
          let st = { lat: k.lat[i], lon: k.lon[i] }, up = 90 - apart(at, st);
          if (up < 0) continue;
          q = spot(up, bearing(at, st));
          out.stars++;
          g.globalAlpha = Math.max(0.35, Math.min(1, 1.05 - 0.15 * k.mag[i]));
          g.fillStyle = tint(k.bv[i]);
          g.beginPath();
          g.arc(q.x, q.y, Math.max(0.7, 2.7 - 0.42 * k.mag[i]) * u, 0, 7);
          g.fill();
          if (cat.names[i] && named < 5 && up > 8) {
            named++;
            g.globalAlpha = 0.75;
            g.fillStyle = "#8395a7";
            g.textAlign = q.x > c ? "right" : "left";
            g.fillText(cat.names[i], q.x + (q.x > c ? -5 : 5) * u, q.y);
          }
        }
        g.globalAlpha = 1;
        if (at.lat > 0) {
          q = spot(at.lat, 0);
          g.strokeStyle = "rgba(46,204,113,.8)";
          g.lineWidth = u;
          g.beginPath();
          g.moveTo(q.x - 5 * u, q.y);
          g.lineTo(q.x + 5 * u, q.y);
          g.moveTo(q.x, q.y - 5 * u);
          g.lineTo(q.x, q.y + 5 * u);
          g.stroke();
          out.pole = nearPole(cat, k);
        }
      }
      if (sunUp > -0.9) {
        q = spot(sunUp, l.sun.way);
        g.beginPath();
        g.arc(q.x, q.y, 14 * u, 0, 7);
        g.fillStyle = "rgba(255,214,102,.25)";
        g.fill();
        g.beginPath();
        g.arc(q.x, q.y, 6.5 * u, 0, 7);
        g.fillStyle = "#ffd666";
        g.fill();
      }
      if (l.moon.up > -0.5) {
        q = spot(l.moon.up, l.moon.way);
        moonFace(g, q.x, q.y, 8 * u, l.lit, l.moon.tilt + 180 - l.moon.way, "#2a323d", "#eef1f5");
      }
      g.beginPath();
      g.arc(c, c, Rd, 0, 7);
      g.strokeStyle = "rgba(131,149,167,.6)";
      g.lineWidth = u;
      g.stroke();
      g.fillStyle = "#8395a7";
      g.font = Math.round(11 * u) + "px 'Courier New',monospace";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("N", c, c - Rd - 9 * u);
      g.fillText("S", c, c + Rd + 9 * u);
      g.fillText("E", c - Rd - 9 * u, c);
      g.fillText("W", c + Rd + 9 * u, c);
      return out;
    }
    function round(g, w, h, at, ms, cat, opt) {
      opt = opt || {};
      let l = look(at, ms), ground = opt.ground == null ? 26 : opt.ground, floor = h - ground, sunUp = l.sun.up, f = opt.dark ? 0 : Math.max(0, Math.min(1, (sunUp + 12) / 12));
      let out = { stars: 0, pole: null, light: light(sunUp), look: l, sun: null, moon: null, floor }, lim = opt.dark ? 5 : faintest(sunUp), named = 0, q, i;
      function spot(up, way) {
        return { x: (way % 360 + 360) % 360 / 360 * w, y: floor - Math.max(0, up) / 90 * floor };
      }
      g.clearRect(0, 0, w, h);
      let sk = g.createLinearGradient(0, 0, 0, floor);
      sk.addColorStop(0, blue(f * f, [2, 3, 5], [38, 84, 140]));
      sk.addColorStop(1, blue(f * f, [11, 21, 34], [96, 146, 196]));
      g.fillStyle = sk;
      g.fillRect(0, 0, w, floor);
      if (!opt.dark && sunUp > -14 && sunUp < 4) {
        q = spot(0, l.sun.way);
        [q.x - w, q.x, q.x + w].forEach(function(x) {
          let gl = g.createRadialGradient(x, floor, 0, x, floor, w * 0.22);
          gl.addColorStop(0, "rgba(255,170,96," + (0.5 * (1 - Math.abs(sunUp + 3) / 11)).toFixed(3) + ")");
          gl.addColorStop(1, "rgba(255,170,96,0)");
          g.fillStyle = gl;
          g.fillRect(0, 0, w, floor);
        });
      }
      if (cat) {
        let k = stars(cat, ms);
        g.font = "10px 'Courier New',monospace";
        g.textBaseline = "middle";
        for (i = 0; i < k.n && k.mag[i] <= lim; i++) {
          let st = { lat: k.lat[i], lon: k.lon[i] }, up = 90 - apart(at, st);
          if (up < 0) continue;
          q = spot(up, bearing(at, st));
          out.stars++;
          g.globalAlpha = Math.max(0.35, Math.min(1, 1.05 - 0.15 * k.mag[i]));
          g.fillStyle = tint(k.bv[i]);
          g.beginPath();
          g.arc(q.x, q.y, Math.max(0.6, 2.4 - 0.38 * k.mag[i]), 0, 7);
          g.fill();
          if (cat.names[i] && named < 7 && up > 6 && up < 80 && q.x > 30 && q.x < w - 70) {
            named++;
            g.globalAlpha = 0.7;
            g.fillStyle = "#8395a7";
            g.textAlign = "left";
            g.fillText(cat.names[i], q.x + 6, q.y);
          }
        }
        g.globalAlpha = 1;
        if (at.lat > 0) {
          out.pole = nearPole(cat, k);
          q = spot(at.lat, 0);
          g.strokeStyle = "rgba(46,204,113,.8)";
          g.lineWidth = 1;
          [q.x + 6, w - 6].forEach(function(x) {
            g.beginPath();
            g.moveTo(x - 5, q.y);
            g.lineTo(x + 5, q.y);
            g.moveTo(x, q.y - 5);
            g.lineTo(x, q.y + 5);
            g.stroke();
          });
        }
      }
      if (sunUp > -0.9) {
        q = out.sun = spot(sunUp, l.sun.way);
        g.beginPath();
        g.arc(q.x, q.y, 20, 0, 7);
        g.fillStyle = "rgba(255,214,102,.25)";
        g.fill();
        g.beginPath();
        g.arc(q.x, q.y, 9, 0, 7);
        g.fillStyle = "#ffd666";
        g.fill();
      }
      if (l.moon.up > -0.5) {
        q = out.moon = spot(l.moon.up, l.moon.way);
        if (opt.moon !== false) moonFace(g, q.x, q.y, 11, l.lit, l.moon.tilt, "#2a323d", "#eef1f5");
      }
      g.fillStyle = "rgba(4,6,9,.92)";
      g.fillRect(0, floor, w, ground);
      g.strokeStyle = "rgba(131,149,167,.45)";
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, floor + 0.5);
      g.lineTo(w, floor + 0.5);
      g.stroke();
      if (ground >= 14 || opt.letters === "above") {
        g.fillStyle = "#8395a7";
        g.font = "10px 'Courier New',monospace";
        g.textBaseline = "middle";
        [["N", 0, "left"], ["E", 0.25, "center"], ["S", 0.5, "center"], ["W", 0.75, "center"], ["N", 1, "right"]].forEach(function(c) {
          g.textAlign = c[2];
          g.fillText(c[0], c[1] * w + (c[1] === 0 ? 6 : c[1] === 1 ? -6 : 0), opt.letters === "above" ? floor - 9 : floor + Math.min(ground, 26) / 2 + 1);
        });
      }
      return out;
    }
    function jdn(y, m, d, old) {
      let a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
      let n = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4);
      return old ? n - 32083 : n - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
    }
    function of(y, m, d, h, min, style) {
      let old = style ? style === "old" : y < 1582 || y === 1582 && (m < 10 || m === 10 && d < 15);
      return (jdn(y, m, d, old) - 2440588) * DAY + ((h || 0) * 60 + (min || 0)) * 6e4;
    }
    function cal(ms) {
      let old = ms < REFORM, z = Math.floor(ms / DAY) + 2440588, a = z, al;
      if (!old) {
        al = Math.floor((z - 186721625e-2) / 36524.25);
        a = z + 1 + al - Math.floor(al / 4);
      }
      let b = a + 1524, c = Math.floor((b - 122.1) / 365.25), dd = Math.floor(365.25 * c), e = Math.floor((b - dd) / 30.6001);
      let day = b - dd - Math.floor(30.6001 * e), m = e < 14 ? e - 1 : e - 13, y = m > 2 ? c - 4716 : c - 4715;
      let rest = ms - Math.floor(ms / DAY) * DAY;
      return { y, m, d: day, h: Math.floor(rest / 36e5), min: Math.floor(rest % 36e5 / 6e4), old, weekday: ((z + 1) % 7 + 7) % 7 };
    }
    function two(n) {
      return (n < 10 ? "0" : "") + n;
    }
    function year(y) {
      return y > 0 ? y < 1e3 ? "AD " + y : String(y) : 1 - y + " BC";
    }
    function stamp(ms, brief) {
      let c = cal(ms);
      return year(c.y) + " " + MONTHS[c.m - 1] + " " + c.d + " " + two(c.h) + ":" + two(c.min) + " UT" + (c.old && !brief ? " \xB7 old calendar" : "");
    }
    function mark(ms) {
      let c = cal(ms), y = Math.abs(c.y);
      return (c.y < 0 ? "-" : "") + (y < 10 ? "000" : y < 100 ? "00" : y < 1e3 ? "0" : "") + y + "-" + two(c.m) + "-" + two(c.d) + "T" + two(c.h) + ":" + two(c.min);
    }
    function read(text) {
      let m = /^\s*(-?\d{1,4})(?:-(\d{1,2})(?:-(\d{1,2})(?:[T\s]+(\d{1,2})(?::(\d{2}))?)?)?)?\s*(?:UT|Z)?\s*$/i.exec(String(text));
      if (!m) return null;
      let y = +m[1], mo = m[2] ? +m[2] : 1, d = m[3] ? +m[3] : 1, h = m[4] ? +m[4] : 12, mi = m[5] ? +m[5] : 0;
      if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59 || y < -2999 || y > 2999) return null;
      return of(y, mo, d, h, mi);
    }
    function easter(y) {
      let a, b, c, d, e;
      if (y < 1583) {
        a = y % 4;
        b = y % 7;
        c = y % 19;
        d = (19 * c + 15) % 30;
        e = (2 * a + 4 * b - d + 34) % 7;
        return of(y, Math.floor((d + e + 114) / 31), (d + e + 114) % 31 + 1, 0, 0, "old");
      }
      a = y % 19;
      b = Math.floor(y / 100);
      c = y % 100;
      d = Math.floor(b / 4);
      e = b % 4;
      let f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
      let l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
      return of(y, Math.floor((h + l - 7 * m + 114) / 31), (h + l - 7 * m + 114) % 31 + 1, 0, 0, "new");
    }
    function collapse(ms, axisLon) {
      let w = wander(ms, 0), names = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"];
      return names.map(function(n) {
        let d = w[n] - w.sun;
        d -= Math.round(d / 360) * 360;
        let lat = d, lon = axisLon;
        if (Math.abs(d) > 90) {
          lat = (d > 0 ? 1 : -1) * (180 - Math.abs(d));
          lon = axisLon + 180;
        }
        lon -= Math.round(lon / 360) * 360;
        return { name: n, lat, lon, along: d };
      });
    }
    sky.look = look;
    sky.next = next;
    sky.moonFace = moonFace;
    sky.moonName = moonName;
    sky.apart = apart;
    sky.bearing = bearing;
    sky.collapse = collapse;
    sky.stars = stars;
    sky.turn = turn;
    sky.dome = dome;
    sky.round = round;
    sky.tint = tint;
    sky.wander = wander;
    sky.AU_EARTH_MEAN = AU_EARTH_MEAN;
    sky.mapAuRadius = mapAuRadius;
    sky.auFromEarth = auFromEarth;
    sky.deltaT = deltaT;
    sky.of = of;
    sky.cal = cal;
    sky.stamp = stamp;
    sky.mark = mark;
    sky.read = read;
    sky.easter = easter;
    sky.FIRST = of(-2999, 1, 1, 0, 0);
    sky.LAST = of(2999, 12, 31, 0, 0);
    root.gaiaSky = sky;
    if (typeof module !== "undefined" && module.exports) module.exports = sky;
    if (typeof init === "function") boot = init;
    else if (typeof set === "function") boot = set;
  })();
  var api = { v: 2, rna: true, boot: () => {
    try {
      boot();
    } catch (e) {
    }
  }, stack: STACK_LAW };
  register("sky", api);
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => api.boot());
    else api.boot();
  }
})();
