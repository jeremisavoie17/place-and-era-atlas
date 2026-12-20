/*PE_ERAS_PORTALS_V17*/ ;(function(){
var ERA_PORTALS = [
  { id:"prehistory", slug:"prehistoire-age-du-bronze", yMin:-99999, yMax:-1000, rangeFr:"9500 – 1000 av. J.-C.", rangeEn:"9500 – 1000 BCE", titleFr:"Préhistoire & Âge du Bronze", titleEn:"Prehistory & Bronze Age", descFr:"Sanctuaires mégalithiques, foyers néolithiques de pierre et premières cités d’argile et de bronze.", descEn:"Megalithic sanctuaries, sunken stone hearths, and the first planned cities of clay and bronze.", img:"media/sujets/S-14/S14-09-interieur-habitation-neolithique-revele.jpg" },
  { id:"antiquity", slug:"antiquite-classique", yMin:-999, yMax:499, rangeFr:"1000 av. J.-C. – 499", rangeEn:"1000 BCE – 499 CE", titleFr:"Antiquité Classique", titleEn:"Classical Antiquity", descFr:"Cités civiques, aqueducs romains, sanctuaires grecs, caravanes du désert et géoglyphes andins.", descEn:"Civic architecture, Roman aqueducts, Greek sanctuaries, desert caravans, and Andean geoglyphs.", img:"media/sujets/S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg" },
  { id:"medieval", slug:"mondes-medievaux", yMin:500, yMax:1449, rangeFr:"500 – 1449", rangeEn:"500 – 1449 CE", titleFr:"Mondes Médiévaux", titleEn:"Medieval Worlds", descFr:"Voûtes gothiques, automates d’Al-Jazari, puits à degrés, cités lacustres et forge nordique à Terre-Neuve.", descEn:"Gothic vaults, Al-Jazari's automata, Indian stepwells, basalt islets, and Norse bog-iron smelting.", img:"media/sujets/S-03/S03-06-cite-ani-s-etale-son-plateau.jpg" },
  { id:"early-modern", slug:"temps-modernes", yMin:1450, yMax:1799, rangeFr:"1450 – 1799", rangeEn:"1450 – 1799 CE", titleFr:"Temps Modernes", titleEn:"Early Modern Era", descFr:"Imprimerie, rencontres de la Baie des Chaleurs, aboiteaux acadiens, traités wampum et jardins hydrauliques.", descEn:"Movable type, Chaleur Bay encounters, Acadian dikes, Wampum treaties, and Renaissance water gardens.", img:"media/sujets/EP-01/EP01-11-allee-cent-fontaines-illustre-ingeniosit.jpg" },
  { id:"industrial", slug:"ere-industrielle-xxe", yMin:1800, yMax:9999, rangeFr:"1800 – présent", rangeEn:"1800 – present", titleFr:"Ère Industrielle & XXe Siècle", titleEn:"Industrial Era & 20th Century", descFr:"Grands voiliers du N.-B., rail transcontinental, Memramcook 1881, génie urbain et cités oubliées.", descEn:"New Brunswick tall ships, steam railways, Memramcook 1881, urban engineering, and 20th-c. ghost towns.", img:"media/sujets/S-105/S105-08-grand-trois-mats-carre-bois-nouveau.jpg" }
];
function isEn(){ return typeof lang !== "undefined" && lang === "en"; }
function countForEra(er){
  var P = (typeof PLACES !== "undefined" && Array.isArray(PLACES)) ? PLACES : [];
  return P.filter(function(p){ var y = (typeof p.year === "number") ? p.year : 1550; return y >= er.yMin && y <= er.yMax; }).length;
}
function renderErasPortals(){
  var en = isEn();
  var kEl = document.getElementById("uiErasKicker"), tEl = document.getElementById("uiErasLabel"), dEl = document.getElementById("uiErasDesc");
  if (kEl) kEl.textContent = en ? "Chronological Portals · 5 Historical Worlds" : "Portails Chronologiques · 5 Mondes Historiques";
  if (tEl) tEl.textContent = en ? "Browse the Eras" : "Traverser les Époques";
  if (dEl) dEl.textContent = en ? "Open an era in a new tab to explore its verified scenes, 6 daily-life pillars, and documentary films." : "Ouvrez une époque dans un nouvel onglet pour explorer ses scènes reconstituées, ses 6 piliers du quotidien et ses films.";
  var oldD = document.getElementById("eraDetailDrawer") || document.getElementById("peEraDetailMount"); if (oldD) oldD.remove();
  var grid = document.getElementById("eraPillsBar") || document.getElementById("erasGrid"); if (!grid) return;
  grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5";
  var out = "";
  ERA_PORTALS.forEach(function(er){
    var cnt = countForEra(er);
    var href = "epoques/" + er.slug + "/" + (en ? "?lang=en" : "");
    var cntLbl = cnt ? (cnt + (en ? " stops" : " escales")) : (en ? "Explore" : "Explorer");
    out += '<a href="' + href + '" target="_blank" rel="noopener" class="group relative flex flex-col justify-end rounded-2xl overflow-hidden aspect-[9/15] min-h-[340px] bg-[#100b07] border border-[#dfc17b]/30 hover:border-[#dfc17b]/88 shadow-2xl transition-all duration-300 hover:-translate-y-1 no-underline">'
      + '<img src="' + er.img + '" alt="' + (en ? er.titleEn : er.titleFr) + '" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700" />'
      + '<div class="absolute inset-0 bg-gradient-to-t from-[#080503] via-[#080503]/52 to-black/18"></div>'
      + '<div class="relative z-10 p-4 sm:p-5 flex flex-col justify-end h-full">'
        + '<span class="font-engraved text-[10px] uppercase tracking-[0.16em] text-[#dfc17b] font-bold">' + (en ? er.rangeEn : er.rangeFr) + '</span>'
        + '<h3 class="font-engraved text-lg sm:text-[19px] font-bold text-[#fbf3e4] group-hover:text-[#f5da93] leading-snug mt-1 transition-colors">' + (en ? er.titleEn : er.titleFr) + '</h3>'
        + '<p class="font-editorial text-[15.5px] text-[#e5d8c1] leading-snug mt-2 line-clamp-3">' + (en ? er.descEn : er.descFr) + '</p>'
        + '<div class="mt-3.5 pt-2.5 border-t border-[#dfc17b]/22 flex items-center justify-between font-engraved text-[10px] uppercase tracking-[0.14em] text-[#dfc17b]">'
          + '<span>' + cntLbl + '</span><span class="group-hover:translate-x-1 transition-transform">' + (en ? "Open Era ↗" : "Explorer ↗") + '</span>'
        + '</div></div></a>';
  });
  grid.innerHTML = out;
}
window.renderErasGrid = renderErasPortals;
var _oSL = window.setLanguage;
window.setLanguage = function(l){ if (_oSL) _oSL(l); renderErasPortals(); };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(renderErasPortals, 50); }); else setTimeout(renderErasPortals, 50);
})();
