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
(n.question||n.title)+"</p></div>"+"",a.innerHTML='<div class="arch-p-hdr"><span class="arch-p-kicker">Page '+(s+1)+" / "+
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
0===c&&(c=1),a=s*c}const s=document.getElementById("chronoYearInput");s&&(s.value=a),window.applyTypedYear(a)}window.__peSetDrumsSilent=function(y){if(y!=null&&!Number.isNaN(parseInt(y,10)))s(parseInt(y,10),!0)};const c=window.applyTypedYear;
window.applyTypedYear=function(e,t){if(""===e||null==e)return;const n=Math.max(-9999,Math.min(YNOW,parseInt(e,10)));Number.isNaN(n)||(c&&c(n,t),s(n,!0))};
const l=window.clearYearFilter;window.clearYearFilter=function(){l&&l(),s(1550,!1)};const r=window.spinRandomYearAndPlace;
window.spinRandomYearAndPlace=function(){r&&r(),setTimeout((()=>{const e=document.getElementById("chronoYearInput");if(e&&""!==e.value){
const t=parseInt(e.value,10);Number.isNaN(t)||s(t,!0)}}),120)};let d=null;e.addEventListener("pointerdown",(t=>{
const n=t.target.closest(".pasc-win, .pasc-wheel");if(!n)return;const a=n.getBoundingClientRect();e.setPointerCapture(t.pointerId),d={col:
parseInt(n.dataset.col,10),startY:t.clientY,relY:(t.clientY-a.top)/a.height,stepsDone:0}})),e.addEventListener("pointermove",(e=>{if(!d)return;
const t=Math.trunc(-(e.clientY-d.startY)/20);if(t!==d.stepsDone){const e=t-d.stepsDone;d.stepsDone=t,o(d.col,e>0?1:-1)}})),e.addEventListener("pointerup",
(e=>{d&&(Math.abs(e.clientY-d.startY)<5&&0===d.stepsDone&&o(d.col,d.relY<.5?1:-1),d=null)})),e.addEventListener("wheel",(e=>{
const t=e.target.closest(".pasc-win, .pasc-wheel");t&&(e.preventDefault(),o(parseInt(t.dataset.col,10),e.deltaY<0?1:-1))}),{passive:!1}),s(1550,!1)}(),
function(){const e=document.getElementById("sealManualScroller"),a=document.getElementById("sealCarouselTrack");if(!e||!a)return;function i(){
const e="undefined"!=typeof lang&&"en"===lang?"en":"fr",t="undefined"!=typeof activeTheme?activeTheme:"all";a.innerHTML=n.map((n=>{const a=t===n.key,
i=(100*n.idx/7).toFixed(3)+"%";return'<button type="button" data-theme="'+n.key+'" class="seal-item'+(a?" seal-item-active":"")+
'"><span class="seal-medallion-ring"><span class="seal-medallion-img" style="background-position:'+i+' 50%"></span></span><span class="seal-plaque">'+
("en"===e?n.en:n.fr)+"</span></button>"})).join("")}i();let s=!1,o=0,c=0,l=0;e.addEventListener("pointerdown",(t=>{s=!0,o=t.clientX,c=e.scrollLeft,l=0})),
window.addEventListener("pointermove",(t=>{if(!s)return;const n=t.clientX-o;l=Math.max(l,Math.abs(n)),l>4&&(e.scrollLeft=c-n)})),
window.addEventListener("pointerup",(e=>{if(s&&(s=!1,l<6)){const n=e.target.closest(".seal-item");n&&n.dataset.theme&&(t(1),
window.clearBookSearchSequence(!0),window.filterByTheme(n.dataset.theme),i())}})),window.scrollSealBar=function(t){e.scrollBy({left:240*t,behavior:
"smooth"})};const r=window.filterByTheme;window.filterByTheme=function(e){r&&r(e),i()};const d=window.setLanguage;window.setLanguage=function(e){d&&d(e),
i()}}(),function(){window.handleQuestionSearch=function(){},window.executeBestMatchSearch=function(){return;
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
/*PE_MS_SIGNET_V12*/ ;(function(){
var g=function(i){return document.getElementById(i);},isE=function(){return typeof lang!=="undefined"&&lang==="en";};
var oldSt=g("pe-signet-css");if(oldSt)oldSt.remove();
var st=document.createElement("style");st.id="pe-signet-css";
st.textContent="#panelArchivePage,#clearBookSearchBtn{display:none!important}"
+".ix-yr{font-family:Cinzel,serif;font-size:10px;color:#8b261d;font-weight:700;letter-spacing:.05em}"
+".ix-on .ix-yr{color:#f3d899!important}"
+".ix-zero{opacity:.48}";
document.head.appendChild(st);

var cl=g("collectionsSection");if(cl){cl.className="py-1";cl.innerHTML='<div class="seal-manual-wrap flex items-center justify-center gap-2 mx-auto px-2">'
+'<button type="button" onclick="scrollSealBar(-1)" class="seal-nav-btn px-2 text-2xl text-[#c8a45d]">\u2039</button>'
+'<div id="sealManualScroller" class="seal-manual-scroller overflow-x-auto"><div id="sealCarouselTrack" class="seal-carousel-track"></div></div>'
+'<button type="button" onclick="scrollSealBar(1)" class="seal-nav-btn px-2 text-2xl text-[#c8a45d]">\u203a</button></div>';}

var ER=[["all","Toutes les \u00e9poques","All Eras","De la pr\u00e9histoire au XXe s.","Prehistory to 20th c.",-99999,9999,null],
["pre","Pr\u00e9histoire & Bronze","Prehistory & Bronze","Avant 1000 av. J.-C.","Before 1000 BCE",-99999,-1000,-2500],
["ant","Antiquit\u00e9","Antiquity","1000 av. J.-C. \u2013 499","1000 BCE \u2013 499 CE",-999,499,79],
["med","Mondes M\u00e9di\u00e9vaux","Medieval Worlds","500 \u2013 1449","500 \u2013 1449 CE",500,1449,1150],
["mod","Temps Modernes","Early Modern","1450 \u2013 1799","1450 \u2013 1799 CE",1450,1799,1605],
["ind","\u00c8re Industrielle & XXe","Industrial & 20th c.","1800 \u2013 pr\u00e9sent","1800 \u2013 present",1800,9999,1885]];
var activeEra="all",activeYr=null,lockEra=false,silentPlaceLoad=false;

function pYr(s,ek){var t=String(s||""),bc=/av\.\s*J|av\.\s*n|BCE|\bBC\b/i.test(t);
var m=t.match(/(?:^|\D)(\d{3,4})(?:\s*(?:av|BC)|\b)/i);if(m)return(bc?-1:1)*parseInt(m[1],10);
var R={XXI:21,XX:20,XIX:19,XVIII:18,XVII:17,XVI:16,XV:15,XIV:14,XIII:13,XII:12,XI:11,X:10,IX:9,VIII:8,VII:7,VI:6,V:5,IV:4,III:3,II:2,I:1};
var c=t.match(/\b(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)(?:e|er|th|st|nd|rd)\b/);
if(c&&R[c[1]])return(bc?-1:1)*((R[c[1]]-1)*100+50);return ek==="neolithic"?-2200:(ek==="medieval"?1150:1650);}
function fY(y,e){return y<0?(Math.abs(y)+(e?" BCE":" av. J.-C.")):String(y);}

function allItems(){var e=isE(),epY={},out=[],seen={},P=(typeof PLACES!=="undefined"?PLACES:[]),B=(typeof BANQUE_SUJETS!=="undefined"?BANQUE_SUJETS:[]);
(window.PE_LATEST_EPISODES||[]).forEach(function(x){var xc=String(x.code||x.id||"").toUpperCase();if(xc&&x.year!=null)epY[xc]=x.year;if(x.placeId&&x.year!=null)epY[x.placeId]=x.year;});
P.forEach(function(p){seen[p.id]=1;var cu=String(p.subjectCode||p.code||"").toUpperCase();if(cu)seen[cu]=1;var d=(e&&p.en)?p.en:p.fr;
var y=(typeof p.year==="number")?p.year:(epY[p.id]!=null?epY[p.id]:(epY[cu]!=null?epY[cu]:pYr((p.fr||d).era,p.eraKey)));
out.push({uid:p.id,placeId:p.id,code:p.subjectCode||p.code,year:y,title:d.title,loc:d.location,era:d.era});});
B.forEach(function(s){var cu=String(s.code||"").toUpperCase();if((s.linkedPlaceId&&seen[s.linkedPlaceId])||seen[cu])return;seen[cu]=1;
var y=epY[cu]!=null?epY[cu]:pYr(s.eraPlace,s.themeKey);
out.push({uid:cu,placeId:s.linkedPlaceId||null,code:s.code,year:y,title:(e&&s.titleEn)||s.title,loc:(e&&s.siteEn)||s.site||s.eraPlace,era:(e&&s.eraPlaceEn)||s.eraPlace});});
return out.sort(function(a,b){return (a.year-b.year)||String(a.code||a.uid).localeCompare(String(b.code||b.uid),'fr',{numeric:true});});}

function getCurrentPlaceYear(pid){
  var target=pid||((typeof selectedPlaceId!=="undefined")?selectedPlaceId:"villa-deste");
  var hit=allItems().filter(function(x){return x.placeId===target;})[0];
  return hit?hit.year:1550;
}

function syncDrumsToCurrentPlace(pid){
  if(window.__peSetDrumsSilent)window.__peSetDrumsSilent(getCurrentPlaceYear(pid));
}

/* Pre-charge silencieusement le chapitre le plus proche dans les onglets Recit/Epoque/Puzzle/Quiz sans toucher aux rouleaux */
function preloadPlaceForTabs(pid){
  if(!pid||typeof window.selectPlace!=="function")return;
  var cur=(typeof selectedPlaceId!=="undefined")?selectedPlaceId:"";
  if(pid===cur)return;
  silentPlaceLoad=true;
  try{window.selectPlace(pid,false);}finally{silentPlaceLoad=false;}
}

function findEraKeyForYear(y){
  for(var i=1;i<ER.length;i++){
    if(y>=ER[i][5]&&y<=ER[i][6])return ER[i][0];
  }
  return "all";
}

function syncTabsState(activeTab){
  var map={index:"tabBtnIndex",story:"tabBtnStory",strata:"tabBtnStrata",games:"tabBtnGames",quiz:"tabBtnQuiz"};
  Object.keys(map).forEach(function(k){
    var btn=g(map[k]);if(!btn)return;
    var on=(k===activeTab);
    btn.classList.toggle("brass-tab-active",on);
    btn.classList.toggle("brass-tab",!on);
    btn.setAttribute("aria-selected",on?"true":"false");
  });
}

function syncTop(){
  var e=isE(),all=allItems();
  var T=function(k,a,b){if(g(k))g(k).textContent=e?a:b;};
  T("uiTabIndex","Contents","Sommaire");T("uiTabStory","Story","R\u00e9cit");T("uiTabStrata","Era","\u00c9poque");T("uiTabGames","Puzzle","Puzzle");T("uiTabQuiz","Quiz","Quiz");
  var bAll=g("scopeBtnAll87");if(bAll)bAll.textContent=e?("Full Atlas ("+all.length+")"):("Tout l\u2019Atlas ("+all.length+")");
}

/* Clic sur un choix du Sommaire : ouvre TOUJOURS l'onglet Recit directement dans le Manuscrit ! */
window.openMsIndexItem=function(pid,code){
  var targetId=pid;
  if(!targetId&&code){
    var cu=String(code).toUpperCase();
    var hit=allItems().filter(function(x){return String(x.code||"").toUpperCase()===cu&&x.placeId;})[0];
    if(hit)targetId=hit.placeId;
  }
  if(targetId){
    if(typeof window.selectPlace==="function")window.selectPlace(targetId,true);
    if(typeof window.switchDossierTab==="function")window.switchDossierTab("story");
    return;
  }
  var u=window.peGetEscaleUrl&&window.peGetEscaleUrl(code);if(u){location.href=u+(isE()?"?lang=en":"");return;}
};

function computeFilteredList(all){
  var e=isE(),ls=all.slice(),rSub=e?"Complete Atlas":"Tout l\u2019Atlas";
  if(activeYr!==null){
    ls.sort(function(a,b){return Math.abs(a.year-activeYr)-Math.abs(b.year-activeYr)||(a.year-b.year);});
    ls=ls.slice(0,24);
    rSub=(e?"Closest to ":"Autour de ")+fY(activeYr,e);
  }else if(activeEra!=="all"){
    var er0=ER.filter(function(x){return x[0]===activeEra;})[0];
    if(er0){
      ls=ls.filter(function(x){return x.year>=er0[5]&&x.year<=er0[6];});
      rSub=e?er0[2]:er0[1];
    }
  }
  return {list:ls,sub:rSub};
}

function drawIndex(){
  var L=g("indexLeftPage"),R=g("indexRightPage");if(!L||!R)return;
  var e=isE(),all=allItems(),fRes=computeFilteredList(all),ls=fRes.list,rSub=fRes.sub;
  var countPool=(activeYr!==null)?ls:all;
  var matchedEraKey=(activeYr!==null)?findEraKeyForYear(activeYr):activeEra;

  var H=function(k,t){return'<div class="arch-p-hdr"><span class="arch-p-kicker">'+k+'</span></div><h3 class="arch-p-title">'+t+'</h3>';};
  var hL=H(e?"Chronological Clasp":"Serrure Chronologique",e?"Historical Eras":"Traverser les \u00c9poques");
  hL+='<div class="mt-2 mb-2 flex flex-wrap items-center gap-1.5">'
    +'<button type="button" onclick="peRandomMsYear()" class="px-2.5 py-1 rounded-xs bg-[#6e2219] hover:bg-[#8b261d] text-[#fbf2de] border border-[#c89d51]/60 font-engraved text-[9.5px] font-bold uppercase tracking-wider cursor-pointer">\u2726 '+(e?"Random Year":"Ann\u00e9e au hasard")+'</button>'
    +((activeYr!==null||activeEra!=="all")?'<button type="button" onclick="peResetMsYear()" class="px-2.5 py-1 rounded-xs bg-[#23170e]/12 hover:bg-[#23170e]/22 text-[#1c1108] border border-[#6e4e22]/45 font-engraved text-[9.5px] font-bold uppercase tracking-wider cursor-pointer">\u2756 '+(e?"Show All":"Tout voir")+' ('+all.length+')</button>':'')
    +'</div>';
  if(activeYr!==null){
    hL+='<div class="mb-2 px-3 py-1.5 rounded border border-[#8b261d]/45 bg-[#8b261d]/10 flex items-center justify-between gap-2 text-xs">'
      +'<span class="font-bold text-[#8b261d]">'+(e?"Focused around ":"Centr\u00e9 autour de ")+fY(activeYr,e)+'</span>'
      +'<button type="button" onclick="peResetMsYear()" class="underline font-bold text-[#1c1108] cursor-pointer shrink-0">'+(e?"Reset":"Effacer")+'</button></div>';
  }
  ER.forEach(function(er){
    var cnt=er[0]==="all"?countPool.length:countPool.filter(function(x){return x.year>=er[5]&&x.year<=er[6];}).length;
    var on=(activeYr!==null)?(er[0]===matchedEraKey):(activeEra===er[0]);
    var zeroCls=(activeYr!==null&&cnt===0&&er[0]!=="all")?" ix-zero":"";
    hL+='<button type="button" onclick="peSetMsEra(\''+er[0]+'\')" class="ix-r'+(on?" ix-on":"")+zeroCls+'">'
      +'<div class="min-w-0 pr-1"><div class="ix-b uppercase">'+(e?er[2]:er[1])+'</div><div class="ix-s">'+(e?er[4]:er[3])+'</div></div>'
      +'<span class="ix-n shrink-0">'+cnt+'</span></button>';
  });
  L.innerHTML=hL;

  var curId=(typeof selectedPlaceId!=="undefined")?selectedPlaceId:"";
  var hR=H(rSub,(e?"Stops":"Escales")+" ("+ls.length+")")+'<div class="pe-index-list-scroll atlas-scroll pr-1 space-y-1.5">';
  ls.forEach(function(it){
    var on=(it.placeId&&it.placeId===curId);
    var act=e?"Read \u203a":"Lire \u203a";
    var pArg=it.placeId?("'"+it.placeId+"'"):("null");
    hR+='<button type="button" onclick="openMsIndexItem('+pArg+',\''+it.code+'\')" class="ix-r'+(on?" ix-on":"")+'">'
      +'<div class="min-w-0 pr-2"><div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"><span class="ix-yr shrink-0">'+fY(it.year,e)+'</span>'
      +'<span class="ix-b break-words">'+it.title+'</span></div><div class="ix-s break-words mt-0.5">'+it.loc+'</div></div>'
      +'<span class="ix-b shrink-0 text-[10.5px]">'+act+'</span></button>';
  });
  R.innerHTML=hR+'</div>';
  syncTop();
}
window.__peDrawMsIndex=drawIndex;

var oAp=window.applyTypedYear;
window.applyTypedYear=function(y,t){
  var n=parseInt(y,10);
  if(!isNaN(n)&&!lockEra){
    activeYr=n;activeEra="all";
    var p=g("panelIndex");
    if(p&&p.classList.contains("hidden")&&typeof window.switchDossierTab==="function")window.switchDossierTab("index");
    var fRes=computeFilteredList(allItems());
    if(fRes.list.length&&fRes.list[0].placeId){
      preloadPlaceForTabs(fRes.list[0].placeId);
    }
  }
  var r=oAp?oAp.apply(this,arguments):null;
  drawIndex();
  return r;
};

window.peSetMsEra=function(k){
  activeEra=k;activeYr=null;
  var all=allItems(),er=ER.filter(function(x){return x[0]===k;})[0];
  if(er&&er[7]!==null){
    var eraStops=all.filter(function(x){return x.year>=er[5]&&x.year<=er[6];});
    if(eraStops.length){
      eraStops.sort(function(a,b){return Math.abs(a.year-er[7])-Math.abs(b.year-er[7]);});
      var lead=eraStops[0];
      preloadPlaceForTabs(lead.placeId);
      if(window.__peSetDrumsSilent)window.__peSetDrumsSilent(lead.year);
    }
  }else{
    syncDrumsToCurrentPlace();
  }
  drawIndex();
};

window.peResetMsYear=function(){activeYr=null;activeEra="all";lockEra=true;if(window.clearYearFilter)window.clearYearFilter();lockEra=false;syncDrumsToCurrentPlace();drawIndex();};
window.peRandomMsYear=function(){var all=allItems();if(!all.length)return;var pick=all[Math.floor(Math.random()*all.length)];window.applyTypedYear(pick.year);};

if(typeof window.selectPlace==="function"&&!window.selectPlace.__peDrumSync){
  var oSelP=window.selectPlace;
  var wSelP=function(pid){
    var res=oSelP.apply(this,arguments);
    if(!silentPlaceLoad){
      activeYr=null;
      syncDrumsToCurrentPlace(pid);
    }
    return res;
  };
  wSelP.__peDrumSync=true;
  window.selectPlace=wSelP;
}

var oSw=window.switchDossierTab;
window.switchDossierTab=function(t){
  if(t!=="index"&&activeYr!==null){
    /* Si l'utilisateur quitte le Sommaire apres avoir tourne une annee, synchroniser proprement les tambours sur le chapitre retenu */
    syncDrumsToCurrentPlace();
  }
  if(oSw)oSw(t);
  syncTabsState(t);
  if(t==="index")drawIndex();
};

var oSl=window.setLanguage;window.setLanguage=function(l){if(oSl)oSl(l);setTimeout(drawIndex,35);};
setTimeout(function(){syncTop();syncTabsState("story");syncDrumsToCurrentPlace();drawIndex();},260);})();
