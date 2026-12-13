(function () {
  function wireCarouselArrows() {
    if (document.getElementById("peLatestCarouselPrev")) return;
    // Chercher le conteneur de cartes de Nos Derniers Episodes
    var heading = Array.from(document.querySelectorAll("h1,h2,h3,div,span")).find(function (el) {
      var t = (el.textContent || "").trim();
      return t === "Nos Derniers \u00c9pisodes" || t === "Nos Derniers Episodes" || t === "Latest Episodes";
    });
    var section = heading ? heading.closest("section") : null;
    if (!section) return;
    var track = Array.from(section.querySelectorAll("div")).find(function (d) {
      var cls = d.className || "";
      return d.children.length >= 3 && (cls.includes("grid") || cls.includes("flex") || cls.includes("overflow"));
    });
    if (!track || !track.parentNode) return;

    var prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.id = "peLatestCarouselPrev";
    prevBtn.className = "pe-carousel-arrow";
    prevBtn.setAttribute("aria-label", "Episodes precedents");
    prevBtn.title = "Precedent";
    prevBtn.textContent = "\u2039";

    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.id = "peLatestCarouselNext";
    nextBtn.className = "pe-carousel-arrow";
    nextBtn.setAttribute("aria-label", "Episodes suivants");
    nextBtn.title = "Suivant";
    nextBtn.textContent = "\u203a";

    var wrap = document.createElement("div");
    wrap.className = "pe-latest-wrap";
    track.parentNode.insertBefore(wrap, track);
    wrap.appendChild(prevBtn);
    wrap.appendChild(track);
    wrap.appendChild(nextBtn);

    prevBtn.addEventListener("click", function () {
      var step = Math.max(260, track.clientWidth * 0.75);
      if (track.scrollWidth > track.clientWidth + 12) {
        track.scrollBy({ left: -step, behavior: "smooth" });
      } else if (typeof window.stepBookChronicle === "function") {
        window.stepBookChronicle(-1);
      }
    });
    nextBtn.addEventListener("click", function () {
      var step = Math.max(260, track.clientWidth * 0.75);
      if (track.scrollWidth > track.clientWidth + 12) {
        track.scrollBy({ left: step, behavior: "smooth" });
      } else if (typeof window.stepBookChronicle === "function") {
        window.stepBookChronicle(1);
      }
    });
  }

  function wireGoogleEarthButton() {
    if (document.getElementById("peGoogleEarthBtn")) return;
    var anchor = document.getElementById("backToGlobeBtn") || document.getElementById("bookNextBtn");
    if (!anchor || !anchor.parentNode) return;
    var btn = document.createElement("a");
    btn.id = "peGoogleEarthBtn";
    btn.className = "pe-earth-direct-btn";
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.href = "https://earth.google.com/web/@45.1072,-64.3164,120a,1800d,35y,0h,45t,0r";
    btn.textContent = "Google Earth";
    anchor.parentNode.insertBefore(btn, anchor.nextSibling);

    document.addEventListener("click", function (ev) {
      var card = ev.target && ev.target.closest ? ev.target.closest("[data-place-id], [data-slug]") : null;
      var pid = card ? (card.getAttribute("data-place-id") || card.getAttribute("data-slug") || "") : "";
      if (pid && Array.isArray(window.PLACES)) {
        var pl = window.PLACES.find(function (x) { return x.id === pid; });
        if (pl && typeof pl.lat === "number" && typeof pl.lng === "number") {
          btn.href = "https://earth.google.com/web/@" + pl.lat + "," + pl.lng + ",120a,1600d,35y,0h,45t,0r";
          btn.title = "Ouvrir " + (pl.fr && pl.fr.title ? pl.fr.title : pid) + " dans Google Earth";
        }
      }
    });
  }

  function init() {
    wireCarouselArrows();
    wireGoogleEarthButton();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  setTimeout(init, 900);
})();
