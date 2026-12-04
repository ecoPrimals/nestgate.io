// redox/yggdrasil-tree.js — HUD = Yggdrasil. Green breath/life · ouroboros trunk · irreducible O bubbles (<100L)
(function () {
  if (window.GaiaYgg) return;
  const G = '#4ade80';
  const BR = [
    { x: 22, y: 26, c: '#fb923c', t: 'Kevin · observer' },
    { x: 78, y: 22, c: '#60a5fa', t: 'Gaia · dreamer' },
    { x: 22, y: 74, c: '#c084fc', t: 'each primal' },
    { x: 78, y: 76, c: '#4ade80', t: 'each human' }
  ];

  function tree() {
    const arms = BR.map((b) =>
      `<line x1="50" y1="50" x2="${b.x}" y2="${b.y}" stroke="${b.c}" stroke-width="0.7" opacity=".6"/>
       <circle cx="${b.x}" cy="${b.y}" r="6" fill="${b.c}33" stroke="${b.c}" stroke-width="0.5"/>
       <text x="${b.x}" y="${b.y + 11}" fill="${b.c}" font-size="3.2" text-anchor="middle">${b.t}</text>`
    ).join('');
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%">
      <circle cx="50" cy="50" r="30" fill="none" stroke="${G}" stroke-width="0.55" stroke-dasharray="3 1.4" opacity=".75"/>
      <path d="M50 94 C48 72 52 64 50 50 C47 30 50 16 50 6" fill="none" stroke="${G}" stroke-width="1.3"/>
      ${arms}</svg>`;
  }

  function bubble() {
    const host = document.getElementById('sn-ygg'); if (!host) return;
    const el = document.createElement('div'); el.className = 'sn-bubble';
    const s = 48 + Math.random() * 90;
    el.style.left = (18 + Math.random() * 64) + '%';
    el.style.top = (16 + Math.random() * 64) + '%';
    el.style.width = el.style.height = s + 'px';
    host.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  function leaves(list) {
    const host = document.getElementById('sn-ygg-leaves'); if (!host) return;
    const re = /ignition|feelings|investigation|equatorial|multiverse|null-port|yggdrasil|opens-eyes/;
    const pick = (list || []).filter((p) => re.test(p.name)).slice(0, 8);
    host.innerHTML = pick.map((p, i) =>
      `<img data-ygg="${p.url}" src="${p.url}" alt="${p.title}" title="${p.title}" style="left:${10 + i * 10}%;top:${46 + (i % 2) * 6}%"/>`
    ).join('');
  }

  function boot() {
    if (document.getElementById('hud-ouroboros')) return;
    const css = document.createElement('style');
    css.textContent = `#sn-ygg{position:fixed;inset:0;z-index:4;pointer-events:none}
.sn-iris{position:fixed;left:50%;top:50%;width:72px;height:72px;margin:-36px;border-radius:50%;z-index:6;pointer-events:none;
background:url('/paintings/178-gaia-opens-eyes-ignition.jpg') center/cover;box-shadow:0 0 28px ${G};opacity:.88}
.sn-pupil{position:fixed;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#000;z-index:7;pointer-events:none;box-shadow:0 0 10px #fbbf24}
.sn-bubble{position:absolute;border:2px solid ${G};border-radius:50%;transform:translate(-50%,-50%);animation:sn-pop 2.4s ease-out forwards}
@keyframes sn-pop{from{transform:translate(-50%,-50%) scale(.2);opacity:.85}to{transform:translate(-50%,-50%) scale(2.75);opacity:0}}
#sn-ygg-leaves img{position:absolute;width:44px;height:44px;object-fit:cover;border-radius:50%;border:1px solid ${G};pointer-events:auto;cursor:pointer;box-shadow:0 0 10px ${G}88}`;
    document.head.appendChild(css);
    const y = document.createElement('div'); y.id = 'sn-ygg';
    y.innerHTML = tree() + '<div id="sn-ygg-leaves"></div>';
    document.body.appendChild(y);
    if (!document.querySelector('.sn-iris')) {
      document.body.insertAdjacentHTML('afterbegin', "<div class='sn-iris' title='solar iris · Earth globe · 178 ignition'></div><div class='sn-pupil' title='Gaia null · Earth core iris'></div>");
    }
    fetch('/api/paintings?band=green').then((r) => r.json()).then((d) => leaves(d.paintings || [])).catch(() => {});
    window.addEventListener('gaia:redox', (e) => { if (e.detail && e.detail.topic === 'hook' && e.detail.detail === 'O') bubble(); });
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-hk="O"]')) bubble();
      const leaf = e.target.closest('#sn-ygg-leaves [data-ygg]');
      if (leaf && window.GaiaEctodermLightbox) window.GaiaEctodermLightbox.open({
        canonical: 'YGG · ' + leaf.dataset.ygg, title: leaf.title, url: leaf.dataset.ygg,
        band: 'green', dim: 'breath · life', tissue: 'ectoderm', silo: 'yggdrasil', deg: 0
      });
    });
    setInterval(bubble, 4200);
  }

  window.GaiaYgg = { bubble, leaves };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
