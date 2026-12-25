(function () {
  var curLang = 'fr', yr = document.getElementById('peYear');
  if (yr) yr.textContent = String(new Date().getFullYear());
  try { var q = new URLSearchParams(location.search).get('lang'), s = (q === 'en' || q === 'fr') ? q : localStorage.getItem('place_era_lang');
        if (s === 'en') curLang = 'en'; } catch (e) {}
  window.setAboutLang = function (l) {
    curLang = (l === 'en') ? 'en' : 'fr';
    try { localStorage.setItem('place_era_lang', curLang); } catch (e) {}
    document.documentElement.lang = curLang; var M = (window.ABOUT_META && window.ABOUT_META[curLang]) || {};
    if (M.metaTitle) document.title = M.metaTitle;
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      var v = curLang === 'en' ? (el.getAttribute('data-en') || el.getAttribute('data-fr')) : el.getAttribute('data-fr');
      if (v !== null) el.textContent = v;
    });
    var suf = curLang === 'en' ? '?lang=en' : '';
    ['bkLnk', 'brandLnk', 'ftLnk'].forEach(function (id) { var a = document.getElementById(id); if (a) a.setAttribute('href', '../' + suf); });
    var base = 'px-2.5 py-1 rounded text-[11px] font-engraved font-bold cursor-pointer ';
    var bf = document.getElementById('bFr'), be = document.getElementById('bEn');
    if (bf) bf.className = base + (curLang === 'fr' ? 'bg-[#dfc17b] text-[#140d08]' : 'text-[#f5ecdc]');
    if (be) be.className = base + (curLang === 'en' ? 'bg-[#dfc17b] text-[#140d08]' : 'text-[#f5ecdc]');
  };
  var fm = document.getElementById('aboutContactForm');
  if (fm) fm.addEventListener('submit', async function (ev) { ev.preventDefault();
    var M = (window.ABOUT_META && window.ABOUT_META[curLang]) || {}, fd = new FormData(fm);
    var st = document.getElementById('formStatus'), bt = document.getElementById('btnSend');
    if (bt) { bt.disabled = true; bt.textContent = M.sending || '...'; }
    try {
      var body = JSON.stringify({ name: fd.get('name'), email: fd.get('email'), topic: fd.get('topic'),
                                  message: fd.get('message'), website: fd.get('website'), lang: curLang });
      var r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      fm.reset(); if (st) { st.className = 'text-sm text-emerald-300'; st.textContent = M.sentOk || 'OK'; }
    } catch (e) { if (st) { st.className = 'text-sm text-amber-300'; st.textContent = M.sentErr || 'Error'; } }
    if (bt) { bt.disabled = false; bt.textContent = M.btnSend || 'Send'; }
  });
  window.setAboutLang(curLang);
})();