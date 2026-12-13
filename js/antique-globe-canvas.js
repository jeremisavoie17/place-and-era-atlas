/* PLACE & ERA - GLOBE D'ANTIQUAIRE HAUTE DEFINITION (CANVAS 2D RETINA) */
(function () {
  window.__peCustomAtlas = true;
  let rot = [28, -24, 0], zoom = 1.0, landGeo = null, loading = false;
  let grainCanvas = null, hoverItem = null, drag = null, rafId = null;

  function makeVellumGrain() {
    if (grainCanvas) return grainCanvas;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    const d = img.data;
    let seed = 1579;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const n = ((seed & 255) - 128) * 0.16;
      const fibre = ((i / 4) % 256) % 19 === 0 ? -7 : 0;
      d[i] = Math.max(0, Math.min(255, 224 + n + fibre));
      d[i + 1] = Math.max(0, Math.min(255, 196 + n + fibre));
      d[i + 2] = Math.max(0, Math.min(255, 148 + n + fibre));
      d[i + 3] = 34;
    }
    ctx.putImageData(img, 0, 0);
    grainCanvas = c;
    return c;
  }

  function ensureLand(cb) {
    if (landGeo) return;
    if (loading) return;
    loading = true;
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')
      .then(r => r.json())
      .then(t => {
        if (typeof topojson !== 'undefined' && t && t.objects && t.objects.land) {
          landGeo = topojson.feature(t, t.objects.land);
          if (cb) cb();
        }
      })
      .catch(() => {})
      .finally(() => { loading = false; });
  }

  function drawBrassMeridian(ctx, cx, cy, r) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.96, r * 0.68, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.filter = 'blur(12px)';
    ctx.fill();
    ctx.restore();

    const ringR = r + 11;
    const brass = ctx.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
    brass.addColorStop(0, '#f3d999');
    brass.addColorStop(0.28, '#b6893e');
    brass.addColorStop(0.55, '#634419');
    brass.addColorStop(0.82, '#cfa357');
    brass.addColorStop(1, '#3d280d');

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.lineWidth = 9;
    ctx.strokeStyle = brass;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, ringR - 4.5, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,238,195,0.45)';
    ctx.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 15 === 0;
      const r1 = ringR - 4;
      const r2 = ringR + (major ? 4 : 1.6);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.lineWidth = major ? 1.15 : 0.6;
      ctx.strokeStyle = major ? 'rgba(34,20,8,0.85)' : 'rgba(45,28,11,0.5)';
      ctx.stroke();
    }
    ctx.restore();
  }
  function collectVisibleStops() {
    const langKey = (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'fr';
    const raw = (typeof getFilteredPlaces === 'function') ? getFilteredPlaces() : (window.PLACES || []);
    return raw.map(p => ({
      id: p.id,
      lat: Number(p.lat),
      lon: Number(p.lon),
      title: (p[langKey] && p[langKey].title) ? p[langKey].title : (p.title || p.id),
      era: (p[langKey] && p[langKey].eraBadge) ? p[langKey].eraBadge : ''
    })).filter(p => !isNaN(p.lat) && !isNaN(p.lon));
  }

  function drawGlobeFrame(canvas) {
    if (!canvas || typeof d3 === 'undefined') return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width || 760));
    const h = Math.max(340, Math.round(rect.height || 520));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.49;
    const r = Math.min(w, h) * 0.375 * zoom;
    drawBrassMeridian(ctx, cx, cy, r);

    const proj = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(rot).clipAngle(90);
    const path = d3.geoPath(proj, ctx);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    const sea = ctx.createRadialGradient(cx - r * 0.34, cy - r * 0.34, r * 0.08, cx, cy, r * 1.05);
    sea.addColorStop(0, '#f3e3be');
    sea.addColorStop(0.52, '#d8bc88');
    sea.addColorStop(0.86, '#9f7b46');
    sea.addColorStop(1, '#4b3318');
    ctx.fillStyle = sea;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    const pat = ctx.createPattern(makeVellumGrain(), 'repeat');
    if (pat) { ctx.fillStyle = pat; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }

    ctx.beginPath();
    path(d3.geoGraticule().step([15, 15])());
    ctx.strokeStyle = 'rgba(66, 43, 19, 0.20)';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.beginPath();
    path({ type: 'LineString', coordinates: [[-180,0],[-90,0],[0,0],[90,0],[180,0]] });
    ctx.strokeStyle = 'rgba(139, 38, 29, 0.45)';
    ctx.lineWidth = 1.1;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    const geo = landGeo || (typeof worldCountriesGeo !== 'undefined' ? worldCountriesGeo : null);
    if (geo) {
      for (const [lw, al] of [[6.5, 0.07], [3.6, 0.12], [1.8, 0.18]]) {
        ctx.beginPath(); path(geo);
        ctx.strokeStyle = `rgba(74, 48, 22, ${al})`;
        ctx.lineWidth = lw; ctx.stroke();
      }
      const landGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx + r * 0.2, cy + r * 0.2, r * 1.1);
      landGrad.addColorStop(0, '#DFC492');
      landGrad.addColorStop(0.62, '#B9955B');
      landGrad.addColorStop(1, '#6E5027');
      ctx.beginPath(); path(geo);
      ctx.fillStyle = landGrad; ctx.fill();
      ctx.strokeStyle = '#3b2611'; ctx.lineWidth = 0.9; ctx.stroke();
      if (pat) { ctx.save(); ctx.clip(); ctx.fillStyle = pat; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); ctx.restore(); }
    }

    const shade = ctx.createRadialGradient(cx - r * 0.38, cy - r * 0.38, r * 0.18, cx + r * 0.12, cy + r * 0.14, r * 1.06);
    shade.addColorStop(0, 'rgba(255, 246, 218, 0.22)');
    shade.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(0.84, 'rgba(24, 14, 6, 0.38)');
    shade.addColorStop(1, 'rgba(10, 5, 2, 0.78)');
    ctx.fillStyle = shade;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();

    drawStopsAndCartouche(ctx, proj, cx, cy, r);
  }
  let screenPins = [];
  function drawStopsAndCartouche(ctx, proj, cx, cy, r) {
    screenPins = [];
    const stops = collectVisibleStops();
    const selId = (typeof selectedPlaceId !== 'undefined') ? selectedPlaceId : null;
    const centerLL = [-rot[0], -rot[1]];
    let activePin = null;

    stops.forEach(s => {
      const dist = d3.geoDistance([s.lon, s.lat], centerLL);
      if (dist > Math.PI * 0.485) return;
      const pt = proj([s.lon, s.lat]);
      if (!pt) return;
      const isHov = hoverItem && hoverItem.id === s.id;
      const isSel = selId && selId === s.id;
      const pin = { s, x: pt[0], y: pt[1], isHov, isSel };
      screenPins.push(pin);
      if (isHov) activePin = pin;
      else if (isSel && !activePin) activePin = pin;

      ctx.save();
      if (isHov || isSel) {
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 13, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(139, 38, 29, 0.34)'; ctx.fill();
      }
      ctx.beginPath(); ctx.arc(pt[0], pt[1] + 1.5, isHov || isSel ? 7.2 : 5.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();

      ctx.beginPath(); ctx.arc(pt[0], pt[1], isHov ? 7.4 : (isSel ? 6.8 : 4.8), 0, Math.PI * 2);
      ctx.fillStyle = (isHov || isSel) ? '#96291e' : '#2a1a0e';
      ctx.fill();
      ctx.lineWidth = 1.6; ctx.strokeStyle = '#f2d99b'; ctx.stroke();

      ctx.beginPath(); ctx.arc(pt[0] - 0.8, pt[1] - 0.8, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = '#fbe8b8'; ctx.fill();
      ctx.restore();
    });

    if (activePin) {
      const txt = activePin.s.title;
      ctx.save();
      ctx.font = '600 11.5px Cinzel, Georgia, serif';
      const tw = Math.ceil(ctx.measureText(txt).width) + 24;
      const th = 25;
      const bx = Math.max(12, Math.min(cx * 2 - tw - 12, activePin.x - tw / 2));
      const by = activePin.y - 34 < 12 ? activePin.y + 13 : activePin.y - 34;
      ctx.fillStyle = 'rgba(20, 13, 8, 0.94)';
      ctx.strokeStyle = '#dfc17b'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.roundRect(bx, by, tw, th, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fbf4e4'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(txt, bx + tw / 2, by + th / 2 + 0.5);
      ctx.restore();
    }
  }

  function mountCanvas() {
    const vp = document.getElementById('atlasViewport');
    if (!vp) return null;
    let cv = document.getElementById('peAntiqueGlobeCanvas');
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'peAntiqueGlobeCanvas';
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;z-index:2;';
      vp.insertBefore(cv, vp.firstChild);
      bindEvents(cv);
    }
    return cv;
  }

  function bindEvents(cv) {
    cv.addEventListener('pointerdown', ev => {
      drag = { x: ev.clientX, y: ev.clientY, r0: rot.slice(), moved: false };
      cv.style.cursor = 'grabbing';
    });
    window.addEventListener('pointermove', ev => {
      const rect = cv.getBoundingClientRect();
      if (drag) {
        const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
        if (Math.hypot(dx, dy) > 3) drag.moved = true;
        rot[0] = drag.r0[0] + dx * (0.34 / zoom);
        rot[1] = Math.max(-74, Math.min(74, drag.r0[1] - dy * (0.34 / zoom)));
        scheduleDraw();
        return;
      }
      if (cv.style.display === 'none') return;
      const mx = ev.clientX - rect.left, my = ev.clientY - rect.top;
      let hit = null, best = 14;
      for (const p of screenPins) {
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < best) { best = d; hit = p.s; }
      }
      if ((hit && hit.id) !== (hoverItem && hoverItem.id)) {
        hoverItem = hit;
        cv.style.cursor = hit ? 'pointer' : 'grab';
        const b = document.getElementById('mapActiveBadge');
        if (b && hit) b.textContent = hit.era ? `${hit.title} \u00b7 ${hit.era}` : hit.title;
        scheduleDraw();
      }
    });
    window.addEventListener('pointerup', () => {
      if (drag) { cv.style.cursor = hoverItem ? 'pointer' : 'grab'; setTimeout(() => { drag = null; }, 10); }
    });
    cv.addEventListener('click', () => {
      if (drag && drag.moved) return;
      if (hoverItem) {
        if (typeof window.openUnifiedSubject === 'function') window.openUnifiedSubject(hoverItem.id, true);
        else if (typeof selectPlaceAndOpenManuscript === 'function') selectPlaceAndOpenManuscript(hoverItem.id);
      }
    });
    cv.addEventListener('wheel', ev => {
      ev.preventDefault();
      zoom = Math.max(0.78, Math.min(2.6, zoom * (ev.deltaY < 0 ? 1.12 : 0.89)));
      scheduleDraw();
    }, { passive: false });
    window.addEventListener('resize', scheduleDraw);
  }

  function scheduleDraw() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => { rafId = null; window.renderAtlasMap(); });
  }

  const prevRender = window.renderAtlasMap;
  let is2DMode = false;
  const origOpenCont = window.openAtlasContinent;
  window.openAtlasContinent = function (k) { is2DMode = !!k; if (origOpenCont) origOpenCont(k); else scheduleDraw(); };
  const origReset = window.switchToGlobeMode;
  window.switchToGlobeMode = window.resetGlobeOverview = function () {
    is2DMode = false; zoom = 1.0; rot = [28, -24, 0];
    if (origReset) origReset(); else scheduleDraw();
  };
  const origZoom = window.adjustAtlasZoom;
  window.adjustAtlasZoom = function (f) {
    if (!is2DMode) { zoom = Math.max(0.78, Math.min(2.6, zoom * f)); scheduleDraw(); }
    else if (origZoom) origZoom(f);
  };
  window.flyGlobeToPlace = function (placeId) {
    const p = (window.PLACES || []).find(x => x.id === placeId);
    if (p) { is2DMode = false; rot = [-Number(p.lon), -Number(p.lat) * 0.85, 0]; scheduleDraw(); }
  };

  window.renderAtlasMap = function () {
    ensureLand(scheduleDraw);
    const cv = mountCanvas();
    const svgEl = document.getElementById('atlasSvg');
    if (!is2DMode) {
      if (cv) cv.style.display = 'block';
      if (svgEl) svgEl.style.visibility = 'hidden';
      drawGlobeFrame(cv);
    } else {
      if (cv) cv.style.display = 'none';
      if (svgEl) svgEl.style.visibility = 'visible';
      if (typeof prevRender === 'function') prevRender();
    }
  };

  setTimeout(() => window.renderAtlasMap(), 80);
})();
