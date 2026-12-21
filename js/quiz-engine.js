(function(){
var ac=null,snd=true;try{if(localStorage.getItem("pe_quiz_sound")==="0")snd=false;}catch(e){}
function beep(k){if(!snd)return;try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  ac=ac||new C();if(ac.state==="suspended")ac.resume().catch(function(){});var t0=ac.currentTime;
  function o(tp,f1,f2,dl,du,gn){var x=ac.createOscillator(),g=ac.createGain();x.type=tp;
    x.frequency.setValueAtTime(f1,t0+dl);if(f2)x.frequency.exponentialRampToValueAtTime(f2,t0+dl+du*.9);
    g.gain.setValueAtTime(gn,t0+dl);g.gain.exponentialRampToValueAtTime(.001,t0+dl+du);
    x.connect(g);g.connect(ac.destination);x.start(t0+dl);x.stop(t0+dl+du+.01);}
  if(k==="wrong"){o("sawtooth",196,120,0,.18,.15);o("sawtooth",146,90,.13,.19,.15);}
  else if(k==="right"){[523.25,659.25,783.99,1046.5].forEach(function(f,i){o(i<3?"triangle":"sine",f,0,.065*i,.32,.15);});}
  else o("triangle",260,95,0,.05,.1);}catch(e){}}
function bank(){return window.PE_QUIZ_BANK||[];}
function isEn(){return typeof lang!=="undefined"&&lang==="en";}
function shuf(a){for(var b=a.slice(),i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=b[i];b[i]=b[j];b[j]=t;}return b;}
var st={lv:0,rg:"all",era:"all",deck:[],i:0,sc:0,sk:0,ans:false,ok:false,ci:-1,ch:[],err:[]},ALIAS={"QUIZ-001":"S-99"};
var RG_FR={all:"Tout",acadie:"Acadie",firstnations:"Premi\u00e8res Nations",canada:"Canada",namerica:"Am\u00e9rique du Nord",
  europe:"Europe",asia:"Asie",engineering:"Ing\u00e9nierie"};
var RG_EN={all:"All",acadie:"Acadia",firstnations:"First Nations",canada:"Canada",namerica:"North America",
  europe:"Europe",asia:"Asia",engineering:"Engineering"};
function findEpIdx(c){var E=window.PE_LATEST_EPISODES||[],S=window.PE_ESCALE_SLUGS||{},P=window.PLACES||[];
  if(!c||!E.length)return -1;var raw=ALIAS[c]||c,up=String(raw).toUpperCase(),lo=String(raw).toLowerCase();
  var sl=String(S[raw]||S[up]||lo).toLowerCase();
  P.forEach(function(p){if(String(p.code||"").toUpperCase()===up)sl=String(p.id||sl).toLowerCase();});
  for(var i=0;i<E.length;i++){if(String(E[i].id||"").toUpperCase()===up||String(E[i].slug||"").toLowerCase()===sl)return i;}
  return -1;}
function prep(){st.ans=false;st.ci=-1;var g=st.deck[st.i];if(!g){st.ch=[];return;}var e=isEn();
  var a=[{t:e?g.ansEn:g.ansFr,ok:true}].concat((e?g.wrongEn:g.wrongFr).map(function(w){return{t:w,ok:false};}));
  st.ch=a.length===2?a:shuf(a);}
function deal(retry){var B=bank(),L;if(retry&&st.err.length){var S=new Set(st.err);L=B.filter(function(q){return S.has(q.id);});}
  else L=B.filter(function(q){var okL=!st.lv||q.level===st.lv;
    var okR=st.rg==="all"||q.region===st.rg||(q.themes&&q.themes.indexOf(st.rg)>=0),y=q.year;
    var okE=st.era==="all"||(st.era==="anc"?y<500:st.era==="med"?y>=500&&y<1450:st.era==="mod"?y>=1450&&y<1800:y>=1800);
    return okL&&okR&&okE;});st.deck=shuf(L).slice(0,10);st.i=0;st.sc=0;st.sk=0;st.err=[];prep();}
function draw(){var m=document.getElementById("peQuizAppMount");if(!m)return;var e=isEn(),R=e?RG_EN:RG_FR;
var msk=document.getElementById("uiMsSectionKicker"),mst=document.getElementById("uiMsSectionTitle"),msd=document.getElementById("uiMsSectionDesc");if(msk)msk.textContent=e?"Reading Room \u00b7 Chronicles, Daily Life & Puzzle":"Cabinet de Lecture \u00b7 Chroniques, Mode de Vie & Puzzle";if(mst)mst.textContent=e?"Turn the Pages of the Grand Manuscript":"Feuilleter le Grand Manuscrit";if(msd)msd.textContent=e?"Browse the 120-chronicle Contents, read period narratives, or spin the year rollers.":"Parcourez le Sommaire des 120 escales, lisez les r\u00e9cits d\u2019\u00e9poque ou tournez les rouleaux de l\u2019ann\u00e9e";var ft=document.getElementById("uiQuizFolderTab");if(ft)ft.textContent=e?"FILE NO. IV \u00b7 ARCHIVAL OBSERVATION DOSSIER":"DOSSIER N\u00b0 IV \u00b7 CABINET D\u2019ARCHIVES & OBSERVATION";var d=document.getElementById("uiQuizDesc");if(d)d.textContent=e?"Choose an observation tier, a region, or an era."
:"Choisissez un palier d\u2019observation, une r\u00e9gion ou une \u00e9poque.";
var T=[[0,e?"All Tiers":"Tous"],[1,"\u2605 I \u00b7 Observation"],[2,e?"\u2605\u2605 II \u00b7 Chronicle":"\u2605\u2605 II \u00b7 Chronique"],
[3,"\u2605\u2605\u2605 III \u00b7 Archives"]].map(function(x){return'<button type="button" onclick="peQuizF(\'lv\','+x[0]+')" class="pe-qtab'
+(st.lv===x[0]?" on":"")+'">'+x[1]+'</button>';}).join(""),G=Object.keys(RG_FR).map(function(k){return'<button type="button" '
+'onclick="peQuizF(\'rg\',\''+k+'\')" class="pe-qreg'+(st.rg===k?" on":"")+'">'+(R[k]||k)+'</button>';}).join("");
var E=[["all",e?"All Eras":"Toutes \u00e9poques"],["anc",e?"Antiquity":"Antiquit\u00e9"],["med",e?"Middle Ages":"Moyen \u00c2ge"],
["mod","1450\u20131800"],["cnt","1800+"]].map(function(x){return'<option value="'+x[0]+'"'+(st.era===x[0]?" selected":"")+'>'+x[1]+'</option>';
}).join(""),hdr='<div class="pe-qhdr"><div class="pe-qtabs">'+T+'</div><div class="flex items-center gap-2 text-[11px] font-engraved">'
+'<span class="text-[#d6c29b]">Score <strong class="text-[#fbf4e4]">'+st.sc+'</strong></span><span class="text-[#dfc17b]/40">|</span>'
+'<span class="text-[#d6c29b]">'+(e?"Streak":"S\u00e9rie")+' <strong class="text-[#f0d28a]">'+st.sk+'</strong></span><button type="button" '
+'onclick="peQuizSnd()" class="pe-qsnd">'+(snd?"\ud83d\udd0a":"\ud83d\udd07")+'</button></div></div><div class="pe-qsub"><div class="pe-qregs">'
+G+'</div><select onchange="peQuizF(\'era\',this.value)" class="pe-qsel">'+E+'</select></div>',b="";
if(!st.deck.length){b='<div class="p-10 text-center space-y-4"><p class="pe-qempty-txt font-editorial text-xl text-[#2a1d10]">'+(e?"No matching cards."
:"Aucune carte pour ces filtres.")+'</p><button type="button" onclick="peQuizReset()" class="pe-qpill on">'+(e?"Reset":"R\u00e9initialiser")
+'</button></div>';}else if(st.i>=st.deck.length){var p=Math.round(st.sc/st.deck.length*100);b='<div class="p-8 text-center space-y-5">'
+'<p class="pe-qsum-kicker font-engraved text-xs uppercase tracking-[0.24em] text-[#6e4f1f] font-bold">'+(e?"Exploration Summary":"Bilan d\u2019Exploration")+'</p>'
+'<h3 class="pe-qsum-score font-engraved text-4xl font-bold text-[#1b1208]">'+st.sc+' / '+st.deck.length+' ('+p+' %)</h3><div class="flex flex-wrap '
+'justify-center gap-3 pt-2">'+(st.err.length?'<button type="button" onclick="peQuizGo(1)" class="px-5 py-2.5 rounded bg-[#8b261d] border '
+'border-[#fca5a5] font-engraved text-xs font-bold uppercase text-[#fef2f2] cursor-pointer">\u2715 '+(e?"Retry ("+st.err.length+")"
:"Rejouer mes erreurs ("+st.err.length+")")+'</button>':'')+'<button type="button" onclick="peQuizGo(0)" class="px-5 py-2.5 rounded '
+'bg-[#dfc17b] text-[#140d08] font-engraved text-xs font-bold uppercase cursor-pointer">\u21bb '+(e?"New Deck":"Nouveau paquet")
+'</button></div></div>';}else{var g=st.deck[st.i],L=["A","B","C","D"],ov=st.ans?(st.ok?'<div class="pe-qov ok"><div class="pe-qst ok">'
+'<div>\u2713</div><div class="text-xs mt-1">'+(e?"Correct!":"Exact !")+'</div></div></div>':'<div class="pe-qov bad"><div class="pe-qst bad">'
+'<div>\u2715</div><div class="text-xs mt-1">'+(e?"See explanation":"Voir l\u2019explication")+'</div></div></div>'):"";
var ch=st.ch.map(function(c,k){var cl="pe-qch",lt=L[k]||"\u2022";if(st.ans){if(c.ok){cl+=" ok";lt="\u2713";}else if(k===st.ci){cl+=" bad";
lt="\u2715";}}return'<button type="button" '+(st.ans?"disabled ":"")+'onclick="peQuizAns('+k+')" class="'+cl+'"><span class="pe-qltr">'+lt
+'</span><span class="font-medium">'+c.t+'</span></button>';}).join(""),yr=g.year<0?Math.abs(g.year)+(e?" BCE":" av. J.-C."):g.year,x="";
if(st.ans){var ei=findEpIdx(g.code||g.placeId||g.id),ep=ei>=0?window.PE_LATEST_EPISODES[ei]:null,act=ep?'<button type="button" '
+'onclick="peOpenEpisode('+ei+')" class="px-4 py-2.5 rounded bg-[#8b261d] hover:bg-[#a32e23] border border-[#f0d28a]/80 font-engraved '
+'text-[11px] font-bold uppercase tracking-wider text-[#fbf4e4] cursor-pointer">\u25b6 '+(e?"Watch Video Episode":"Regarder l\u2019\u00e9pisode"
)+' ('+(ep.dur||"01:20")+')</button>':'<button type="button" onclick="peVoteQuizSubject(\''+(g.code||g.id)+'\')" class="px-4 py-2.5 rounded '
+'bg-[#24170d] border border-[#dfc17b]/60 font-engraved text-[11px] font-bold uppercase tracking-wider text-[#f6e0b3] hover:bg-[#352213] '
+'cursor-pointer">\u2665 '+(e?"Vote to Produce Video":"Voter pour produire cet \u00e9pisode")+'</button>';
x='<div class="pe-qexp-box mt-5 p-4 sm:p-5 rounded-lg space-y-3"><div class="flex flex-wrap items-center justify-between'
+' gap-2"><span class="font-engraved text-[11px] uppercase tracking-wider text-[#dfc17b]">'+((e?g.placeEn:g.placeFr)||"")+' \u00b7 '+yr+'</span>'
+(g.srcUrl?'<a href="'+g.srcUrl+'" target="_blank" rel="noopener" class="text-[11px] text-[#cbbca4] underline">'+(g.srcLabel||"Source")+' \u2197'
+'</a>':'')+'</div><p class="font-editorial text-base sm:text-lg text-[#f2e6d0] leading-relaxed">'+((e?g.expEn:g.expFr)||"")+'</p><div '
+'class="flex flex-wrap items-center justify-between gap-3 pt-1">'+act+'<button type="button" onclick="peQuizNx()" class="px-5 py-2.5 rounded '
+'bg-[#dfc17b] text-[#140d08] font-engraved text-xs font-bold uppercase cursor-pointer">'+(st.i+1>=st.deck.length?(e?"Final Score \u2192"
:"Voir mon bilan \u2192"):(e?"Next Card \u2192":"Carte suivante \u2192"))+'</button></div></div>';}
/*PE_Q_P3*/
var qt="\x26"+"quot;";
var fb="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 315">'
  +'<rect width="560" height="315" fill="#160e08"/><rect x="16" y="16" width="528" height="283" rx="6" fill="none" '
  +'stroke="#dfc17b" stroke-opacity=".4"/></svg>').replace(/"/g,qt);
var al=((e?g.placeEn:g.placeFr)||"").replace(/"/g,qt);
b='<div class="pe-qvis"><img src="'+(g.img||fb)+'" alt="'+al+'" data-fb="'+fb+'" '
  +'onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute(\'data-fb\');}" />'
  +'<span class="pe-qcnt">'+(st.i+1)+' / '+st.deck.length+'</span>'+ov+'</div>'
  +'<div class="p-5 sm:p-7 space-y-5"><h3 class="pe-qquestion-title font-editorial text-xl sm:text-2xl font-bold text-[#1b1208] leading-snug">'
  +((e?g.qEn:g.qFr)||"")+'</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'+ch+'</div>'+x+'</div>';}
var cls="pe-qcard max-w-3xl mx-auto overflow-hidden"+(st.ans&&st.i<st.deck.length?(st.ok?" ok":" bad"):"");
m.innerHTML='<div class="'+cls+'">'+hdr+b+'</div>';}
window.peVoteQuizSubject=function(c){if(typeof window.toggleHeartVote==="function")window.toggleHeartVote(c);
  if(typeof window.showToast==="function")window.showToast(isEn()?"Vote recorded for studio production!"
    :"Vote enregistr\u00e9 pour la production vid\u00e9o !");};
window.peQuizF=function(k,v){beep("flip");if(k==="lv")st.lv=+v;if(k==="rg")st.rg=v;if(k==="era")st.era=v;deal(false);draw();};
window.peQuizReset=function(){beep("flip");st.lv=0;st.rg="all";st.era="all";deal(false);draw();};
window.peQuizSnd=function(){snd=!snd;try{localStorage.setItem("pe_quiz_sound",snd?"1":"0");}catch(e){}if(snd)beep("flip");draw();};
window.peQuizAns=function(k){if(st.ans)return;var g=st.deck[st.i],c=st.ch[k];if(!g||!c)return;st.ans=true;st.ci=k;st.ok=!!c.ok;
  if(c.ok){st.sc++;st.sk++;beep("right");}else{st.sk=0;if(st.err.indexOf(g.id)<0)st.err.push(g.id);beep("wrong");}draw();};
window.peQuizNx=function(){beep("flip");st.i++;if(st.i<st.deck.length)prep();draw();};
window.peQuizGo=function(r){beep("flip");deal(!!r);draw();};
function boot(){deal(false);draw();var o=window.setLanguage;if(typeof o==="function"&&!o._peQ2){
  var w=function(l){o(l);prep();draw();};w._peQ2=true;window.setLanguage=w;}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,150);});
else setTimeout(boot,150);})();
