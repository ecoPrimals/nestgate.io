// redox/hooks.js — SPACE/? = RANDOM hook. 2=?? · 3=??? · O=cron. Sort the rest. (<100L)
(function () {
  if (window.GaiaHooks) return;
  const Bus = () => window.GaiaRedoxBus;
  const st = { tri: 0, roll: '?' };
  const POOL = ['??', '???', 'O'];
  const bc = (() => { try { return new BroadcastChannel('gaia-atlas'); } catch (_) { return null; } })();

  function toast(text, col) {
    let t = document.getElementById('gaia-hook-toast');
    if (!t) {
      t = document.createElement('div'); t.id = 'gaia-hook-toast';
      t.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:10050;padding:8px 12px;border-radius:8px;background:#071018;font:11px monospace;color:#e2e8f0;border:1px solid #334155;max-width:340px';
      document.body.appendChild(t);
    }
    t.textContent = text; t.style.borderColor = col || '#4ade80';
  }
  function phi(on) {
    let p = document.getElementById('gaia-phi-pane');
    if (!on) { if (p) p.remove(); return; }
    if (!p) {
      p = document.createElement('div'); p.id = 'gaia-phi-pane';
      p.style.cssText = 'position:fixed;left:var(--rail-l,58px);top:var(--rail-t,50px);width:38.2%;height:38.2vh;z-index:80;pointer-events:none;border:1px dashed #fb923c;background:rgba(251,146,60,.08)';
      document.body.appendChild(p);
    }
  }
  function sync(mark, mode) {
    const B = Bus(); if (!B) return;
    const crons = Object.keys(B.state.cron).filter((k) => B.state.cron[k]);
    const hook = { mark, target: 'desk', layer: B.state.activeLayer, mode: String(mode), ts: Date.now() };
    if (window.gaiaOne) window.gaiaOne.set({ hook, klein: B.state.klein, crons, front: mark });
    if (bc) try { bc.postMessage({ hook, klein: B.state.klein, crons }); } catch (_) {}
    const r = document.documentElement;
    r.dataset.hk1 = B.state.hooks.q1 ? '1' : '0';
    r.dataset.hk2 = B.state.hooks.q2 ? '1' : '0';
    r.dataset.hk3 = String(st.tri);
    r.dataset.roll = st.roll;
    B.emit('hook', mark);
  }

  function pull(mark) {
    const B = Bus(); if (!B) return;
    let n = String(mark || '?');
    if (n === 'q1') n = '?'; if (n === 'q2') n = '??'; if (n === 'q3') n = '???';
    if (n === '○' || n === '0') n = 'O';
    if (n === '?') {
      st.roll = POOL[(Math.random() * POOL.length) | 0];
      B.state.hooks.q1 = true;
      toast('? RANDOM · space · next to sort: ' + st.roll, '#58a6ff');
    } else if (n === '??') {
      B.setKlein(!B.state.klein);
      toast('?? 2D Klein · ' + (B.state.klein ? 'TRANS fold' : 'CIS upright'), '#bc8cff');
    } else if (n === '???') {
      st.tri = (st.tri + 1) % 3;
      B.state.hooks.q3 = st.tri !== 0;
      phi(st.tri === 2);
      if (st.tri === 1 && window.hudOne) window.hudOne.show('ectoderm');
      if (st.tri === 2 && window.hudOne) window.hudOne.show('chipmunk');
      toast('??? 3 systems → ' + ['asleep', 'see', 'touch'][st.tri], '#3fb950');
    } else if (n === 'O') {
      const rings = ['R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6'];
      const nxt = rings.find((r) => !B.state.cron[r]) || rings[0];
      B.toggleCron(nxt);
      toast('O cron · ' + nxt, '#fde047');
    }
    paintDesk();
    sync(n, n === '???' ? st.tri : 1);
  }

  function paintDesk() {
    const rail = document.querySelector('.sn-left');
    if (!rail) return;
    let row = document.getElementById('sn-hooks');
    if (!row) {
      row = document.createElement('div'); row.id = 'sn-hooks';
      row.style.cssText = 'display:flex;flex-direction:column;gap:3px;margin-top:auto';
      rail.appendChild(row);
    }
    const h = ((Bus() || {}).state || {}).hooks || {};
    row.innerHTML = [['?', true], ['??', h.q2], ['???', st.tri], ['O', true]]
      .map(([m, on]) => `<button class="grx-mini-btn ${on ? 'on' : ''} ${st.roll === m ? 'roll' : ''}" data-hk="${m}" title="${m === '?' ? 'SPACE = random hook' : m}">${m}</button>`).join('');
  }

  function boot() {
    paintDesk();
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-hk]');
      if (b) { e.preventDefault(); pull(b.dataset.hk); }
    });
    if (bc) bc.addEventListener('message', (e) => {
      const hk = e.data && e.data.hook; if (hk && hk.mark === '??' && Bus()) Bus().setKlein(!!e.data.klein);
    });
  }
  window.GaiaHooks = { pull, paintDesk, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
