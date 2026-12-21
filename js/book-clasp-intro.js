/*PE_BOOK_CLASP_3D_V1*/
;(function(){
  var isAnimating = false;

  function isEn(){ return typeof lang !== "undefined" && lang === "en"; }

  function playClaspSound(opening){
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = window.__peClaspAC || (window.__peClaspAC = new AC());
      if (ctx.state === "suspended") ctx.resume().catch(function(){});
      var now = ctx.currentTime;
      var o1 = ctx.createOscillator(), g1 = ctx.createGain();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(opening ? 520 : 380, now);
      o1.frequency.exponentialRampToValueAtTime(opening ? 140 : 110, now + 0.065);
      g1.gain.setValueAtTime(0.14, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      o1.connect(g1); g1.connect(ctx.destination);
      o1.start(now); o1.stop(now + 0.075);

      var o2 = ctx.createOscillator(), g2 = ctx.createGain();
      o2.type = "sine";
      o2.frequency.setValueAtTime(95, now + 0.16);
      o2.frequency.exponentialRampToValueAtTime(38, now + 0.36);
      g2.gain.setValueAtTime(0.001, now + 0.15);
      g2.gain.linearRampToValueAtTime(0.11, now + 0.19);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      o2.connect(g2); g2.connect(ctx.destination);
      o2.start(now + 0.15); o2.stop(now + 0.39);
    } catch(e){}
  }

  function syncClosedBookLabels(){
    var en = isEn();
    var k = document.getElementById("peCoverKicker");
    var s = document.getElementById("peCoverSub");
    var h = document.getElementById("peClaspHintText");
    var c = document.getElementById("peCloseBookBtnText");
    if (k) k.textContent = en ? "HISTORICAL ATLAS · VERIFIED ARCHIVES" : "ATLAS HISTORIQUE · ARCHIVES VÉRIFIÉES";
    if (s) s.textContent = en ? "120 Chronicles · 5 Historical Eras" : "120 Chroniques · 5 Grandes Époques";
    if (h) h.textContent = en ? "Click the brass clasp to open onto Contents" : "Cliquez sur la barrure pour ouvrir le Sommaire";
    if (c) c.textContent = en ? "Close Book" : "Refermer";
  }

  window.peUnlockManuscript = function(targetTab){
    var sec = document.getElementById("manuscriptSection");
    if (!sec || isAnimating) return;
    var tab = targetTab || "index";
    if (sec.classList.contains("pe-ms-open")) {
      if (typeof window.switchDossierTab === "function") window.switchDossierTab(tab);
      return;
    }
    isAnimating = true;
    playClaspSound(true);

    if (typeof window.switchDossierTab === "function") {
      try { window.switchDossierTab(tab); } catch(e){}
    }
    if (window.__peDrawMsIndex) {
      try { window.__peDrawMsIndex(); } catch(e){}
    }

    sec.classList.add("pe-ms-unclasping");

    setTimeout(function(){
      sec.classList.add("pe-ms-opening");
      sec.classList.remove("pe-ms-closed");
    }, 190);

    setTimeout(function(){
      sec.classList.remove("pe-ms-unclasping", "pe-ms-opening");
      sec.classList.add("pe-ms-open");
      isAnimating = false;
      if (window.__peDrawMsIndex && tab === "index") {
        try { window.__peDrawMsIndex(); } catch(e){}
      }
    }, 960);
  };

  window.peCloseManuscript = function(){
    var sec = document.getElementById("manuscriptSection");
    if (!sec || isAnimating || sec.classList.contains("pe-ms-closed")) return;
    isAnimating = true;
    playClaspSound(false);
    sec.classList.remove("pe-ms-open");
    sec.classList.add("pe-ms-closing");
    setTimeout(function(){
      sec.classList.remove("pe-ms-closing");
      sec.classList.add("pe-ms-closed");
      isAnimating = false;
    }, 620);
  };

  function bootClaspIntro(){
    syncClosedBookLabels();
    var sec = document.getElementById("manuscriptSection");
    if (!sec) return;

    var params = new URLSearchParams(window.location.search || "");
    if (params.get("place")) {
      setTimeout(function(){ window.peUnlockManuscript("story"); }, 280);
    } else if (window.location.hash === "#manuscriptSection") {
      setTimeout(function(){ window.peUnlockManuscript("index"); }, 320);
    }

    document.querySelectorAll('a[href="#manuscriptSection"]').forEach(function(a){
      a.addEventListener("click", function(){
        if (sec.classList.contains("pe-ms-closed")) {
          setTimeout(function(){ window.peUnlockManuscript("index"); }, 180);
        }
      });
    });
  }

  var _origLang = window.setLanguage;
  window.setLanguage = function(l){
    if (_origLang) _origLang(l);
    setTimeout(syncClosedBookLabels, 30);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootClaspIntro);
  } else {
    bootClaspIntro();
  }
})();
