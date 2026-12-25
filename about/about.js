(function () {
  var cur = 'fr';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var s = localStorage.getItem('place_era_lang');
    if (q === 'en' || (!q && s === 'en')) cur = 'en';
  } catch (e) {}
  var yr = document.getElementById('peYear');
  if (yr) yr.textContent = String(new Date().getFullYear());
  window.setAboutLang = function (lang) {
    cur = (lang === 'en') ? 'en' : 'fr';
    try { localStorage.setItem('place_era_lang', cur); } catch (e) {}
    document.documentElement.lang = cur;
    var m = (window.ABOUT_META && window.ABOUT_META[cur]) || {};
    if (m.metaTitle) document.title = m.metaTitle;
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      var v = el.getAttribute(cur === 'en' ? 'data-en' : 'data-fr');
      if (v !== null) el.textContent = v;
    });
    var bf = document.getElementById('bFr'), be = document.getElementById('bEn');
    var on = 'px-2.5 py-1 rounded text-xs font-engraved font-bold bg-[#dfc17b] text-[#140d08] cursor-pointer';
    var off = 'px-2.5 py-1 rounded text-xs font-engraved font-bold text-[#f5ecdc] hover:text-[#dfc17b] cursor-pointer';
    if (bf) bf.className = (cur === 'fr') ? on : off;
    if (be) be.className = (cur === 'en') ? on : off;
    var h = (cur === 'en') ? '../?lang=en' : '../';
    ['bkLnk', 'brandLnk', 'ftLnk'].forEach(function (id) {
      var a = document.getElementById(id); if (a) a.setAttribute('href', h);
    });
  };
  window.setAboutLang(cur);
  var fm = document.getElementById('aboutContactForm');
  if (fm) fm.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    var m = (window.ABOUT_META && window.ABOUT_META[cur]) || {};
    var st = document.getElementById('formStatus'), bt = document.getElementById('btnSend');
    if (st) { st.className = 'text-sm text-[#dfc17b]'; st.textContent = m.sending || '...'; }
    if (bt) bt.disabled = true;
    var fd = new FormData(fm), payload = {};
    fd.forEach(function (v, k) { payload[k] = v; });
    try {
      var r = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      });
      var j = await r.json().catch(function () { return {}; });
      if (r.ok && j.ok) {
        fm.reset();
        if (st) { st.className = 'text-sm text-emerald-400'; st.textContent = m.sentOk || 'OK'; }
      } else throw new Error(j.error || 'err');
    } catch (e) {
      if (st) { st.className = 'text-sm text-amber-300'; st.textContent = m.sentErr || 'Error'; }
    } finally { if (bt) bt.disabled = false; }
  });
})();