(function(){
  var cur='fr', em=['placeandera','gmail.com'].join('@'), G=function(i){return document.getElementById(i);};
  try{var q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('place_era_lang')||localStorage.getItem('pe_lang');
    if(q==='en'||(!q&&s==='en'))cur='en';}catch(e){}
  if(G('peYear'))G('peYear').textContent=String(new Date().getFullYear()); if(G('studioEmailDisplay'))G('studioEmailDisplay').textContent=em;
  window.copyStudioEmail=function(){var st=G('copyStatus'),m=(cur==='en'?'Email copied: ':'Adresse copi\u00e9e : ')+em;
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(em).then(function(){if(st)st.textContent=m;});}
    else if(st){st.textContent=em;}};
  window.setEdLang=function(l){cur=(l==='en')?'en':'fr';try{localStorage.setItem('place_era_lang',cur);}catch(e){}
    document.documentElement.lang=cur; var pm=(window.PE_PAGE_META&&window.PE_PAGE_META[cur])||{}; if(pm.title)document.title=pm.title;
    document.querySelectorAll('[data-fr]').forEach(function(el){var v=el.getAttribute(cur==='en'?'data-en':'data-fr');if(v!==null)el.textContent=v;});
    if(G('bFr'))G('bFr').className='pe-btn'+(cur==='fr'?' on':''); if(G('bEn'))G('bEn').className='pe-btn'+(cur==='en'?' on':'');
    var sfx=(cur==='en')?'?lang=en':''; document.querySelectorAll('[data-pe-base]').forEach(function(a){a.setAttribute('href',a.getAttribute('data-pe-base')+sfx);});
    if(G('mailtoStudioBtn'))G('mailtoStudioBtn').setAttribute('href','mailto:'+em+'?subject='+encodeURIComponent(cur==='en'?'Message for Place & Era':'Message Place & Era'));};
  window.setEdLang(cur);
})();
