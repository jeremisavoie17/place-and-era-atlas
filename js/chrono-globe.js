/* ==========================================================================
   PLACE & ERA ? ATLAS CARTOGRAPHIQUE PAR CONTINENT (SANS FRONTIERES MODERNES)
   Vue 1 : Mappemonde d'Archive -> Clic Continent -> Vue 2 : Planche du Continent
   Chaque sujet est separe anti-collision et 100 % cliquable + Bouton Retour
   ========================================================================== */
(function () {
  let chronoSelectedYear = null;
  let chronoGearAngle = 0;
  let activeContinent = null; // null = Mappemonde, sinon cle continent
  let contZoom = 1.0;
  let contPan = [0, 0];
  let hoveredUid = null;
  let pureLandGeo = null;
  let landLoading = false;
  let dragState = null;

  // Couper definitivement la rotation 60fps de l'ancien globe dans app.js
  if (typeof globeAutoSpin !== 'undefined') globeAutoSpin = false;
  window.flyGlobeToPlace = function () {};
  window.updateMapModeChrome = function () {};

  const CONTINENTS = [
    { key: 'namerica', fr: 'Am\u00e9rique du Nord & Arctique', shortFr: 'Am\u00e9rique du Nord', en: 'North America & Arctic', shortEn: 'North America', lon: -96, lat: 47, scale: 390, pinLon: -98, pinLat: 46 },
    { key: 'samerica', fr: 'Am\u00e9rique Latine & Andes', shortFr: 'Am\u00e9rique Latine', en: 'Latin America & Andes', shortEn: 'Latin America', lon: -62, lat: -15, scale: 390, pinLon: -60, pinLat: -16 },
    { key: 'europe', fr: 'Europe & Atlantique Nord', shortFr: 'Europe', en: 'Europe & North Atlantic', shortEn: 'Europe', lon: 13, lat: 48.5, scale: 690, pinLon: 14, pinLat: 49 },
    { key: 'africa', fr: 'Afrique & Vall\u00e9e du Nil', shortFr: 'Afrique', en: 'Africa & Nile Valley', shortEn: 'Africa', lon: 20, lat: 3, scale: 360, pinLon: 20, pinLat: 5 },
    { key: 'asia', fr: 'Asie & Proche-Orient', shortFr: 'Asie & Orient', en: 'Asia & Near East', shortEn: 'Asia & Near East', lon: 78, lat: 31, scale: 320, pinLon: 78, pinLat: 34 },
    { key: 'oceania', fr: 'Oc\u00e9anie, Pacifique & P\u00f4les', shortFr: 'Oc\u00e9anie & P\u00f4les', en: 'Oceania, Pacific & Poles', shortEn: 'Oceania & Poles', lon: 145, lat: -18, scale: 300, pinLon: 148, pinLat: -18 }
  ];

  const KNOWN_YEARS = {
    "villa-deste": [1550, 1585, 1560], "ani": [961, 1064, 1001], "cahokia": [1050, 1350, 1150],
    "nan-madol": [1180, 1500, 1280], "skara-brae": [-3180, -2500, -2900], "rani-ki-vav": [1040, 1085, 1063],
    "shibam": [1520, 1600, 1532], "red-bay": [1540, 1600, 1565], "grand-pre": [1680, 1755, 1710],
    "grand-zimbabwe": [1250, 1450, 1350], "zigong": [1815, 1860, 1835], "al-jazari": [1180, 1215, 1206],
    "louisbourg": [1713, 1758, 1740], "phare-tevennec": [1875, 1910, 1895], "oracle-delphes": [-600, -300, -450],
    "constantinople-1453": [1440, 1460, 1453],
    "S-87": [-1000, 1550, -500], "S-88": [1450, 1650, 1550], "S-89": [1000, 1035, 1021],
    "S-90": [1400, 1600, 1500], "S-91": [1608, 1635, 1608], "S-92": [1730, 1765, 1738],
    "S-93": [1780, 1821, 1795], "S-94": [1100, 1700, 1400], "S-95": [1000, 1750, 1450],
    "S-96": [1870, 1885, 1880], "S-97": [1750, 1850, 1790], "S-98": [1300, 1800, 1500]
  };
  const ROMAN = { XXI:21,XX:20,XIX:19,XVIII:18,XVII:17,XVI:16,XV:15,XIV:14,XIII:13,XII:12,XI:11,X:10,IX:9,VIII:8,VII:7,VI:6,V:5,IV:4,III:3,II:2,I:1 };

  function ensurePureLandGeo() {
    if (pureLandGeo || landLoading) return;
    landLoading = true;
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')
      .then(r => r.json())
      .then(topo => {
        if (typeof topojson !== 'undefined' && topo && topo.objects && topo.objects.land) {
          pureLandGeo = topojson.feature(topo, topo.objects.land);
          renderAtlasMap();
        }
      })
      .catch(() => {})
      .finally(() => { landLoading = false; });
  }

  function getCont(lat, lon) {
    if (lat < -55) return 'oceania';
    if (lon >= -172 && lon <= -30) return lat >= 14 ? 'namerica' : 'samerica';
    if ((lon > 108 && lat < 8) || (lon > 132 && lat < 22) || (lon < -120 && lat < 25)) return 'oceania';
    if (lat >= 35.5 && lon >= -28 && lon <= 38) return 'europe';
    if (lat < 35.5 && lon >= -25 && lon <= 35) return 'africa';
    if (lat < 12 && lon >= 35 && lon <= 53) return 'africa';
    return 'asia';
  }

  function inferYears(raw, eraKey, id) {
    if (KNOWN_YEARS[id]) return KNOWN_YEARS[id];
    const t = String(raw || '');
    const bc = /av\.\s*J|av\.\s*n|BC|BCE|avant notre/i.test(t);
    const rm = t.match(/(\d{3,4})\s*[\u2013\-]\s*(\d{3,4})/);
    if (rm) {
      let a = +rm[1], b = +rm[2];
      if (bc) { a = -a; b = -b; }
      return [Math.min(a, b), Math.max(a, b), Math.round((a + b) / 2)];
    }
    const nm = t.match(/\b(\d{3,4})\b/);
    if (nm) {
      let y = +nm[1];
      if (bc) y = -y;
      return [y - 35, y + 35, y];
    }
    const cm = t.match(/\b(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)(?:er|e)?\s*s/i);
    if (cm) {
      const c = ROMAN[cm[1].toUpperCase()] || 15;
      return bc ? [-c * 100, -(c - 1) * 100, -c * 100 + 50] : [(c - 1) * 100, c * 100, (c - 1) * 100 + 50];
    }
    if (/n.olithique|pr.histoire|m.galith/i.test(t)) return [-4500, -1800, -2800];
    if (/bronze/i.test(t)) return [-2200, -1100, -1300];
    if (/antiquit|romain|grec|.gypt|perse/i.test(t) || eraKey === 'antiquity') return [-600, 476, 50];
    if (/m.di.val|moyen\s*.ge|viking|byzant/i.test(t) || eraKey === 'medieval') return [500, 1450, 1100];
    if (/renaissance/i.test(t) || eraKey === 'renaissance') return [1450, 1780, 1600];
    if (/industriel|moderne|xixe|xxe/i.test(t) || eraKey === 'modern') return [1780, 1960, 1880];
    return [-500, 1900, 1200];
  }

  function isEnLang() {
    return typeof lang !== 'undefined' && lang === 'en';
  }

  function fmtY(y) {
    if (y === null || y === undefined || Number.isNaN(y)) return isEnLang() ? 'All' : 'Toutes';
    if (y < 0) return `${Math.abs(y)} ${isEnLang() ? 'BCE' : 'av. J.-C.'}`;
    return `${y}`;
  }

  function subY(y) {
    if (y === null) return isEnLang() ? 'All Archives' : 'Toutes les Archives';
    if (y < -1100) return isEnLang() ? 'Prehistory & Bronze' : 'Pr\u00e9histoire & Bronze';
    if (y < 500) return isEnLang() ? 'Antiquity' : 'Antiquit\u00e9';
    if (y < 1450) return isEnLang() ? 'Middle Ages & Ancient Worlds' : 'Moyen \u00c2ge & Mondes Anciens';
    if (y < 1780) return isEnLang() ? 'Renaissance & Early Modern' : 'Renaissance & Temps Modernes';
    return isEnLang() ? 'Industrial & Modern Era' : '\u00c8re Moderne & Contemporaine';
  }

  function slugifySubject(raw) {
    return String(raw || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function allSubjects() {
    const out = [], seen = new Set();
    if (typeof PLACES !== 'undefined') {
      PLACES.forEach(p => {
        seen.add(p.id);
        const [yStart, yEnd, yMid] = inferYears(`${(p.fr || {}).era || ''} ${(p.fr || {}).eraBadge || ''}`, p.eraKey, p.id);
        const slug = p.id || slugifySubject((p.fr || {}).title);
        out.push({
          uid: p.id, isMain: true, placeId: p.id, code: p.subjectCode || p.code,
          slug, url: `escales/${slug}/`,
          title: ((p[isEnLang() ? 'en' : 'fr']) || p.fr).title,
          eraLabel: ((p[isEnLang() ? 'en' : 'fr']) || p.fr).eraBadge || fmtY(yMid),
          lat: p.lat, lon: p.lon, themeKey: p.themeKey || 'prowess', eraKey: p.eraKey || 'all',
          cont: getCont(p.lat, p.lon), yStart, yEnd, yMid
        });
      });
    }
    if (typeof BANQUE_SUJETS !== 'undefined') {
      BANQUE_SUJETS.forEach(s => {
        if ((s.linkedPlaceId && seen.has(s.linkedPlaceId)) || typeof s.lat !== 'number') return;
        if (seen.has(s.code)) return;
        seen.add(s.code);
        const [yStart, yEnd, yMid] = inferYears(`${s.eraPlace || ''} ${s.question || ''}`, '', s.code);
        const slug = s.slug || `${String(s.code).toLowerCase()}-${slugifySubject(s.title).slice(0, 38)}`;
        out.push({
          uid: s.code, isMain: false, code: s.code,
          slug, url: `escales/${slug}/`,
          title: s.title, eraLabel: s.eraPlace || fmtY(yMid),
          lat: s.lat, lon: s.lon, themeKey: s.themeKey || 'prowess', eraKey: 'all',
          cont: getCont(s.lat, s.lon), yStart, yEnd, yMid
        });
      });
    }
    return out;
  }

  function filteredSubjects() {
    const th = (typeof activeTheme !== 'undefined') ? activeTheme : 'all';
    const er = (typeof activeEra !== 'undefined') ? activeEra : 'all';
    const all = allSubjects().filter(i =>
      (th === 'all' || i.themeKey === th) &&
      (er === 'all' || i.eraKey === 'all' || i.eraKey === er)
    );
    if (chronoSelectedYear === null) return { list: all, fb: false };
    const ay = Math.abs(chronoSelectedYear);
    const tol = ay >= 2000 ? 550 : (ay >= 800 ? 220 : (chronoSelectedYear >= 1800 ? 55 : (chronoSelectedYear >= 1400 ? 95 : 180)));
    const ex = all.filter(i => chronoSelectedYear >= i.yStart - tol && chronoSelectedYear <= i.yEnd + tol);
    if (ex.length) {
      return { list: ex.sort((a, b) => Math.abs(a.yMid - chronoSelectedYear) - Math.abs(b.yMid - chronoSelectedYear)), fb: false };
    }
    return { list: [...all].sort((a, b) => Math.abs(a.yMid - chronoSelectedYear) - Math.abs(b.yMid - chronoSelectedYear)).slice(0, 8), fb: true };
  }

  function renderContinentTabsBar(visList) {
    const bar = document.getElementById('peAtlasContinentBar');
    if (!bar) return;
    const en = isEnLang();
    const worldActive = (activeContinent === null);
    let html = `<button type="button" onclick="switchToGlobeMode()" class="px-3 py-1.5 rounded-xs font-engraved text-[10.5px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
      worldActive
        ? 'bg-[#8b261d] text-[#fbf4e4] border-[#f0d28a] shadow-md'
        : 'bg-[#170f0a] text-[#dfc17b] border-[#dfc17b]/35 hover:border-[#dfc17b]'
    }">&#129517; ${en ? 'World Map' : 'Mappemonde'} (${visList.length})</button>`;

    CONTINENTS.forEach(c => {
      const cnt = visList.filter(i => i.cont === c.key).length;
      const on = (activeContinent === c.key);
      html += `<button type="button" onclick="openAtlasContinent('${c.key}')" class="px-3 py-1.5 rounded-xs font-engraved text-[10.5px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
        on
          ? 'bg-[#8b261d] text-[#fbf4e4] border-[#f0d28a] shadow-md'
          : 'bg-[#170f0a]/90 text-[#e8dcc8] border-[#dfc17b]/25 hover:border-[#dfc17b]/75'
      }">${en ? c.shortEn : c.shortFr} <span class="text-[#dfc17b]">(${cnt})</span></button>`;
    });
    bar.innerHTML = html;
  }

  function syncUI() {
    const { list } = filteredSubjects();
    renderContinentTabsBar(list);
    const scopeList = activeContinent ? list.filter(i => i.cont === activeContinent) : list;
    const cObj = CONTINENTS.find(c => c.key === activeContinent);

    const modeBadge = document.getElementById('mapModeBadge');
    if (modeBadge) {
      modeBadge.textContent = cObj
        ? (isEnLang() ? cObj.shortEn : cObj.shortFr)
        : (isEnLang() ? 'Archival World Map' : 'Mappemonde d\u2019Archive');
    }

    const backBtn = document.getElementById('backToGlobeBtn');
    if (backBtn) {
      backBtn.classList.toggle('hidden', !activeContinent);
      backBtn.textContent = isEnLang() ? '\u2190 World Map' : '\u2190 Mappemonde';
    }

    const togBtn = document.getElementById('toggleRegionalBtn');
    if (togBtn) {
      togBtn.textContent = activeContinent
        ? (isEnLang() ? '\u2190 Back to Continents' : '\u2190 Tous les Continents')
        : (isEnLang() ? 'Click a Continent \u203a' : 'Cliquez sur un Continent \u203a');
      togBtn.onclick = function () {
        if (activeContinent) window.switchToGlobeMode();
        else window.openAtlasContinent('namerica');
      };
    }

    const s = document.getElementById('chronoEraSubLabel');
    const h = document.getElementById('chronoWindowHint');
    if (chronoSelectedYear === null) {
      if (s) s.textContent = isEnLang() ? 'All Archives' : 'Toutes les Archives';
      if (h) h.textContent = cObj
        ? `${scopeList.length} ${isEnLang() ? 'stops in' : 'escales en'} ${isEnLang() ? cObj.shortEn : cObj.shortFr}`
        : `${list.length} ${isEnLang() ? 'historical stops in Atlas' : 'escales historiques dans l\u2019Atlas'}`;
    } else {
      if (s) s.textContent = subY(chronoSelectedYear);
      if (h) h.textContent = `${scopeList.length} ${isEnLang() ? 'stops near' : 'escales vers'} ${fmtY(chronoSelectedYear)}`;
    }

    const ce = document.getElementById('globeStopsCount');
    if (ce) ce.textContent = `${scopeList.length} ${isEnLang() ? 'stop(s)' : 'escale(s)'}`;

    const sb = document.getElementById('globeCollectionStops');
    if (sb) {
      sb.innerHTML = scopeList.slice(0, 60).map(it => {
        const isSel = it.isMain && typeof selectedPlaceId !== 'undefined' && it.placeId === selectedPlaceId;
        return `<a href="${it.url}" onclick="if(!event.ctrlKey&&!event.metaKey&&event.button===0){event.preventDefault();openUnifiedSubject('${it.uid}',${it.isMain});}" class="w-full text-left px-3 py-2 rounded-xs border transition-all flex items-center justify-between gap-2 cursor-pointer no-underline ${
          isSel
            ? 'bg-[#8b261d]/90 border-[#dfc17b] text-[#fbf4e4]'
            : 'bg-[#1a120b]/85 border-[#dfc17b]/20 hover:border-[#dfc17b]/60 text-[#e8dcc8]'
        }"><div class="min-w-0"><div class="font-engraved font-bold text-xs truncate">${it.title}</div><div class="font-editorial italic text-[11.5px] text-[#cbbca4] truncate">${it.eraLabel}</div></div><span class="shrink-0 px-1.5 py-0.5 rounded-xs text-[9px] font-engraved uppercase bg-[#120c08]/80 border border-[#dfc17b]/35 text-[#dfc17b]">${it.isMain ? 'Manuscrit' : it.code}</span></a>`;
      }).join('');
    }
  }

  window.openAtlasContinent = function (contKey) {
    activeContinent = contKey;
    contZoom = 1.0;
    contPan = [0, 0];
    syncUI();
    renderAtlasMap();
  };

  window.switchToGlobeMode = window.resetGlobeOverview = function () {
    activeContinent = null;
    contZoom = 1.0;
    contPan = [0, 0];
    syncUI();
    renderAtlasMap();
  };

  window.toggleRegional2DView = function () {
    if (activeContinent) window.switchToGlobeMode();
    else window.openAtlasContinent('namerica');
  };

  window.adjustAtlasZoom = function (factor) {
    if (!activeContinent) {
      window.openAtlasContinent('namerica');
      return;
    }
    contZoom = Math.max(0.8, Math.min(4.2, contZoom * factor));
    renderAtlasMap();
  };

  window.openUnifiedSubject = function (uid, isMain) {
    const t = allSubjects().find(x => x.uid === uid || x.code === uid || x.placeId === uid);
    if (t) {
      activeContinent = t.cont;
      const b = document.getElementById('mapActiveBadge');
      if (b) b.textContent = `${t.title} \u00b7 ${fmtY(t.yMid)}`;
      syncUI();
      renderAtlasMap();
    }
    if (isMain && typeof selectPlaceAndOpenManuscript === 'function') {
      selectPlaceAndOpenManuscript(t ? t.placeId : uid);
    } else if (typeof openBanqueSubjectModal === 'function') {
      openBanqueSubjectModal(t ? t.code : uid);
    }
  };

  window.onChronoSliderInput = v => {
    const y = parseInt(v, 10);
    chronoSelectedYear = y;
    chronoGearAngle = (y + 3200) * 0.22;
    syncUI();
    renderAtlasMap();
  };

  window.applyTypedYear = v => {
    if (v === '' || v === null) return;
    const y = Math.max(-10000, Math.min(2025, parseInt(v, 10)));
    if (Number.isNaN(y)) return;
    chronoSelectedYear = y;
    chronoGearAngle = (y + 3200) * 0.22;
    syncUI();
    renderAtlasMap();
  };

  window.stepChronoYear = d => {
    const n = Math.max(-9500, Math.min(2025, (chronoSelectedYear === null ? 1550 : chronoSelectedYear) + d));
    window.applyTypedYear(n);
  };

  window.clearYearFilter = () => {
    chronoSelectedYear = null;
    chronoGearAngle = 0;
    syncUI();
    renderAtlasMap();
  };

  window.spinRandomYearAndPlace = () => {
    const all = allSubjects();
    if (!all.length) return;
    const p = all[Math.floor(Math.random() * all.length)];
    chronoSelectedYear = p.yMid;
    activeContinent = p.cont;
    contZoom = 1.0;
    contPan = [0, 0];
    const inp = document.getElementById('chronoYearInput');
    if (inp) inp.value = p.yMid;
    syncUI();
    renderAtlasMap();
    const b = document.getElementById('mapActiveBadge');
    if (b) b.textContent = `${p.title} \u00b7 ${fmtY(p.yMid)}`;
    if (typeof showToast === 'function') showToast(`\ud83e\udded ${fmtY(p.yMid)} \u00b7 ${p.title}`);
  };

  const _ft = window.filterByTheme;
  window.filterByTheme = k => { if (_ft) _ft(k); syncUI(); renderAtlasMap(); };
  const _fe = window.filterByEra;
  window.filterByEra = k => { if (_fe) _fe(k); syncUI(); renderAtlasMap(); };

  function drawArchivalFrameAndCompass(svg, w, h, subtitleTxt) {
    // Double filet de gravure d'atlas ancien
    svg.append('rect').attr('x', 8).attr('y', 8).attr('width', w - 16).attr('height', h - 16)
      .attr('fill', 'none').attr('stroke', '#5c4122').attr('stroke-width', 1.6).attr('stroke-opacity', 0.65).attr('pointer-events', 'none');
    svg.append('rect').attr('x', 13).attr('y', 13).attr('width', w - 26).attr('height', h - 26)
      .attr('fill', 'none').attr('stroke', '#7a582e').attr('stroke-width', 0.7).attr('stroke-opacity', 0.45).attr('pointer-events', 'none');

    // Rose des vents sobre en bas a droite
    const cg = svg.append('g').attr('transform', `translate(${w - 48}, ${h - 56})`).attr('pointer-events', 'none').attr('opacity', 0.62);
    cg.append('circle').attr('r', 20).attr('fill', 'none').attr('stroke', '#5c4122').attr('stroke-width', 1);
    cg.append('circle').attr('r', 15).attr('fill', 'none').attr('stroke', '#5c4122').attr('stroke-width', 0.5).attr('stroke-dasharray', '2,2');
    cg.append('path').attr('d', 'M0,-22 L4,-4 L22,0 L4,4 L0,22 L-4,4 L-22,0 L-4,-4 Z').attr('fill', '#6b1912').attr('fill-opacity', 0.35).attr('stroke', '#4a3319').attr('stroke-width', 0.9);
    cg.append('text').attr('y', -25).attr('text-anchor', 'middle').attr('font-family', 'Cinzel, serif').attr('font-size', '8').attr('font-weight', '700').attr('fill', '#4a3319').text('N');

    svg.append('text').attr('x', w / 2).attr('y', h - 18).attr('text-anchor', 'middle')
      .attr('font-family', 'Cormorant Garamond, Georgia, serif').attr('font-style', 'italic').attr('font-size', '11.5')
      .attr('fill', '#523920').attr('pointer-events', 'none').text(subtitleTxt);
  }

  function spreadPinPositions(items) {
    // Anti-collision deterministe pour que 100 % des points d'un continent soient cliquables individuellement
    const minDist = 20;
    const nodes = items.map(it => ({ origX: it.x, origY: it.y, x: it.x, y: it.y, data: it.data }));
    for (let iter = 0; iter < 28; iter++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          let dx = nodes[j].x - nodes[i].x;
          let dy = nodes[j].y - nodes[i].y;
          let d = Math.hypot(dx, dy);
          if (d < 0.01) { dx = (j - i) * 0.5; dy = ((j % 2) ? 1 : -1) * 0.5; d = Math.hypot(dx, dy); }
          if (d < minDist) {
            const push = (minDist - d) * 0.52;
            const ux = dx / d, uy = dy / d;
            nodes[i].x -= ux * push; nodes[i].y -= uy * push;
            nodes[j].x += ux * push; nodes[j].y += uy * push;
          }
        }
      }
      nodes.forEach(n => {
        n.x = Math.max(28, Math.min(732, n.x));
        n.y = Math.max(36, Math.min(460, n.y));
      });
    }
    return nodes;
  }

  window.renderAtlasMap = function () {
    ensurePureLandGeo();
    if (typeof d3 === 'undefined') return;
    const svg = d3.select('#atlasSvg');
    if (svg.empty()) return;
    svg.selectAll('*').remove();

    const w = 760, h = 500;
    const en = isEnLang();
    const { list: vis } = filteredSubjects();
    const contObj = CONTINENTS.find(c => c.key === activeContinent) || null;

    const hp = document.getElementById('globeZoomHintPill');
    if (hp) {
      hp.textContent = contObj
        ? (en ? `${contObj.en} \u00b7 Drag map or click any stop` : `${contObj.fr} \u00b7 Glissez la carte ou cliquez sur une escale`)
        : (en ? 'Archival World Map \u00b7 Click a Continent to open its chart' : 'Mappemonde d\u2019Archive \u00b7 Cliquez sur un continent pour ouvrir sa planche');
    }

    // Fond velin parchemin ancien (zero frontiere moderne)
    const defs = svg.append('defs');
    const bgGrad = defs.append('radialGradient').attr('id', 'peVellumChartBg').attr('cx', '48%').attr('cy', '44%').attr('r', '72%');
    bgGrad.append('stop').attr('offset', '0%').attr('stop-color', '#efe1c1');
    bgGrad.append('stop').attr('offset', '68%').attr('stop-color', '#dcc59a');
    bgGrad.append('stop').attr('offset', '100%').attr('stop-color', '#c3a673');

    svg.append('rect').attr('width', w).attr('height', h).attr('fill', 'url(#peVellumChartBg)')
      .style('cursor', contObj ? 'grab' : 'default')
      .on('mousedown', function (ev) {
        if (!contObj) return;
        dragState = { x0: ev.clientX, y0: ev.clientY, p0: [...contPan] };
      });

    let proj;
    if (!contObj) {
      proj = d3.geoNaturalEarth1().scale(142).translate([w / 2, h / 2 + 6]);
    } else {
      proj = d3.geoAzimuthalEqualArea()
        .rotate([-contObj.lon, -contObj.lat])
        .scale(contObj.scale * contZoom)
        .translate([w / 2 + contPan[0], h / 2 + contPan[1]])
        .clipAngle(88);
    }
    const path = d3.geoPath().projection(proj);

    // Graticule de navigation ancienne
    svg.append('path')
      .datum(d3.geoGraticule().step(contObj ? [10, 10] : [20, 20])())
      .attr('d', path).attr('fill', 'none').attr('stroke', '#5c4122').attr('stroke-width', 0.45).attr('stroke-opacity', 0.24)
      .attr('pointer-events', 'none');

    // Terres : priorite absolue a pureLandGeo (cotes naturelles pures, ZERO frontiere politique moderne)
    const landLayer = svg.append('g');
    if (pureLandGeo) {
      // Double trait de cote grave (ombre cotiere + terre)
      landLayer.append('path').datum(pureLandGeo).attr('d', path)
        .attr('fill', 'none').attr('stroke', '#8c6b3f').attr('stroke-width', contObj ? 3.2 : 2.2).attr('stroke-opacity', 0.28)
        .attr('pointer-events', 'none');
      landLayer.append('path').datum(pureLandGeo).attr('d', path)
        .attr('fill', '#c8ad7d').attr('stroke', '#4d351b').attr('stroke-width', contObj ? 1.05 : 0.75)
        .style('cursor', !contObj ? 'pointer' : 'grab')
        .on('click', function (ev) {
          if (contObj || !proj.invert) return;
          const pt = d3.pointer(ev, svg.node());
          const ll = proj.invert(pt);
          if (ll) window.openAtlasContinent(getCont(ll[1], ll[0]));
        });
    } else if (typeof worldCountriesGeo !== 'undefined' && worldCountriesGeo) {
      // Fallback temporaire pendant les 40ms de chargement : meme couleur de trait et fond pour masquer les frontieres
      landLayer.selectAll('path').data(worldCountriesGeo.features).join('path')
        .attr('d', path).attr('fill', '#c8ad7d').attr('stroke', '#c8ad7d').attr('stroke-width', 0.6);
    }

    drawArchivalFrameAndCompass(
      svg, w, h,
      contObj
        ? `Tabula Regionalis \u00b7 ${en ? contObj.en : contObj.fr} \u00b7 PLACE & ERA`
        : 'Orbis Terrarum \u00b7 Tabula Historica Sine Finibus Modernis \u00b7 PLACE & ERA'
    );

    const pinsLayer = svg.append('g');

    // VUE 1 : GLOBE 3D ANTIQUE EN LAITON & PARCHEMIN
    const gDefs = svg.append("defs");
    const sGrad = gDefs.append("radialGradient").attr("id", "peSphere3D").attr("cx", "33%").attr("cy", "28%").attr("r", "70%");
    sGrad.append("stop").attr("offset", "0%").attr("stop-color", "#fbf0d4");
    sGrad.append("stop").attr("offset", "55%").attr("stop-color", "#d2b47c");
    sGrad.append("stop").attr("offset", "100%").attr("stop-color", "#5c401d");
    const rSphere = Math.min(w, h) * 0.39 * contZoom;
    const cx = w * 0.5, cy = h * 0.5;
    const rot = [globeRot[0], globeRot[1], 0];
    const proj = d3.geoOrthographic().scale(rSphere).translate([cx, cy]).rotate(rot).clipAngle(90);
    const path = d3.geoPath().projection(proj);
    svg.append("ellipse").attr("cx", cx).attr("cy", cy + rSphere + 10).attr("rx", rSphere * 0.72).attr("ry", 10).attr("fill", "#000").attr("opacity", 0.45);
    svg.append("circle").attr("cx", cx).attr("cy", cy).attr("r", rSphere + 7).attr("fill", "none").attr("stroke", "#9e7738").attr("stroke-width", 4);
    svg.append("circle").attr("cx", cx).attr("cy", cy).attr("r", rSphere).attr("fill", "url(#peSphere3D)").attr("stroke", "#e3c27d").attr("stroke-width", 2);
    svg.append("path").datum(d3.geoGraticule10()).attr("d", path).attr("fill", "none").attr("stroke", "#5a3e1e").attr("stroke-width", 0.5).attr("stroke-opacity", 0.25);
    if (pureLandGeo) svg.append("path").datum(pureLandGeo).attr("d", path).attr("fill", "#b99356").attr("stroke", "#473016").attr("stroke-width", 1);
    const gLayer = svg.append("g");
    CONTINENTS.forEach(c => {
      const pt = proj([c.pinLon, c.pinLat]);
      if (!pt) return;
      const cg = gLayer.append("g").attr("transform", "translate(" + pt[0] + "," + pt[1] + ")").style("cursor", "pointer").on("click", ev => { ev.stopPropagation(); window.openAtlasContinent(c.key); });
      cg.append("rect").attr("x", -46).attr("y", -11).attr("width", 92).attr("height", 20).attr("rx", 3).attr("fill", "#1a110a").attr("stroke", "#dfc17b");
      cg.append("text").attr("text-anchor", "middle").attr("y", 3).attr("fill", "#fbf4e4").attr("font-size", "9px").text(isEn ? c.shortEn : c.shortFr);
    });
    svg.on("mousedown", function (ev) { dragState = { x: ev.clientX, y: ev.clientY, r0: globeRot.slice() }; });
    return;
    // VUE 2 : PLANCHE DU CONTINENT -> 100 % des sujets individuels cliquables (ZERO cluster rouge bloque !)
    const contItems = vis.filter(i => i.cont === contObj.key);
    const rawPts = [];
    contItems.forEach(it => {
      const xy = proj([it.lon, it.lat]);
      if (xy && xy[0] >= -40 && xy[0] <= w + 40 && xy[1] >= -40 && xy[1] <= h + 40) {
        rawPts.push({ x: xy[0], y: xy[1], data: it });
      }
    });

    const spreadNodes = spreadPinPositions(rawPts);
    const labelBoxes = [];

    // Lignes d'attache fines si un point a ete legerement decale pour eviter une superposition
    spreadNodes.forEach(n => {
      if (Math.hypot(n.x - n.origX, n.y - n.origY) > 4.5) {
        pinsLayer.append('line')
          .attr('x1', n.origX).attr('y1', n.origY).attr('x2', n.x).attr('y2', n.y)
          .attr('stroke', '#4a3319').attr('stroke-width', 0.85).attr('stroke-dasharray', '2,1.5').attr('opacity', 0.7)
          .attr('pointer-events', 'none');
        pinsLayer.append('circle').attr('cx', n.origX).attr('cy', n.origY).attr('r', 1.8).attr('fill', '#4a3319').attr('pointer-events', 'none');
      }
    });

    // Trier pour afficher les Manuscrits principaux et le point survole au premier plan
    spreadNodes.sort((a, b) => {
      const ah = a.data.uid === hoveredUid ? 10 : (a.data.isMain ? 2 : 0);
      const bh = b.data.uid === hoveredUid ? 10 : (b.data.isMain ? 2 : 0);
      return ah - bh;
    });

    spreadNodes.forEach(n => {
      const it = n.data;
      const isSel = (it.isMain && typeof selectedPlaceId !== 'undefined' && it.placeId === selectedPlaceId);
      const isHov = (hoveredUid === it.uid);

      // Vrai lien SVG <a href="escales/<slug>/"> permettant le clic droit -> Ouvrir dans un nouvel onglet !
      const linkG = pinsLayer.append('a')
        .attr('href', it.url)
        .attr('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`)
        .style('cursor', 'pointer')
        .on('mouseenter', () => {
          hoveredUid = it.uid;
          const b = document.getElementById('mapActiveBadge');
          if (b) b.textContent = `${it.title} \u00b7 ${it.eraLabel}`;
          renderAtlasMap();
        })
        .on('mouseleave', () => {
          if (hoveredUid === it.uid) { hoveredUid = null; renderAtlasMap(); }
        })
        .on('click', ev => {
          if (ev.ctrlKey || ev.metaKey || ev.button === 1) return; // Laisser le nouvel onglet s'ouvrir
          ev.preventDefault();
          ev.stopPropagation();
          window.openUnifiedSubject(it.uid, it.isMain);
        });

      if (isSel || isHov) {
        linkG.append('circle').attr('r', 14).attr('fill', '#8b261d').attr('opacity', 0.28);
      }
      linkG.append('circle')
        .attr('r', isHov ? 8.5 : (isSel ? 8 : (it.isMain ? 6.8 : 5.6)))
        .attr('fill', (isSel || isHov) ? '#8b261d' : (it.isMain ? '#1e130b' : '#5a3921'))
        .attr('stroke', '#f6e2b3').attr('stroke-width', isHov || isSel ? 2.1 : 1.4);
      linkG.append('circle').attr('r', 2.1).attr('fill', '#dfc17b');
      const ck = String(it.category || it.eraKey || '').toLowerCase();
      if (ck.includes('cit') || ck.includes('civil')) { linkG.append('polygon').attr('points', '-3.5,-9 3.5,-9 0,-14').attr('fill', '#e05a47'); }
      else if (ck.includes('proc') || ck.includes('tech') || ck.includes('met')) { linkG.append('circle').attr('r', 4.5).attr('fill', 'none').attr('stroke', '#dfc17b').attr('stroke-width', 1.1); }
      else { linkG.append('rect').attr('x', -2.5).attr('y', -12.5).attr('width', 5).attr('height', 5).attr('transform', 'rotate(45 0 -10)').attr('fill', '#d89b3c'); }

      // Affichage de l'etiquette (toujours visible si survole/selectionne ou s'il y a la place)
      const shortTxt = it.title.length > 26 ? it.title.slice(0, 25) + '\u2026' : it.title;
      const tw = Math.min(186, Math.max(76, shortTxt.length * 6.1 + 18));
      const lx = n.x, ly = n.y - 19;
      const overlaps = labelBoxes.some(b => Math.abs(b.x - lx) < (b.w / 2 + tw / 2 + 4) && Math.abs(b.y - ly) < 15);

      if (isHov || isSel) {
        const tg = linkG.append('g').attr('transform', 'translate(0,-13)');
        tg.append('rect')
          .attr('x', -tw / 2).attr('y', -14).attr('width', tw).attr('height', 16.5).attr('rx', 3.5)
          .attr('fill', (isHov || isSel) ? '#8b261d' : '#1b120b').attr('fill-opacity', 0.94)
          .attr('stroke', '#dfc17b').attr('stroke-width', (isHov || isSel) ? 1.4 : 0.8);
        tg.append('text')
          .attr('y', -2.8).attr('text-anchor', 'middle')
          .attr('font-family', 'Cinzel, serif').attr('font-size', '8.3').attr('font-weight', '700')
          .attr('fill', '#fbf4e4').text(shortTxt);
        labelBoxes.push({ x: lx, y: ly, w: tw });
      }
    });
  };

  // Drag fluide sur la planche d'un continent
  window.addEventListener('mousemove', function (ev) {
    if (!dragState || !activeContinent) return;
    contPan = [dragState.p0[0] + (ev.clientX - dragState.x0), dragState.p0[1] + (ev.clientY - dragState.y0)];
    renderAtlasMap();
  });
  window.addEventListener('mouseup', function () { dragState = null; });

  const _origSetLang = window.setLanguage;
  if (typeof _origSetLang === 'function' && !_origSetLang._peAtlasCont) {
    const wrapped = function (l) {
      _origSetLang(l);
      setTimeout(() => { syncUI(); renderAtlasMap(); }, 30);
    };
    wrapped._peAtlasCont = true;
    window.setLanguage = wrapped;
  }

  window.addEventListener('DOMContentLoaded', () => setTimeout(() => { syncUI(); renderAtlasMap(); }, 120));
  setTimeout(() => { syncUI(); renderAtlasMap(); }, 240);
})();


/* === EXTENSION CRYPTEX & SCEAUX DE CIRE === */
(function() {
  function renderCryptexDrums(yearVal, animateIdx) {
    const eraPrev = document.getElementById('drumEraPrev');
    const eraVal = document.getElementById('drumEraVal');
    const eraNext = document.getElementById('drumEraNext');
    if (!eraVal) return;

    if (yearVal === null || yearVal === undefined || Number.isNaN(yearVal)) {
      eraPrev.textContent = 'AV.'; eraVal.textContent = 'ÈRE'; eraNext.textContent = 'AN';
      const ghost = [1, 5, 8, 1];
      for (let i = 0; i < 4; i++) {
        document.getElementById(`drumD${i}Prev`).textContent = (ghost[i] + 9) % 10;
        document.getElementById(`drumD${i}Val`).textContent = '✦';
        document.getElementById(`drumD${i}Next`).textContent = (ghost[i] + 1) % 10;
      }
      return;
    }

    const isBC = yearVal < 0;
    eraPrev.textContent = isBC ? 'AN' : 'AV.';
    eraVal.textContent = isBC ? 'AV.' : 'AN';
    eraNext.textContent = isBC ? 'AN' : 'AV.';

    const absStr = String(Math.min(9999, Math.abs(Math.round(yearVal)))).padStart(4, '0');
    for (let i = 0; i < 4; i++) {
      const d = parseInt(absStr[i], 10);
      document.getElementById(`drumD${i}Prev`).textContent = (d + 9) % 10;
      document.getElementById(`drumD${i}Val`).textContent = d;
      document.getElementById(`drumD${i}Next`).textContent = (d + 1) % 10;
      if (animateIdx === i || animateIdx === -1) {
        const w = document.getElementById(`drumWheel${i}`);
        if (w) { w.classList.remove('cryptex-tumble'); void w.offsetWidth; w.classList.add('cryptex-tumble'); }
      }
    }
  }

  let currentCryptexYear = null;
  const _origApply = window.applyTypedYear;
  window.applyTypedYear = function(val, animIdx = -1) {
    if (val === '' || val === null) return;
    currentCryptexYear = Math.max(-9999, Math.min(2025, parseInt(val, 10)));
    if (Number.isNaN(currentCryptexYear)) return;
    renderCryptexDrums(currentCryptexYear, animIdx);
    if (_origApply) _origApply(currentCryptexYear);
  };

  const _origClear = window.clearYearFilter;
  window.clearYearFilter = function() {
    currentCryptexYear = null;
    renderCryptexDrums(null);
    if (_origClear) _origClear();
  };

  window.spinCryptexEra = function() {
    const base = currentCryptexYear === null ? 1550 : (currentCryptexYear === 0 ? -500 : -currentCryptexYear);
    window.applyTypedYear(base, -1);
  };

  window.wheelCryptexEra = function(ev) {
    ev.preventDefault();
    window.spinCryptexEra();
  };

  window.spinCryptexDigit = function(idx, delta) {
    const base = currentCryptexYear === null ? 1550 : currentCryptexYear;
    const sign = base < 0 ? -1 : 1;
    const digits = String(Math.min(9999, Math.abs(base))).padStart(4, '0').split('').map(Number);
    digits[idx] = (digits[idx] + delta + 10) % 10;
    let nextAbs = digits[0] * 1000 + digits[1] * 100 + digits[2] * 10 + digits[3];
    if (sign > 0 && nextAbs > 2025) nextAbs = 2025;
    window.applyTypedYear(sign * nextAbs, idx);
  };

  window.wheelCryptexDigit = function(ev, idx) {
    ev.preventDefault();
    window.spinCryptexDigit(idx, ev.deltaY < 0 ? 1 : -1);
  };

  const _origRandom = window.spinRandomYearAndPlace;
  window.spinRandomYearAndPlace = function() {
    let ticks = 0;
    const timer = setInterval(() => {
      ticks++;
      const fake = (Math.random() < 0.35 ? -1 : 1) * Math.floor(Math.random() * 2500);
      renderCryptexDrums(fake, -1);
      if (ticks >= 7) {
        clearInterval(timer);
        if (_origRandom) _origRandom();
        const inp = document.getElementById('chronoYearInput');
        if (inp && inp.value !== '') {
          currentCryptexYear = parseInt(inp.value, 10);
          renderCryptexDrums(currentCryptexYear, -1);
        }
      }
    }, 55);
  };

  setTimeout(() => renderCryptexDrums(null), 200);
})();
