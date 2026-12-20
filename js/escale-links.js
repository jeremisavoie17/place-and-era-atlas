/* PLACE & ERA - LIENS SEO PLEINE CARTE (CLIC DROIT URL NATIF) + MENU MEDAILLONS + RETOUR SCROLL */
(function () { var KEY = 'pe_catalog_return_state_v1';
function injectCss(){if(document.getElementById('pe-dir-v3-css'))return;var s=document.createElement('style');s.id='pe-dir-v3-css';
  s.textContent='#editorialDirectoryGrid article{position:relative;cursor:pointer}#editorialDirectoryGrid article img{pointer-events:none;'
  +'-webkit-user-drag:none}#editorialDirectoryGrid article .pe-card-full-link{position:absolute;inset:0;z-index:18;display:block;border-radius:inherit}'
  +'#editorialDirectoryGrid article [onclick*="toggleHeartVote"]{position:relative;z-index:28}#banqueCollectionBar,#scopeBtnGlobe,#scopeBtnAll87'
  +'{display:none!important}#directorySection .rounded-2xl{background:transparent!important;border:0!important;padding:0!important}'
  +'#directorySection .rounded-2xl>.flex{justify-content:center!important}#directorySection .rounded-2xl>.flex>.inline-flex{display:none!important}'
  +'#directorySection .rounded-2xl>.flex>div:last-child{max-width:460px;width:100%}#directorySection .rounded-2xl input{background:#140d08!important;'
  +'border-color:rgba(223,193,123,.45)!important}';document.head.appendChild(s);}
function slugUrl(k){var m=window.PE_ESCALE_SLUGS||{},s=m[k]||m[String(k||'').toUpperCase()];return s?('escales/'+s+'/'):null;}
window.peGetEscaleUrl=slugUrl; window.peSaveCatalogReturnState=function(){try{
  var i=document.querySelector('input[oninput*="handleDirectoryFilterSearch"]');sessionStorage.setItem(KEY,JSON.stringify({ts:Date.now(),
  scrollY:window.scrollY||window.pageYOffset||0,theme:(typeof activeTheme!=='undefined')?activeTheme:'all',
  era:(typeof activeEra!=='undefined')?activeEra:'all',scope:'all87',query:i?i.value:''}));}catch(e){}};
function findEp(k){var E=window.PE_LATEST_EPISODES||[];if(!E.length||!k)return null;var u=String(k).toUpperCase(),l=String(k).toLowerCase(),
  sl=(window.PE_ESCALE_SLUGS||{})[k]||(window.PE_ESCALE_SLUGS||{})[u]||l;
  for(var i=0;i<E.length;i++){if(String(E[i].id||'').toUpperCase()===u||String(E[i].slug||'').toLowerCase()===sl)return E[i];}return null;}
function addBadge(c,k){var ep=findEp(k);if(!ep)return;var e=(typeof lang!=='undefined'&&lang==='en'),h=c.querySelector('div.relative,a.relative');
  if(h&&!h.querySelector('.pe-dir-film-pill')){var p=document.createElement('span');p.className='pe-dir-film-pill absolute bottom-2.5 right-2.5 z-10 '
    +'px-2.5 py-0.5 rounded-full bg-[#8b261d]/95 border border-[#f0d28a]/80 text-[#fbf4e4] text-[10px] font-engraved font-bold uppercase shadow-md';
    p.textContent='\u25b6 Film \u00b7 '+(ep.dur||'01:20');h.appendChild(p);}
  var cta=c.querySelector('div.border-t a,div.border-t button:not([onclick*="toggleHeartVote"])');
  if(cta)cta.textContent=e?'\u25b6 Watch Film & Chronicle \u2192':'\u25b6 Voir le film & la chronique \u2192';}
function upgrade(){injectCss();var g=document.getElementById('editorialDirectoryGrid');if(!g)return;
  g.querySelectorAll('article').forEach(function(c){if(c.dataset.seoLinked==='1')return;var k=null,els=c.querySelectorAll('[onclick]');
  for(var i=0;i<els.length;i++){var oc=els[i].getAttribute('onclick')||'',
    m=oc.match(/(?:openBanqueSubjectModal|selectPlaceAndOpenManuscript|focusStopOnGlobe|toggleHeartVote)\(['"]([^'"]+)['"]/);
    if(m){k=m[1];if(oc.indexOf('toggleHeartVote')<0)break;}} var url=k?slugUrl(k):null;if(!url)return;c.dataset.seoLinked='1';
  els.forEach(function(el){if((el.getAttribute('onclick')||'').indexOf('toggleHeartVote')<0)el.removeAttribute('onclick');});
  if(!c.querySelector('.pe-card-full-link')){var ov=document.createElement('a');ov.href=url;ov.className='pe-card-full-link';
    var h3=c.querySelector('h3,h4');if(h3)ov.setAttribute('aria-label',h3.textContent.trim());
    ov.addEventListener('click',function(){window.peSaveCatalogReturnState();});c.appendChild(ov);} addBadge(c,k);});}
function hook(){var fn=window.renderEditorialDirectory;if(typeof fn==='function'&&!fn._peV3){var w=function(){var r=fn.apply(this,arguments);
  upgrade();return r;};w._peV3=true;window.renderEditorialDirectory=renderEditorialDirectory=w;}
  if(typeof directoryScope!=='undefined'&&directoryScope!=='all87'&&window.setDirectoryScope)window.setDirectoryScope('all87');upgrade();}
function restore(){try{var p=new URLSearchParams(window.location.search),m=p.get('manuscrit');if(m&&typeof selectPlace==='function'){
  selectPlace(m,true);var ms=document.getElementById('manuscriptSection');if(ms)setTimeout(function(){ms.scrollIntoView({behavior:'smooth'});},160);
  return;}}catch(e){} try{var r=sessionStorage.getItem(KEY);if(!r)return;sessionStorage.removeItem(KEY);var st=JSON.parse(r);
  if(!st||(Date.now()-(st.ts||0))>18e5)return;if(st.theme&&st.theme!=='all'&&window.filterByTheme)window.filterByTheme(st.theme);
  if(st.query){var i=document.querySelector('input[oninput*="handleDirectoryFilterSearch"]');if(i)i.value=st.query;
    if(window.handleDirectoryFilterSearch)window.handleDirectoryFilterSearch(st.query);} hook();
  setTimeout(function(){window.scrollTo(0,st.scrollY||0);},90);setTimeout(function(){window.scrollTo(0,st.scrollY||0);},260);}catch(e){}}
function boot(){hook();restore();} window.addEventListener('pageshow',function(){setTimeout(boot,80);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,160);});else setTimeout(boot,140);})();