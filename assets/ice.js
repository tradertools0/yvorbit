/* YV Orbit v7 homepage motion. Everything is decorative: with "reduce motion" the page is complete and still. */
(function () {
  "use strict";
  var S = window.YVScenes, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!S) return;
  var qs = new URLSearchParams(location.search);

  /* 1. opening: once per visit, 2.9 s, click / key / Skip ends it. Dark scenes are grouped, then light ones, so it never strobes. */
  var seen = false; try { seen = sessionStorage.getItem("yv-intro") === "1"; } catch (e) {}
  if (document.getElementById("home") && !still && (!seen || qs.has("intro")) && !location.hash) {
    try { sessionStorage.setItem("yv-intro", "1"); } catch (e) {}
    var box = document.createElement("div"), cv = document.createElement("canvas"), b = document.createElement("button");
    box.className = "intro"; b.type = "button"; b.textContent = "Skip intro"; box.appendChild(cv); box.appendChild(b); document.body.appendChild(box);
    var c = cv.getContext("2d"), d = Math.min(1.5, devicePixelRatio || 1), t0 = 0, done = false, end = 2.9;
    var seq = [["code", 0, .4], ["blueprint", .4, .85], ["monte", .85, 1.3], ["orbit", 1.3, 1.7], ["contour", 1.7, 2.1], ["surface", 2.1, 2.45], ["candles", 2.45, 2.9]];
    var fin = function () { if (done) return; done = true; box.classList.add("out"); setTimeout(function () { box.remove(); }, 750); };
    var loop = function (n) {
      if (!t0) t0 = n; var t = (n - t0) / 1000;
      if (cv.width !== Math.round(innerWidth * d) || cv.height !== Math.round(innerHeight * d)) { cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); }
      if (t >= end) fin(); if (!box.isConnected) return;
      S.draw(c, cv.width, cv.height, Math.min(t, end - .01), seq); requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop); box.addEventListener("click", fin); addEventListener("keydown", fin, { once: true }); setTimeout(fin, 5000);
  }

  /* 2. contour field behind the page: drifts slowly, leans to the pointer and scroll. ~20 fps, paused when hidden. */
  var f = document.createElement("canvas"), g = f.getContext("2d"), mx = 0, my = 0, px = 0, py = 0, lastT = 0, L = [];
  f.className = "ice-field"; f.setAttribute("aria-hidden", "true"); document.body.insertBefore(f, document.body.firstChild);
  for (var i = -5; i <= 5; i++) L.push(i * .27);
  function paint(n) {
    var W = innerWidth, H = innerHeight; if (f.width !== W || f.height !== H) { f.width = W; f.height = H; }
    px += (mx - px) * .12; py += (my - py) * .12; g.clearRect(0, 0, W, H);
    S.contours(g, W, H, n / 9000, { step: 22, scale: 430, ox: px * .22, oy: py * .22 + scrollY / 2600, levels: L, style: function (c, k) { c.strokeStyle = k === 5 ? "rgba(201,138,0,.42)" : "rgba(11,27,54,.10)"; c.lineWidth = k === 5 ? 1.5 : 1; } });
  }
  function tick(n) { if (!document.hidden && n - lastT > 48) { lastT = n; paint(n); } requestAnimationFrame(tick); }
  if (still) { paint(4000); addEventListener("resize", function () { paint(4000); }); }
  else { requestAnimationFrame(tick); addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true }); }

  /* 3. blueprint lines and micro labels in the hero */
  var home = document.getElementById("home");
  if (home) {
    home.insertAdjacentHTML("afterbegin", '<div class="bp" aria-hidden="true"><i class="v" style="left:2.2%;--i:2"></i><i class="v" style="left:58%;--i:4"></i><i class="v" style="right:2.2%;--i:6"></i><i class="h" style="top:calc(var(--head) + 84px);--i:3"></i><i class="h" style="bottom:52px;--i:5"></i><u style="left:58%;bottom:52px"></u></div>');
    home.insertAdjacentHTML("beforeend", '<div class="micro a" aria-hidden="true">YV_ORBIT / TEST_RECORD\nPLATFORM: MT5 / MQL5\nTICKS: REAL</div><div class="micro b" aria-hidden="true">23.02 N  72.57 E   AHMEDABAD, IN</div>');
  }

  /* 4. headlines rise word by word */
  if (!still && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .2 });
    document.querySelectorAll(".slide h1,.slide h2").forEach(function (el) {
      var k = 0; Array.prototype.slice.call(el.childNodes).forEach(function (n) {
        function wrap(node) { var o = document.createElement("span"), s = document.createElement("span"); o.className = "rise"; s.style.setProperty("--i", k++); o.appendChild(s); node.parentNode.replaceChild(o, node); s.appendChild(node); }
        if (n.nodeType === 1) return wrap(n);
        var fr = document.createDocumentFragment(), parts = n.textContent.split(/(\s+)/), ws = [];
        parts.forEach(function (w) { var x = document.createTextNode(w); fr.appendChild(x); if (w.trim()) ws.push(x); });
        el.replaceChild(fr, n); ws.forEach(wrap);
      });
      io.observe(el);
    });
  }

  /* 5. word reel between Results and Tower: scroll drives it */
  var tower = home && document.getElementById("tower");
  if (tower) {
    var w = document.createElement("div"); w.className = "wordreel"; w.setAttribute("aria-hidden", "true");
    w.innerHTML = '<div class="cap"><b>What goes into every verdict</b>gates 1 to 3, then the keep line</div><div class="track">' + S.words.map(function (x) { return "<b>" + x + "</b>"; }).join("") + "</div>";
    tower.parentNode.insertBefore(w, tower); var tr = w.querySelector(".track"), bs = tr.children;
    var roll = function () {
      var r = w.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      var p = still ? .5 : Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (innerHeight * .6 + r.height * .5))), lh = bs[0].offsetHeight, at = p * (bs.length - 1);
      tr.style.transform = "translateY(" + (-(at + .5) * lh) + "px)";
      for (var i = 0; i < bs.length; i++) { var q = Math.abs(i - at); bs[i].className = q < .5 ? "on" : ""; bs[i].style.opacity = Math.max(.1, 1 - q * .3); bs[i].style.filter = q < .5 || still ? "none" : "blur(" + Math.min(7, q * 1.7).toFixed(1) + "px)"; }
    };
    addEventListener("scroll", roll, { passive: true }); addEventListener("resize", roll); roll();
  }
})();
