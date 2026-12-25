(function(){
  var cur='fr', em=['placeandera','gmail.com'].join('@'), G=function(i){return document.getElementById(i);};
  var M={fr:{t:'\u00c0 propos & Contact \u2014 PLACE & ERA',s:'Message Place & Era',c:'Adresse copi\u00e9e : '},
         en:{t:'About & Contact \u2014 PLACE & ERA',s:'Message for Place & Era',c:'Email copied: '}};
  try{var q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('place_era_lang')||localStorage.getItem('pe_lang');if(q==='en'||(!q&&s==='en'))cur='en';}catch(e){}
  if(G('peYear'))G('peYear').textContent=String(new Date().getFullYear()); if(G('studioEmailDisplay'))G('studioEmailDisplay').textContent=em;
  window.copyStudioEmail=function(){var st=G('copyStatus'),m=M[cur].c+em;
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(em).then(function(){if(st)st.textContent=m;});}
    else if(st){st.textContent=em;}};
  window.setAboutLang=function(l){cur=(l==='en')?'en':'fr';try{localStorage.setItem('place_era_lang',cur);}catch(e){}
    document.documentElement.lang=cur;document.title=M[cur].t;
    document.querySelectorAll('[data-fr]').forEach(function(el){var v=el.getAttribute(cur==='en'?'data-en':'data-fr');if(v!==null)el.textContent=v;});
    var on='px-2.5 py-1 rounded text-xs font-engraved font-bold bg-[#dfc17b] text-[#140d08] cursor-pointer';
    var off='px-2.5 py-1 rounded text-xs font-engraved font-bold text-[#f5ecdc] hover:text-[#dfc17b] cursor-pointer';
    if(G('bFr'))G('bFr').className=(cur==='fr')?on:off; if(G('bEn'))G('bEn').className=(cur==='en')?on:off;
    var h=(cur==='en')?'../?lang=en':'../'; document.querySelectorAll('a[href="../"],a[href="../?lang=en"]').forEach(function(a){a.setAttribute('href',h);});
    if(G('mailtoStudioBtn'))G('mailtoStudioBtn').setAttribute('href','mailto:'+em+'?subject='+encodeURIComponent(M[cur].s));};
  window.setAboutLang(cur);
})();
