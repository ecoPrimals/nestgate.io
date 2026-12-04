// redox/nest-trail.js — Nest superimposes; Anderson collapses you home with an explorer trail (<100L).
(function () {
  if (window.GaiaNest) return;
  const KEY = 'gaia.nest.trail';
  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (_) { return []; } };
  const save = (t) => { try { sessionStorage.setItem(KEY, JSON.stringify(t.slice(-18))); } catch (_) {} };
  function here(extra) {
    const tab = (window.hudOne && window.hudOne.state && window.hudOne.state.tab) || '';
    const path = location.pathname.replace(/\/$/, '') || '/senses';
    const slug = (tab && /\/(senses|hud)?$/.test(path) ? tab : (path.split('/').pop() || location.host.split('.')[0]));
    return Object.assign({ at: Date.now(), host: location.host, path, hash: location.hash, tab, label: slug }, extra || {});
  }
  function enter(from, to) {
    if (!from || from === to) return;
    const t = load(); t.push(here({ tab: from, label: from, kind: 'nest' })); save(t); paint();
  }
  function flash(done) {
    let ov = document.getElementById('sn-and-collapse');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'sn-and-collapse';
      ov.style.cssText = 'position:fixed;inset:0;z-index:240;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,8,15,.78);color:#c084fc;font:12px monospace;gap:8px';
      ov.innerHTML = '<div>⚖️ ANDERSON COLLAPSE · nest ⟂ HUD</div><div class="m" style="color:#86efac">sampling Im(P)…</div>';
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    document.documentElement.dataset.nest = 'collapse';
    fetch('/api/anderson', { cache: 'no-store' }).then(r => r.json()).then(d => {
      const tb = d.tailbone || {};
      ov.querySelector('.m').textContent = `J=${d.pielou_j}  W=${d.w_pop}  Im=${d.im_magnitude}  CNS/PNS=${tb.cns_pns_ratio || '—'}`;
    }).catch(() => {});
    setTimeout(() => {
      ov.style.display = 'none';
      document.documentElement.dataset.nest = 'home';
      done();
    }, 680);
  }
  function collapse() {
    const t = load(); t.push(here({ kind: 'collapse', label: (here().label || 'nest') + ' ⟂' })); save(t);
    flash(() => {
      if (window.hudOne) window.hudOne.show('skunky');
      if (window.GaiaHooks) window.GaiaHooks.pull('?');
      paint();
    });
  }
  function paint() {
    let el = document.getElementById('sn-trail');
    if (!el) {
      el = document.createElement('ol'); el.id = 'sn-trail'; el.setAttribute('aria-label', 'explorer trail');
      document.body.appendChild(el);
    }
    const beads = load();
    el.innerHTML = beads.map((b, i) => `<li data-i="${i}" title="${(b.path || '') + (b.hash || '')}">${(b.label || b.tab || '?').slice(0, 14)}</li>`).join('') + '<li class="you">you</li>';
  }
  function goBead(i) {
    const b = load()[i]; if (!b) return;
    if (b.path && b.path !== (location.pathname.replace(/\/$/, '') || '/senses')) {
      location.href = b.path + (b.hash || ''); return;
    }
    if (b.label === 'ME' || b.kind === 'human') {
      if (window.hudOne) window.hudOne.show('resume'); else location.href = '/resume';
      return;
    }
    if (b.tab && window.hudOne) window.hudOne.show(b.tab);
  }
  function seedMe() {
    const t = load();
    if (t.some((b) => b.label === 'ME' || b.kind === 'human')) { paint(); return; }
    t.unshift({ at: 0, host: 'kevin.primals.eco', path: '/resume', hash: '', tab: 'resume', label: 'ME', kind: 'human' });
    save(t); paint();
  }
  function boot() {
    seedMe();
    paint();
    const last = load().slice(-1)[0];
    if (last && last.kind === 'leave' && /\/(senses|hud)?$/.test(location.pathname.replace(/\/$/, '') || '/')) {
      last.kind = 'collapse'; save(load().slice(0, -1).concat([last]));
      flash(() => { if (window.hudOne) window.hudOne.show('skunky'); paint(); });
    }
    document.addEventListener('click', (ev) => {
      const bead = ev.target.closest('#sn-trail [data-i]');
      if (bead) { ev.preventDefault(); return goBead(+bead.dataset.i); }
      const a = ev.target.closest('.sn-left a, .sn-links a');
      if (!a || !a.getAttribute('href')) return;
      const url = new URL(a.getAttribute('href'), location.href);
      const hud = /\/(senses|hud)\/?$/.test(url.pathname);
      const hereHud = /\/(senses|hud)\/?$/.test(location.pathname) || location.pathname === '/';
      if (hud && hereHud) { ev.preventDefault(); collapse(); return; }
      const t = load(); t.push(here({ kind: 'leave' })); save(t);
    });
  }
  window.GaiaNest = { enter, collapse, paint, here, seedMe };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
