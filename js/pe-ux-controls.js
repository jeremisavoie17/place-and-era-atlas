/* PLACE & ERA - CONTROLES UX (PASCALINE CHRONO + CARROUSELS + EARTH 3D) */
(function () { var epPage = 0, PAGE_SIZE = 4, chronoYr = null, EARTH_BASE = 'https://earth.google.com/web/@';
function isEn(){return typeof lang!=='undefined'&&lang==='en';} function fmtYr(y,e){return y<0?(Math.abs(y)+(e?' BCE':' av. J.-C.')):String(y);}
function byId(i){return document.getElementById(i);} function getEps(){return Array.isArray(window.PE_LATEST_EPISODES)?window.PE_LATEST_EPISODES:[];}
function getYrs(){var s={};getEps().forEach(function(e){if(e.year!=null)s[e.year]=1;});return Object.keys(s).map(Number).sort(function(a,b){return a-b;});}
function injectUxStyles(){if(byId('pe-ux-v2-styles'))return;var st=document.createElement('style');st.id='pe-ux-v2-styles';
  st.textContent='.pe-ep-nav-bar{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 auto 18px}.pe-ep-arrow{width:40px;'
  +'height:40px;border-radius:9999px;border:1px solid rgba(223,193,123,.5);background:rgba(20,14,10,.92);color:#f7efe0;font-size:21px;line-height:1;'
  +'display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s}.pe-ep-arrow:hover{background:#8b261d;'
  +'border-color:#f3d999;transform:scale(1.05)}.pe-ep-page-ind{font-family:Cinzel,Georgia,serif;font-size:11px;letter-spacing:.18em;color:#dfc17b;'
  +'text-transform:uppercase;min-width:116px;text-align:center}.pe-yr-hit{box-shadow:0 0 0 2px #f0d28a,0 14px 28px rgba(0,0,0,.75)!important}'
  +'#quizSection img,#interactiveQuizSection img{object-fit:cover;object-position:center 28%}';document.head.appendChild(st);}
function findEpisodesGrid(){var m=byId('peEpisodesMount');return(m&&m.querySelector('div.grid'))||byId('peLatestGrid');}
window.peSyncChrono=function(){if(document.getElementById('pascalinePlateWrap'))return;var el=byId('chronoEraLabel');if(!el)return;var e=isEn(),E=getEps();
  if(chronoYr===null){el.textContent=e?'Timeline \u00b7 All Chronicles ('+E.length+')':'Chronologie \u00b7 Tous les r\u00e9cits ('+E.length+')';return;}
  var yT=chronoYr<0?fmtYr(chronoYr,e):(e?'Year ':'An ')+chronoYr,ex=E.some(function(x){return x.year===chronoYr;});
  el.textContent=ex?(yT+' \u00b7 '+(e?'Contemporary Chronicles':'R\u00e9cits de l\u2019\u00e9poque')):((e?'Around ':'Autour de ')+yT);};
function applyPage(){var g=findEpisodesGrid(),ind=byId('peLatestPageInd'),E=getEps();if(!g||!ind)return;var cs=Array.from(g.children);
  var ord=cs.map(function(_,i){return i;});if(chronoYr!==null&&E.length===cs.length)ord.sort(function(a,b){
    var d=Math.abs(E[a].year-chronoYr)-Math.abs(E[b].year-chronoYr);return d!==0?d:(E[a].year-E[b].year);});
  var tp=Math.max(1,Math.ceil(ord.length/PAGE_SIZE));if(epPage>=tp)epPage=0;if(epPage<0)epPage=tp-1;var st=epPage*PAGE_SIZE;
  var vis=ord.slice(st,st+PAGE_SIZE);cs.forEach(function(c){c.style.display='none';c.style.order='';c.classList.remove('pe-yr-hit');});
  vis.forEach(function(idx,k){var c=cs[idx];c.style.display='';c.style.order=String(k);if(chronoYr!==null&&E[idx]&&E[idx].year===chronoYr)
    c.classList.add('pe-yr-hit');});ind.textContent=(st+1)+'\u2013'+Math.min(ord.length,st+PAGE_SIZE)+' / '+ord.length;window.peSyncChrono();}
function wireChrono(){if(window.__peChW)return;window.__peChW=true;var oA=window.applyTypedYear;window.applyTypedYear=function(y){
  var n=parseInt(y,10);if(!isNaN(n)){chronoYr=n;epPage=0;}var r=oA?oA.apply(this,arguments):null;applyPage();return r;};
  var oC=window.clearYearFilter;window.clearYearFilter=function(){chronoYr=null;epPage=0;var r=oC?oC.apply(this,arguments):null;
  applyPage();setTimeout(window.peSyncChrono,40);return r;};window.peStepChronoYear=function(d){var ys=getYrs();if(!ys.length)return;
  var nx=d<0?ys[ys.length-1]:ys[0];if(chronoYr!==null){var f=ys.filter(function(y){return d>0?y>chronoYr:y<chronoYr;});
    if(f.length)nx=d>0?f[0]:f[f.length-1];}var inp=byId('chronoYearInput');if(inp)inp.value=nx;window.applyTypedYear(nx);};
  window.peSpinRandomEpisodeYear=function(){var ys=getYrs();if(!ys.length)return;var pl=ys.filter(function(y){return y!==chronoYr;});
    var a=pl.length?pl:ys,nx=a[Math.floor(Math.random()*a.length)],inp=byId('chronoYearInput');if(inp)inp.value=nx;window.applyTypedYear(nx);};}
function setupEpisodesCarousel(){var E=getEps(),g=findEpisodesGrid(),m=byId('peEpisodesMount');if(!g||!m)return;
  var tb=m.querySelector('button[onclick*="peToggleAllEpisodes"]');if(tb&&g.children.length<E.length&&!window.__peExp){
  window.__peExp=true;tb.click();window.__peExp=false;g=findEpisodesGrid();tb=m.querySelector('button[onclick*="peToggleAllEpisodes"]');}
  if(tb&&tb.parentElement)tb.parentElement.style.display='none';if(!g)return;if(!byId('peLatestCarouselPrev')){var b=document.createElement('div');
  b.className='pe-ep-nav-bar';b.innerHTML='<button type="button" id="peLatestCarouselPrev" class="pe-ep-arrow">\u2039</button><span id="peLatestPageInd"'
  +' class="pe-ep-page-ind"></span><button type="button" id="peLatestCarouselNext" class="pe-ep-arrow">\u203a</button>';g.parentNode.insertBefore(b,g);
  byId('peLatestCarouselPrev').onclick=function(){epPage--;applyPage();};byId('peLatestCarouselNext').onclick=function(){epPage++;applyPage();};}
  applyPage();} function hookEpisodeRenderer(){var oR=window.peRenderEpisodes;if(typeof oR==='function'&&!oR.__peH){
  var wR=function(){var r=oR.apply(this,arguments);if(!window.__peExp)setupEpisodesCarousel();return r;};wR.__peH=true;window.peRenderEpisodes=wR;}}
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

/*PE_CANADA_RAIL*/ ;(function(){ var cPage=0,PS=4,MS='media/sujets/';
var r1=/acadie|nouveau-brunswick|miramichi|wolastoq|chignectou|grand-pr|sainte-croix|port-royal/i;
var r2=/louisbourg|halifax|labrador|red-bay|terre-neuve|meadows/i;
var r3=new RegExp('qu[\u00e9e]bec|montr[\u00e9e]al|saint-maurice|wendake|canada|ontario|rideau|'
  +'grand portage|alberta|saskatchewan|batoche|colombie-britannique|haida|nunavut|igloolik','i');
function isE(){return typeof lang!=='undefined'&&lang==='en';}
function fYr(y,e){return y<0?(Math.abs(y)+(e?' BCE':' av. J.-C.')):String(y);}
function esc(s){return String(s||"").replace(/\x26/g,"\x26"+"amp;").replace(/"/g,"\x26"+"quot;").replace(/</g,"\x26"+"lt;");}
window.peBuildEpisodeCardHtml=function(ep,idx,e){
  var t=e?ep.titleEn:ep.titleFr,b=e?ep.badgeEn:ep.badgeFr,p=e?ep.placeEn:ep.placeFr,d=e?ep.descEn:ep.descFr;
  var c1='px-2.5 py-1 rounded bg-[#140d08]/90 border border-[#dfc17b]/45 font-engraved text-[10px] '
    +'uppercase tracking-widest text-[#f6e0b3] truncate max-w-[74%]';
  var c2='px-2 py-0.5 rounded bg-[#140d08]/85 border border-[#dfc17b]/40 font-engraved text-[10px] font-bold text-[#dfc17b]';
  var c3='w-14 h-14 rounded-full bg-[#140d08]/80 border-2 border-[#dfc17b] flex items-center justify-center '
    +'text-[#fbf4e4] text-xl shadow-xl group-hover:scale-110 group-hover:bg-[#8b261d] transition-all';
  return '<article onclick="peOpenEpisode('+idx+')" class="pe-vcard group"><img src="'+MS+ep.poster+'" alt="'+esc(t)+'" '
  +'class="pe-vmedia" loading="lazy" /><div class="pe-vshade"></div><div class="absolute top-3.5 left-3.5 right-3.5 flex '
  +'items-center justify-between gap-2 z-10"><span class="'+c1+'">'+esc(b)+'</span><span class="'+c2+'">'+ep.dur+'</span></div>'
  +'<div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"><div class="'+c3+'">\u25b6</div></div>'
  +'<div class="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-2 z-10"><div class="font-engraved text-[11px] uppercase '
  +'tracking-[0.18em] text-[#dfc17b]">'+esc(p)+' \u00b7 '+fYr(ep.year,e)+'</div><h3 class="font-editorial text-lg sm:text-xl '
  +'font-bold text-[#fbf4e4] leading-snug">'+esc(t)+'</h3><p class="text-xs text-[#d6c5a9] line-clamp-2">'+esc(d)+'</p></div></article>';};
function listCan(){var E=Array.isArray(window.PE_LATEST_EPISODES)?window.PE_LATEST_EPISODES:[],out=[];
  E.forEach(function(ep,i){var h=[ep.slug,ep.badgeFr,ep.placeFr,ep.titleFr].join(' ');
    var tr=r1.test(h)?1:(r2.test(h)?2:(r3.test(h)?3:0));if(tr)out.push({ep:ep,idx:i,tr:tr});});
  return out.sort(function(a,b){return a.tr-b.tr||a.idx-b.idx;});}
window.peStepCanadaPage=function(d){cPage+=d;window.peRenderCanadaEpisodes();};
window.peRenderCanadaEpisodes=function(){var m=document.getElementById('peCanadaEpisodesMount');if(!m)return;
  var e=isE(),g=function(i){return document.getElementById(i);};
  if(g('uiCanKicker'))g('uiCanKicker').textContent=e?'Regional Collection \u00b7 North America':'Collection R\u00e9gionale \u00b7 Am\u00e9rique du Nord';
  if(g('uiCanTitle'))g('uiCanTitle').textContent=e?'Acadia, New Brunswick & Canada':'Acadie, Nouveau-Brunswick & Canada';
  if(g('uiCanDesc'))g('uiCanDesc').textContent=e?'From Bay of Fundy aboiteaux and New Brunswick rivers to northern shipyards, ironworks, and camps.'
    :'Des aboiteaux de Fundy et des rivi\u00e8res du Nouveau-Brunswick aux chantiers, forges et campements du Nord.';
  var L=listCan();if(!L.length)return;var tp=Math.max(1,Math.ceil(L.length/PS));if(cPage>=tp)cPage=0;if(cPage<0)cPage=tp-1;
  var st=cPage*PS,sl=L.slice(st,st+PS),ind=(st+1)+'\u2013'+Math.min(L.length,st+PS)+' / '+L.length;
  m.innerHTML='<div class="pe-ep-nav-bar"><button type="button" onclick="peStepCanadaPage(-1)" class="pe-ep-arrow">\u2039</button>'
    +'<span class="pe-ep-page-ind">'+ind+'</span><button type="button" onclick="peStepCanadaPage(1)" class="pe-ep-arrow">\u203a</button></div>'
    +'<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">'
    +sl.map(function(x){return window.peBuildEpisodeCardHtml(x.ep,x.idx,e);}).join('')+'</div>';};
document.addEventListener('click',function(ev){if(ev.target&&ev.target.closest&&ev.target.closest('#langBtnFr,#langBtnEn,[onclick*="setLanguage"]'))
  setTimeout(window.peRenderCanadaEpisodes,65);});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',
  window.peRenderCanadaEpisodes);else window.peRenderCanadaEpisodes();setTimeout(window.peRenderCanadaEpisodes,450);})();