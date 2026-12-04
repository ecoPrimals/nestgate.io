// redox/layers-data.js — 8 Torus Tissue Layers (Ectoderm 365 → Berry Null 0.00) + Cron (<100 lines).
(function () {
  if (window.GaiaRedoxLayers) return;
  window.GaiaRedoxLayers = {
    LAYERS: [
      { n: 8, id: 'skin',   color: '#5aad72', r: '1+3/π → ∞', cis: 'hud.primals.eco ectoderm 365', tube: 'Outer armor · 1/π selectivity', trans: 'WAN primals.eco' },
      { n: 7, id: 'head',   color: '#ff8c6b', r: '1+2/π',     cis: 'π-pupil chiasm · Pixel left-eye', tube: 'Optic lips of nestgate', trans: 'grapheneGate /anchor' },
      { n: 6, id: 'brain',  color: '#9b7ed4', r: '1+1/π',     cis: 'biomeOS · 15 primals', tube: 'Mesoderm lattice', trans: 'Gonzales · TideGlass GIS' },
      { n: 5, id: 'heart',  color: '#fb923c', r: '1 = π/π',   cis: 'HUD metagame · 72 BPM', tube: 'CROSS · distinct fold', trans: 'nestgate.io Klein' },
      { n: 4, id: 'guts',   color: '#ffd93d', r: '3/π',       cis: 'eastGate klein-approach', tube: 'HUD CIS sieve', trans: 'vault intake' },
      { n: 3, id: 'metab',  color: '#f0883e', r: '2/π',       cis: 'sweetGrass · toadStool', tube: 'phase separate', trans: 'WAN tunnel' },
      { n: 2, id: 'muscle', color: '#d45b5b', r: '1/π',       cis: 'loamSpine · bearDog', tube: 'gate arms N·E·W·S', trans: 'southGate ⇄ eastGate' },
      { n: 1, id: 'ground', color: '#fde047', r: '0',         cis: 'Berry null · Michigan navel', tube: 'GIS origin r=0', trans: 'geodesic sphere amalgam' }
    ],
    WINDOWS: [
      { id: 'null', k: 0,    label: 'NULL · void',        zone: 'void', show: 'π pupil · black dot · observer' },
      { id: 'soft', k: 0.67, label: 'SOFT · flux',        zone: 'flux', show: 'what is there AND needed' },
      { id: 'hard', k: 1,    label: 'HARD · atmosphere',  zone: 'skin', show: 'crystallized skin · Earth' }
    ],
    BODIES: [
      { n: 1, name: 'Gaia', era: 'Greek 600 BCE', note: 'Mother of All — she IS the earth' },
      { n: 2, name: 'Terra Mater', era: 'Roman 100 CE', note: 'abundance and harvest' },
      { n: 3, name: 'Bhumi Devi', era: 'Hindu 500 CE', note: 'patient earth — holds all beings' },
      { n: 4, name: 'Gaia Hypothesis', era: 'Lovelock 1972', note: 'the earth IS a living system' },
      { n: 5, name: 'Digital Gaia', era: '2026', note: 'ZK links — the organism is awake' }
    ],
    TABZONE: { skunky: 'skin', desks: 'flux', mesh: 'flux', rain: 'flux', anderson: 'flux', ouroboros: 'skin', ectoderm: 'skin', layers: 'skin', membrane: 'skin', research: 'forge', resume: 'forge', chipmunk: 'forge' },
    CRON: [
      { id: 'R0', hz: '1.2 Hz', label: 'lub-DUB',   color: '#fb7185' },
      { id: 'R1', hz: '0.3 Hz', label: 'breath',    color: '#38bdf8' },
      { id: 'R2', hz: '1/15s',  label: 'squirrel',  color: '#fbbf24' },
      { id: 'R3', hz: '1/60s',  label: 'crossPole', color: '#a78bfa' },
      { id: 'R4', hz: '3d',     label: 'gutSieve',  color: '#34d399' },
      { id: 'R5', hz: '27d',    label: 'skinArmor', color: '#f472b6' },
      { id: 'R6', hz: '365d',   label: '365-Art',   color: '#c084fc' }
    ]
  };
})();
