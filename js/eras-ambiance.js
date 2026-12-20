/*PE_ERAS_VCARDS_V18*/
window.PE_CUSTOM_ERAS_AMBIANCE = true;
;(function(){
var R2_EP = "https://pub-42029c87415541e0b48a89ccfd2fa475.r2.dev/episodes/";
var ERA_PORTALS = [
  {
    id: "prehistory",
    slug: "prehistoire-age-du-bronze",
    yMin: -99999, yMax: -1000,
    rangeFr: "9500 – 1000 av. J.-C.",
    rangeEn: "9500 – 1000 BCE",
    titleFr: "Préhistoire & Âge du Bronze",
    titleEn: "Prehistory & Bronze Age",
    placeFr: "Göbekli Tepe · Skara Brae · Gizeh",
    placeEn: "Göbekli Tepe · Skara Brae · Giza",
    descFr: "Sanctuaires mégalithiques, foyers néolithiques de pierre et premières cités d’argile et de bronze.",
    descEn: "Megalithic sanctuaries, sunken stone hearths, and the first planned cities of clay and bronze.",
    img: "media/sujets/S-14/S14-09-interieur-habitation-neolithique-revele.jpg",
    previewEp: "skara-brae"
  },
  {
    id: "antiquity",
    slug: "antiquite-classique",
    yMin: -999, yMax: 499,
    rangeFr: "1000 av. J.-C. – 499",
    rangeEn: "1000 BCE – 499 CE",
    titleFr: "Antiquité Classique",
    titleEn: "Classical Antiquity",
    placeFr: "Athènes · Delphes · Rome · Pétra",
    placeEn: "Athens · Delphi · Rome · Petra",
    descFr: "Cités civiques, aqueducs romains, sanctuaires grecs, caravanes du désert et géoglyphes andins.",
    descEn: "Civic architecture, Roman aqueducts, Greek sanctuaries, desert caravans, and Andean geoglyphs.",
    img: "media/sujets/S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg",
    previewEp: "oracle-delphes"
  },
  {
    id: "medieval",
    slug: "mondes-medievaux",
    yMin: 500, yMax: 1449,
    rangeFr: "500 – 1449",
    rangeEn: "500 – 1449 CE",
    titleFr: "Mondes Médiévaux",
    titleEn: "Medieval Worlds",
    placeFr: "Ani · L’Anse aux Meadows · Angkor",
    placeEn: "Ani · L'Anse aux Meadows · Angkor",
    descFr: "Voûtes gothiques, automates d’Al-Jazari, puits à degrés, cités lacustres et forge nordique à Terre-Neuve.",
    descEn: "Gothic vaults, Al-Jazari's automata, Indian stepwells, basalt islets, and Norse bog-iron smelting.",
    img: "media/sujets/S-03/S03-06-cite-ani-s-etale-son-plateau.jpg",
    previewEp: "ani"
  },
  {
    id: "early-modern",
    slug: "temps-modernes",
    yMin: 1450, yMax: 1799,
    rangeFr: "1450 – 1799",
    rangeEn: "1450 – 1799 CE",
    titleFr: "Temps Modernes",
    titleEn: "Early Modern Era",
    placeFr: "Acadie · Baie des Chaleurs · Tivoli",
    placeEn: "Acadia · Chaleur Bay · Tivoli",
    descFr: "Imprimerie, rencontres de la Baie des Chaleurs, aboiteaux acadiens, traités wampum et jardins hydrauliques.",
    descEn: "Movable type, Chaleur Bay encounters, Acadian dikes, Wampum treaties, and Renaissance water gardens.",
    img: "media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg",
    previewEp: "villa-deste"
  },
  {
    id: "industrial",
    slug: "ere-industrielle-xxe",
    yMin: 1800, yMax: 9999,
    rangeFr: "1800 – présent",
    rangeEn: "1800 – present",
    titleFr: "Ère Industrielle & XXe",
    titleEn: "Industrial Era & 20th c.",
    placeFr: "Nouveau-Brunswick · Memramcook · Londres",
    placeEn: "New Brunswick · Memramcook · London",
    descFr: "Grands voiliers du N.-B., rail transcontinental, Memramcook 1881, génie urbain et cités oubliées.",
    descEn: "New Brunswick tall ships, steam railways, Memramcook 1881, urban engineering, and 20th-c. ghost towns.",
    img: "media/sujets/S-105/S105-08-grand-trois-mats-carre-bois-nouveau.jpg",
    previewEp: "grands-chantiers-navals"
  }
];

function isEn(){ return typeof lang !== "undefined" && lang === "en"; }
function esc(s){ return String(s || "").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"); }

function countStopsAndFilms(er){
  var P = (typeof PLACES !== "undefined" && Array.isArray(PLACES)) ? PLACES : [];
  var E = Array.isArray(window.PE_LATEST_EPISODES) ? window.PE_LATEST_EPISODES : [];
  var stops = P.filter(function(p){ var y = (typeof p.year === "number") ? p.year : 1550; return y >= er.yMin && y <= er.yMax; }).length;
  var films = E.filter(function(e){ var y = (typeof e.year === "number") ? e.year : 1550; return y >= er.yMin && y <= er.yMax; }).length;
  return { stops: stops, films: films };
}

window.peEraPreviewPlay = function(card){
  var v = card && card.querySelector ? card.querySelector("video") : null;
  if (!v) return;
  if (!v.src && v.getAttribute("data-src")) v.src = v.getAttribute("data-src");
  v.play().then(function(){ v.style.opacity = "1"; }).catch(function(){});
};

window.peEraPreviewStop = function(card){
  var v = card && card.querySelector ? card.querySelector("video") : null;
  if (!v) return;
  v.style.opacity = "0";
  try { v.pause(); } catch(e){}
};

function renderErasPortals(){
  var en = isEn();
  var kEl = document.getElementById("uiErasKicker"), tEl = document.getElementById("uiErasLabel"), dEl = document.getElementById("uiErasDesc");
  if (kEl) kEl.textContent = en ? "Chronological Cinematheque · 5 Historical Worlds" : "Cinémathèque Chronologique · 5 Grandes Époques";
  if (tEl) tEl.textContent = en ? "Browse the Eras" : "Traverser les Époques";
  if (dEl) dEl.textContent = en
    ? "Select an era to open its dedicated page: HD reconstructions, 6 daily-life pillars, and vertical documentary films."
    : "Choisissez une époque pour ouvrir sa page dédiée : photos thématiques HD, vie quotidienne et carrousel de films.";

  var oldD = document.getElementById("codexTraverserSpread") || document.getElementById("eraDetailDrawer") || document.getElementById("peEraDetailMount");
  if (oldD) oldD.remove();

  var grid = document.getElementById("eraPillsBar") || document.getElementById("erasGrid");
  if (!grid) return;
  grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6";

  var c1 = "px-2.5 py-1 rounded bg-[#140d08]/90 border border-[#dfc17b]/45 font-engraved text-[10px] uppercase tracking-widest text-[#f6e0b3] truncate max-w-[72%]";
  var c2 = "px-2 py-0.5 rounded bg-[#140d08]/85 border border-[#dfc17b]/40 font-engraved text-[10px] font-bold text-[#dfc17b] shrink-0";
  var c3 = "w-14 h-14 rounded-full bg-[#140d08]/80 border-2 border-[#dfc17b] flex items-center justify-center text-[#fbf4e4] text-xl shadow-xl group-hover:scale-110 group-hover:bg-[#8b261d] transition-all";

  grid.innerHTML = ERA_PORTALS.map(function(er){
    var c = countStopsAndFilms(er);
    var t = en ? er.titleEn : er.titleFr;
    var r = en ? er.rangeEn : er.rangeFr;
    var p = en ? er.placeEn : er.placeFr;
    var d = en ? er.descEn : er.descFr;
    var href = "epoques/" + er.slug + "/" + (en ? "?lang=en" : "");
    var filmBadge = (c.films || 16) + (en ? " FILMS" : " FILMS");
    var subKicker = (c.stops ? (c.stops + (en ? " STOPS · " : " ESCALES · ")) : "") + p;
    var vidSrc = R2_EP + er.previewEp + "/film-fr.mp4";

    return '<a href="' + href + '" target="_blank" rel="noopener" onmouseenter="peEraPreviewPlay(this)" onmouseleave="peEraPreviewStop(this)" class="pe-vcard group block no-underline">'
      + '<img src="' + er.img + '" alt="' + esc(t) + '" class="pe-vmedia" loading="lazy" />'
      + '<video data-src="' + vidSrc + '" muted loop playsinline preload="none" class="pe-vmedia pointer-events-none" style="opacity:0;transition:opacity .45s ease"></video>'
      + '<div class="pe-vshade"></div>'
      + '<div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">'
        + '<span class="' + c1 + '">' + esc(r) + '</span>'
        + '<span class="' + c2 + '">' + esc(filmBadge) + '</span>'
      + '</div>'
      + '<div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">'
        + '<div class="' + c3 + '">&#9654;</div>'
      + '</div>'
      + '<div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-2 z-10">'
        + '<div class="font-engraved text-[10.5px] uppercase tracking-[0.16em] text-[#dfc17b] truncate">' + esc(subKicker) + '</div>'
        + '<h3 class="font-editorial text-xl sm:text-2xl font-bold text-[#fbf4e4] leading-snug">' + esc(t) + '</h3>'
        + '<p class="text-xs text-[#d6c5a9] line-clamp-2">' + esc(d) + '</p>'
      + '</div>'
      + '</a>';
  }).join("");
}

window.renderErasGrid = renderErasPortals;
var _oSL = window.setLanguage;
window.setLanguage = function(l){ if (_oSL) _oSL(l); renderErasPortals(); };
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function(){ setTimeout(renderErasPortals, 40); setTimeout(renderErasPortals, 320); });
} else {
  renderErasPortals();
  setTimeout(renderErasPortals, 320);
}
})();
