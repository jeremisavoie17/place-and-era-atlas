/* PLACE & ERA - CONTROLES UX (CARROUSEL DYNAMIQUE TOUS EPISODES + LIENS GOOGLE EARTH 3D EXACTS) */
(function () {
  var epPage = 0;
  var PAGE_SIZE = 4;
  var EARTH_BASE = 'https://earth.google.com/web/@';

  function injectUxStyles() {
    if (document.getElementById('pe-ux-v2-styles')) return;
    var st = document.createElement('style');
    st.id = 'pe-ux-v2-styles';
    st.textContent = [
      '.pe-ep-nav-bar{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 auto 18px auto;}',
      '.pe-ep-arrow{width:42px;height:42px;border-radius:9999px;border:1px solid rgba(223,193,123,.5);background:rgba(20,14,10,.92);color:#f7efe0;font-size:22px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s ease;box-shadow:0 4px 14px rgba(0,0,0,.45);}',
      '.pe-ep-arrow:hover{background:#8b261d;border-color:#f3d999;transform:scale(1.05);}',
      '.pe-ep-page-ind{font-family:Cinzel,Georgia,serif;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#dfc17b;min-width:116px;text-align:center;}',
      '#quizSection img,#interactiveQuizSection img{object-fit:cover;object-position:center 28%;}',
      ''
    ].join('\n');
    document.head.appendChild(st);
  }

  function findEpisodesGrid() {
    var mount = document.getElementById('peEpisodesMount');
    if (mount) {
      var g0 = mount.querySelector('div.grid');
      if (g0) return g0;
    }
    return document.getElementById('peLatestGrid') || document.getElementById('latestEpisodesGrid');
  }

  function applyCarouselPage() {
    var grid = findEpisodesGrid();
    var ind = document.getElementById('peLatestPageInd');
    if (!grid || !ind) return;
    var cards = Array.from(grid.children);
    var totalPages = Math.max(1, Math.ceil(cards.length / PAGE_SIZE));
    if (epPage >= totalPages) epPage = 0;
    if (epPage < 0) epPage = totalPages - 1;
    var start = epPage * PAGE_SIZE;
    cards.forEach(function (c, idx) {
      c.style.display = (idx >= start && idx < start + PAGE_SIZE) ? '' : 'none';
    });
    ind.textContent = (start + 1) + '\u2013' + Math.min(cards.length, start + PAGE_SIZE) + ' / ' + cards.length;
  }

  function setupEpisodesCarousel() {
    var totalKnown = Array.isArray(window.PE_LATEST_EPISODES) ? window.PE_LATEST_EPISODES.length : 0;
    var grid = findEpisodesGrid();
    if (!grid) return;

    var mount = document.getElementById('peEpisodesMount') || grid.parentElement;
    var toggleBtn = mount ? mount.querySelector('button[onclick*="peToggleAllEpisodes"]') : null;
    if (toggleBtn && grid.children.length < totalKnown && !window.__peExpandingEps) {
      window.__peExpandingEps = true;
      toggleBtn.click();
      window.__peExpandingEps = false;
      grid = findEpisodesGrid();
      toggleBtn = mount ? mount.querySelector('button[onclick*="peToggleAllEpisodes"]') : null;
    }
    if (toggleBtn && toggleBtn.parentElement) {
      toggleBtn.parentElement.style.display = 'none';
    }
    if (!grid) return;

    if (!document.getElementById('peLatestCarouselPrev')) {
      var bar = document.createElement('div');
      bar.className = 'pe-ep-nav-bar';
      var prev = document.createElement('button');
      prev.type = 'button'; prev.id = 'peLatestCarouselPrev'; prev.className = 'pe-ep-arrow';
      prev.setAttribute('aria-label', 'Episodes precedents'); prev.textContent = '\u2039';

      var ind = document.createElement('span');
      ind.id = 'peLatestPageInd'; ind.className = 'pe-ep-page-ind';

      var next = document.createElement('button');
      next.type = 'button'; next.id = 'peLatestCarouselNext'; next.className = 'pe-ep-arrow';
      next.setAttribute('aria-label', 'Episodes suivants'); next.textContent = '\u203a';

      bar.appendChild(prev); bar.appendChild(ind); bar.appendChild(next);
      grid.parentNode.insertBefore(bar, grid);

      prev.addEventListener('click', function () { epPage--; applyCarouselPage(); });
      next.addEventListener('click', function () { epPage++; applyCarouselPage(); });
    }
    applyCarouselPage();
  }

  function hookEpisodeRenderer() {
    if (typeof window.peRenderEpisodes === 'function' && !window.peRenderEpisodes.__peCarouselHooked) {
      var origRender = window.peRenderEpisodes;
      var wrappedRender = function () {
        var r = origRender.apply(this, arguments);
        if (!window.__peExpandingEps) setupEpisodesCarousel();
        return r;
      };
      wrappedRender.__peCarouselHooked = true;
      window.peRenderEpisodes = wrappedRender;
    }
  }

  function getPlaceCoords(pid) {
    var list = (typeof PLACES !== 'undefined' && Array.isArray(PLACES)) ? PLACES : (window.PLACES || []);
    var pl = list.find(function (x) { return x.id === pid; });
    if (!pl) return { lat: 41.9639, lon: 12.7962, title: pid || 'Villa d\u2019Este' };
    var lat = typeof pl.lat === 'number' ? pl.lat : 41.9639;
    var lon = typeof pl.lon === 'number' ? pl.lon : (typeof pl.lng === 'number' ? pl.lng : 12.7962);
    var title = (pl.fr && pl.fr.title) ? pl.fr.title : pid;
    return { lat: lat, lon: lon, title: title };
  }

  function wireGoogleEarthButtons() {
    var anchor = document.getElementById('backToGlobeBtn');
    if (anchor && anchor.parentNode && !document.getElementById('peGoogleEarthBtn')) {
      var btn = document.createElement('a');
      btn.id = 'peGoogleEarthBtn';
      btn.className = 'pe-earth-direct-btn';
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.textContent = '\ud83c\udf0d Google Earth 3D';
      anchor.parentNode.insertBefore(btn, anchor.nextSibling);
    }
    var watchBtn = document.getElementById('watchEpisodeBtn');
    if (watchBtn && watchBtn.parentNode && !document.getElementById('manuscriptEarthBtn')) {
      var eBtn = document.createElement('a');
      eBtn.id = 'manuscriptEarthBtn';
      eBtn.target = '_blank';
      eBtn.rel = 'noopener noreferrer';
      eBtn.className = 'shrink-0 px-2.5 py-1 rounded-xs border border-[#8b6b3e]/50 bg-[#23170e] text-[#f3d999] hover:bg-[#8b261d] hover:text-white font-engraved text-[10px] uppercase tracking-wider transition-colors no-underline';
      eBtn.textContent = 'Vue Earth 3D';
      watchBtn.parentNode.appendChild(eBtn);
    }

    function syncAllEarthLinks(forcedId) {
      var curId = forcedId || (typeof selectedPlaceId !== 'undefined' ? selectedPlaceId : (window.selectedPlaceId || 'villa-deste'));
      var c = getPlaceCoords(curId);
      var gBtn = document.getElementById('peGoogleEarthBtn');
      if (gBtn) {
        gBtn.href = EARTH_BASE + c.lat + ',' + c.lon + ',140a,1100d,35y,0h,45t,0r';
        gBtn.title = c.title + ' \u2014 Ouvrir dans Google Earth 3D';
      }
      var mBtn = document.getElementById('manuscriptEarthBtn');
      if (mBtn) {
        mBtn.href = EARTH_BASE + c.lat + ',' + c.lon + ',120a,950d,35y,0h,45t,0r';
        mBtn.title = c.title + ' \u2014 Ouvrir la vraie vue satellite 3D Google Earth';
      }
    }

    if (typeof window.selectPlace === 'function' && !window.selectPlace.__peEarthWrapped) {
      var origSel = window.selectPlace;
      var wrappedSel = function (id) {
        var r = origSel.apply(this, arguments);
        syncAllEarthLinks(id);
        return r;
      };
      wrappedSel.__peEarthWrapped = true;
      window.selectPlace = wrappedSel;
    }
    syncAllEarthLinks();
  }

  function boot() {
    injectUxStyles();
    hookEpisodeRenderer();
    setupEpisodesCarousel();
    wireGoogleEarthButtons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 500);
})();
