/* YV Orbit carousel: turns a card grid into a swipeable row with arrows.
   Used on tools.html (.tools) and evidence.html ([data-gallery]).
   Without JavaScript the grid stays a normal grid. */
(function () {
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var ARROW_L = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  var ARROW_R = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function make(track, label, itemSel) {
    if (!track || track.classList.contains("is-carousel")) return;
    track.classList.add("is-carousel");
    track.setAttribute("tabindex", "0");
    track.setAttribute("role", "region");
    track.setAttribute("aria-label", label);
    var bar = document.createElement("div");
    bar.className = "car-ctrl";
    bar.innerHTML = '<button class="car-btn" type="button" aria-label="Previous">' + ARROW_L + '</button>' +
      '<div class="car-mid"><span class="car-bar"><i></i></span><span class="car-count" aria-live="polite"></span></div>' +
      '<button class="car-btn fill" type="button" aria-label="Next">' + ARROW_R + '</button>';
    track.parentNode.insertBefore(bar, track);
    var prev = bar.children[0], next = bar.children[2], count = bar.querySelector(".car-count"), fill = bar.querySelector(".car-bar i");

    function items() { return $$(itemSel, track).filter(function (el) { return !el.hidden; }); }
    function step() { var it = items(); return it.length > 1 ? it[1].offsetLeft - it[0].offsetLeft : track.clientWidth; }
    function update() {
      var it = items(), n = it.length;
      if (!n) { count.textContent = "00 / 00"; return; }
      var w = step() || 1;
      var per = Math.max(1, Math.round(track.clientWidth / w));
      var first = Math.min(n - 1, Math.round(track.scrollLeft / w));
      var last = Math.min(n, first + per);
      count.textContent = (per > 1 ? pad(first + 1) + "–" + pad(last) : pad(first + 1)) + " / " + pad(n);
      fill.style.width = (last / n * 100) + "%";
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      bar.classList.toggle("is-static", n <= per);
    }
    function move(dir) { track.scrollBy({ left: dir * step(), behavior: "smooth" }); }
    prev.addEventListener("click", function () { move(-1); });
    next.addEventListener("click", function () { move(1); });
    track.addEventListener("keydown", function (e) {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
    });
    var t = null;
    track.addEventListener("scroll", function () { if (t) cancelAnimationFrame(t); t = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    // filters hide / show cards: go back to the start and recount
    if ("MutationObserver" in window) {
      new MutationObserver(function () { track.scrollLeft = 0; update(); })
        .observe(track, { attributes: true, subtree: true, attributeFilter: ["hidden"], childList: true });
    }
    // a link to one card (tools.html#tower) scrolls the row to it
    function toHash() {
      var id = location.hash.slice(1); if (!id) return;
      var el = document.getElementById(id); if (!el) return;
      var card = el.closest ? el.closest(itemSel) : null;
      if (card && track.contains(card)) { track.scrollLeft = card.offsetLeft - track.offsetLeft; bar.scrollIntoView({ block: "start" }); }
    }
    window.addEventListener("hashchange", toHash);
    update(); setTimeout(function () { toHash(); update(); }, 60);
  }

  $$(".tools").forEach(function (t, i) { make(t, i ? "Indian market tools" : "Tools", ".tool"); });
  var g = document.querySelector("[data-gallery]");
  if (g) make(g, "Test reports", ".shot");
})();
