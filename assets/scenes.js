/* YV Orbit v7: scene engine. The logo stays locked in the centre, the world behind it changes.
   Used by the website opening and by the brand reel. All graphics are illustrative, not results. */
(function (root) {
  "use strict";
  var INK = "#0B1B36", ICE = "#D4E9F5", FROST = "#EDF6FC", SUN = "#FFC93C", SLATE = "#35506F", MIST = "#7F9CB8";
  var DISP = 'Archivo, Inter, sans-serif', MONO = '"IBM Plex Mono", monospace';
  var SYM = ["M32 24H69.3L100 75.2L130.7 24H168L100 137.3Z", "M84 126.7L100 153.3L116 126.7V176H84Z"], TRI = "M80.5 24H119.5L100 56.6Z";
  var WORD = "M375 571H394L411 599L428 571H447L419 617V645H403V617Z M491 571H509L529.5 615.8L550 571H568L535.5 645H523.5Z M708 569A40 39 0 1 0 708.001 569Z M708 584A23.5 24 0 1 1 707.999 584Z M801 571H836.5A25.5 24 0 0 1 836.5 619H817V645H801Z M817 585V606H836.5A10.5 10.5 0 0 0 836.5 585Z M828 617H846L864 645H846Z M918 571H950A26 18.25 0 0 1 950 607.5H954A24 18.75 0 0 1 954 645H918Z M934 585V601H950A8 8 0 0 0 950 585Z M934 614V632H952A9 9 0 0 0 952 614Z M1032 571H1048V645H1032Z M1101 571H1162V585H1139V645H1123V585H1101Z";
  var P = null;
  function paths() { return P || (P = { s: SYM.map(function (d) { return new Path2D(d); }), t: new Path2D(TRI), w: new Path2D(WORD) }); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function eo(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function rnd(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }

  /* horizontal lockup centred on cx,cy with total width w */
  function logo(c, cx, cy, w, col, tri) {
    var p = paths(), k = w / 790;
    c.save(); c.translate(cx - w / 2, cy - 76 * k); c.scale(k, k);
    c.save(); c.translate(-32, -24); c.fillStyle = tri; c.fill(p.t); c.strokeStyle = col; c.lineWidth = 8; c.lineJoin = "miter"; c.stroke(p.s[0]); c.stroke(p.s[1]); c.restore();
    c.translate(176, 45.8); c.scale(.78, .78); c.translate(-374.8, -569.2); c.fillStyle = col; c.fill(p.w, "evenodd"); c.restore();
  }
  function symbol(c, cx, cy, h, col, tri, prog) {
    var p = paths(), k = h / 152; prog = prog === undefined ? 1 : prog;
    c.save(); c.translate(cx, cy); c.scale(k, k); c.translate(-100, -100);
    c.strokeStyle = col; c.lineWidth = 5; if (prog < 1) { c.setLineDash([700]); c.lineDashOffset = 700 * (1 - eo(prog)); } c.stroke(p.s[0]); c.stroke(p.s[1]); c.setLineDash([]);
    var q = eo((prog - .55) / .45); c.globalAlpha = q; c.translate(0, -30 * (1 - q)); c.fillStyle = tri; c.fill(p.t); c.restore();
  }
  function txt(c, s, x, y, size, col, font, w, al) { c.font = (w || 500) + " " + size + "px " + (font || MONO); c.fillStyle = col; c.textAlign = al || "left"; c.textBaseline = "alphabetic"; c.fillText(s, x, y); }
  /* soft clearing behind the logo, no hard box */
  function halo(c, W, H, u, rgb) { c.save(); c.translate(W / 2, H / 2); c.scale(1, .36); var r = 470 * u, g = c.createRadialGradient(0, 0, r * .5, 0, 0, r); g.addColorStop(0, "rgba(" + rgb + ",.97)"); g.addColorStop(.45, "rgba(" + rgb + ",.8)"); g.addColorStop(1, "rgba(" + rgb + ",0)"); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); }
  var DK = "11,27,54", LT = "212,233,245";
  function bg(c, W, H, col) { c.fillStyle = col; c.fillRect(0, 0, W, H); }

  var CODE = ["#property version   \"4.30\"", "#include <Trade/Trade.mqh>", "", "input double InpLots      = 0.01;", "input int    InpMagic     = 9001;", "input double InpMaxDD     = 40.0;", "", "int OnInit()", "  {", "   if(!CheckSymbol())", "      return(INIT_FAILED);", "   return(INIT_SUCCEEDED);", "  }", "", "void OnTick()", "  {", "   if(!IsNewBar())  return;", "   if(!RiskIsOk())  return;", "", "   Signal s = ReadRules();", "   if(s == NONE)    return;", "", "   Execute(s);", "   LogEvidence(s);", "  }", "", "double OnTester()", "  {", "   double pf = TesterStatistics(", "                STAT_PROFIT_FACTOR);", "   return(pf);", "  }"];
  var WORDS = ["Backtest", "Real ticks", "Walk-forward", "Monte Carlo", "Sensitivity", "Unseen data", "Drawdown", "Verdict"];

  /* smooth terrain used by the contour scene and the website background */
  function field(x, y, t) {
    return Math.sin(x * 1.7 + t * .5) * .5 + Math.cos(y * 1.35 - t * .37 + x * .6) * .55 + Math.sin((x + y) * 2.3 + t * .28) * .22 + Math.cos(Math.hypot(x - .4, y + .2) * 2.1 - t * .2) * .35;
  }
  function contours(c, W, H, t, o) {
    var step = o.step, nx = Math.ceil(W / step) + 1, ny = Math.ceil(H / step) + 1, S = o.scale, v = [], i, j;
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) v.push(field((i * step - W / 2) / S + (o.ox || 0), (j * step - H / 2) / S + (o.oy || 0), t));
    function lerp(a, b, l) { return (l - a) / (b - a); }
    o.levels.forEach(function (lv, n) {
      c.beginPath();
      for (var j = 0; j < ny - 1; j++) for (var i = 0; i < nx - 1; i++) {
        var a = v[j * nx + i], b = v[j * nx + i + 1], d = v[(j + 1) * nx + i + 1], e = v[(j + 1) * nx + i];
        var k = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (d > lv ? 2 : 0) | (e > lv ? 1 : 0);
        if (!k || k === 15) continue;
        var x = i * step, y = j * step, T = [x + step * lerp(a, b, lv), y], R = [x + step, y + step * lerp(b, d, lv)], B = [x + step * lerp(e, d, lv), y + step], L = [x, y + step * lerp(a, e, lv)];
        var seg = { 1: [L, B], 2: [B, R], 3: [L, R], 4: [T, R], 5: [L, T, B, R], 6: [T, B], 7: [L, T], 8: [L, T], 9: [T, B], 10: [T, R, L, B], 11: [T, R], 12: [L, R], 13: [B, R], 14: [L, B] }[k];
        for (var q = 0; q < seg.length; q += 2) { c.moveTo(seg[q][0], seg[q][1]); c.lineTo(seg[q + 1][0], seg[q + 1][1]); }
      }
      o.style(c, n, lv); c.stroke();
    });
  }

  /* every scene: f(ctx, W, H, t seconds since it began, u = unit px) -> returns logo colours */
  var SC = {
    code: function (c, W, H, t, u) {
      bg(c, W, H, INK); var fs = 25 * u, lh = 41 * u, x = W / 2 - 440 * u, y0 = H / 2 - CODE.length * lh / 2, on = 3 + t * 34;
      CODE.forEach(function (l, i) { var near = Math.abs(i - on); txt(c, l, x, y0 + i * lh, fs, near < 3.2 ? "#F4FAFE" : i < on ? "#6F8DAA" : "#2C4668"); });
      halo(c, W, H, u, DK); return [FROST, SUN];
    },
    blueprint: function (c, W, H, t, u) {
      bg(c, W, H, INK); var p = eo(t / .7), cx = W / 2, cy = H / 2, L = 285 * u; c.lineWidth = 1.4 * u; c.strokeStyle = "rgba(163,196,218,.42)";
      function ln(a, b, d, e) { c.beginPath(); c.moveTo(a, b); c.lineTo(a + (d - a) * p, b + (e - b) * p); c.stroke(); }
      [-L, -L + 106 * u, L].forEach(function (d) { ln(cx + d, 0, cx + d, H); }); [-58 * u, 58 * u].forEach(function (d) { ln(0, cy + d, W, cy + d); });
      ln(0, cy - (cx) * .72, W, cy + cx * .72); ln(0, cy + cx * .72, W, cy - cx * .72);
      [120, 240, 400].forEach(function (r) { c.beginPath(); c.arc(cx - L + 53 * u, cy, r * u, -1.6, -1.6 + 6.283 * p); c.stroke(); });
      c.strokeStyle = SUN; c.lineWidth = 2 * u; ln(cx - L, cy - 96 * u, cx + L, cy - 96 * u);
      txt(c, Math.round(790 * p) + " u", cx, cy - 112 * u, 21 * u, SUN, MONO, 500, "center"); txt(c, "axis 00", cx + L + 14 * u, cy - 260 * u, 19 * u, MIST); txt(c, "r " + Math.round(400 * p), cx - L + 60 * u, cy - 414 * u, 19 * u, MIST); return [FROST, SUN];
    },
    monte: function (c, W, H, t, u) {
      bg(c, W, H, INK); var n = 130, m = 60, p = eo(t / .9), cy = H / 2;
      for (var i = 0; i < n; i++) {
        var y = 0, dr = (rnd(i + 5) - .47) * 5; c.beginPath(); c.moveTo(0, cy);
        for (var k = 1; k <= m * p; k++) { y += dr + (rnd(i * 91 + k) - .5) * 34; c.lineTo(W * k / m, cy - y * u * 1.7); }
        c.strokeStyle = i === 7 ? SUN : "rgba(163,196,218," + (i % 5 ? .2 : .5) + ")"; c.lineWidth = (i === 7 ? 4 : 1.4) * u; c.stroke();
      }
      halo(c, W, H, u, DK);
      txt(c, "MONTE CARLO", 60 * u, 150 * u, 22 * u, FROST); txt(c, "same trades, shuffled order", 60 * u, 184 * u, 20 * u, MIST); return [FROST, SUN];
    },
    orbit: function (c, W, H, t, u) {
      bg(c, W, H, INK); var X = W / 2, Y = H / 2, n = 84; c.lineWidth = 1.5 * u;
      for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * .5, r = 330 * u; c.beginPath(); c.arc(X + Math.cos(a) * r * .45, Y + Math.sin(a) * r * .45, 385 * u * (.6 + .4 * eo(t / .6)), 0, 6.283); c.strokeStyle = i % 7 ? "rgba(190,216,234,.30)" : "rgba(255,201,60,.65)"; c.stroke(); }
      halo(c, W, H, u, DK); return [FROST, SUN];
    },
    contour: function (c, W, H, t, u) {
      bg(c, W, H, ICE); var lv = [], i, show = 3 + Math.floor(t * 30); for (i = -9; i <= 9; i++) lv.push(i * .16);
      contours(c, W, H, 2 + t * .8, { step: 14 * u, scale: 420 * u, levels: lv.filter(function (_, k) { return Math.abs(k - 9) < show; }), style: function (c, n, l) { var key = Math.abs(l) < .01; c.strokeStyle = key ? "#C98A00" : "rgba(11,27,54,.42)"; c.lineWidth = (key ? 4 : 1.4) * u; } });
      halo(c, W, H, u, LT);
      txt(c, "Parameter terrain", 60 * u, 150 * u, 30 * u, INK, DISP, 700); txt(c, "flat ground = robust inputs", 60 * u, 186 * u, 20 * u, SLATE); return [INK, "#F2B300"];
    },
    words: function (c, W, H, t, u) {
      bg(c, W, H, SUN); var lh = 142 * u, off = t * 620 * u, x = W / 2 - 330 * u, n = WORDS.length;
      for (var i = -8; i < 26; i++) { var y = H / 2 + i * lh - off % (lh * n); if (y < -lh || y > H + lh) continue; var d = Math.abs(y - H / 2 - 20 * u) / (230 * u); c.globalAlpha = cl(d * d - .35); txt(c, WORDS[((i % n) + n) % n], x, y + 40 * u, 132 * u, INK, DISP, 800); }
      c.globalAlpha = 1; return [INK, INK];
    },
    candles: function (c, W, H, t, u) {
      bg(c, W, H, ICE); var cw = 46 * u, n = Math.ceil(W / cw) + 3, y = 0;
      for (var i = 0; i < n + 8; i++) {
        var o = y; y += (rnd(i + 40) - .46) * 190; var x = (i - 1) * cw - t * 150 * u, a = H / 2 - (o - 60) * u * 1.3, b = H / 2 - (y - 60) * u * 1.3, up = y > o, w = 60 * rnd(i + 9) + 20;
        c.fillStyle = c.strokeStyle = up ? "rgba(11,27,54,.9)" : "rgba(11,27,54,.28)"; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(x + cw * .35, Math.min(a, b) - w * u); c.lineTo(x + cw * .35, Math.max(a, b) + w * u); c.stroke(); c.fillRect(x, Math.min(a, b), cw * .7, Math.max(4 * u, Math.abs(a - b)));
      }
      halo(c, W, H, u, LT); return [INK, "#F2B300"];
    },
    surface: function (c, W, H, t, u) {
      bg(c, W, H, ICE); var N = 34, a = .7 + t * .35, X = W / 2, Y = H * .73, S = 27 * u;
      function pr(i, j) { var x = i - N / 2, z = j - N / 2, h = field(x / 7, z / 7, 1.4 + t) * 5.5 * eo(t / .5), rx = x * Math.cos(a) - z * Math.sin(a), rz = x * Math.sin(a) + z * Math.cos(a), k = 46 / (46 + rz); return [X + rx * S * k * 1.25, Y + (rz * .5 - h) * S * k, h]; }
      c.lineWidth = 1.6 * u; for (var j = 0; j <= N; j++) for (var i = 0; i < N; i++) { var q = pr(i, j), r = pr(i + 1, j), s = pr(j, i), v = pr(j, i + 1); c.strokeStyle = q[2] > 4.4 ? "#C98A00" : "rgba(11,27,54,.5)"; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(r[0], r[1]); c.moveTo(s[0], s[1]); c.lineTo(v[0], v[1]); c.stroke(); }
      halo(c, W, H, u, LT); txt(c, "Sensitivity", 60 * u, 150 * u, 30 * u, INK, DISP, 700); txt(c, "every input, nudged", 60 * u, 186 * u, 20 * u, SLATE); return [INK, "#F2B300"];
    },
    verdict: function (c, W, H, t, u) {
      bg(c, W, H, ICE); [["KEEP", "#0B6B46"], ["REVIEW", "#8A4B00"], ["REJECT", "#B3261E"]].forEach(function (v, i) {
        var q = eo((t - i * .12) / .22); if (q <= 0) return; var x = W / 2 + (i - 1) * 270 * u, y = H / 2 + 190 * u; var z = eo((t - .8) / .35), k = 2.2 - 1.2 * q; if (i === 2) { x += (W / 2 - x) * z; y += 60 * u * z; k += 1.1 * z; } c.save(); c.globalAlpha = i === 2 ? q : q * (1 - z); c.translate(x, y); c.rotate(-.05 + .12 * (1 - q)); c.scale(k, k); c.strokeStyle = v[1]; c.lineWidth = 4 * u; c.strokeRect(-112 * u, -40 * u, 224 * u, 80 * u); txt(c, v[0], 0, 15 * u, 42 * u, v[1], DISP, 800, "center"); c.restore();
      }); return [INK, "#F2B300"];
    },
    hook: function (c, W, H, t, u) {
      bg(c, W, H, INK); [["This EA", 0], ["made profit.", .12], ["So why did we", .55], ["reject it?", .67]].forEach(function (l, i) {
        var q = eo((t - l[1]) / .3); if (q <= 0) return; var y = H / 2 - 190 * u + i * 128 * u + (i > 1 ? 50 * u : 0); c.save(); c.beginPath(); c.rect(0, y - 104 * u, W, 134 * u); c.clip(); txt(c, l[0], 90 * u, y + 130 * u * (1 - q), 128 * u, i === 3 ? SUN : FROST, DISP, 800); c.restore();
      }); return null;
    },
    answer: function (c, W, H, t, u) {
      bg(c, W, H, ICE); [["It made money", 0], ["in only", .1], ["2 of 5", .25], ["unseen windows.", .4]].forEach(function (l, i) {
        var q = eo((t - l[1]) / .3), big = i === 2, y = H / 2 + [-250, -140, 50, 170][i] * u; if (q <= 0) return; c.save(); c.beginPath(); c.rect(0, y - 190 * u, W, 225 * u); c.clip(); txt(c, l[0], 90 * u, y + 200 * u * (1 - q), (big ? 210 : 104) * u, INK, DISP, 800); c.restore();
      });
      for (var i = 0; i < 5; i++) { var q = eo((t - .5 - i * .09) / .3), h = 84 * q * u, up = i < 2, x = 90 * u + i * 184 * u, y0 = H / 2 + 430 * u; c.fillStyle = up ? "#0B6B46" : "#B3261E"; c.fillRect(x, up ? y0 - h : y0, 160 * u, h); }
      c.fillStyle = INK; c.fillRect(90 * u, H / 2 + 429 * u, 896 * u, 2 * u); txt(c, "Walk-forward: 2 profitable, 3 not.", 90 * u, H / 2 + 590 * u, 26 * u, SLATE); txt(c, "EA R-1009, PF 1.04 on 12 months of real ticks.", 90 * u, H / 2 + 628 * u, 26 * u, SLATE); return null;
    },
    end: function (c, W, H, t, u) {
      bg(c, W, H, ICE); contours(c, W, H, 3 + t * .25, { step: 18 * u, scale: 520 * u, levels: [-.8, -.6, -.4, -.2, 0, .2, .4, .6, .8], style: function (c, n) { c.strokeStyle = "rgba(11,27,54,.13)"; c.lineWidth = 1.4 * u; } });
      symbol(c, W / 2, H / 2 - 190 * u, 330 * u, INK, "#F2B300", t / .8); var p = paths(), k = .72 * u, q = eo((t - .35) / .5);
      c.save(); c.globalAlpha = q; c.translate(W / 2 - 393.7 * k, H / 2 + 60 * u + 30 * u * (1 - q)); c.scale(k, k); c.translate(-374.8, -569.2); c.fillStyle = INK; c.fill(p.w, "evenodd"); c.restore();
      q = eo((t - .65) / .5); c.globalAlpha = q; txt(c, "Tested. Not promised.", W / 2, H / 2 + 200 * u, 50 * u, INK, DISP, 800, "center"); txt(c, "yvorbit.com", W / 2, H / 2 + 256 * u, 25 * u, SLATE, MONO, 500, "center"); if (H > W) txt(c, "Education and case study only. Not investment advice.", W / 2, H - 330 * u, 22 * u, SLATE, MONO, 500, "center"); c.globalAlpha = 1; return null;
    }
  };
  /* seq: [[name, start, end], ...]; t in seconds */
  function draw(c, W, H, t, seq) {
    var s = seq[seq.length - 1]; for (var i = 0; i < seq.length; i++) if (t < seq[i][2]) { s = seq[i]; break; }
    var u = Math.min(W / 1080, H / 1150); c.save(); var col = SC[s[0]](c, W, H, t - s[1], u); c.restore();
    if (col) logo(c, W / 2, H / 2, 560 * u, col[0], col[1]);
    return s[0];
  }
  root.YVScenes = { draw: draw, contours: contours, scenes: SC, logo: logo, symbol: symbol, words: WORDS, WORD: WORD, txt: txt, INK: INK, ICE: ICE };
})(window);
