!function(){let e=null;function t(t){try{const n=window.AudioContext||window.webkitAudioContext;if(!n)return;e||(e=new n),
"suspended"===e.state&&e.resume().catch((()=>{}));const a=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="triangle",
i.frequency.setValueAtTime(160+14*(t||0),a),i.frequency.exponentialRampToValueAtTime(52,a+.045),s.gain.setValueAtTime(.18,a),
s.gain.exponentialRampToValueAtTime(.001,a+.05),i.connect(s),s.connect(e.destination),i.start(a),i.stop(a+.055)}catch(e){}}const n=[{key:"all",idx:0,fr:
"Tout l'Atlas",en:"All Atlas"},{key:"civilizations",idx:1,fr:"Cit\xe9s",en:"Cities"},{key:"prowess",idx:2,fr:"Prouesses",en:"Feats"},{key:"daily",idx:3,
fr:"M\xe9tiers",en:"Crafts"},{key:"resources",idx:4,fr:"Routes",en:"Routes"},{key:"forgotten",idx:5,fr:"Lieux Oubli\xe9s",en:"Forgotten"},{key:"myths",
idx:6,fr:"Mythes",en:"Myths"},{key:"turning",idx:7,fr:"Tournants",en:"Turning Points"}],a={italie:
"italie italy rome tivoli pompei herculanum venise florence sicile latium",egypte:"egypte egypt gizeh nil pharaon karnak louxor alexandrie",inde:
"inde india gujarat patan rani-ki-vav indus",ecosse:"ecosse scotland orcades skara brae",france:"france bretagne tevennec paris gaule"};let i=null,s=0,
o="";const c=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function l(e){const t=String(e||""),
n=/av\.\s*J|av\.\s*n|BC/i.test(t),a=t.match(/\b(\d{3,4})\b/);return a?n?-parseInt(a[1],10):parseInt(a[1],10):/antiquit|romain|pompei/i.test(t)?79:
/renaissance/i.test(t)?1550:1100}function r(){if(!i||!i.length)return;const e=i[s],t=document.getElementById("panelArchivePage"),
n=document.getElementById("bookSeqLabel"),a=document.getElementById("clearBookSearchBtn");if(a&&a.classList.remove("hidden"),
e.isMain)t&&t.classList.add("hidden"),"function"==typeof switchDossierTab&&switchDossierTab("story"),"function"==typeof selectPlace&&selectPlace(e.id,!0);
else{const n=e.raw;if(["panelStory","panelGames","panelQuiz","panelSheet","panelStrata","panelIndex"].forEach((e=>{const t=document.getElementById(e);
t&&t.classList.add("hidden")})),t){t.classList.remove("hidden");const e=document.getElementById("archiveLeftPage"),
a=document.getElementById("archiveRightPage");e&&a&&(e.innerHTML='<div class="arch-p-hdr"><p class="arch-p-kicker">Archive \xb7 '+(n.code||"")+
'</p><p class="arch-p-sub">'+(n.eraPlace||"")+'</p></div><div class="arch-p-box"><p class="arch-p-kicker">L\'\xc9nigme</p><p class="arch-p-q">'+
(n.question||n.title)+"</p></div>"+("number"==typeof n.lat?'<button type="button" onclick="openUnifiedSubject(\''+n.code+
'\',false)" class="arch-p-btn">\u2922 Voir sur le Globe</button>':""),a.innerHTML='<div class="arch-p-hdr"><span class="arch-p-kicker">Page '+(s+1)+" / "+
i.length+'</span></div><h2 class="arch-p-title">'+(n.title||"")+'</h2><p class="arch-p-body">'+(n.summary||n.pitch||n.angle||n.eraPlace||"")+
'</p><div class="arch-p-nav"><button type="button" onclick="stepBookChronicle(-1)">\u2039 Pr\xe9c\xe9dente</button>'+
'<button type="button" onclick="stepBookChronicle(1)" class="arch-p-next">Page suivante \u203a</button></div>')
}
}n&&(n.textContent="Recherche \xab "+o+" \xbb \xb7 Page "+(s+1)+" / "+i.length)}function d(){!function(){
const e=document.getElementById("pascalinePlateWrap");if(!e)return;const n=["22.37%","39.87%","57.36%","74.67%","92.16%"],a=[];[{left:"11.38%",width:
"9.75%",isEra:!0},{left:"28.87%",width:"9.56%",isEra:!1},{left:"46.37%",width:"9.37%",isEra:!1},{left:"63.96%",width:"9.27%",isEra:!1},{left:"81.45%",
width:"9.18%",isEra:!1}].forEach(((t,i)=>{const s=document.createElement("div");s.className="pasc-win",s.style.left=t.left,s.style.width=t.width,
s.dataset.col=String(i);const o=document.createElement("div");o.className="pasc-strip",(t.isEra?["AN","AV."]:["0","1","2","3","4","5","6","7","8",
"9"]).forEach((e=>{const n=document.createElement("div");n.className="pasc-cell"+(t.isEra?" pasc-cell-era":"")+("AV."===e?" pasc-cell-bc":""),
n.textContent=e,o.appendChild(n)})),s.appendChild(o),e.appendChild(s);const c=document.createElement("div");c.className="pasc-wheel",c.style.left=n[i],
c.dataset.col=String(i);const l=document.createElement("div");l.className="pasc-wheel-teeth",c.appendChild(l),e.appendChild(c),a.push({win:s,strip:o,
teeth:l,isEra:t.isEra,idx:0,toothOffset:0})}));const YNOW=(new Date).getFullYear();let i=YNOW;function s(e,n){const s=Math.max(-9999,Math.min(YNOW,Math.round(e)));i=s;
const o=String(Math.abs(s)).padStart(4,"0"),c=[s<0?1:0,+o[0],+o[1],+o[2],+o[3]];let l=0;if(a.forEach(((e,t)=>{e.idx!==c[t]&&(e.toothOffset=(e.toothOffset+
11*(c[t]-e.idx))%24,e.idx=c[t],l++),e.strip.style.transform="translateY("+-100*e.idx+"%)",e.teeth.style.transform="translateY("+e.toothOffset+"px)"})),
n&&l>0)for(let e=0;e<Math.min(l,3);e++)setTimeout((()=>t(e)),42*e)}function o(e,t){const n=i;let a;if(0===e)a=0===n?-500:-n;else{const i=e-1,s=n<0?-1:1,
o=String(Math.min(9999,Math.abs(n))).padStart(4,"0").split("").map(Number);o[i]=(o[i]+t+10)%10;let c=1e3*o[0]+100*o[1]+10*o[2]+o[3];s>0&&c>YNOW&&(c=YNOW),
0===c&&(c=1),a=s*c}const s=document.getElementById("chronoYearInput");s&&(s.value=a),window.applyTypedYear(a)}const c=window.applyTypedYear;
window.applyTypedYear=function(e,t){if(""===e||null==e)return;const n=Math.max(-9999,Math.min(YNOW,parseInt(e,10)));Number.isNaN(n)||(c&&c(n,t),s(n,!0))};
const l=window.clearYearFilter;window.clearYearFilter=function(){l&&l(),s(YNOW,!0)};const r=window.spinRandomYearAndPlace;
window.spinRandomYearAndPlace=function(){const e=document.getElementById("chronoYearInput");if(e)e.value="";r&&r();let k=0;const iv=setInterval((()=>{k++;if(e&&""!==e.value){clearInterval(iv);const t=parseInt(e.value,10);Number.isNaN(t)||s(t,!0)}else if(k>13){clearInterval(iv);if(typeof PLACES!=="undefined"&&typeof selectedPlaceId!=="undefined"&&window.peYr){const p=PLACES.find((x=>x.id===selectedPlaceId));if(p){const y=window.peYr((p.fr||p).era);if(e)e.value=y;s(y,!0)}}}}),50)};let d=null;e.addEventListener("pointerdown",(t=>{
const n=t.target.closest(".pasc-win, .pasc-wheel");if(!n)return;const a=n.getBoundingClientRect();e.setPointerCapture(t.pointerId),d={col:
parseInt(n.dataset.col,10),startY:t.clientY,relY:(t.clientY-a.top)/a.height,stepsDone:0}})),e.addEventListener("pointermove",(e=>{if(!d)return;
const t=Math.trunc(-(e.clientY-d.startY)/20);if(t!==d.stepsDone){const e=t-d.stepsDone;d.stepsDone=t,o(d.col,e>0?1:-1)}})),e.addEventListener("pointerup",
(e=>{d&&(Math.abs(e.clientY-d.startY)<5&&0===d.stepsDone&&o(d.col,d.relY<.5?1:-1),d=null)})),e.addEventListener("wheel",(e=>{
const t=e.target.closest(".pasc-win, .pasc-wheel");t&&(e.preventDefault(),o(parseInt(t.dataset.col,10),e.deltaY<0?1:-1))}),{passive:!1}),s(YNOW,!1)}(),
function(){const e=document.getElementById("sealManualScroller"),a=document.getElementById("sealCarouselTrack");if(!e||!a)return;function i(){
const e="undefined"!=typeof lang&&"en"===lang?"en":"fr",t="undefined"!=typeof activeTheme?activeTheme:"all";a.innerHTML=n.map((n=>{const a=t===n.key,
i=(100*n.idx/7).toFixed(3)+"%";return'<button type="button" data-theme="'+n.key+'" class="seal-item'+(a?" seal-item-active":"")+
'"><span class="seal-medallion-ring"><span class="seal-medallion-img" style="background-position:'+i+' 50%"></span></span><span class="seal-plaque">'+
("en"===e?n.en:n.fr)+"</span></button>"})).join("")}i();let s=!1,o=0,c=0,l=0;e.addEventListener("pointerdown",(t=>{s=!0,o=t.clientX,c=e.scrollLeft,l=0})),
window.addEventListener("pointermove",(t=>{if(!s)return;const n=t.clientX-o;l=Math.max(l,Math.abs(n)),l>4&&(e.scrollLeft=c-n)})),
window.addEventListener("pointerup",(e=>{if(s&&(s=!1,l<6)){const n=e.target.closest(".seal-item");n&&n.dataset.theme&&(t(1),
window.clearBookSearchSequence(!0),window.filterByTheme(n.dataset.theme),i())}})),window.scrollSealBar=function(t){e.scrollBy({left:240*t,behavior:
"smooth"})};const r=window.filterByTheme;window.filterByTheme=function(e){r&&r(e),i()};const d=window.setLanguage;window.setLanguage=function(e){d&&d(e),
i()}}(),function(){window.handleQuestionSearch=function(){},window.executeBestMatchSearch=function(){
const e=document.getElementById("questionSearchInput"),t=(e?e.value:"").trim();if(!t)return void window.clearBookSearchSequence(!1);const n=c(t),d=(a[n]?
a[n]+" "+n:n).split(/\s+/).filter((e=>e.length>=3)),u=new Set,p=[];"undefined"!=typeof PLACES&&PLACES.forEach((e=>{const t=c([e.keywords,e.fr&&e.fr.title,
e.fr&&e.fr.location,e.fr&&e.fr.narrative,e.en&&e.en.title,e.en&&e.en.location].join(" "));
(t.includes(n)||a[n]&&d.some((e=>t.includes(e)))||d.every((e=>t.includes(e))))&&(u.add(e.id),p.push({isMain:!0,id:e.id,year:l(e.fr&&e.fr.era)}))})),
"undefined"!=typeof BANQUE_SUJETS&&BANQUE_SUJETS.forEach((e=>{if(e.linkedPlaceId&&u.has(e.linkedPlaceId))return;const t=c([e.code,e.title,e.question,
e.site,e.eraPlace,e.summary,e.pitch].join(" "));
(t.includes(n)||a[n]&&d.some((e=>t.includes(e)))||d.every((e=>t.includes(e))))&&(e.linkedPlaceId&&"undefined"!=typeof PLACES
&&PLACES.some((t=>t.id===e.linkedPlaceId))?
(u.add(e.linkedPlaceId),p.push({isMain:!0,id:e.linkedPlaceId,year:l(e.eraPlace)})):p.push({isMain:!1,code:e.code,raw:e,year:l(e.eraPlace)}))})),p.length?
(p.sort(((e,t)=>e.year-t.year)),i=p,s=0,o=t,r()):"function"==typeof showToast&&showToast("Aucun r\xe9cit trouv\xe9 pour \xab "+t+" \xbb")};
const e=window.stepBookChronicle;window.stepBookChronicle=function(n){if(i&&i.length>0)return s=(s+n+i.length)%i.length,t(1),void r();e&&e(n)};
const n=window.switchDossierTab;window.switchDossierTab=function(e){const t=document.getElementById("panelArchivePage");t&&t.classList.add("hidden"),
n&&n(e)}}()}window.clearBookSearchSequence=function(e){i=null,s=0,o="";const t=document.getElementById("panelArchivePage");t&&t.classList.add("hidden");
const n=document.getElementById("clearBookSearchBtn");n&&n.classList.add("hidden");const a=document.getElementById("questionSearchInput");
a&&!e&&(a.value=""),e||"function"!=typeof switchDossierTab||switchDossierTab("story")},"loading"===document.readyState?
document.addEventListener("DOMContentLoaded",(()=>setTimeout(d,100))):setTimeout(d,100)}();
/*MIN_SEO*/ ;(function(){
var F='Explorez le monde \u00e0 travers ses traces historiques d\x27\u00e9poque \u2014 manuscrits, fouilles et r\u00e9cits de voyage.';
var E='Explore the world through authentic historical traces \u2014 manuscripts, excavations, and travel accounts.';
function ui(){
var e=(typeof lang!=='undefined'&&lang==='en'),g=function(i){return document.getElementById(i);};
if(g('uiTagline'))g('uiTagline').textContent=e?E:F;
if(g('uiMapKicker'))g('uiMapKicker').textContent=e?'Archival Cartography':'Cartographie d\x27archive';
var t=g('uiMapTitle');if(t){t.textContent=e?'Historical Globe':'Globe Historique';var b=t.closest('.border-b');if(b)b.style.borderBottom='none';}
var n=g('uiNavGlobeText');if(n){n.textContent=e?'The Manuscript':'Le Manuscrit';var a=n.closest('a');if(a)a.setAttribute('href','#manuscriptSection');}
if(g('chronoEraSubLabel'))g('chronoEraSubLabel').textContent='';
document.querySelectorAll('#bookNavRibbon [onclick*="switchDossierTab"]').forEach(function(x){x.style.display='none';});
}
var p=window.setLanguage;window.setLanguage=function(l){if(p)p(l);ui();};
var c=window.clearYearFilter;window.clearYearFilter=function(){if(c)c();setTimeout(ui,20);};setTimeout(ui,160);})();
/*DOM_V6*/ ;(function(){
var g=function(i){return document.getElementById(i);},q=function(s){return document.querySelector(s);};
var cs=g("chronoSection");if(cs){cs.className="lg:col-span-4 flex flex-col items-center justify-center p-4";
cs.innerHTML="<p id=\"chronoEraLabel\" class=\"text-xs uppercase tracking-widest text-[#c8a45d] mb-3\">Chronologie</p>"
+"<p id=\"chronoEraSubLabel\" class=\"hidden\"></p>"
+"<div id=\"pascalinePlateWrap\" class=\"pascaline-wrap relative w-full max-w-[390px] mx-auto select-none\">"
+"<img src=\"assets/pascaline-plate.webp\" class=\"w-full h-auto block pointer-events-none\"></div>"
+"<input id=\"chronoYearInput\" type=\"hidden\"><div class=\"flex items-center gap-5 mt-4\">"
+"<button onclick=\"spinRandomYearAndPlace()\" class=\"px-3 py-1.5 border border-[#c8a45d]/40 text-[#e2c792] text-xs\">\u2726 AU HASARD</button>"
+"<button onclick=\"clearYearFilter()\" class=\"px-3 py-1.5 text-[#c8a45d] text-xs\">\u2756 TOUT VOIR</button></div>";}
var cl=g("collectionsSection");if(cl){cl.className="mt-6 pt-2";
cl.innerHTML="<div class=\"seal-manual-wrap flex items-center justify-center gap-2 mx-auto px-2\">"
+"<button onclick=\"scrollSealBar(-1)\" class=\"seal-nav-btn px-2 text-2xl text-[#c8a45d]\">\u2039</button>"
+"<div id=\"sealManualScroller\" class=\"seal-manual-scroller overflow-x-auto\">"
+"<div id=\"sealCarouselTrack\" class=\"seal-carousel-track\"></div></div>"
+"<button onclick=\"scrollSealBar(1)\" class=\"seal-nav-btn px-2 text-2xl text-[#c8a45d]\">\u203a</button></div>";}
/*P2*/ document.head.insertAdjacentHTML("beforeend",
"<style>header{border:0!important}#globeSection,#atlasViewport{background:#030201!important}</style>");
var e=g("heroQuickPrompts");if(e)e.remove();e=q(".interlude-ornament-wrap");if(e)e.remove();
e=q(".book-divider-stage");if(e)e.style.height="480px";
var i=g("questionSearchInput"),s=i&&i.closest(".pt-3"),t=g("bookTabBar");
if(s&&t){t.parentNode.insertAdjacentElement("beforebegin",s);s.className="max-w-xl mx-auto px-3 pt-4 mb-4";
if(!g("clearBookSearchBtn"))i.insertAdjacentHTML("afterend",
"<button id=\"clearBookSearchBtn\" onclick=\"clearBookSearchSequence(false)\" class=\"hidden text-xs text-[#c8a45d] px-2\">\u2715</button>");}
var w=g("panelStory");if(w&&!g("panelArchivePage"))w.insertAdjacentHTML("beforebegin",
"<div id=\"panelArchivePage\" class=\"hidden grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10\">"
+"<div id=\"archiveLeftPage\"></div><div id=\"archiveRightPage\"></div></div>");})();
/*V8_LB*/ ;(function(){function f(){var e=(typeof lang!=="undefined"&&lang==="en"),g=function(i){return document.getElementById(i);};
if(g("uiTabStory"))g("uiTabStory").textContent=e?"Story":"R\u00e9cit";
if(g("uiTabIndex"))g("uiTabIndex").textContent=e?"Contents":"Sommaire";
if(g("uiKicker"))g("uiKicker").textContent=e?"Interactive Atlas \u00b7 Timeline \u00b7 Manuscripts"
: "Atlas Interactif \u00b7 Chronologie \u00b7 Manuscrits";
if(g("uiTagline"))g("uiTagline").textContent=e?"Explore the world through fact-based historical reconstructions."
: "Explorez le monde \u00e0 travers des reconstitutions historiques fond\u00e9es sur les faits.";}
f();setTimeout(f,190);var s=window.setLanguage;window.setLanguage=function(l){if(s)s(l);setTimeout(f,25);};})();
/*V10A*/ ;(function(){window.PE_RG=[["all","Tout l\x27Atlas","Complete Atlas","Tous les continents","All continents"],["eu","Europe","Europe","Atlantique, M\u00e9diterran\u00e9e & Bosphore","Atlantic, Mediterranean & Bosphorus"],["as","Asie & Proche-Orient","Asia & Near East","Anatolie, Arabie, Inde & Chine","Anatolia, Arabia, India & China"],["na","Am\u00e9rique du Nord","North America","Acadie, Labrador & Mississippi","Acadia, Labrador & Mississippi"],["af","Afrique","Africa","Afrique australe & Vall\u00e9es","Southern Africa & Valleys"],["oc","Oc\u00e9anie","Oceania","Archipels du Pacifique","Pacific Archipelagos"]];window.peReg=function(p){var a=p.lat||0,o=p.lon||0;return o<-25?"na":(o>130||(a<10&&o>110))?"oc":(a<35&&o<36)?"af":(a>=35&&o<32)?"eu":"as";};window.peYr=function(s){var t=String(s||""),b=/av\.\s*J|BC/i.test(t);var m=t.split(/[\u2014\u00b7]/).pop().match(/\b(\d{3,4})\b/)||t.match(/v\.\s*(\d{3,4})/);if(m)return(b?-1:1)*+m[1];var R={IV:4,V:5,VI:6,X:10,XI:11,XII:12,XIII:13,XV:15,XVI:16,XVII:17,XVIII:18},c=t.match(/\b(XVIII|XVII|XVI|XIII|XII|XI|XV|VI|IV|X|V)(?:e|th)\b/);return c?(b?-1:1)*((R[c[1]]-1)*100+50):1500;};})();
/*V10B*/ ;(function(){var rg="all";function H(k,t){return"<div class=\"arch-p-hdr\"><span class=\"arch-p-kicker\">"+k+"</span></div><h3 class=\"arch-p-title\">"+t+"</h3>";}function dw(){var L=document.getElementById("indexLeftPage"),R=document.getElementById("indexRightPage");if(!L||!R||typeof PLACES==="undefined"||!window.PE_RG)return;var e=(typeof lang!=="undefined"&&lang==="en");var al=PLACES.slice().sort(function(a,b){return peYr((a.fr||a).era)-peYr((b.fr||b).era);}),ct={all:al.length};al.forEach(function(p){var k=peReg(p);ct[k]=(ct[k]||0)+1;});var hL=H(e?"Geographic Index":"Index G\u00e9ographique",e?"World Regions":"R\u00e9gions du Monde");PE_RG.forEach(function(g){var o=(rg===g[0]);hL+="<button type=\"button\" onclick=\"setIdxReg(\x27"+g[0]+"\x27)\" class=\"ix-r"+(o?" ix-on":"")+"\">"+"<div><div class=\"ix-b uppercase\">"+(e?g[2]:g[1])+"</div><div class=\"ix-s\">"+(e?g[4]:g[3])+"</div></div>"+"<span class=\"ix-n\">"+(ct[g[0]]||0)+"</span></button>";});L.innerHTML=hL;var cu=PE_RG.filter(function(x){return x[0]===rg;})[0]||PE_RG[0],ci=(typeof selectedPlaceId!=="undefined")?selectedPlaceId:"";var ls=(rg==="all")?al:al.filter(function(p){return peReg(p)===rg;});var hR=H(e?cu[2]:cu[1],(e?"Chronicles":"Chroniques")+" ("+ls.length+")")+"<div class=\"max-h-[420px] overflow-y-auto atlas-scroll pr-1\">";ls.forEach(function(p){var d=(e&&p.en)?p.en:p.fr,o=(p.id===ci);hR+="<button type=\"button\" onclick=\"selectPlace(\x27"+p.id+"\x27,true);switchDossierTab(\x27story\x27)\" class=\"ix-r"+(o?" ix-on":"")+"\">"+"<div class=\"min-w-0\"><div class=\"ix-b truncate\">"+d.title+"</div><div class=\"ix-s truncate\">"+d.location+" \u2014 "+d.era+"</div></div>"+"<span class=\"ix-b shrink-0\">"+(e?"Read \u203a":"Lire \u203a")+"</span></button>";});R.innerHTML=hR+"</div>";}window.setIdxReg=function(k){rg=k;dw();};var st=window.switchDossierTab;window.switchDossierTab=function(t){if(st)st(t);if(t==="index")dw();};var rd=window.renderActivePlaceDossier;window.renderActivePlaceDossier=function(){if(rd)rd();var p=document.getElementById("panelIndex");if(p&&!p.classList.contains("hidden"))dw();};var sl=window.setLanguage;window.setLanguage=function(l){if(sl)sl(l);setTimeout(dw,30);};setTimeout(dw,420);})();
/*V11J*/ ;(function(){var d=document,q=function(s){return d.querySelector(s);};var mt=d.getElementById("uiMapTitle");if(mt){var hd=mt.closest(".border-b");if(hd)hd.classList.add("pe-sr");}var vp=d.getElementById("atlasViewport");if(vp&&!d.getElementById("globeCtrlBar")){var bar=d.createElement("div");bar.id="globeCtrlBar";bar.style.width="max-content";var zm=q("button[onclick*=\"0.76\"]"),zp=q("button[onclick*=\"1.32\"]"),vw=q("button[onclick*=\"resetGlobeOverview\"]"),bk=d.getElementById("backToGlobeBtn"),tg=d.getElementById("toggleRegionalBtn");if(zm)zm.classList.add("pe-z");if(zp)zp.classList.add("pe-z");[zm,zp,vw,bk,tg].forEach(function(b){if(b){b.style.whiteSpace="nowrap";bar.appendChild(b);}});var w=d.createElement("div");w.className="lg:col-span-8 flex flex-col items-center";vp.classList.remove("lg:col-span-8");vp.parentNode.insertBefore(w,vp);w.appendChild(vp);w.appendChild(bar);function cln(){if(!tg)return;var tx=tg.textContent.replace(/^[^\w\u00C0-\u017F]+/,"").trim();if(tg.textContent!==tx)tg.textContent=tx;}cln();if(tg&&window.MutationObserver)(new MutationObserver(cln)).observe(tg,{childList:true,characterData:true,subtree:true});}function ex(){var e=(typeof lang!=="undefined"&&lang==="en"),a=q("a[href=\"#globeSection\"] span");if(a)a.textContent=e?"Explore the Atlas":"Explorer l\x27Atlas";}setTimeout(ex,200);var sl=window.setLanguage;window.setLanguage=function(l){if(sl)sl(l);setTimeout(ex,30);};})();