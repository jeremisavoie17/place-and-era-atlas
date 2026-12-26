/*PE_ERAS_EDITORIAL_PORTALS_V21*/ window.PE_CUSTOM_ERAS_AMBIANCE = true; ;(function(){
var MS = "media/sujets/", ERA_PORTALS = [
  { slug:"prehistoire-age-du-bronze", rangeFr:"9500 \u2013 1000 av. J.-C.", rangeEn:"9500 \u2013 1000 BCE",
    titleFr:"Pr\u00e9histoire & \u00c2ge du Bronze", titleEn:"Prehistory & Bronze Age", img:MS+"S-14/S14-04-transport-dalles-pierre-construction-hab.jpg" },
  { slug:"antiquite-classique", rangeFr:"1000 av. J.-C. \u2013 499", rangeEn:"1000 BCE \u2013 499 CE",
    titleFr:"Antiquit\u00e9 Classique", titleEn:"Classical Antiquity", img:MS+"S-51/S51-03-pythie-inspiree-vapeurs-sacrees-rendant.jpg" },
  { slug:"mondes-medievaux", rangeFr:"500 \u2013 1449", rangeEn:"500 \u2013 1449 CE",
    titleFr:"Mondes M\u00e9di\u00e9vaux", titleEn:"Medieval Worlds", img:MS+"S-03/S03-06-cite-ani-s-etale-son-plateau.jpg" },
  { slug:"temps-modernes", rangeFr:"1450 \u2013 1799", rangeEn:"1450 \u2013 1799 CE",
    titleFr:"Temps Modernes", titleEn:"Early Modern Era", img:MS+"EP-01/EP01-09-architecte-pirro-ligorio-examine-topogra.jpg" },
  { slug:"ere-industrielle-xxe", rangeFr:"1800 \u2013 pr\u00e9sent", rangeEn:"1800 \u2013 present",
    titleFr:"\u00c8re Industrielle & XXe", titleEn:"Industrial Era & 20th c.", img:MS+"S-92/S92-04-coulee-fer-fusion-fondeurs-moules-sable.jpg" }];
function byId(i){ return document.getElementById(i); } function isEn(){ return typeof lang !== "undefined" && lang === "en"; }
function esc(s){ return String(s||"").replace(/&/g,"\x26amp;").replace(/\x22/g,"\x26quot;").replace(/</g,"\x26lt;"); }
function renderErasPortals(){ var en=isEn(), topK=byId("uiKicker"), topT=byId("uiTagline"), tEl=byId("uiErasLabel"), grid=byId("eraPillsBar");
  if (topK) topK.textContent = en ? "From 9500 BCE to the 20th Century \u00b7 120 Chronicles & Films"
    : "De 9500 av. J.-C. au XXe si\u00e8cle \u00b7 120 Chroniques & Films";
  if (topT) topT.textContent = en ? "Journey through the places and moments that shaped our world."
    : "Voyagez dans les lieux et les instants qui ont fa\u00e7onn\u00e9 notre monde.";
  if (tEl) tEl.textContent = en ? "Journey Through the Eras" : "Traverser les \u00c9poques";
  if (!grid) return; grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5";
  grid.innerHTML = ERA_PORTALS.map(function(er){
    var t = en ? er.titleEn : er.titleFr, r = en ? er.rangeEn : er.rangeFr, href = "epoques/" + er.slug + "/" + (en ? "?lang=en" : "");
    return '<a href="' + href + '" class="pe-vcard pe-era-compact group block no-underline">'
      + '<img src="' + er.img + '" alt="' + esc(t) + '" class="pe-vmedia group-hover:scale-[1.045] transition-transform duration-700" />'
      + '<div class="pe-vshade"></div><div class="pe-era-body absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 z-10">'
      + '<div class="pe-era-dates">' + esc(r) + '</div><div class="flex items-end justify-between gap-2">'
      + '<h3 class="font-editorial text-lg sm:text-[20px] font-bold text-[#fbf4e4] group-hover:text-[#f5da93] leading-tight m-0">' + esc(t) + '</h3>'
      + '<span class="text-[#dfc17b] text-sm shrink-0 group-hover:translate-x-1 transition-transform">\u2192</span></div></div></a>';
  }).join("");
  if (!grid._peObs && window.MutationObserver){ grid._peObs = true;
    new MutationObserver(function(){ if (!grid.querySelector(".pe-era-compact")) renderErasPortals(); }).observe(grid,{childList:true}); } }
window.renderErasGrid = renderErasPortals; var _oSL = window.setLanguage; window.setLanguage = function(l){ if (_oSL) _oSL(l); renderErasPortals(); };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderErasPortals); else renderErasPortals();
setTimeout(renderErasPortals, 250); window.addEventListener("load", renderErasPortals); })();