/*PE_BOOK_CLASP_3D_V2*/
;(function(){
  var isAnimating = false;
  var timers = [];

  function clearAnimTimers(){
    while (timers.length) clearTimeout(timers.pop());
  }

  function isEn(){ return typeof lang !== "undefined" && lang === "en"; }

  function playRealisticBookAudio(opening){
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = window.__peClaspAC || (window.__peClaspAC = new AC());
      if (ctx.state === "suspended") ctx.resume().catch(function(){});
      var now = ctx.currentTime;

      /* 1. Declic metallique du fermoir en laiton */
      var o1 = ctx.createOscillator(), g1 = ctx.createGain();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(opening ? 560 : 410, now);
      o1.frequency.exponentialRampToValueAtTime(opening ? 145 : 115, now + 0.06);
      g1.gain.setValueAtTime(0.11, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      o1.connect(g1); g1.connect(ctx.destination);
      o1.start(now); o1.stop(now + 0.07);

      /* 2. Froissement feutre de 2 vraies pages de parchemin (bruit filtre doux) */
      function schedulePageRustle(delaySec, durSec, peakGain){
        var len = Math.floor(ctx.sampleRate * durSec);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buf.getChannelData(0);
        var last = 0;
        for (var i = 0; i < len; i++) {
          var w = Math.random() * 2 - 1;
          last = (last + 0.08 * w) / 1.08;
          data[i] = last * 3.2;
        }
        var src = ctx.createBufferSource();
        src.buffer = buf;
        var bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(950, now + delaySec);
        bp.Q.setValueAtTime(0.9, now + delaySec);
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + delaySec);
        g.gain.linearRampToValueAtTime(peakGain, now + delaySec + durSec * 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delaySec + durSec);
        src.connect(bp); bp.connect(g); g.connect(ctx.destination);
        src.start(now + delaySec);
      }

      if (opening) {
        schedulePageRustle(0.38, 0.34, 0.055);
        schedulePageRustle(0.68, 0.36, 0.065);
      } else {
        schedulePageRustle(0.14, 0.32, 0.05);
      }
    } catch(e){}
  }

  function syncClosedBookLabels(){
    var en = isEn();
    var h = document.getElementById("peClaspHintText");
    var c = document.getElementById("peCloseBookBtnText");
    if (h) h.textContent = en ? "Unlock the brass clasp · Open Contents" : "Déverrouiller la barrure · Ouvrir le Sommaire";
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
    clearAnimTimers();
    playRealisticBookAudio(true);

    /* Preparer immediatement le Sommaire en arriere-plan pour qu'on le decouvre en direct sous la 2e page qui tourne ! */
    if (typeof window.switchDossierTab === "function") {
      try { window.switchDossierTab(tab); } catch(e){}
    }
    if (window.__peDrawMsIndex) {
      try { window.__peDrawMsIndex(); } catch(e){}
    }

    /* Etape 1 (0 -> 160 ms) : La barrure en laiton pivote et libere le plat en cuir */
    sec.classList.remove("pe-ms-closing");
    sec.classList.add("pe-ms-unclasping");

    /* Etape 2 (160 ms) : Le lourd couvercle en cuir s'ouvre a -180 deg, suivi de la Page 1 (390 ms) puis de la Page 2 (650 ms) */
    timers.push(setTimeout(function(){
      sec.classList.add("pe-ms-opening");
      sec.classList.remove("pe-ms-closed");
    }, 160));

    /* Etape 3 (640 ms) : Le dos est arrive a 50.00% et la Page 2 commence a se soulever -> la page DROITE du Sommaire est deja la dessous ! */
    timers.push(setTimeout(function(){
      sec.classList.add("pe-ms-reveal-right");
    }, 640));

    /* Etape 4 (1220 ms) : La Page 2 se pose a plat a gauche -> apparition fluide de la page gauche du Sommaire, de la Pascaline et des signets */
    timers.push(setTimeout(function(){
      sec.classList.add("pe-ms-reveal-all");
    }, 1220));

    /* Etape 5 (1560 ms) : Relais 100% invisible vers le manuscrit interactif (0 saut de pixel) */
    timers.push(setTimeout(function(){
      sec.classList.remove("pe-ms-unclasping", "pe-ms-opening", "pe-ms-reveal-right", "pe-ms-reveal-all");
      sec.classList.add("pe-ms-open");
      isAnimating = false;
      if (window.__peDrawMsIndex && tab === "index") {
        try { window.__peDrawMsIndex(); } catch(e){}
      }
    }, 1560));
  };

  window.peCloseManuscript = function(){
    var sec = document.getElementById("manuscriptSection");
    if (!sec || isAnimating || sec.classList.contains("pe-ms-closed")) return;
    isAnimating = true;
    clearAnimTimers();
    playRealisticBookAudio(false);

    /* Remettre le rig 3D en position ouverte (-180 deg), puis refermer en inverse les pages, le couvercle et la barrure */
    sec.classList.add("pe-ms-closing-prep");
    sec.classList.remove("pe-ms-open");

    timers.push(setTimeout(function(){
      sec.classList.remove("pe-ms-closing-prep");
      sec.classList.add("pe-ms-closing");
    }, 45));

    timers.push(setTimeout(function(){
      sec.classList.remove("pe-ms-closing");
      sec.classList.add("pe-ms-closed");
      isAnimating = false;
    }, 980));
  };

  function bootClaspIntro(){
    syncClosedBookLabels();
    var sec = document.getElementById("manuscriptSection");
    if (!sec) return;

    var params = new URLSearchParams(window.location.search || "");
    if (params.get("place")) {
      setTimeout(function(){ window.peUnlockManuscript("story"); }, 260);
    } else if (window.location.hash === "#manuscriptSection") {
      setTimeout(function(){ window.peUnlockManuscript("index"); }, 300);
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
