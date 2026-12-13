(function () {
  var epPage = 0;
  var PAGE_SIZE = 4;

  function injectUxStyles() {
    if (document.getElementById("pe-ux-v2-styles")) return;
    var st = document.createElement("style");
    st.id = "pe-ux-v2-styles";
    st.textContent = [
      ".pe-ep-nav-bar{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 auto 18px auto;}",
      ".pe-ep-arrow{width:42px;height:42px;border-radius:9999px;border:1px solid rgba(223,193,123,.5);background:rgba(20,14,10,.92);color:#f7efe0;font-size:22px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .18s ease;box-shadow:0 4px 14px rgba(0,0,0,.45);}",
      ".pe-ep-arrow:hover{background:#8b261d;border-color:#f3d999;transform:scale(1.05);}",
      ".pe-ep-page-ind{font-family:Cinzel,Georgia,serif;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#dfc17b;min-width:110px;text-align:center;}",
      "/* Correctif Quiz : empecher tout texte/titre de passer sous l'image et cadrer proprement toutes les photos */",
      "#quizSection img{object-fit:cover;object-position:center 28%;width:100%;max-height:300px;display:block;border-radius:4px;}",
      ""
    ].join("\n");
    document.head.appendChild(st);
  }

  function findEpisodesGrid() {
    var grid = document.getElementById("peLatestGrid") || document.getElementById("latestEpisodesGrid");
    if (grid) return grid;
    var headings = Array.from(document.querySelectorAll("h2,h3"));
    for (var i = 0; i < headings.length; i++) {
      var t = (headings[i].textContent || "").toUpperCase();
      if (t.indexOf("DERNIERS") !== -1 || t.indexOf("LATEST EPISODES") !== -1) {
        var sec = headings[i].closest("section") || headings[i].parentElement.parentElement;
        if (!sec) continue;
        var cand = Array.from(sec.querySelectorAll("div")).find(function (d) {
          return d.children.length >= 4 && /grid/.test(d.className || "");
        });
        if (cand) return cand;
      }
    }
    return null;
  }

  function setupEpisodesCarousel() {
    var grid = findEpisodesGrid();
    if (!grid) return;
    // Supprimer l'ancien wrapper si present
    var oldPrev = document.getElementById("peLatestCarouselPrev");
    if (oldPrev && oldPrev.classList.contains("pe-ep-arrow")) return;

    // Cliquer automatiquement sur 'Voir les 16 episodes' en coulisses si seules 4 cartes sont dans le DOM, puis paginer proprement 4 par 4 !
    var sec = grid.closest("section") || grid.parentElement;
    var moreBtn = sec ? Array.from(sec.querySelectorAll("button")).find(function (b) {
      var bt = (b.textContent || "").toLowerCase();
      return (bt.indexOf("16") !== -1 || bt.indexOf("tous") !== -1 || bt.indexOf("all") !== -1) && !b.dataset.peExpanded;
    }) : null;
    if (moreBtn && grid.children.length <= 4) {
      moreBtn.dataset.peExpanded = "1";
      moreBtn.click();
      moreBtn.style.display = "none";
      grid = findEpisodesGrid() || grid;
    }

    var bar = document.createElement("div");
    bar.className = "pe-ep-nav-bar";
    var prev = document.createElement("button");
    prev.type = "button"; prev.id = "peLatestCarouselPrev"; prev.className = "pe-ep-arrow";
    prev.setAttribute("aria-label", "Episodes precedents"); prev.textContent = "\u2039";

    var ind = document.createElement("span");
    ind.id = "peLatestPageInd"; ind.className = "pe-ep-page-ind";

    var next = document.createElement("button");
    next.type = "button"; next.id = "peLatestCarouselNext"; next.className = "pe-ep-arrow";
    next.setAttribute("aria-label", "Episodes suivants"); next.textContent = "\u203a";

    bar.appendChild(prev); bar.appendChild(ind); bar.appendChild(next);
    grid.parentNode.insertBefore(bar, grid);

    function applyPage() {
      var g = findEpisodesGrid() || grid;
      var cards = Array.from(g.children);
      var totalPages = Math.max(1, Math.ceil(cards.length / PAGE_SIZE));
      if (epPage >= totalPages) epPage = 0;
      if (epPage < 0) epPage = totalPages - 1;
      var start = epPage * PAGE_SIZE;
      cards.forEach(function (c, idx) {
        c.style.display = (idx >= start && idx < start + PAGE_SIZE) ? "" : "none";
      });
      ind.textContent = (start + 1) + "\u2013" + Math.min(cards.length, start + PAGE_SIZE) + " / " + cards.length;
    }

    prev.addEventListener("click", function () { epPage--; applyPage(); });
    next.addEventListener("click", function () { epPage++; applyPage(); });
    applyPage();
  }

  function wireGoogleEarthBtn() {
    if (document.getElementById("peGoogleEarthBtn")) return;
    var anchor = document.getElementById("backToGlobeBtn");
    if (!anchor || !anchor.parentNode) return;
    var btn = document.createElement("a");
    btn.id = "peGoogleEarthBtn";
    btn.className = "pe-earth-direct-btn";
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.href = "https://earth.google.com/web/@41.9633,12.7958,160a,900d,35y,0h,45t,0r";
    btn.textContent = "\ud83c\udf0d Google Earth 3D";
    anchor.parentNode.insertBefore(btn, anchor.nextSibling);

    function syncCoords(pid) {
      if (!pid || !Array.isArray(window.PLACES)) return;
      var pl = window.PLACES.find(function (x) { return x.id === pid; });
      if (pl && typeof pl.lat === "number" && typeof pl.lng === "number") {
        btn.href = "https://earth.google.com/web/@" + pl.lat + "," + pl.lng + ",140a,1100d,35y,0h,45t,0r";
      }
    }
    var origSel = window.selectPlace;
    if (typeof origSel === "function" && !origSel._peWrapped) {
      var wrapped = function (id, fromBook) {
        var r = origSel.apply(this, arguments);
        syncCoords(id);
        return r;
      };
      wrapped._peWrapped = true;
      window.selectPlace = wrapped;
    }
  }

  function boot() {
    injectUxStyles();
    setupEpisodesCarousel();
    wireGoogleEarthBtn();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 800);
})();

  (function wireManuscriptEarth() {
    function mount() {
      var watchBtn = document.getElementById("watchEpisodeBtn");
      if (!watchBtn || !watchBtn.parentNode || document.getElementById("manuscriptEarthBtn")) return;
      var eBtn = document.createElement("a");
      eBtn.id = "manuscriptEarthBtn";
      eBtn.target = "_blank";
      eBtn.rel = "noopener noreferrer";
      eBtn.className = "shrink-0 px-2.5 py-1 rounded-xs border border-[#8b6b3e]/50 bg-[#23170e] text-[#f3d999] hover:bg-[#8b261d] hover:text-white font-engraved text-[10px] uppercase tracking-wider transition-colors";
      eBtn.textContent = "Vue Earth 3D";
      watchBtn.parentNode.appendChild(eBtn);

      function updateHref() {
        var pid = typeof window.selectedPlaceId !== "undefined" ? window.selectedPlaceId : "villa-deste";
        var pl = Array.isArray(window.PLACES) ? window.PLACES.find(function (x) { return x.id === pid; }) : null;
        var lat = pl && typeof pl.lat === "number" ? pl.lat : 41.9633;
        var lng = pl && typeof pl.lng === "number" ? pl.lng : 12.7958;
        eBtn.href = "https://earth.google.com/web/@" + lat + "," + lng + ",120a,950d,35y,0h,45t,0r";
        eBtn.title = (pl && pl.fr ? pl.fr.title : pid) + " ? Ouvrir la vraie vue satellite 3D Google Earth";
      }
      updateHref();
      document.addEventListener("click", function () { setTimeout(updateHref, 120); });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
    setTimeout(mount, 900);
  })();

