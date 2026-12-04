// redox/desk-io.js — Desktop I/O: wheel=breath · mouse=see · keys=fingers · SPACE=? random. (<100L)
(function () {
  if (window.GaiaDeskIo) return;
  const st = { lung: 0.5, seeX: 0.5, seeY: 0.5, breath: 'hold' };

  function typing(el) {
    if (!el) return false;
    const t = (el.tagName || '').toLowerCase();
    return t === 'input' || t === 'textarea' || t === 'select' || el.isContentEditable;
  }
  function pull(m) { if (window.GaiaHooks) window.GaiaHooks.pull(m); }

  function breath(dy) {
    const B = window.GaiaRedoxBus;
    st.lung = Math.max(0, Math.min(1, st.lung + (dy < 0 ? 0.08 : -0.08)));
    st.breath = dy < 0 ? 'in' : 'out';
    const root = document.documentElement;
    root.dataset.breath = st.breath;
    root.style.setProperty('--breath', st.lung.toFixed(3));
    root.style.setProperty('--doppler', st.breath === 'in' ? '#38bdf8' : '#fb7185');
    if (B && !!B.state.cron.R1 !== (st.lung >= 0.5)) B.toggleCron('R1');
    const h = document.getElementById('sn-heart');
    if (h) h.textContent = (st.breath === 'in' ? '↑ inhale ' : '↓ exhale ') + Math.round(st.lung * 100) + '%';
  }

  function see(e) {
    st.seeX = e.clientX / Math.max(1, innerWidth);
    st.seeY = e.clientY / Math.max(1, innerHeight);
    const root = document.documentElement;
    root.dataset.sense = 'see';
    root.style.setProperty('--see-x', st.seeX.toFixed(3));
    root.style.setProperty('--see-y', st.seeY.toFixed(3));
    const Core = window.GaiaChiasmCore;
    if (Core && Core.state) { Core.state.gazeX = st.seeX; Core.state.gazeY = st.seeY; }
  }

  function fingers(e) {
    if (typing(e.target)) return;
    document.documentElement.dataset.hands = '1';
    document.documentElement.style.setProperty('--finger', e.key);
    const k = e.key;
    if (k === ' ' || k === 'Spacebar' || k === '1') { e.preventDefault(); return pull('?'); }
    if (k === '2') { e.preventDefault(); return pull('??'); }
    if (k === '3') { e.preventDefault(); return pull('???'); }
    if (k === 'o' || k === 'O' || k === '0') { e.preventDefault(); return pull('O'); }
  }

  function boot() {
    const css = document.createElement('style');
    css.textContent = `html[data-breath=in]{--sun-song:#38bdf8}html[data-breath=out]{--sun-song:#fb7185}
#sn-see{position:fixed;width:18px;height:18px;margin:-9px;border:1px solid #7dd3fc;border-radius:50%;z-index:90;pointer-events:none;left:calc(var(--see-x,.5)*100vw);top:calc(var(--see-y,.5)*100vh);box-shadow:0 0 16px #7dd3fc88}
#sn-hooks [data-hk].roll{outline:2px solid #fde047;color:#fde047}
html[data-hands="1"] body{cursor:crosshair}`;
    document.head.appendChild(css);
    if (!document.getElementById('sn-see')) {
      const d = document.createElement('div'); d.id = 'sn-see'; d.title = 'mouse = seeing'; document.body.appendChild(d);
    }
    window.addEventListener('wheel', (e) => {
      if (typing(e.target) || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      breath(e.deltaY);
    }, { passive: false });
    window.addEventListener('pointermove', see);
    window.addEventListener('keydown', fingers);
    window.addEventListener('keyup', () => { document.documentElement.dataset.hands = '0'; });
  }

  window.GaiaDeskIo = { breath, see, state: st };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
