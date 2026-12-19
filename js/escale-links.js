/* ==========================================================================
   PLACE & ERA ? LIENS SEO PAR SUJET (CLIC DROIT NATIF) & RETOUR SCROLL EXACT
   Transforme toutes les cartes du Repertoire en vrais liens <a href="escales/<slug>/">
   et restaure les filtres + position exacte de scroll lors d'un retour (Back).
   ========================================================================== */
(function () {
  var STATE_KEY = 'pe_catalog_return_state_v1';

  function getSlugUrl(key) {
    var map = window.PE_ESCALE_SLUGS || {};
    var s = map[key] || map[String(key || '').toUpperCase()];
    return s ? ('escales/' + s + '/') : null;
  }
  window.peGetEscaleUrl = getSlugUrl;

  window.peSaveCatalogReturnState = function () {
    try {
      var searchInp = document.querySelector('input[oninput*="handleDirectoryFilterSearch"]');
      var st = {
        ts: Date.now(),
        scrollY: window.scrollY || window.pageYOffset || 0,
        theme: (typeof activeTheme !== 'undefined') ? activeTheme : 'all',
        era: (typeof activeEra !== 'undefined') ? activeEra : 'all',
        scope: (typeof directoryScope !== 'undefined') ? directoryScope : 'all87',
        query: searchInp ? searchInp.value : ((typeof directorySearchQuery !== 'undefined') ? directorySearchQuery : '')
      };
      sessionStorage.setItem(STATE_KEY, JSON.stringify(st));
    } catch (e) {}
  };


  function findEpisodeForKey(key) {
    var eps = window.PE_LATEST_EPISODES || [];
    if (!eps.length || !key) return null;
    var kUp = String(key).toUpperCase();
    var kLow = String(key).toLowerCase();
    var slug = (window.PE_ESCALE_SLUGS || {})[key] || (window.PE_ESCALE_SLUGS || {})[kUp] || kLow;
    for (var i = 0; i < eps.length; i++) {
      if (String(eps[i].id || '').toUpperCase() === kUp || String(eps[i].slug || '').toLowerCase() === slug) return eps[i];
    }
    return null;
  }

  function decorateCardWithFilmBadge(card, key) {
    var ep = findEpisodeForKey(key);
    if (!ep) return;
    var isEn = (typeof lang !== 'undefined' && lang === 'en');
    var hero = card.querySelector('div.relative') || card.querySelector('a.relative');
    if (hero && !hero.querySelector('.pe-dir-film-pill')) {
      var pill = document.createElement('span');
      pill.className = 'pe-dir-film-pill absolute bottom-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#8b261d]/95 border border-[#f0d28a]/80 text-[#fbf4e4] text-[10px] font-engraved font-bold uppercase tracking-wider shadow-md';
      pill.textContent = '\u25b6 Film \u00b7 ' + (ep.dur || '01:45');
      hero.appendChild(pill);
    }
    var ctaLink = card.querySelector('div.border-t a');
    if (ctaLink) {
      ctaLink.textContent = isEn ? '\u25b6 Watch Film & Chronicle \u2192' : '\u25b6 Voir le film & la chronique \u2192';
    }
  }

  function upgradeDirectoryCardsToLinks() {
    var grid = document.getElementById('editorialDirectoryGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('article');
    cards.forEach(function (card) {
      if (card.dataset.seoLinked === '1') return;
      // Identifier le placeId ou le code S-XX de la carte
      var key = null;
      var els = card.querySelectorAll('[onclick]');
      for (var i = 0; i < els.length; i++) {
        var oc = els[i].getAttribute('onclick') || '';
        var m1 = oc.match(/openBanqueSubjectModal\(['"]([^'"]+)['"]\)/);
        var m2 = oc.match(/selectPlaceAndOpenManuscript\(['"]([^'"]+)['"]\)/);
        var m3 = oc.match(/focusStopOnGlobe\(['"]([^'"]+)['"]\)/);
        if (m1) { key = m1[1]; break; }
        if (m2) { key = m2[1]; break; }
        if (m3) { key = m3[1]; break; }
      }
      if (!key) return;
      var url = getSlugUrl(key);
      if (!url) return;
      card.dataset.seoLinked = '1';
      setTimeout(function () { decorateCardWithFilmBadge(card, key); }, 0);

      // Convertir chaque zone d'ouverture (image, titre, bouton action, sauf le bouton coeur) en vrai <a href="escales/<slug>/">
      setTimeout(function () { decorateCardWithFilmBadge(card, key); }, 10);
      els.forEach(function (el) {
        var oc = el.getAttribute('onclick') || '';
        if (oc.indexOf('toggleHeartVote') >= 0) return;
        if (oc.indexOf('openBanqueSubjectModal') < 0 && oc.indexOf('selectPlaceAndOpenManuscript') < 0) return;

        var a = document.createElement('a');
        a.href = url;
        a.className = (el.className || '') + ' block no-underline text-inherit';
        a.innerHTML = el.innerHTML;
        a.addEventListener('click', function () {
          window.peSaveCatalogReturnState();
          // Navigation native vers la vraie page URL du sujet (Back natif du navigateur !)
        });
        el.parentNode.replaceChild(a, el);
      });
    });
  }

  function hookDirectoryRenderer() {
    var curFn = window.renderEditorialDirectory;
    if (typeof curFn === 'function' && !curFn._peSeoHooked) {
      var wrapped = function () {
        var res = curFn.apply(this, arguments);
        upgradeDirectoryCardsToLinks();
        return res;
      };
      wrapped._peSeoHooked = true;
      window.renderEditorialDirectory = renderEditorialDirectory = wrapped;
    }
    upgradeDirectoryCardsToLinks();
  }

  function restoreReturnStateAndQueryParam() {
    // 1. Si l'utilisateur arrive depuis une page escale avec ?manuscrit=<placeId>
    try {
      var params = new URLSearchParams(window.location.search);
      var mId = params.get('manuscrit');
      if (mId && typeof selectPlace === 'function') {
        selectPlace(mId, true);
        var ms = document.getElementById('manuscriptSection');
        if (ms) setTimeout(function () { ms.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 160);
        return;
      }
    } catch (e) {}

    // 2. Si l'utilisateur revient avec le bouton Back depuis /escales/<slug>/
    try {
      var raw = sessionStorage.getItem(STATE_KEY);
      if (!raw) return;
      sessionStorage.removeItem(STATE_KEY);
      var st = JSON.parse(raw);
      if (!st || (Date.now() - (st.ts || 0)) > 30 * 60 * 1000) return;

      if (st.scope && typeof window.setDirectoryScope === 'function') window.setDirectoryScope(st.scope);
      if (st.theme && st.theme !== 'all' && typeof window.filterByTheme === 'function') window.filterByTheme(st.theme);
      if (st.query) {
        var inp = document.querySelector('input[oninput*="handleDirectoryFilterSearch"]');
        if (inp) inp.value = st.query;
        if (typeof window.handleDirectoryFilterSearch === 'function') window.handleDirectoryFilterSearch(st.query);
      }
      hookDirectoryRenderer();
      setTimeout(function () { window.scrollTo(0, st.scrollY || 0); }, 90);
      setTimeout(function () { window.scrollTo(0, st.scrollY || 0); }, 260);
    } catch (e) {}
  }

  // Mettre aussi a jour les compteurs "87 sujets" restants dans le placeholder HTML
  function syncDynamicSubjectCount() {
    if (typeof BANQUE_SUJETS === 'undefined') return;
    var n = BANQUE_SUJETS.length;
    var bAll = document.getElementById('scopeBtnAll87');
    if (bAll && bAll.textContent.indexOf('87') >= 0) {
      bAll.textContent = bAll.textContent.replace('87', String(n));
    }
    var inp = document.querySelector('input[oninput*="handleDirectoryFilterSearch"]');
    if (inp && inp.placeholder && inp.placeholder.indexOf('87') >= 0) {
      inp.placeholder = inp.placeholder.replace('87', String(n));
    }
  }

  window.addEventListener('pageshow', function () {
    setTimeout(function () {
      hookDirectoryRenderer();
      syncDynamicSubjectCount();
      restoreReturnStateAndQueryParam();
    }, 80);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(function () {
        hookDirectoryRenderer();
        syncDynamicSubjectCount();
        restoreReturnStateAndQueryParam();
      }, 180);
    });
  } else {
    setTimeout(function () {
      hookDirectoryRenderer();
      syncDynamicSubjectCount();
      restoreReturnStateAndQueryParam();
    }, 150);
  }
})();
