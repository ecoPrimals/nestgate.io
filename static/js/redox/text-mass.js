// redox/text-mass.js — mass stays put. D clock TOP/desktop ⟷ A counter BOTTOM/mobile. Enantiomers. (<100L)
(function () {
  if (window.GaiaTextMass) return;
  const HEX = { red: '#f87171', ox: '#fb923c', green: '#4ade80', blue: '#60a5fa', violet: '#c084fc' };
  const ATOM = { red: 55.845, ox: 30.974, green: 12.011, blue: 14.007, violet: 32.06 };
  const WAVE = { red: 'square', ox: 'sawtooth', green: 'triangle', blue: 'sine', violet: 'sawtooth' };
  const BODY = '.sn-box,.sn-tab,.sn-pill,.sn-links a,.grx-vbtn,.sn-left a,.sn-right a,.sn-right button,.sn-bottom a,#sn-trail li,.grx-card,.grx-pill';
  let lock = '';

  function isMobile() { return window.matchMedia('(max-width:720px),(pointer:coarse)').matches; }
  function enantiomer() { return lock || (isMobile() ? 'A' : 'D'); } // A levo ccw mobile · D dextro cw desktop
  function bandOf(el) {
    if (el.closest('.sn-angle,.sn-brand strong,a.hot')) return 'red';
    if (el.closest('.sn-pulse,.sn-pill,#sn-heart,#sn-utc')) return 'ox';
    if (el.closest('.sn-obtuse,.sn-bottom,.sn-right,[data-sky]')) return 'violet';
    if (el.closest('.sn-ne,.sn-sw,.sn-links,.grx-vbtn,.sn-frame')) return 'blue';
    return 'green';
  }

  function applyEn(en) {
    const root = document.documentElement;
    root.dataset.en = en;
    root.dataset.clock = en === 'D' ? 'cw' : 'ccw';
    root.dataset.desk = en === 'D' ? 'desktop' : 'mobile';
    if (root.dataset.face !== 'gis') root.dataset.face = root.dataset.desk;
  }

  function stamp() {
    applyEn(enantiomer());
    document.querySelectorAll(BODY).forEach((el) => {
      if (!el.closest('.sn-left,.sn-right')) { el.style.transform = ''; delete el.dataset.spiro; }
      const band = bandOf(el);
      const n = Math.max(1, (el.textContent || '').replace(/\s+/g, ' ').trim().length);
      const mass = +(n * ATOM[band] / 12).toFixed(2);
      const r = el.getBoundingClientRect();
      el.classList.add('sn-mass');
      el.dataset.band = band; el.dataset.wave = WAVE[band]; el.dataset.body = '1';
      el.dataset.mass = mass;
      el.dataset.density = (mass / Math.max(1, (r.width * r.height) / 1000)).toFixed(3);
      el.dataset.stereo = el.closest('.sn-bottom,.sn-sw,.sn-obtuse') ? 'A' : (el.closest('.sn-top,.sn-angle,.sn-ne,.sn-links,.sn-tabs') ? 'D' : enantiomer());
      el.style.setProperty('--mass-hex', HEX[band]);
      el.style.color = HEX[band]; el.style.borderColor = HEX[band];
    });
  }

  function boot() {
    const css = document.createElement('style');
    css.textContent = `.sn-mass{isolation:isolate;mix-blend-mode:normal!important;background:var(--card,#09101d);outline:1px solid var(--mass-hex,#4ade80);position:relative}
.sn-tab,.sn-links a,.sn-pill,.sn-bottom a,.grx-vbtn{transform:none!important}
.sn-top,.sn-links,.sn-tabs,.sn-bottom{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin}
html[data-en=D] .sn-top,html[data-en=D] .sn-links,html[data-en=D] .sn-tabs{flex-direction:row}
html[data-en=D] .sn-right{flex-direction:column}html[data-en=D] .sn-bottom{flex-direction:row-reverse}html[data-en=D] .sn-left{flex-direction:column-reverse}
html[data-en=A] .sn-top,html[data-en=A] .sn-links{flex-direction:row-reverse}
html[data-en=A] .sn-left{flex-direction:column}html[data-en=A] .sn-bottom{flex-direction:row}html[data-en=A] .sn-right{flex-direction:column-reverse}
html[data-en=A] .sn-tabs{position:fixed;left:var(--rail-l,58px);right:var(--rail-r,58px);bottom:var(--rail-b,42px);top:auto;z-index:95;margin:0;flex-direction:row;border-radius:10px 10px 0 0;border-left:3px solid var(--band-violet,#c084fc)}
html[data-en=A] .sn-wrap{padding-bottom:calc(var(--rail-b,42px) + 58px)}
.sn-links a{color:var(--band-blue,#60a5fa);border-color:var(--band-blue,#60a5fa);background:var(--card)}
.sn-brand strong{color:var(--band-red,#f87171)}`;
    document.head.appendChild(css);
    stamp();
    window.matchMedia('(max-width:720px),(pointer:coarse)').addEventListener('change', () => { if (!lock) stamp(); });
    document.addEventListener('click', (e) => {
      if (e.target.closest('.sn-angle')) { lock = 'D'; stamp(); }
      if (e.target.closest('.sn-obtuse')) { lock = 'A'; stamp(); }
    });
    new MutationObserver(() => { clearTimeout(window.__tmT); window.__tmT = setTimeout(stamp, 80); })
      .observe(document.body, { childList: true, subtree: true });
  }

  window.GaiaTextMass = { stamp, enantiomer, bandOf, ATOM, WAVE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
