/* PLACE & ERA - CONTROLES UX V34 (3 RAILS THEMATIQUES + ESCALE SURPRISE + EARTH 3D) */
;(function () {
  var EARTH_BASE = 'https://earth.google.com/web/@';

  function byId(i) { return document.getElementById(i); }
  function isEn() { return typeof lang !== 'undefined' && lang === 'en'; }
  function fmtYr(y, e) { return y < 0 ? (Math.abs(y) + (e ? ' BCE' : ' av. J.-C.')) : String(y); }
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  function injectUxStyles() {
    if (byId('pe-ux-v34-styles')) return;
    var st = document.createElement('style');
    st.id = 'pe-ux-v34-styles';
    st.textContent =
      '.pe-ep-nav-bar{display:flex;align-items:center;justify-content:center;gap:12px}' +
      '.pe-ep-arrow{width:36px;height:36px;border-radius:9999px;border:1px solid rgba(223,193,123,.52);background:rgba(18,12,8,.92);color:#f7efe0;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s}' +
      '.pe-ep-arrow:hover{background:#8b261d;border-color:#f3d999;transform:scale(1.06)}' +
      '.pe-ep-page-ind{font-family:Cinzel,Georgia,serif;font-size:10.5px;letter-spacing:.16em;color:#dfc17b;text-transform:uppercase;min-width:94px;text-align:center}' +
      '#quizSection img,#interactiveQuizSection .pe-qvis img{object-fit:cover;object-position:center 46%}';
    document.head.appendChild(st);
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
    var watchBtn = byId('watchEpisodeBtn');
    if (watchBtn && watchBtn.parentNode && !byId('manuscriptEarthBtn')) {
      var eBtn = document.createElement('a');
      eBtn.id = 'manuscriptEarthBtn';
      eBtn.target = '_blank';
      eBtn.rel = 'noopener noreferrer';
      eBtn.className = 'shrink-0 px-2.5 py-1 rounded-xs border border-[#8b6b3e]/50 bg-[#23170e] text-[#f3d999] hover:bg-[#8b261d] hover:text-white font-engraved text-[10px] font-bold uppercase tracking-wider transition-colors';
      eBtn.textContent = 'Vue Earth 3D';
      watchBtn.parentNode.appendChild(eBtn);
    }

    function syncAllEarthLinks(forcedId) {
      var curId = forcedId || (typeof selectedPlaceId !== 'undefined' ? selectedPlaceId : (window.selectedPlaceId || 'villa-deste'));
      var c = getPlaceCoords(curId);
      var mBtn = byId('manuscriptEarthBtn');
      if (mBtn) {
        mBtn.href = EARTH_BASE + c.lat + ',' + c.lon + ',120a,950d,35y,0h,45t,0r';
        mBtn.title = c.title + ' \u2014 Ouvrir la vue satellite 3D Google Earth';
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

  // --- MOTEUR DES 3 RAILS VIDEO 9:16 (ACADIE & CANADA / INVENTIONS / LIEUX OUBLIES) ---
  var pages = { canada: 0, inventions: 0, forgotten: 0 };
  var PS = 4, MS = 'media/sujets/', lastSurpriseId = null;

  var rCan1 = /acadie|acadien|nouveau-brunswick|miramichi|wolastoq|chignectou|beaus[\u00e9e]jour|esp[\u00e9e]rance|grand-pr|sainte-croix|port-royal|memramcook|caraquet|shippagan|kouchibouguac|saint-jean|miscouche|port-la-joye|malp[\u00e8e]que/i;
  var rCan2 = /louisbourg|halifax|chibouktou|nouvelle-[\u00e9e]cosse|charlottetown|prince-[\u00e9e]douard|northumberland|labrador|red-bay|terre-neuve|plaisance|meadows/i;
  var rCan3 = /qu[\u00e9e]bec|montr[\u00e9e]al|gasp[\u00e9e]|grosse-[\u00eei]le|saint-maurice|sept-[\u00eei]les|schefferville|manic-5|bas-canada|haut-canada|wendake|canada|ontario|ottawa|niagara|rideau|buxton|grand portage|alberta|saskatchewan|prairies|poussi[\u00e8e]re noire|[\u00e9e]l[\u00e9e]vateurs [\u00e0a] grain|batoche|plaine du nord|colombie-britannique|kicking horse|cathedral grove|chemainus|haida|sgang gwaay|yukon|chilkoot|dawson|port radium|d[\u00e9e]line|territoires du nord|nunavut|igloolik|baie de la terreur|franklin/i;

  var INV_CODES  = ['S-102','S-18','S-85','S-111','EP-01','EP-02','S-104','S-113','S-112','S-110','S-57','S-63','S-62','S-71','S-67','S-65','S-66','S-42','S-27','S-37','S-38','S-17','S-34','S-84'];
  var LOST_CODES = ['S-01','S-02','S-15','S-10','S-03','S-04','S-05','S-13','S-14','S-11','S-07','S-20','S-06','S-09','S-08','S-83','S-78','S-75','S-79','S-81','S-76','S-74','S-77','S-73'];

  var invFallbackRe  = /invent|m[\u00e9e]can|horlog|automate|imprim|gutenberg|aqueduc|qanat|moulin|pont|[\u00e9e]gout|bazalgette|kl[\u00e9e]rot|cun[\u00e9e]iforme|irrigation|chinampa|chauffage|[\u00e9e]clairage|hypocauste/i;
  var lostFallbackRe = /abandon|fant[\u00f4o]me|oubli|englouti|ruine|souterrain|craco|hashima|pripiat|kolmanskop|centralia|tyneham|t[\u00e9e]vennec|\bani\b|nan madol|cahokia|derinkuyu|skara brae|pomp[\u00e9e]i/i;

  function peEpHref(ep, e) {
    var m = window.PE_ESCALE_SLUGS || {}, cu = String((ep && (ep.code || ep.id)) || '').toUpperCase();
    var s = (ep && m[ep.placeId]) || m[cu] || (ep && m[ep.slug]) || (ep && ep.slug) || '';
    return s ? ('escales/' + s + '/' + (e ? '?lang=en' : '')) : '#manuscriptSection';
  }
  function peGoEp(idx) { var E = window.PE_LATEST_EPISODES || []; if (E[idx]) location.href = peEpHref(E[idx], isEn()); }
  window.peOpenEpisode = peGoEp;
  window.peBuildEpisodeCardHtml = function (ep, idx, e) {
    var t = (e && ep.titleEn) ? ep.titleEn : ep.titleFr, b = (e && ep.badgeEn) ? ep.badgeEn : ep.badgeFr;
    var p = (e && ep.placeEn) ? ep.placeEn : ep.placeFr, d = (e && ep.descEn) ? ep.descEn : ep.descFr;
    var c1 = 'px-2.5 py-1 rounded bg-[#140d08]/90 border border-[#dfc17b]/45 font-engraved ' +
      'text-[10px] uppercase tracking-widest text-[#f6e0b3] truncate max-w-[88%]';
    return '<a href="' + esc(peEpHref(ep, e)) + '" class="pe-vcard group block no-underline cursor-pointer">'
      + '<img src="' + MS + ep.poster + '" alt="' + esc(t) + '" loading="lazy" decoding="async" class="pe-vmedia group-hover:scale-[1.04] transition-transform duration-500" loading="lazy" />'
      + '<div class="pe-vshade"></div><div class="absolute top-3.5 left-3.5 right-3.5 flex items-center z-10">'
      + '<span class="' + c1 + '">' + esc(b) + '</span></div>'
      + '<div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-1.5 z-10">'
      + '<div class="font-engraved text-[10.5px] uppercase tracking-[0.16em] text-[#dfc17b] font-bold truncate">'
      + esc(p) + ' \u00b7 ' + fmtYr(ep.year || 1550, e) + '</div>'
      + '<h3 class="font-editorial text-lg sm:text-xl font-bold text-[#fffaf0] group-hover:text-[#f5da93] leading-snug line-clamp-2">'
      + esc(t) + '</h3><p class="text-xs text-[#e8dac2] line-clamp-2">' + esc(d) + '</p></div></a>';
  };
  function buildAllRailsData() {
    var E = Array.isArray(window.PE_LATEST_EPISODES) ? window.PE_LATEST_EPISODES : [];
    var used = {};
    var can = [], inv = [], lost = [];

    E.forEach(function (ep, i) {
      var h = [ep.slug, ep.badgeFr, ep.placeFr, ep.titleFr].join(' ');
      var tr = rCan1.test(h) ? 1 : (rCan2.test(h) ? 2 : (rCan3.test(h) ? 3 : 0));
      if (tr) { can.push({ ep: ep, idx: i, tr: tr }); used[i] = 1; }
    });
    can.sort(function (a, b) { return a.tr - b.tr || a.idx - b.idx; });

    var byCode = {};
    E.forEach(function (ep, i) { byCode[String(ep.id || ep.code || '').toUpperCase()] = i; });

    INV_CODES.forEach(function (code) {
      var i = byCode[code];
      if (i !== undefined && !used[i]) { inv.push({ ep: E[i], idx: i }); used[i] = 1; }
    });
    E.forEach(function (ep, i) {
      if (!used[i] && inv.length < 24 && invFallbackRe.test([ep.titleFr, ep.descFr, ep.badgeFr].join(' '))) {
        inv.push({ ep: ep, idx: i }); used[i] = 1;
      }
    });

    LOST_CODES.forEach(function (code) {
      var i = byCode[code];
      if (i !== undefined && !used[i]) { lost.push({ ep: E[i], idx: i }); used[i] = 1; }
    });
    E.forEach(function (ep, i) {
      if (!used[i] && lost.length < 24 && lostFallbackRe.test([ep.titleFr, ep.descFr, ep.badgeFr].join(' '))) {
        lost.push({ ep: ep, idx: i }); used[i] = 1;
      }
    });

    return { canada: can, inventions: inv, forgotten: lost, totalEps: E.length };
  }

  function renderSingleRail(key, list, mountId, navSlotId) {
    var m = byId(mountId), nav = byId(navSlotId);
    if (!m || !list.length) return;
    var e = isEn();
    var tp = Math.max(1, Math.ceil(list.length / PS));
    if (pages[key] >= tp) pages[key] = 0;
    if (pages[key] < 0) pages[key] = tp - 1;
    var st = pages[key] * PS, sl = list.slice(st, st + PS);
    var ind = (st + 1) + '\u2013' + Math.min(list.length, st + PS) + ' / ' + list.length;

    var navHtml = '<div class="pe-rail-inline-nav flex items-center gap-2.5">'
      + '<button type="button" onclick="peStepRail(\'' + key + '\',-1)" class="pe-ep-arrow" aria-label="Precedent">\u2039</button>'
      + '<span class="pe-ep-page-ind">' + ind + '</span>'
      + '<button type="button" onclick="peStepRail(\'' + key + '\',1)" class="pe-ep-arrow" aria-label="Suivant">\u203a</button>'
      + '</div>';

    var gridHtml = '<div class="pe-rail-cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">'
      + sl.map(function (x) { return window.peBuildEpisodeCardHtml(x.ep, x.idx, e); }).join('')
      + '</div>';

    if (nav) {
      nav.innerHTML = navHtml;
      m.innerHTML = gridHtml;
    } else {
      m.innerHTML = '<div class="pe-ep-nav-bar mb-4">' + navHtml + '</div>' + gridHtml;
    }
  }

  window.peStepRail = function (key, d) {
    pages[key] = (pages[key] || 0) + d;
    window.peRenderAllThematicRails();
  };
  window.peStepCanadaPage = function (d) { window.peStepRail('canada', d); };

  window.peRenderAllThematicRails = function () {
    injectUxStyles();
    var e = isEn();
    var labels = {
      uiNavCollectionsText: e ? 'Collections' : 'Collections',
      uiNavSurpriseText:    e ? 'Surprise Stop' : 'Escale Surprise',
      uiMsSurpriseBtnText:  e ? 'Draw a Random Chronicle (9500 BCE \u2013 1986)' : 'Tirer une escale au hasard (9500 av. J.-C. \u2013 1986)',
      uiCanTitle:           e ? 'Acadia, New Brunswick & Canada' : 'Acadie, Nouveau-Brunswick & Canada',
      uiCanDesc:            e ? 'From Fundy aboiteaux and N.B. rivers to northern shipyards, forges, and camps.' : 'Des aboiteaux de Fundy et rivi\u00e8res du N.-B. aux chantiers, forges et campements du Nord.',
      uiInvTitle:           e ? 'Inventions & Human Ingenuity' : 'Inventions & G\u00e9nie Humain',
      uiInvDesc:            e ? 'Ancient mechanisms, printing press, hydraulics, automata, and technical breakthroughs.' : 'M\u00e9canismes antiques, imprimerie, hydraulique, automates et grandes perc\u00e9es techniques.',
      uiLostTitle:          e ? 'Forgotten Places & Abandoned Cities' : 'Lieux Oubli\u00e9s & Cit\u00e9s Abandonn\u00e9es',
      uiLostDesc:           e ? 'Ghost towns, sunken cities, underground refuges, and vanished worlds.' : 'Villages fant\u00f4mes, cit\u00e9s englouties, refuges souterrains et mondes effac\u00e9s.',
      uiFooterTag:          e ? 'One place \u00b7 One era \u00b7 One verified trace' : 'Un lieu \u00b7 Une \u00e9poque \u00b7 Une trace v\u00e9rifi\u00e9e'
    };
    Object.keys(labels).forEach(function (k) { var el = byId(k); if (el) el.textContent = labels[k]; });

    var data = buildAllRailsData();
    if (!data.totalEps) return false;
    renderSingleRail('canada', data.canada, 'peCanadaEpisodesMount', 'peCanadaNavSlot');
    renderSingleRail('inventions', data.inventions, 'peInventionsEpisodesMount', 'peInventionsNavSlot');
    renderSingleRail('forgotten', data.forgotten, 'peForgottenEpisodesMount', 'peForgottenNavSlot');
    return true;
  };
  window.peRenderCanadaEpisodes = window.peRenderAllThematicRails;

  window.peOpenInManuscript = function (epIdx) {
    var E = Array.isArray(window.PE_LATEST_EPISODES) ? window.PE_LATEST_EPISODES : [];
    var ep = E[epIdx];
    if (!ep) return;
    if (typeof window.peCloseEpisode === 'function') window.peCloseEpisode();
    var cu = String(ep.code || ep.id || '').toUpperCase();
    var B = (typeof BANQUE_SUJETS !== 'undefined' && Array.isArray(BANQUE_SUJETS)) ? BANQUE_SUJETS : [];
    var bq = B.find(function (s) { return String(s.code || '').toUpperCase() === cu; });
    var P = (typeof PLACES !== 'undefined' && Array.isArray(PLACES)) ? PLACES : (window.PLACES || []);
    var pl = P.find(function (p) {
      return p.id === ep.placeId
        || String(p.subjectCode || p.code || '').toUpperCase() === cu
        || p.id === ep.slug
        || (bq && p.id === bq.linkedPlaceId);
    });
    if (pl && typeof window.selectPlace === 'function') {
      window.selectPlace(pl.id, true);
      if (typeof window.switchDossierTab === 'function') window.switchDossierTab('story');
    }
    var ms = byId('manuscriptSection');
    if (ms) ms.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.peSurpriseChronicle = function (inBook) {
    if (!inBook) {
      var m = window.PE_ESCALE_SLUGS || {}, slugs = [];
      Object.keys(m).forEach(function (k) { if (m[k] && slugs.indexOf(m[k]) < 0) slugs.push(m[k]); });
      if (slugs.length) {
        var poolS = slugs.filter(function (s) { return s !== lastSurpriseId; }), arr = poolS.length ? poolS : slugs;
        var pickS = arr[Math.floor(Math.random() * arr.length)]; lastSurpriseId = pickS;
        window.location.href = 'escales/' + pickS + '/' + (isEn() ? '?lang=en' : ''); return;
      }
    }
    var P = (typeof PLACES !== 'undefined' && Array.isArray(PLACES)) ? PLACES : (window.PLACES || []);
    if (!P.length) return;
    var cur = (typeof selectedPlaceId !== 'undefined') ? selectedPlaceId : window.selectedPlaceId;
    var pool = P.filter(function (p) { return p.id !== cur && p.id !== lastSurpriseId; });
    if (!pool.length) pool = P;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    lastSurpriseId = pick.id;

    var crown = byId('pePascalineSurpriseCrown');
    if (crown) {
      crown.classList.remove('is-spinning');
      void crown.offsetWidth;
      crown.classList.add('is-spinning');
      setTimeout(function () { crown.classList.remove('is-spinning'); }, 680);
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        var ctx = window.__peCrownAc || (window.__peCrownAc = new AC());
        if (ctx.state === 'suspended') ctx.resume().catch(function(){});
        [0, 55, 115, 185].forEach(function (ms, k) {
          setTimeout(function () {
            try {
              var t0 = ctx.currentTime, osc = ctx.createOscillator(), gn = ctx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(175 + k * 28, t0);
              osc.frequency.exponentialRampToValueAtTime(58, t0 + 0.045);
              gn.gain.setValueAtTime(0.14, t0);
              gn.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
              osc.connect(gn); gn.connect(ctx.destination);
              osc.start(t0); osc.stop(t0 + 0.055);
            } catch (e) {}
          }, ms);
        });
      }
    } catch (e) {}
    var pasc = byId('pascalinePlateWrap');
    if (pasc) {
      pasc.style.transition = 'transform 0.42s cubic-bezier(0.22,1,0.36,1), filter 0.42s ease';
      pasc.style.transform = 'scale(1.035)';
      pasc.style.filter = 'brightness(1.22) drop-shadow(0 0 14px rgba(223,193,123,0.48))';
      setTimeout(function () { pasc.style.transform = ''; pasc.style.filter = ''; }, 480);
    }

    if (typeof window.selectPlace === 'function') window.selectPlace(pick.id, true);
    if (typeof window.switchDossierTab === 'function') window.switchDossierTab('story');

    var ms = byId('manuscriptSection');
    if (ms) ms.scrollIntoView({ behavior: 'smooth', block: 'start' });

    var e = isEn();
    var pData = (e && pick.en) ? pick.en : (pick.fr || {});
    var yrTxt = (typeof pick.year === 'number') ? fmtYr(pick.year, e) : '';
    var toast = byId('globalToast'), toastTxt = byId('globalToastText');
    if (toast && toastTxt) {
      toastTxt.textContent = '\u2726 ' + (e ? 'Surprise Stop: ' : 'Escale Surprise : ') + (pData.title || pick.id) + (yrTxt ? ' (' + yrTxt + ')' : '');
      toast.classList.remove('hidden');
      clearTimeout(window.__peToastT);
      window.__peToastT = setTimeout(function () { toast.classList.add('hidden'); }, 3600);
    }
  };

  function bootAll() { window.peOpenEpisode = peGoEp;
    injectUxStyles();
    wireGoogleEarthButtons();
    var ok = window.peRenderAllThematicRails();
    if (!ok) {
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        if (window.peRenderAllThematicRails() || tries > 25) clearInterval(iv);
      }, 150);
    }
  }

  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('#langBtnFr,#langBtnEn,[onclick*="setLanguage"]')) {
      setTimeout(window.peRenderAllThematicRails, 65);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAll);
  else bootAll();
  window.addEventListener('load', bootAll);
})();

window.peFilterColophon = function (q) {
  var term = String(q || '').toLowerCase().trim();
  document.querySelectorAll('#peFooterAtlasDrawer .pe-colophon-item').forEach(function (el) {
    var hay = (el.getAttribute('data-search') || el.textContent || '').toLowerCase();
    el.style.display = (!term || hay.indexOf(term) !== -1) ? '' : 'none';
  });
};
