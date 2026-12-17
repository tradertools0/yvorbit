/* ============================================================
   YV ORBIT — home page motion (v6, 17 Dec 2026)
   1. Count-up stats        [data-count]
   2. PF line draw          #pfline  (built from YV_RECORDS)
   3. Verdict stamps        .stamps .tag
   4. Split-flap EA board   #flap    (built from #library table)
   5. Tower exploded view   #tower3d (scroll driven)
   Reduced-motion visitors get the final state, no animation.
   ============================================================ */
(function () {
  "use strict";
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var R = window.YV_RECORDS || [];
  var NS = "http://www.w3.org/2000/svg";

  function onView(el, fn, margin) {
    if (!el) return;
    if (still || !("IntersectionObserver" in window)) { fn(); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } });
    }, { rootMargin: margin || "0px 0px -18% 0px" });
    io.observe(el);
  }
  function svg(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---------- 1. count-up ---------- */
  function countUp(el) {
    var txt = el.textContent.trim(), m = txt.match(/^([^0-9]*)([0-9][0-9,]*)(\.[0-9]+)?(.*)$/);
    if (!m) return;
    var pre = m[1], end = parseFloat((m[2] + (m[3] || "")).replace(/,/g, "")), dec = m[3] ? m[3].length - 1 : 0, post = m[4];
    if (still) return;
    var t0 = null, dur = 1400;
    el.textContent = pre + (0).toFixed(dec) + post;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + (end * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + post;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function (el) {
    onView(el, function () { countUp(el); }, "0px");
  });

  /* ---------- 2. PF line draw ---------- */
  (function () {
    var box = document.getElementById("pfline");
    if (!box) return;
    var pts = R.filter(function (r) { return r.pf !== null && r.pf !== undefined; });
    if (pts.length < 2) { box.hidden = true; return; }
    var W = 1000, H = 220, L = 40, Rt = 14, T = 16, B = 30, CAP = 2.5;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img",
      "aria-label": "Profit factor of all " + pts.length + " tests in record order. Points under the dashed PF 1.00 line lost money." }, null);
    box.insertBefore(s, box.firstChild);
    function x(i) { return L + i * (W - L - Rt) / (pts.length - 1); }
    function y(v) { return T + (1 - Math.min(v, CAP) / CAP) * (H - T - B); }
    [0, 0.5, 1, 1.5, 2, 2.5].forEach(function (v) {
      svg("line", { x1: L, x2: W - Rt, y1: y(v), y2: y(v), class: v === 1 ? "pf-base" : "pf-grid" }, s);
      var t = svg("text", { x: L - 8, y: y(v) + 4, class: "pf-ax", "text-anchor": "end" }, s);
      t.textContent = v.toFixed(1) + (v === CAP ? "+" : "");
    });
    var d = pts.map(function (r, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(r.pf).toFixed(1); }).join(" ");
    var path = svg("path", { d: d, class: "pf-line" }, s);
    var dots = pts.map(function (r, i) {
      var c = svg("circle", { cx: x(i), cy: y(r.pf), r: 4.2, class: "pf-dot " + (r.pf >= 1 ? "up" : "down") }, s);
      var tt = svg("title", {}, c); tt.textContent = "#" + r.id + " " + r.name + " · PF " + r.pf.toFixed(2);
      return c;
    });
    var first = svg("text", { x: L, y: H - 8, class: "pf-ax" }, s); first.textContent = "#" + pts[0].id;
    var last = svg("text", { x: W - Rt, y: H - 8, class: "pf-ax", "text-anchor": "end" }, s); last.textContent = "#" + pts[pts.length - 1].id + " (latest)";
    var len = path.getTotalLength();
    if (still) { box.classList.add("drawn"); return; }
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    onView(box, function () {
      box.classList.add("drawing");
      path.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.45,0,.2,1)";
      path.style.strokeDashoffset = 0;
      dots.forEach(function (c, i) { c.style.transitionDelay = (0.15 + 2.4 * i / dots.length).toFixed(2) + "s"; });
      setTimeout(function () { box.classList.add("drawn"); }, 30);
    });
  })();

  /* ---------- 3. verdict stamps ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".stamps"), function (tb) {
    if (still) return;
    tb.classList.add("stamp-ready");
    onView(tb, function () {
      Array.prototype.forEach.call(tb.querySelectorAll(".tag"), function (t, i) {
        setTimeout(function () { t.classList.add("stamped"); }, 250 + i * 260);
      });
    });
  });

  /* ---------- 4. split-flap EA board ---------- */
  (function () {
    var board = document.getElementById("flap"), table = document.querySelector("#library table");
    if (!board || !table) return;
    var STATUS = [
      [/tower.*reject/i, "TOWER REJECT", "neg", "REJECT"], [/lab keep/i, "LAB KEEP", "pos", "LAB KEEP"],
      [/forward/i, "FWD DEMO", "ice", "FWD DEMO"], [/out-of-sample|pending/i, "OOS PENDING", "dim", "OOS TEST"], [/./, "BACKTESTED", "dim", "BACKTEST"]];
    var narrow = window.innerWidth < 760;
    var rows = Array.prototype.map.call(table.tBodies[0].rows, function (tr) {
      var c = tr.cells, nameCell = c[0].firstChild ? c[0].firstChild.textContent : c[0].textContent;
      var code = (nameCell.match(/EA[-\s]?0*(\d+)/i) || [0, "?"])[1];
      var name = nameCell.replace(/^EA[-\s]?\d+\s*/i, "").replace(/,.*$/, "").toUpperCase();
      var sym = c[1].textContent.split("·").slice(0, 2).map(function (v) { return v.trim(); }).join(" ").toUpperCase();
      var pf = (c[3].textContent.match(/[0-9.]+/) || ["-"])[0];
      var st = STATUS.filter(function (r) { return r[0].test(c[5].textContent); })[0];
      return { cells: ["EA-" + ("00" + code).slice(-3), name, sym, pf, narrow ? st[3] : st[1]], tone: st[2] };
    });
    var COLS = narrow ? [[0, 6], [1, 9], [4, 8]] : [[0, 7], [1, 22], [2, 14], [3, 4], [4, 12]];
    var HEAD = ["EA", "NAME", "SYMBOL TF", "PF", "STATUS"];
    var CH = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-./";
    var cells = [], rowNo = 0;
    function line(vals, cls) {
      if (cls !== "head") rowNo++;
      var row = document.createElement("div"); row.className = "flap-row " + (cls || "");
      COLS.forEach(function (col) {
        var grp = document.createElement("span"); grp.className = "flap-col c" + col[0];
        var v = (vals[col[0]] || "").slice(0, col[1]);
        while (v.length < col[1]) v += " ";
        for (var i = 0; i < col[1]; i++) {
          var ch = document.createElement("span"); ch.className = "fc"; ch.textContent = v[i] === " " ? "\u00a0" : v[i];
          grp.appendChild(ch);
          if (cls !== "head") cells.push({ el: ch, target: v[i], n: 0, row: rowNo, col: i });
        }
        row.appendChild(grp);
      });
      board.appendChild(row);
      return row;
    }
    line(HEAD, "head");
    rows.forEach(function (r) { line(r.cells, r.tone); });
    if (still) return;
    cells.forEach(function (c) {
      c.n = 4 + Math.floor(Math.random() * 6) + Math.floor(c.row * 1.6) + Math.floor(c.col * 0.25);
      c.el.textContent = "\u00a0";
    });
    onView(board, function () {
      var iv = setInterval(function () {
        var busy = 0;
        cells.forEach(function (c) {
          if (c.n <= 0) return;
          busy++; c.n--;
          var t = c.n === 0 ? c.target : CH[Math.floor(Math.random() * CH.length)];
          c.el.textContent = t === " " ? "\u00a0" : t;
          c.el.classList.remove("f"); void c.el.offsetWidth; c.el.classList.add("f");
        });
        if (!busy) clearInterval(iv);
      }, 55);
    });
  })();

  /* ---------- 5. Tower exploded view ---------- */
  (function () {
    var box = document.getElementById("tower3d");
    if (!box) return;
    var names = [
      ["01", "Reverse Engine"], ["02", "EA Audit & Fix"], ["03", "Compile Check"], ["04", "Broken Code"],
      ["05", "Multi-TF Tester"], ["06", "Combination Backtester"], ["07", "Robustness Lab"], ["00", "Tower Autopilot"]];
    var W = 720, H = 470, cx = 210, hw = 150, hh = 52, th = 12, cy = 250;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img",
      "aria-label": "The Tower: seven test tools stacked as floors, with Tower Autopilot on top." }, box);
    var layers = names.map(function (n, i) {
      var g = svg("g", { class: "t-layer" + (i === 7 ? " cap" : "") }, s);
      svg("path", { class: "t-side l", d: "M" + (cx - hw) + " 0 L" + cx + " " + hh + " L" + cx + " " + (hh + th) + " L" + (cx - hw) + " " + th + "Z" }, g);
      svg("path", { class: "t-side r", d: "M" + cx + " " + hh + " L" + (cx + hw) + " 0 L" + (cx + hw) + " " + th + " L" + cx + " " + (hh + th) + "Z" }, g);
      svg("path", { class: "t-top", d: "M" + (cx - hw) + " 0 L" + cx + " " + (-hh) + " L" + (cx + hw) + " 0 L" + cx + " " + hh + "Z" }, g);
      var lab = svg("g", { class: "t-lab" }, g);
      svg("line", { x1: cx + hw + 8, y1: 0, x2: cx + hw + 46, y2: 0 }, lab);
      var t1 = svg("text", { x: cx + hw + 54, y: 5, class: "t-n" }, lab); t1.textContent = n[0];
      var t2 = svg("text", { x: cx + hw + 88, y: 5, class: "t-name" }, lab); t2.textContent = n[1];
      return { g: g, lab: lab };
    });
    var cur = -1;
    function draw(p) {
      if (Math.abs(p - cur) < 0.002) return; cur = p;
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var gap = 13 + e * 33;
      layers.forEach(function (L, i) {
        var y = cy + (3.5 - i) * gap;
        L.g.setAttribute("transform", "translate(0 " + y.toFixed(1) + ")");
        var a = Math.max(0, Math.min(1, (e - 0.35 - i * 0.04) / 0.35));
        L.lab.style.opacity = a.toFixed(2);
      });
    }
    if (still) { draw(1); return; }
    draw(0);
    var ticking = false;
    function update() {
      ticking = false;
      var r = box.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.92 - r.top) / (r.height * 0.75 + vh * 0.25);
      draw(Math.max(0, Math.min(1, p)));
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();
})();
