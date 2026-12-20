/* PLACE & ERA - GLOBE 3D WEBGL PHOTOGRAPHIQUE (4K RELIEF + 109 SUJETS + FICHE APERCU) */
(function () {
  window.__peCustomAtlas = true;
  let globe = null, mounted = false, currentAlt = 1.95, selectedUid = null;

  function esc(s) {
    return String(s || '').replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');
  }

  function enrichItems() {
    const langKey = (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'fr';
    const base = (typeof window.peGetFilteredSubjects === 'function')
      ? window.peGetFilteredSubjects().list
      : [];
    const byCode = {};
    if (typeof BANQUE_SUJETS !== 'undefined') {
      BANQUE_SUJETS.forEach(b => { if (b && b.code) byCode[b.code] = b; });
    }
    const byPlace = {};
    if (typeof PLACES !== 'undefined') {
      PLACES.forEach(pl => { if (pl && pl.id) byPlace[pl.id] = pl; });
    }
    return base.map(it => {
      const b = byCode[it.code] || {};
      const pl = byPlace[it.placeId] || {};
      const plLoc = pl[langKey] || pl.fr || {};
      let thumb = '';
      if (b.shots && b.shots.length) thumb = b.shots[0].r2Url || b.shots[0].driveId || '';
      if (!thumb && pl.heroImage) thumb = pl.heroImage;
      if (!thumb && pl.gallery && pl.gallery.length) thumb = pl.gallery[0].src || pl.gallery[0] || '';
      const summary = (langKey === 'en' && b.questionEn) || b.question || plLoc.subtitle || plLoc.question || '';
      const placeName = (langKey === 'en' && b.siteEn) || b.place || b.site || plLoc.location || '';
      return Object.assign({}, it, { thumb, summary, placeName });
    });
  }

  function ensurePreviewCard(vp) {
    let card = document.getElementById('peGlobePreviewCard');
    if (card) return card;
    card = document.createElement('div');
    card.id = 'peGlobePreviewCard';
    card.style.cssText = 'display:none;position:absolute;left:16px;bottom:52px;z-index:25;width:min(330px,calc(100% - 32px));'
      + 'background:linear-gradient(165deg,#1d140d 0%,#100a06 100%);border:1px solid rgba(223,193,123,0.55);'
      + 'border-radius:6px;box-shadow:0 18px 42px rgba(0,0,0,0.78);color:#f7efe0;overflow:hidden;pointer-events:auto;';
    vp.appendChild(card);
    return card;
  }

  function showPreviewCard(d) {
    const vp = document.getElementById('atlasViewport');
    if (!vp || !d) return;
    selectedUid = d.uid;
    const card = ensurePreviewCard(vp);
    const isEn = (typeof lang !== 'undefined' && lang === 'en');
    const imgHtml = d.thumb
      ? `<div style="height:128px;background:#0b0704;overflow:hidden;position:relative;border-bottom:1px solid rgba(223,193,123,0.25);">`
        + `<img src="${esc(d.thumb)}" alt="${esc(d.title)}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.parentElement.style.display='none'">`
        + `<span style="position:absolute;left:8px;bottom:7px;background:rgba(15,9,5,0.86);border:1px solid rgba(223,193,123,0.45);padding:2px 7px;font-size:9.5px;letter-spacing:0.12em;text-transform:uppercase;color:#dfc17b;font-family:Cinzel,serif;">${esc(d.eraLabel)}</span>`
        + `</div>`
      : '';
    const openLbl = d.isMain ? (isEn ? 'Open Manuscript' : 'Ouvrir le Manuscrit') : (isEn ? 'Read Archive' : 'Explorer l\u2019escale');
    card.innerHTML = `<button type="button" id="peClosePrevBtn" aria-label="Fermer" style="position:absolute;top:7px;right:8px;z-index:3;width:26px;height:26px;border-radius:50%;background:rgba(15,9,5,0.82);border:1px solid rgba(223,193,123,0.45);color:#f7efe0;font-size:14px;cursor:pointer;line-height:1;">\u00d7</button>`
      + imgHtml
      + `<div style="padding:11px 13px 12px;">`
      + (!d.thumb ? `<div style="font-size:9.5px;letter-spacing:0.14em;text-transform:uppercase;color:#dfc17b;font-family:Cinzel,serif;margin-bottom:3px;">${esc(d.eraLabel)}</div>` : '')
      + `<div style="font-family:Cinzel,serif;font-weight:700;font-size:14.5px;color:#fbf4e4;line-height:1.25;">${esc(d.title)}</div>`
      + (d.summary ? `<p style="margin:6px 0 10px;font-size:12.5px;line-height:1.38;color:#d6c6ac;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${esc(d.summary)}</p>` : '<div style="height:8px"></div>')
      + `<div style="display:flex;gap:7px;align-items:center;">`
      + `<a href="${esc(d.url)}" id="peOpenStopAction" style="flex:1;text-align:center;padding:7px 10px;background:#8b261d;border:1px solid rgba(223,193,123,0.65);border-radius:3px;color:#fbf4e4;font-family:Cinzel,serif;font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none;">${openLbl}</a>`
      + (d.isMain ? `<a href="${esc(d.url)}" style="padding:7px 9px;background:#1e140c;border:1px solid rgba(223,193,123,0.35);border-radius:3px;color:#dfc17b;font-family:Cinzel,serif;font-size:10px;text-decoration:none;">Fiche</a>` : '')
      + `</div></div>`;
    card.style.display = 'block';
    const cb = document.getElementById('peClosePrevBtn');
    if (cb) cb.onclick = () => { card.style.display = 'none'; selectedUid = null; refreshLabels(); };
    const ob = document.getElementById('peOpenStopAction');
    if (ob && d.isMain) {
      ob.onclick = ev => {
        if (ev.ctrlKey || ev.metaKey) return;
        ev.preventDefault();
        if (typeof window.openUnifiedSubject === 'function') window.openUnifiedSubject(d.uid, true);
      };
    }
  }
  let allPts = [], is2DMode = false;

  function visibleLabelsForAltitude(items, pov) {
    if (!pov) return [];
    const alt = pov.altitude || 1.9;
    const picked = [], boxes = [];
    const sorted = items.slice().sort((a, b) => {
      const sa = (a.uid === selectedUid ? 100 : 0) + (a.isMain ? 10 : 0);
      const sb = (b.uid === selectedUid ? 100 : 0) + (b.isMain ? 10 : 0);
      return sb - sa;
    });
    const maxAngle = alt > 1.4 ? 0.85 : (alt > 0.7 ? 0.55 : 0.34);
    const minSepDeg = alt > 1.5 ? 13 : (alt > 0.9 ? 6.5 : (alt > 0.45 ? 2.6 : 0.75));
    for (const it of sorted) {
      if (alt > 1.45 && !it.isMain && it.uid !== selectedUid) continue;
      const dLat = (it.lat - pov.lat) * Math.PI / 180;
      const dLon = (it.lon - pov.lng) * Math.PI / 180;
      const ang = Math.hypot(dLat, dLon * Math.cos(pov.lat * Math.PI / 180));
      if (ang > maxAngle && it.uid !== selectedUid) continue;
      const clash = boxes.some(b => Math.hypot(b.lat - it.lat, (b.lon - it.lon) * 0.75) < minSepDeg);
      if (clash && it.uid !== selectedUid) continue;
      boxes.push({ lat: it.lat, lon: it.lon });
      picked.push(it);
      if (picked.length >= (alt < 0.55 ? 36 : 18)) break;
    }
    return picked;
  }

  function refreshLabels() {
    if (!globe) return;
    const pov = globe.pointOfView();
    currentAlt = pov.altitude || currentAlt;
    const dotR = Math.max(0.11, Math.min(0.48, currentAlt * 0.24));
    globe.pointRadius(d => d.uid === selectedUid ? dotR * 1.45 : (d.isMain ? dotR * 1.18 : dotR * 0.86));
    globe.htmlElementsData(visibleLabelsForAltitude(allPts, pov));
  }

  function initWebGLGlobe() {
    const vp = document.getElementById('atlasViewport');
    if (!vp || typeof Globe === 'undefined') return null;
    let host = document.getElementById('peWebglGlobeHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'peWebglGlobeHost';
      host.style.cssText = 'position:absolute;inset:0;z-index:2;background:radial-gradient(circle at 50% 48%,#1c130b 0%,#080503 78%);';
      vp.insertBefore(host, vp.firstChild);
    }
    if (globe) return host;

    globe = Globe({ animateIn: false })(host)
      .width(vp.clientWidth || 760)
      .height(vp.clientHeight || 540)
      .backgroundColor('rgba(0,0,0,0)')
      .globeImageUrl('media/globe/earth-antique-2k.jpg')
      .bumpImageUrl('media/globe/earth-bump-2k.jpg')
      .showAtmosphere(true)
      .atmosphereColor('#cfa15a')
      .atmosphereAltitude(0.11)
      .pointsData([])
      .pointLat('lat').pointLng('lon')
      .pointAltitude(d => d.isMain ? 0.009 : 0.005)
      .pointColor(d => d.uid === selectedUid ? '#d94b38' : (d.isMain ? '#9e2a1f' : '#dfc17b'))
      .pointResolution(16)
      .onPointClick(d => {
        const targetAlt = Math.min(currentAlt, 0.58);
        globe.pointOfView({ lat: d.lat, lng: d.lon, altitude: targetAlt }, 650);
        const b = document.getElementById('mapActiveBadge');
        if (b) b.textContent = `${d.title} \u00b7 ${d.eraLabel}`;
        showPreviewCard(d);
        setTimeout(refreshLabels, 680);
      })
      .onPointHover(d => {
        host.style.cursor = d ? 'pointer' : 'grab';
        if (d) {
          const b = document.getElementById('mapActiveBadge');
          if (b) b.textContent = `${d.title} \u00b7 ${d.eraLabel}`;
        }
      })
      .htmlLat('lat').htmlLng('lon').htmlAltitude(0.012)
      .htmlElement(d => {
        const el = document.createElement('button');
        el.type = 'button';
        const sel = d.uid === selectedUid;
        el.style.cssText = 'transform:translate(-50%,-135%);pointer-events:auto;cursor:pointer;padding:2px 7px;'
          + `background:${sel ? '#8b261d' : 'rgba(18,12,7,0.88)'};border:1px solid ${sel ? '#f5dca0' : 'rgba(223,193,123,0.55)'};`
          + 'border-radius:3px;color:#fbf4e4;font-family:Cinzel,serif;font-size:9.5px;font-weight:600;white-space:nowrap;'
          + 'box-shadow:0 4px 12px rgba(0,0,0,0.65);';
        el.textContent = d.title.length > 26 ? d.title.slice(0, 25) + '\u2026' : d.title;
        el.onclick = ev => { ev.stopPropagation(); showPreviewCard(d); refreshLabels(); };
        return el;
      });

    const mat = globe.globeMaterial();
    if (mat) { mat.bumpScale = 11; mat.shininess = 7; }
    const ctrl = globe.controls();
    if (ctrl) {
      ctrl.enableDamping = true;
      ctrl.dampingFactor = 0.08;
      ctrl.minDistance = 108;
      ctrl.maxDistance = 420;
      ctrl.rotateSpeed = 0.65;
      ctrl.zoomSpeed = 0.85;
      let tmr = null;
      ctrl.addEventListener('change', () => {
        if (tmr) return;
        tmr = setTimeout(() => { tmr = null; refreshLabels(); }, 110);
      });
    }
    globe.pointOfView({ lat: 38, lng: -42, altitude: 1.85 }, 0);
    window.addEventListener('resize', () => {
      if (globe && vp) globe.width(vp.clientWidth || 760).height(vp.clientHeight || 540);
    });
    mounted = true;
    return host;
  }
  const prevRender = window.renderAtlasMap;
  const CONT_POV = {
    namerica: { lat: 46.5, lng: -74, altitude: 0.62 },
    samerica: { lat: -15, lng: -62, altitude: 1.05 },
    europe:   { lat: 47, lng: 13, altitude: 0.58 },
    africa:   { lat: 5, lng: 21, altitude: 1.05 },
    asia:     { lat: 31, lng: 82, altitude: 0.95 },
    oceania:  { lat: -16, lng: 146, altitude: 1.05 }
  };

  const origOpenCont = window.openAtlasContinent;
  window.openAtlasContinent = function (k) {
    if (!k) { window.switchToGlobeMode(); return; }
    is2DMode = false;
    const target = CONT_POV[k];
    if (globe && target) {
      globe.pointOfView(target, 850);
      setTimeout(refreshLabels, 880);
    } else if (origOpenCont) {
      origOpenCont(k);
    }
  };

  window.toggleRegional2DView = function () {
    is2DMode = !is2DMode;
    const btn = document.getElementById('toggleRegionalBtn');
    if (btn) btn.textContent = is2DMode ? 'Globe 3D' : 'Carte 2D';
    if (is2DMode && origOpenCont) origOpenCont('namerica');
    window.renderAtlasMap();
  };

  const origReset = window.switchToGlobeMode;
  window.switchToGlobeMode = window.resetGlobeOverview = function () {
    is2DMode = false;
    selectedUid = null;
    const card = document.getElementById('peGlobePreviewCard');
    if (card) card.style.display = 'none';
    const btn = document.getElementById('toggleRegionalBtn');
    if (btn) btn.textContent = 'Carte 2D';
    if (origReset) origReset();
    if (globe) {
      globe.pointOfView({ lat: 38, lng: -42, altitude: 1.85 }, 750);
      setTimeout(refreshLabels, 780);
    }
  };

  const origZoom = window.adjustAtlasZoom;
  window.adjustAtlasZoom = function (factor) {
    if (!is2DMode && globe) {
      const pov = globe.pointOfView();
      const nextAlt = Math.max(0.14, Math.min(2.6, (pov.altitude || 1.8) / factor));
      globe.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: nextAlt }, 360);
      setTimeout(refreshLabels, 380);
      return;
    }
    if (origZoom) origZoom(factor);
  };

  window.flyGlobeToPlace = function (placeId) {
    const it = allPts.find(x => x.placeId === placeId || x.uid === placeId);
    if (globe && it) {
      is2DMode = false;
      globe.pointOfView({ lat: it.lat, lng: it.lon, altitude: 0.48 }, 800);
      setTimeout(refreshLabels, 820);
    }
  };

  window.renderAtlasMap = function () { var gs=document.getElementById('globeSection');if(gs&&getComputedStyle(gs).display==='none')return;
    const host = initWebGLGlobe();
    const svgEl = document.getElementById('atlasSvg');
    if (!is2DMode && globe && host) {
      host.style.display = 'block';
      if (svgEl) svgEl.style.visibility = 'hidden';
      allPts = enrichItems();
      globe.pointsData(allPts);
      refreshLabels();
    } else {
      if (host) host.style.display = 'none';
      if (svgEl) svgEl.style.visibility = 'visible';
      if (typeof prevRender === 'function') prevRender();
    }
  };

  window.addEventListener('DOMContentLoaded', () => setTimeout(() => window.renderAtlasMap(), 140));
  setTimeout(() => window.renderAtlasMap(), 280);
})();
