(function () {
  let chronoSelectedYear = null, chronoGearAngle = 0;
  const CONTINENTS = [
    { key: 'europe', fr: 'EUROPE', en: 'EUROPE', lon: 14, lat: 49 },
    { key: 'asia', fr: 'ASIE & PROCHE-ORIENT', en: 'ASIA & NEAR EAST', lon: 68, lat: 33 },
    { key: 'africa', fr: 'AFRIQUE', en: 'AFRICA', lon: 20, lat: 7 },
    { key: 'namerica', fr: 'AMÉRIQUE DU NORD', en: 'NORTH AMERICA', lon: -98, lat: 40 },
    { key: 'samerica', fr: 'AMÉRIQUE DU SUD', en: 'SOUTH AMERICA', lon: -61, lat: -16 },
    { key: 'oceania', fr: 'OCÉANIE & PACIFIQUE', en: 'OCEANIA & PACIFIC', lon: 148, lat: -16 },
    { key: 'antarctica', fr: 'ANTARCTIQUE', en: 'ANTARCTICA', lon: -52, lat: -68 }
  ];
  const COUNTRY_FR = {"France":"France","Italy":"Italie","Spain":"Espagne","Portugal":"Portugal","United Kingdom":"Royaume-Uni","Ireland":"Irlande","Germany":"Allemagne","Switzerland":"Suisse","Greece":"Grèce","Turkey":"Türkiye","Egypt":"Égypte","Morocco":"Maroc","Algeria":"Algérie","Tunisia":"Tunisie","Mali":"Mali","Ethiopia":"Éthiopie","Zimbabwe":"Zimbabwe","South Africa":"Afrique du Sud","Jordan":"Jordanie","Syria":"Syrie","Iraq":"Irak","Iran":"Iran","Saudi Arabia":"Arabie","India":"Inde","China":"Chine","Mongolia":"Mongolie","Japan":"Japon","Cambodia":"Cambodge","Indonesia":"Indonésie","Russia":"Russie","Norway":"Norvège","Sweden":"Suède","Denmark":"Danemark","Iceland":"Islande","Greenland":"Groenland","Canada":"Canada","United States of America":"États-Unis","Mexico":"Mexique","Guatemala":"Guatemala","Honduras":"Honduras","Colombia":"Colombie","Ecuador":"Équateur","Peru":"Pérou","Bolivia":"Bolivie","Brazil":"Brésil","Chile":"Chili","Argentina":"Argentine","Australia":"Australie","New Zealand":"Nouvelle-Zélande","Armenia":"Arménie","Sudan":"Soudan","Libya":"Libye","Madagascar":"Madagascar","Pakistan":"Pakistan","Afghanistan":"Afghanistan"};
  const KNOWN_YEARS = {"villa-deste":[1550,1585,1560],"ani":[961,1064,1001],"cahokia":[1050,1350,1150],"nan-madol":[1180,1500,1280],"skara-brae":[-3180,-2500,-2900],"rani-ki-vav":[1063,1100,1063],"S-79":[-9500,-8000,-9000],"S-11":[60,79,79],"S-16":[1914,1916,1915],"S-13":[-700,900,600],"S-78":[-300,106,-50],"S-74":[250,950,750],"S-76":[985,1450,1150],"S-06":[1869,1910,1875]};
  const ROMAN = {"XXI":21,"XX":20,"XIX":19,"XVIII":18,"XVII":17,"XVI":16,"XV":15,"XIV":14,"XIII":13,"XII":12,"XI":11,"X":10,"IX":9,"VIII":8,"VII":7,"VI":6,"V":5,"IV":4,"III":3,"II":2,"I":1};

  function getCont(lat, lon) {
    if (lat < -58) return 'antarctica';
    if (lon >= -170 && lon <= -30) return lat >= 12 ? 'namerica' : 'samerica';
    if ((lon > 105 && lat < 12) || (lon > 135 && lat < 25) || (lon < -120 && lat < 25)) return 'oceania';
    if (lat >= 35 && lon >= -28 && lon <= 40) return 'europe';
    if (lat < 35 && lon >= -25 && lon <= 52 && !(lat > 28 && lon > 34)) return 'africa';
    return 'asia';
  }
  function inferYears(raw, eraKey, id) {
    if (KNOWN_YEARS[id]) return KNOWN_YEARS[id];
    const t = String(raw || ''), bc = /av\.\s*J|av\.\s*n|BC|BCE|avant notre/i.test(t);
    const rm = t.match(/(\d{3,4})\s*[–\-]\s*(\d{3,4})/);
    if (rm) { let a = +rm[1], b = +rm[2]; if (bc) { a = -a; b = -b; } return [Math.min(a,b), Math.max(a,b), Math.round((a+b)/2)]; }
    const nm = t.match(/\b(\d{3,4})\b/);
    if (nm) { let y = +nm[1]; if (bc) y = -y; return [y-35, y+35, y]; }
    const cm = t.match(/\b(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)(?:er|e)?\s*s/i);
    if (cm) { const c = ROMAN[cm[1].toUpperCase()] || 15; return bc ? [-c*100, -(c-1)*100, -c*100+50] : [(c-1)*100, c*100, (c-1)*100+50]; }
    if (/n[ée]olithique|pr[ée]histoire|m[ée]galith/i.test(t)) return [-4500,-1800,-2800];
    if (/bronze/i.test(t)) return [-2200,-1100,-1300];
    if (/antiquit[ée]|romain|grec|[ée]gypt|perse/i.test(t) || eraKey === 'antiquity') return [-600,476,50];
    if (/m[ée]di[ée]val|moyen\s*[âa]ge|viking|byzant/i.test(t) || eraKey === 'medieval') return [500,1450,1100];
    if (/renaissance/i.test(t) || eraKey === 'renaissance') return [1450,1650,1550];
    if (/industriel|moderne|xixe|xxe/i.test(t) || eraKey === 'modern') return [1750,1960,1880];
    return [-500,1900,1200];
  }
  const fmtY = y => (y === null || y === undefined || Number.isNaN(y)) ? (lang === 'fr' ? 'Toutes' : 'All') : (y < 0 ? `${Math.abs(y)} av. J.-C.` : (y === 0 ? 'An 1' : `${y}`));
  const subY = y => y === null ? 'Mode' : (y < -1200 ? 'Préhistoire & Bronze' : (y < 476 ? 'Antiquité' : (y < 1450 ? 'Moyen Âge' : (y < 1780 ? 'Renaissance & Temps modernes' : 'Ère industrielle'))));

  function allSubjects() {
    const out = [], seen = new Set();
    if (typeof PLACES !== 'undefined') PLACES.forEach(p => {
      seen.add(p.id);
      const [yStart, yEnd, yMid] = inferYears(`${(p.fr||{}).era||''} ${(p.fr||{}).eraBadge||''}`, p.eraKey, p.id);
      out.push({ uid: p.id, isMain: true, placeId: p.id, code: p.code, title: (p[lang]||p.fr).title, eraLabel: (p[lang]||p.fr).era || fmtY(yMid), lat: p.lat, lon: p.lon, themeKey: p.themeKey||'all', eraKey: p.eraKey||'all', yStart, yEnd, yMid, cont: getCont(p.lat, p.lon) });
    });
    if (typeof BANQUE_SUJETS !== 'undefined') BANQUE_SUJETS.forEach(s => {
      if ((s.linkedPlaceId && seen.has(s.linkedPlaceId)) || typeof s.lat !== 'number') return;
      const [yStart, yEnd, yMid] = inferYears(`${s.eraPlace||''} ${s.question||''}`, '', s.code);
      out.push({ uid: s.code, isMain: false, code: s.code, title: s.title, eraLabel: s.eraPlace || fmtY(yMid), lat: s.lat, lon: s.lon, themeKey: s.themeKey||'all', eraKey: 'all', yStart, yEnd, yMid, cont: getCont(s.lat, s.lon) });
    });
    return out;
  }
  function filteredSubjects() {
    const all = allSubjects().filter(i => (activeTheme === 'all' || i.themeKey === activeTheme) && (activeEra === 'all' || i.eraKey === 'all' || i.eraKey === activeEra));
    if (chronoSelectedYear === null) return { list: all, fb: false };
    const ay = Math.abs(chronoSelectedYear), tol = ay >= 2000 ? 550 : (ay >= 800 ? 220 : (chronoSelectedYear >= 1800 ? 45 : (chronoSelectedYear >= 1400 ? 85 : 160)));
    const ex = all.filter(i => chronoSelectedYear >= i.yStart - tol && chronoSelectedYear <= i.yEnd + tol);
    if (ex.length) return { list: ex.sort((a,b) => Math.abs(a.yMid - chronoSelectedYear) - Math.abs(b.yMid - chronoSelectedYear)), fb: false };
    return { list: [...all].sort((a,b) => Math.abs(a.yMid - chronoSelectedYear) - Math.abs(b.yMid - chronoSelectedYear)).slice(0, 6), fb: true };
  }
  function syncUI() {
    const { list, fb } = filteredSubjects();
    const g = document.getElementById('chronoOuterGear'); if (g) g.style.transform = `rotate(${chronoGearAngle}deg)`;
    const r = document.getElementById('chronoYearReadout'), s = document.getElementById('chronoEraSubLabel'), h = document.getElementById('chronoWindowHint'), hb = document.getElementById('activeYearHeaderBadge');
    if (chronoSelectedYear === null) {
      if (r) r.textContent = lang === 'fr' ? 'Toutes' : 'All'; if (s) s.textContent = 'Époques'; if (h) h.textContent = `${list.length} sujets sur Terre`; if (hb) hb.textContent = 'Toutes les époques';
    } else {
      const ty = fmtY(chronoSelectedYear); if (r) r.textContent = ty; if (s) s.textContent = subY(chronoSelectedYear); if (h) h.textContent = fb ? `${list.length} sujets proches` : `${list.length} sujet(s) à cette époque`; if (hb) hb.textContent = `Année · ${ty}`;
    }
    const ce = document.getElementById('globeStopsCount'); if (ce) ce.textContent = `${list.length} sujet(s)`;
    const sb = document.getElementById('globeCollectionStops');
    if (sb) sb.innerHTML = list.slice(0, 40).map(it => `<button type="button" onclick="openUnifiedSubject('${it.uid}',${it.isMain})" class="w-full text-left px-3 py-2 rounded-xs border transition-all flex items-center justify-between gap-2 cursor-pointer ${(it.isMain && it.placeId===selectedPlaceId)?'bg-[#8b261d]/90 border-[#dfc17b] text-[#fbf4e4]':'bg-[#1a120b]/85 border-[#dfc17b]/20 hover:border-[#dfc17b]/60 text-[#e8dcc8]'}"><div class="min-w-0"><div class="font-engraved font-bold text-xs truncate">${it.title}</div><div class="font-editorial italic text-[11.5px] text-[#cbbca4] truncate">${it.eraLabel}</div></div><span class="shrink-0 px-1.5 py-0.5 rounded-xs text-[9px] font-engraved uppercase bg-[#120c08]/80 border border-[#dfc17b]/35 text-[#dfc17b]">${it.isMain?'Manuscrit':it.code}</span></button>`).join('');
  }
  function flyTo(lon, lat, z) {
    globeAutoSpin = false; isRegional2D = false; updateMapModeChrome();
    const sr = [...globeRotation], er = [-lon, -lat, 0], sz = globeZoomFactor, ir = d3.interpolate(sr, er), iz = d3.interpolateNumber(sz, z), t0 = performance.now();
    (function tick(now) { const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3); globeRotation = ir(e); globeZoomFactor = iz(e); renderAtlasMap(); if (k < 1) requestAnimationFrame(tick); })(t0);
  }
  window.openUnifiedSubject = function (uid, isMain) {
    const t = allSubjects().find(x => x.uid === uid);
    if (t) { flyTo(t.lon, t.lat, Math.max(globeZoomFactor, 1.95)); const b = document.getElementById('mapActiveBadge'); if (b) b.textContent = `${t.title} · ${fmtY(t.yMid)}`; }
    if (isMain) selectPlaceAndOpenManuscript(uid); else if (typeof openBanqueSubjectModal === 'function') openBanqueSubjectModal(uid);
  };
  window.resetGlobeOverview = () => { isRegional2D = false; globeZoomFactor = 1.0; updateMapModeChrome(); renderAtlasMap(); };
  window.adjustAtlasZoom = f => { globeAutoSpin = false; globeZoomFactor = Math.max(0.85, Math.min(3.8, globeZoomFactor * f)); renderAtlasMap(); };
  window.onChronoSliderInput = v => { const y = parseInt(v,10); chronoSelectedYear = y; chronoGearAngle = (y+3200)*0.22; const i = document.getElementById('chronoYearInput'); if (i) i.value = y; globeAutoSpin = false; syncUI(); renderAtlasMap(); };
  window.applyTypedYear = v => { if (v===''||v===null) return; const y = Math.max(-10000, Math.min(2025, parseInt(v,10))); if (Number.isNaN(y)) return; chronoSelectedYear = y; chronoGearAngle += 65; const s = document.getElementById('chronoYearSlider'); if (s) s.value = Math.max(-3200, Math.min(1950, y)); globeAutoSpin = false; syncUI(); renderAtlasMap(); };
  window.stepChronoYear = d => { const n = Math.max(-9500, Math.min(2025, (chronoSelectedYear===null?1550:chronoSelectedYear)+d)); const i = document.getElementById('chronoYearInput'); if (i) i.value = n; window.applyTypedYear(n); };
  window.clearYearFilter = () => { chronoSelectedYear = null; chronoGearAngle = 0; const i = document.getElementById('chronoYearInput'); if (i) i.value = ''; syncUI(); renderAtlasMap(); };
  window.spinRandomYearAndPlace = () => {
    const all = allSubjects(); if (!all.length) return; const p = all[Math.floor(Math.random()*all.length)];
    chronoSelectedYear = p.yMid; chronoGearAngle += 360 + Math.round(Math.random()*180);
    const i = document.getElementById('chronoYearInput'); if (i) i.value = p.yMid;
    const s = document.getElementById('chronoYearSlider'); if (s) s.value = Math.max(-3200, Math.min(1950, p.yMid));
    syncUI(); flyTo(p.lon, p.lat, 1.95); const b = document.getElementById('mapActiveBadge'); if (b) b.textContent = `${p.title} · ${fmtY(p.yMid)}`;
    if (typeof showToast === 'function') showToast(`🎲 ${fmtY(p.yMid)} — ${p.title}`);
  };
  const _ft = window.filterByTheme; window.filterByTheme = k => { if (_ft) _ft(k); syncUI(); renderAtlasMap(); };
  const _fe = window.filterByEra; window.filterByEra = k => { if (_fe) _fe(k); syncUI(); renderAtlasMap(); };

  globeBaseScale = 212;
  window.renderAtlasMap = function () {
    const svg = d3.select('#atlasSvg'); if (svg.empty()) return; svg.selectAll('*').remove();
    const w = 760, h = 500, { list: vis } = filteredSubjects(), cp = getCurrentPlace(), zoomed = isRegional2D || globeZoomFactor >= 1.38;
    const hp = document.getElementById('globeZoomHintPill'); if (hp) hp.textContent = zoomed ? 'Vue Détaillée · Pays & Sujets actifs (cliquez « Vue Monde » pour dézoomer)' : 'Vue Continentale · Cliquez sur un chiffre pour explorer le continent';
    const defs = svg.append('defs'), sg = defs.append('radialGradient').attr('id','antiqueSphereVellum').attr('cx','38%').attr('cy','32%').attr('r','68%');
    sg.append('stop').attr('offset','0%').attr('stop-color','#f4e7cb'); sg.append('stop').attr('offset','60%').attr('stop-color','#dec99f'); sg.append('stop').attr('offset','100%').attr('stop-color','#b3986b');
    const proj = !isRegional2D ? d3.geoOrthographic().scale(globeBaseScale*globeZoomFactor).translate([w/2,h/2]).clipAngle(90).rotate(globeRotation) : d3.geoNaturalEarth1().center([cp.lon,cp.lat]).scale(780*globeZoomFactor).translate([w/2,h/2]);
    const path = d3.geoPath().projection(proj);
    if (!isRegional2D) {
      svg.append('circle').attr('cx',w/2).attr('cy',h/2).attr('r',globeBaseScale*globeZoomFactor+8).attr('fill','none').attr('stroke','#7a5824').attr('stroke-width',2).attr('stroke-dasharray','4,2');
      svg.append('path').datum({type:'Sphere'}).attr('d',path).attr('fill','url(#antiqueSphereVellum)').attr('stroke','#261d17').attr('stroke-width',2);
    } else svg.append('rect').attr('width',w).attr('height',h).attr('fill','#e5d5b3');
    svg.append('path').datum(d3.geoGraticule().step(isRegional2D?[10,10]:[20,20])()).attr('d',path).attr('fill','none').attr('stroke','#3b2c1e').attr('stroke-opacity',0.18).attr('stroke-width',0.65);
    if (worldCountriesGeo) svg.append('g').selectAll('path').data(worldCountriesGeo.features).join('path').attr('d',path).attr('fill','#c8af82').attr('stroke','#261d17').attr('stroke-width',zoomed?0.85:0.6);

    const gl = svg.append('g').attr('pointer-events','none');
    if (zoomed && worldCountriesGeo) {
      CONTINENTS.forEach(c => { if (!isRegional2D && d3.geoDistance([c.lon,c.lat],[-globeRotation[0],-globeRotation[1]])>1.35) return; const p = proj([c.lon,c.lat]); if (p) gl.append('text').attr('x',p[0]).attr('y',p[1]).attr('text-anchor','middle').attr('font-family','Cinzel, serif').attr('font-size','11').attr('font-weight','700').attr('letter-spacing','0.22em').attr('fill','#5a3921').attr('opacity',0.55).text(lang==='fr'?c.fr:c.en); });
      worldCountriesGeo.features.forEach(f => {
        const nm = (f.properties&&f.properties.name)||''; if (!nm) return; const ar = d3.geoArea(f);
        if ((ar < 0.0016 && !COUNTRY_FR[nm]) || (ar < 0.0008 && globeZoomFactor < 1.85)) return;
        const c = d3.geoCentroid(f); if (!isRegional2D && d3.geoDistance(c,[-globeRotation[0],-globeRotation[1]])>1.28) return;
        const xy = proj(c); if (xy) gl.append('text').attr('x',xy[0]).attr('y',xy[1]).attr('text-anchor','middle').attr('font-family','Cormorant Garamond, serif').attr('font-style','italic').attr('font-weight','700').attr('font-size',globeZoomFactor>=2?'11.5':'9.5').attr('fill','#2b1d12').attr('stroke','#f4e7cb').attr('stroke-width',2.2).attr('paint-order','stroke').text(lang==='fr'?(COUNTRY_FR[nm]||nm):nm);
      });
    }
    const pl = svg.append('g');
    if (!zoomed) {
      vis.forEach(it => { if (d3.geoDistance([it.lon,it.lat],[-globeRotation[0],-globeRotation[1]])>1.52) return; const xy = proj([it.lon,it.lat]); if (xy) pl.append('circle').attr('cx',xy[0]).attr('cy',xy[1]).attr('r',2.5).attr('fill','#8b261d').attr('opacity',0.55); });
      CONTINENTS.forEach(c => {
        const grp = vis.filter(i => i.cont === c.key); if (!grp.length || d3.geoDistance([c.lon,c.lat],[-globeRotation[0],-globeRotation[1]])>1.49) return;
        const xy = proj([c.lon,c.lat]); if (!xy) return;
        const g = pl.append('g').attr('class','continent-cluster-badge').attr('transform',`translate(${xy[0].toFixed(1)},${xy[1].toFixed(1)})`).on('click',ev=>{ev.stopPropagation();flyTo(c.lon,c.lat,1.85);});
        g.append('circle').attr('r',24).attr('fill','#8b261d').attr('fill-opacity',0.18);
        g.append('circle').attr('class','cluster-main').attr('r',17.5).attr('fill','#6b1912').attr('stroke','#dfc17b').attr('stroke-width',2);
        g.append('text').attr('y',5).attr('text-anchor','middle').attr('font-family','Cinzel, serif').attr('font-size','13.5').attr('font-weight','700').attr('fill','#fbf4e4').text(grp.length);
        const lb = (lang==='fr'?c.fr:c.en).split(' ')[0], pw = Math.max(58, lb.length*6.5+14);
        g.append('rect').attr('x',-pw/2).attr('y',21).attr('width',pw).attr('height',14).attr('rx',3).attr('fill','#1c1209').attr('stroke','#c89d51').attr('stroke-width',1.1);
        g.append('text').attr('y',31).attr('text-anchor','middle').attr('font-family','Cinzel, serif').attr('font-size','8').attr('font-weight','700').attr('fill','#f3dfb1').text(lb);
      });
    } else {
      const projected = [];
      vis.forEach(it => {
        if (!isRegional2D && d3.geoDistance([it.lon, it.lat], [-globeRotation[0], -globeRotation[1]]) > 1.53) return;
        const xy = proj([it.lon, it.lat]);
        if (xy) projected.push({ x: xy[0], y: xy[1], it });
      });
      const clusterRadius = globeZoomFactor >= 3.1 ? 30 : (globeZoomFactor >= 2.25 ? 50 : 78);
      const used = new Array(projected.length).fill(false);
      const clusters = [];
      for (let i = 0; i < projected.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        const members = [projected[i]];
        let sx = projected[i].x, sy = projected[i].y, added = true;
        while (added) {
          added = false;
          const cx = sx / members.length, cy = sy / members.length;
          for (let j = 0; j < projected.length; j++) {
            if (used[j]) continue;
            if (Math.hypot(projected[j].x - cx, projected[j].y - cy) <= clusterRadius) {
              used[j] = true;
              members.push(projected[j]);
              sx += projected[j].x;
              sy += projected[j].y;
              added = true;
            }
          }
        }
        const avgLon = members.reduce((a, m) => a + m.it.lon, 0) / members.length;
        const avgLat = members.reduce((a, m) => a + m.it.lat, 0) / members.length;
        clusters.push({ x: sx / members.length, y: sy / members.length, avgLon, avgLat, members });
      }
      const occupiedBoxes = clusters.filter(c => c.members.length >= 2).map(c => ({ x: c.x, y: c.y, w: 42, h: 42 }));
      clusters.forEach(cl => {
        if (cl.members.length >= 2) {
          const cnt = cl.members.length;
          const rMain = Math.min(20, 14 + Math.log2(cnt) * 2.2);
          const g = pl.append('g')
            .attr('class', 'continent-cluster-badge')
            .attr('transform', `translate(${cl.x.toFixed(1)},${cl.y.toFixed(1)})`)
            .on('click', ev => {
              ev.stopPropagation();
              if (globeZoomFactor < 3.55 && !isRegional2D) {
                flyTo(cl.avgLon, cl.avgLat, Math.min(3.75, globeZoomFactor * 1.55));
              } else {
                const sb = document.getElementById('globeCollectionStops');
                const ce = document.getElementById('globeStopsCount');
                if (ce) ce.textContent = `${cnt} sujet(s) ici`;
                if (sb) {
                  sb.innerHTML = cl.members.map(m => m.it).map(it => `<button type="button" onclick="openUnifiedSubject('${it.uid}',${it.isMain})" class="w-full text-left px-3 py-2 rounded-xs border transition-all flex items-center justify-between gap-2 cursor-pointer bg-[#1a120b]/90 border-[#dfc17b]/45 hover:border-[#dfc17b] text-[#fbf4e4]"><div class="min-w-0"><div class="font-engraved font-bold text-xs truncate">${it.title}</div><div class="font-editorial italic text-[11.5px] text-[#cbbca4] truncate">${it.eraLabel}</div></div><span class="shrink-0 px-1.5 py-0.5 rounded-xs text-[9px] font-engraved uppercase bg-[#120c08]/80 border border-[#dfc17b]/35 text-[#dfc17b]">${it.isMain ? 'Manuscrit' : it.code}</span></button>`).join('');
                }
              }
            });
          g.append('circle').attr('r', rMain + 5).attr('fill', '#8b261d').attr('fill-opacity', 0.22);
          g.append('circle').attr('class', 'cluster-main').attr('r', rMain).attr('fill', '#6b1912').attr('stroke', '#dfc17b').attr('stroke-width', 2);
          g.append('text').attr('y', 4.5).attr('text-anchor', 'middle').attr('font-family', 'Cinzel, serif').attr('font-size', '12.5').attr('font-weight', '700').attr('fill', '#fbf4e4').text(cnt);
        } else {
          const it = cl.members[0].it;
          const px = cl.x, py = cl.y;
          const sel = it.isMain && it.placeId === selectedPlaceId;
          const g = pl.append('g').attr('class', 'cursor-pointer').attr('transform', `translate(${px.toFixed(1)},${py.toFixed(1)})`).on('click', ev => { ev.stopPropagation(); window.openUnifiedSubject(it.uid, it.isMain); });
          if (sel) g.append('circle').attr('r', 14).attr('fill', '#8b2e24').attr('opacity', 0.35);
          g.append('circle').attr('r', sel ? 8 : (it.isMain ? 6.5 : 5.2)).attr('fill', sel ? '#8b2e24' : (it.isMain ? '#261d17' : '#52341e')).attr('stroke', '#f9f3e6').attr('stroke-width', 1.8);
          g.append('circle').attr('r', 2).attr('fill', '#dfc17b');
          const st = it.title.length > 20 ? it.title.slice(0, 19) + '…' : it.title;
          const tw = Math.min(148, Math.max(72, st.length * 6.2 + 16));
          const labelY = py - 21;
          const collides = occupiedBoxes.some(b => Math.abs(b.x - px) < (b.w / 2 + tw / 2 + 8) && Math.abs(b.y - labelY) < (b.h / 2 + 11));
          if (!collides || sel) {
            const tg = g.append('g').attr('transform', 'translate(0,-13)');
            tg.append('rect').attr('x', -tw / 2).attr('y', -13).attr('width', tw).attr('height', 15.5).attr('rx', 6).attr('fill', sel ? '#8b2e24' : '#f9f3e6').attr('stroke', '#261d17').attr('stroke-width', 0.9);
            tg.append('text').attr('y', -2.5).attr('text-anchor', 'middle').attr('font-family', 'Plus Jakarta Sans, sans-serif').attr('font-size', '8.5').attr('font-weight', '700').attr('fill', sel ? '#fbf4e4' : '#1c120c').text(st);
            occupiedBoxes.push({ x: px, y: labelY, w: tw, h: 18 });
          }
        }
      });
    }
  };
  window.addEventListener('DOMContentLoaded', () => setTimeout(() => { syncUI(); renderAtlasMap(); }, 120));
  setTimeout(() => { syncUI(); renderAtlasMap(); }, 250);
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
