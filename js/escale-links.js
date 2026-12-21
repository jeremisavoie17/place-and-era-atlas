/*PE_EL_OPTION_A_V12*/ ;(function(){
var KEY = "pe_catalog_return_state_v1";
var curTheme = "all", curQuery = "";
function isEn(){ return typeof lang !== "undefined" && lang === "en"; }
function esc(s){ return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

window.peGetEscaleUrl = function(c){
  var m = window.PE_ESCALE_SLUGS || {};
  var k = String(c || "").trim();
  var s = m[k] || m[k.toUpperCase()] || m[k.toLowerCase()];
  return s ? ("escales/" + s + "/") : null;
};

window.peSaveCatalogReturnState = function(code){
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ y: window.scrollY || window.pageYOffset || 0, theme: curTheme, q: curQuery, code: code || "", ts: Date.now() }));
  } catch(e){}
};

var SEALS = [
  { key:"all",           fr:"Tout l’Atlas",         en:"Full Atlas",        pos:"0%" },
  { key:"civilizations", fr:"Civilisations",        en:"Civilizations",     pos:"14.286%" },
  { key:"prowess",       fr:"Prouesses",            en:"Human Feats",       pos:"28.571%" },
  { key:"daily",         fr:"Vie & Métiers",        en:"Daily Life",        pos:"42.857%" },
  { key:"resources",     fr:"Routes & Ressources",  en:"Trade & Resources", pos:"57.143%" },
  { key:"forgotten",     fr:"Lieux Oubliés",        en:"Forgotten Places",  pos:"71.429%" },
  { key:"myths",         fr:"Mythes & Sanctuaires", en:"Myths & Sacred",    pos:"85.714%" },
  { key:"turning",       fr:"Grands Tournants",     en:"Turning Points",    pos:"100%" }
];

var THEME_NAMES = {
  civilizations: { fr:"Civilisations & Cités", en:"Civilizations & Cities" },
  prowess:       { fr:"Grandes Prouesses",     en:"Human Feats" },
  daily:         { fr:"Vie & Métiers",         en:"Daily Life & Crafts" },
  resources:     { fr:"Routes & Ressources",   en:"Trade & Resources" },
  forgotten:     { fr:"Lieux Oubliés",         en:"Forgotten Places" },
  myths:         { fr:"Mythes & Sanctuaires",  en:"Myths & Sanctuaries" },
  turning:       { fr:"Grands Tournants",      en:"Turning Points" }
};

function renderOptionASeals(){
  var cs = document.getElementById("collectionsSection");
  if (!cs) return;
  var en = isEn();
  var btns = SEALS.map(function(s){
    var on = (curTheme === s.key);
    var lbl = en ? s.en : s.fr;
    return '<button type="button" onclick="filterByTheme(\'' + s.key + '\')" class="pe-oa-seal ' + (on ? "active" : "") + '" title="' + esc(lbl) + '">'
      + '<span class="pe-oa-seal-medallion" style="background-position:' + s.pos + ' 50%"></span>'
      + '<span class="pe-oa-seal-title">' + esc(lbl) + '</span></button>';
  }).join("");
  cs.innerHTML = '<div class="pe-oa-seals-grid" id="sealCarouselTrack">' + btns + '</div>';
}

function renderOptionADirectory(){
  var grid = document.getElementById("editorialDirectoryGrid");
  if (!grid) return;
  var en = isEn();
  var kEl = document.getElementById("uiDirKicker"), tEl = document.getElementById("uiDirTitle"), dEl = document.getElementById("uiDirDesc"), sIn = document.getElementById("directorySearchInput");
  if (kEl) kEl.textContent = en ? "Complete Atlas · 120 Verified Chronicles" : "L’Atlas Complet · 120 Chroniques Vérifiées";
  if (tEl) tEl.textContent = en ? "Explore All Chronicles" : "Explorer Toutes les Escales";
  if (dEl) dEl.textContent = en ? "Select a theme below or search for a place, craft, or civilization." : "Choisissez un grand thème ci-dessous ou recherchez un lieu, un métier ou une civilisation.";
  if (sIn) sIn.placeholder = en ? "Search all 120 chronicles (place, era, people, craft…)" : "Rechercher parmi les 120 escales (lieu, époque, peuple, métier…)";

  var epMap = {};
  (window.PE_LATEST_EPISODES || []).forEach(function(ep){ var c = String(ep.id || ep.code || "").toUpperCase(); if (c) epMap[c] = ep; });
  var P = (typeof PLACES !== "undefined" && Array.isArray(PLACES)) ? PLACES : [];
  var q = String(curQuery || "").trim().toLowerCase();

  var items = P.map(function(p){
    var d = (en && p.en) ? p.en : p.fr;
    var code = String(p.subjectCode || p.code || p.id).toUpperCase();
    var ep = epMap[code];
    var yr = (typeof p.year === "number") ? p.year : (ep && ep.year != null ? ep.year : 1550);
    var yrTxt = yr < 0 ? (Math.abs(yr) + (en ? " BCE" : " av. J.-C.")) : String(yr);
    var th = THEME_NAMES[p.themeKey] || { fr: d.collection || "Chronique", en: d.collection || "Chronicle" };
    var thLbl = en ? th.en : th.fr;
    var shots = p.shots || [];
    var feat = shots.filter(function(x){ return x.featured && (x.r2Url || x.driveId); })[0] || shots[0] || null;
    var rawImg = feat ? (feat.r2Url || feat.driveId || "") : "";
    var imgUrl = (rawImg && typeof getDriveDirectUrl === "function") ? getDriveDirectUrl(rawImg, 920) : rawImg;
    return {
      placeId: p.id, code: code, year: yr, yearText: yrTxt, themeKey: p.themeKey, secondaryThemes: p.secondaryThemes || [], themeLabel: thLbl,
      title: d.title, location: d.location, summary: d.centralQuestion || d.sampleQuestion || d.narrative || "",
      imgUrl: imgUrl, dur: ep ? (ep.dur || "01:20") : ""
    };
  }).filter(function(c){
    if (curTheme !== "all" && c.themeKey !== curTheme && (c.secondaryThemes || []).indexOf(curTheme) === -1) return false;
    if (!q) return true;
    return (c.title + " " + c.location + " " + c.yearText + " " + c.themeLabel + " " + c.summary + " " + c.code).toLowerCase().indexOf(q) !== -1;
  });

  items.sort(function(a, b){ return (a.year - b.year) || String(a.code).localeCompare(String(b.code), "fr", { numeric: true }); });
  var cntEl = document.getElementById("banqueVisibleCount");
  if (cntEl) cntEl.textContent = items.length + (en ? " chronicles" : " escales");

  grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7";
  grid.innerHTML = items.map(function(c){
    var voted = (typeof isHeartVoted === "function") ? isHeartVoted(c.placeId) : false;
    var hearts = (typeof getHeartCount === "function") ? getHeartCount(c.placeId) : 42;
    var u = window.peGetEscaleUrl(c.code || c.placeId);
    var href = u ? (u + (en ? "?lang=en" : "")) : "#manuscriptSection";
    return '<article data-pe-code="' + esc(c.code) + '" class="pe-doc-card group flex flex-col rounded-xl overflow-hidden bg-[#120c08] border border-[#dfc17b]/24 hover:border-[#dfc17b]/75 shadow-xl hover:shadow-2xl transition-all duration-300">'
      + '<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#080503]">'
        + '<a href="' + esc(href) + '" onclick="peSaveCatalogReturnState(\'' + esc(c.code) + '\')" class="block w-full h-full">'
          + '<img src="' + esc(c.imgUrl) + '" alt="' + esc(c.title) + '" loading="lazy" class="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-500" />'
          + '<div class="absolute inset-0 bg-gradient-to-t from-[#120c08]/45 via-transparent to-black/15 pointer-events-none"></div>'
        + '</a>'
        + '<button type="button" onclick="event.preventDefault();event.stopPropagation();toggleHeartVote(\'' + esc(c.placeId) + '\')" class="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 backdrop-blur-md cursor-pointer transition-all ' + (voted ? "bg-[#2a1310]/92 text-[#f4c7a1] border border-[#e08b6d]/60" : "bg-[#0c0805]/82 text-[#e6d7bc] border border-[#dfc17b]/35 hover:border-[#dfc17b]/80") + '">'
          + '<span>' + (voted ? "♥" : "♡") + '</span><span>' + hearts + '</span></button>'
        + (c.dur ? '<span class="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#0c0805]/88 border border-[#dfc17b]/45 font-engraved text-[10px] font-bold tracking-wider text-[#f0d596]">▶ ' + esc(c.dur) + '</span>' : "")
      + '</div>'
      + '<a href="' + esc(href) + '" onclick="peSaveCatalogReturnState(\'' + esc(c.code) + '\')" class="flex-1 flex flex-col justify-between p-5 sm:p-6 no-underline">'
        + '<div>'
          + '<div class="font-engraved text-[10.5px] uppercase tracking-[0.15em] text-[#dfc17b] font-bold">' + esc(c.yearText) + " · " + esc(c.themeLabel) + '</div>'
          + '<h3 class="font-engraved text-[19px] font-bold text-[#fbf3e4] group-hover:text-[#f5da93] leading-snug mt-1.5 transition-colors">' + esc(c.title) + '</h3>'
          + '<p class="font-editorial italic text-[15px] text-[#c4af8d] mt-0.5">' + esc(c.location) + '</p>'
          + '<p class="font-editorial text-[16.8px] text-[#ebe0cc] leading-[1.48] mt-3 line-clamp-3">' + esc(c.summary) + '</p>'
        + '</div>'
        + '<div class="mt-4 pt-3 border-t border-[#dfc17b]/16 flex items-center justify-between font-engraved text-[10.5px] uppercase tracking-[0.14em] text-[#cbb793] group-hover:text-[#f3d999] transition-colors">'
          + '<span>' + (en ? "Explore Chronicle" : "Explorer l’escale") + '</span><span class="transition-transform group-hover:translate-x-1">→</span>'
        + '</div></a></article>';
  }).join("");
}

window.renderCollectionsCarousel = renderOptionASeals;
window.renderEditorialDirectory  = renderOptionADirectory;
window.filterByTheme = function(k){ curTheme = k || "all"; if (typeof activeThemeFilter !== "undefined") activeThemeFilter = curTheme; renderOptionASeals(); renderOptionADirectory(); };
window.handleDirectoryFilterSearch = function(v){ curQuery = String(v || ""); renderOptionADirectory(); };
var _oVote = window.toggleHeartVote;
window.toggleHeartVote = function(id){ if (_oVote) _oVote(id); renderOptionADirectory(); };
var _oLang = window.setLanguage;
window.setLanguage = function(l){ if (_oLang) _oLang(l); renderOptionASeals(); renderOptionADirectory(); };

function bootOptionA(){
  var raw = null; try { raw = sessionStorage.getItem(KEY); } catch(e){}
  var st = null;
  if (raw) {
    try { sessionStorage.removeItem(KEY); st = JSON.parse(raw); } catch(e){}
    if (st && (Date.now() - (st.ts || 0) <= 1800000)) {
      if (st.theme) curTheme = st.theme;
      if (st.q) { curQuery = st.q; var si = document.getElementById("directorySearchInput"); if (si) si.value = st.q; }
    }
  }
  renderOptionASeals();
  renderOptionADirectory();
  if (st && typeof st.y === "number" && st.y > 0) {
    [50, 180, 380].forEach(function(ms){ setTimeout(function(){ window.scrollTo(0, st.y); }, ms); });
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(bootOptionA, 120); }); else setTimeout(bootOptionA, 120);
setTimeout(bootOptionA, 450);
})();
