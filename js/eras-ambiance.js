/*PE_ERAS_EDITORIAL_PORTALS_V19*/
window.PE_CUSTOM_ERAS_AMBIANCE = true;
;(function(){
var ERA_PORTALS = [
  {
    id: "prehistory",
    slug: "prehistoire-age-du-bronze",
    yMin: -99999, yMax: -1000,
    rangeFr: "9500 – 1000 av. J.-C.",
    rangeEn: "9500 – 1000 BCE",
    titleFr: "Préhistoire & Âge du Bronze",
    titleEn: "Prehistory & Bronze Age",
    placeFr: "Göbekli Tepe · Skara Brae · Gizeh · Ur",
    placeEn: "Göbekli Tepe · Skara Brae · Giza · Ur",
    descFr: "Vie quotidienne, premiers foyers de pierre, écriture cunéiforme, bronze et sanctuaires mégalithiques.",
    descEn: "Daily life, stone hearths, cuneiform writing, bronze metallurgy, and megalithic sanctuaries.",
    img: "media/sujets/S-14/S14-09-interieur-habitation-neolithique-revele.jpg"
  },
  {
    id: "antiquity",
    slug: "antiquite-classique",
    yMin: -999, yMax: 499,
    rangeFr: "1000 av. J.-C. – 499",
    rangeEn: "1000 BCE – 499 CE",
    titleFr: "Antiquité Classique",
    titleEn: "Classical Antiquity",
    placeFr: "Athènes · Delphes · Rome · Pétra · Nazca",
    placeEn: "Athens · Delphi · Rome · Petra · Nazca",
    descFr: "Cités civiques, aqueducs, thermes, machines de bronze, routes caravanières et sanctuaires antiques.",
    descEn: "Civic cities, Roman aqueducts, baths, bronze mechanisms, caravan routes, and ancient sanctuaries.",
    img: "media/sujets/S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg"
  },
  {
    id: "medieval",
    slug: "mondes-medievaux",
    yMin: 500, yMax: 1449,
    rangeFr: "500 – 1449",
    rangeEn: "500 – 1449 CE",
    titleFr: "Mondes Médiévaux",
    titleEn: "Medieval Worlds",
    placeFr: "Ani · L’Anse aux Meadows · Angkor · Cahokia",
    placeEn: "Ani · L'Anse aux Meadows · Angkor · Cahokia",
    descFr: "Chantiers de cathédrales, automates d’Al-Jazari, cités englouties, puits à degrés et forge nordique.",
    descEn: "Cathedral builders, Al-Jazari's automata, lost cities, Indian stepwells, and Norse bog-iron forging.",
    img: "media/sujets/S-03/S03-06-cite-ani-s-etale-son-plateau.jpg"
  },
  {
    id: "early-modern",
    slug: "temps-modernes",
    yMin: 1450, yMax: 1799,
    rangeFr: "1450 – 1799",
    rangeEn: "1450 – 1799 CE",
    titleFr: "Temps Modernes",
    titleEn: "Early Modern Era",
    placeFr: "Acadie · Baie des Chaleurs · Tivoli · Mayence",
    placeEn: "Acadia · Chaleur Bay · Tivoli · Mainz",
    descFr: "Atelier de Gutenberg, rencontres de 1534, aboiteaux acadiens, diplomatie wampum et jardins hydrauliques.",
    descEn: "Gutenberg's press, 1534 encounters, Acadian dikes, Wampum diplomacy, and Renaissance water gardens.",
    img: "media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg"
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
    descFr: "Grands trois-mâts en bois du N.-B., rail à vapeur, Memramcook 1881, génie urbain et lieux abandonnés.",
    descEn: "New Brunswick tall ships, steam railways, Memramcook 1881, urban engineering, and 20th-c. ghost towns.",
    img: "media/sujets/S-105/S105-08-grand-trois-mats-carre-bois-nouveau.jpg"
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

function renderErasPortals(){
  var en = isEn();
  var topK = document.getElementById("uiKicker"), topT = document.getElementById("uiTagline");
  if (topK) topK.textContent = en ? "From 9500 BCE to the 20th Century · 120 Chronicles & Films" : "De 9500 av. J.-C. au XXe siècle · 120 Chroniques & Films";
  if (topT) topT.textContent = en ? "Explore the places where human ingenuity and daily life shaped the world." : "Explorez les lieux où le génie humain et la vie quotidienne ont façonné le monde.";
  var kEl = document.getElementById("uiErasKicker"), tEl = document.getElementById("uiErasLabel"), dEl = document.getElementById("uiErasDesc");
  if (kEl) kEl.textContent = en ? "5 Historical Era Dossiers · Time Written Across the Ages" : "5 Grands Dossiers d’Époque · Le temps s’écrit à travers les âges";
  if (tEl) tEl.textContent = en ? "Journey Through the Eras" : "Traverser les Époques";
  if (dEl) dEl.textContent = en ? "From 9500 BCE to the 20th century — documentary films, daily life & inventions." : "De 9500 av. J.-C. au XXe siècle — capsules vidéo, vie quotidienne & inventions.";

  var oldD = document.getElementById("codexTraverserSpread") || document.getElementById("eraDetailDrawer") || document.getElementById("peEraDetailMount");
  if (oldD) oldD.remove();

  var grid = document.getElementById("eraPillsBar") || document.getElementById("erasGrid");
  if (!grid) return;
  grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6";

  var datePillCls = "inline-block px-2.5 py-1 rounded bg-[#120c08]/90 border border-[#dfc17b]/45 font-engraved text-[9.8px] font-bold uppercase tracking-[0.11em] text-[#f6e0b3] shadow";

  grid.innerHTML = ERA_PORTALS.map(function(er){
    var c = countStopsAndFilms(er);
    var t = en ? er.titleEn : er.titleFr;
    var r = en ? er.rangeEn : er.rangeFr;
    var p = en ? er.placeEn : er.placeFr;
    var d = en ? er.descEn : er.descFr;
    var href = "epoques/" + er.slug + "/" + (en ? "?lang=en" : "");
    var metaLine = (c.stops ? (c.stops + (en ? " CHRONICLES" : " CHRONIQUES")) : "") + (c.films ? (" · " + c.films + " FILMS") : "");

    return '<a href="' + href + '" target="_blank" rel="noopener" class="pe-vcard group block no-underline">'
      + '<img src="' + er.img + '" alt="' + esc(t) + '" class="pe-vmedia group-hover:scale-[1.045] transition-transform duration-700" loading="lazy" />'
      + '<div class="pe-vshade"></div>'
      + '<div class="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-start z-10">'
        + '<span class="' + datePillCls + '">' + esc(r) + '</span>'
      + '</div>'
      + '<div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-2 z-10">'
        + '<div class="font-engraved text-[10px] uppercase tracking-[0.15em] text-[#dfc17b] font-bold truncate">' + esc(metaLine || p) + '</div>'
        + '<h3 class="font-editorial text-xl sm:text-2xl font-bold text-[#fbf4e4] group-hover:text-[#f5da93] leading-snug transition-colors">' + esc(t) + '</h3>'
        + '<p class="text-[13px] text-[#ded0b8] leading-snug line-clamp-2">' + esc(d) + '</p>'
        + '<div class="pt-2 mt-1 border-t border-[#dfc17b]/22 flex items-center justify-between font-engraved text-[10px] uppercase tracking-[0.15em] text-[#dfc17b] group-hover:text-[#fbf4e4] transition-colors">'
          + '<span>' + (en ? "Explore Era" : "Explorer l’époque") + '</span>'
          + '<span class="group-hover:translate-x-1 transition-transform">→</span>'
        + '</div>'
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
