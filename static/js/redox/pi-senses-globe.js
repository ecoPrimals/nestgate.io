// redox/pi-senses-globe.js — CIS HUD and TRANS nestgate are distinct. HUD is the metagame. (<100L)
(function () {
  if (window.GaiaPiSenses) return;
  let timer = null;

  function face() {
    const h = (location.hostname || '').toLowerCase();
    if (h.endsWith('nestgate.io') && h.indexOf('hud.') !== 0 && h.indexOf('in.') !== 0) return 'trans';
    return 'cis';
  }

  function mount(el) {
    if (!el) return;
    if (timer) clearInterval(timer);
    const who = face();
    async function load() {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      try {
        const [d, other] = await Promise.all([
          fetch('/api/pi', { headers: { Accept: 'application/json' } }).then((r) => r.json()),
          who === 'cis'
            ? fetch('/api/nestgate/corona', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
            : fetch('/api/rain', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
        ]);
        const cis = (d.cis && d.cis.host) || 'hud.primals.eco';
        const trans = (d.trans && d.trans.host) || 'nestgate.io';
        const gossip = who === 'cis'
          ? `TRANS gossip · corona ${other.utc || other.sim_utc || 'live'} · ${other.beats || '—'} beats`
          : `CIS gossip · rain who/where/why · ${(other.who && other.who.kind) || other.ok || 'live'}`;
        el.innerHTML = `
          <div class="sn-box" style="border-color:${who === 'cis' ? '#4ade80' : '#c084fc'}">
            <h3><span>${who === 'cis' ? '🎮 HUD · CIS metagame' : '⬆ NESTGATE · TRANS tube'}</span>
              <span style="display:flex;gap:6px;flex-wrap:wrap">
                <a class="grx-vbtn ${who === 'cis' ? 'active' : ''}" href="https://${cis}/senses#layers">CIS ${cis}</a>
                <a class="grx-vbtn ${who === 'trans' ? 'active' : ''}" href="https://${trans}/">TRANS ${trans}</a>
              </span>
            </h3>
            <div class="sn-kv">DISTINCT systems · they cross-inform · they do not merge · <b>the HUD is the metagame of the crossing</b></div>
            <div class="sn-kv">${d.cis && d.cis.role} · ${d.trans && d.trans.role}</div>
            <div class="sn-kv" style="color:#fde047">${gossip}</div>
            <div>${d.svg || ''}</div>
            ${who === 'cis' ? `<div class="sn-grid2" style="margin-top:8px"><div>${(d.gis && d.gis.svg) || ''}</div><div>${d.solar_svg || ''}</div></div>` : ''}
            <div class="sn-kv" style="margin-top:8px;color:#94a3b8">${d.unify || ''}</div>
          </div>
          <div id="pi-tube-board"></div>`;
        if (who === 'trans' && window.GaiaTubeBoard) window.GaiaTubeBoard.renderInto(document.getElementById('pi-tube-board'));
      } catch (_) {}
    }
    load(); timer = setInterval(load, 8000);
  }
  window.GaiaPiSenses = { mount, face };
  const auto = document.getElementById('ng-pi-globe');
  if (auto) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mount(auto));
    else mount(auto);
  }
})();
