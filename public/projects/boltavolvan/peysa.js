/* Lopapeysan: ein prjónaumferð á hverja spurningu, teiknuð út frá hálsmálinu. Litur munstursins er svarið. */
(function () {
  "use strict";
  var W = 440, H = 470, CX = 220, CY = 148, R0 = 38, RH = 10.6, SW = 9.2, RMAX = 42;
  var MUNSTUR = ["#.#.#.#.", "#...#...", "...#....", "..###...", ".##.##..", "##...##.", ".##.##..", "..###...", "...#....", "#...#...", "#.#.#.#.", ".#.#.#.#"];
  var SVAR = { ja: "#f5b81c", lja: "#e2c88a", oviss: "#a19eb4", lnei: "#6d658c", nei: "#2b2440" };
  var ULL = "#f1ede3", SKUGGI = "#cfc8ba";
  // [grunnur, munstur 1, munstur 2]
  var FELAG = { "KR": ["#f4f2ec", "#17171c", "#17171c"], "Valur": ["#cf2027", "#ffffff", "#1d2a57"], "FH": ["#f4f2ec", "#17171c", "#c4262e"], "ÍA": ["#f7c21d", "#17171c", "#17171c"], "ÍBV": ["#f4f2ec", "#1d1d22", "#7f7f88"], "Fram": ["#1450a3", "#ffffff", "#d22630"], "Keflavík": ["#1a5fb4", "#ffffff", "#0c2f63"], "Breiðablik": ["#14694f", "#ffffff", "#0b3b2d"], "Fylkir": ["#ee6b1f", "#17171c", "#ffffff"], "Víkingur R.": ["#c8202c", "#17171c", "#17171c"], "Stjarnan": ["#2b4fa8", "#ffffff", "#17265a"], "KA": ["#f7d31b", "#1a63b8", "#1a63b8"], "Grindavík": ["#f8c51a", "#1c3f94", "#1c3f94"], "Þór Ak.": ["#f4f2ec", "#d0202c", "#17171c"], "Fjölnir": ["#f6cf26", "#14498f", "#14498f"], "HK": ["#d5232d", "#ffffff", "#ffffff"], "Þróttur R.": ["#f4f2ec", "#d92027", "#d92027"], "Leiftur": ["#f4f2ec", "#1d4c9c", "#d0202c"], "Víðir": ["#f4f2ec", "#1b4c9b", "#c9202a"], "Leiknir R.": ["#8e1d2e", "#1c3f94", "#ffffff"], "Víkingur Ó.": ["#1c4fa1", "#ffffff", "#ffffff"], "Vestri": ["#1f3d7a", "#ffffff", "#c9202a"], "Selfoss": ["#8f1830", "#ffffff", "#ffffff"], "Völsungur": ["#2f7a43", "#ffffff", "#ffffff"], "Afturelding": ["#c72530", "#17171c", "#ffffff"], "Haukar": ["#d0202c", "#ffffff", "#ffffff"], "Grótta": ["#1e50a2", "#ffe04a", "#ffffff"], "ÍR": ["#1a5aa8", "#ffffff", "#ffffff"], "Skallagrímur": ["#127044", "#f8d22c", "#f8d22c"] };
  var c, x, umf = [], litir = null, raf = 0, ro = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function bolur() { var p = new Path2D(); p.addPath(new Path2D("M186 168 C150 184 94 194 70 250 C52 296 42 382 38 470 L402 470 C398 382 388 296 370 250 C346 194 290 184 254 168 C242 184 198 184 186 168 Z")); return p; }
  var B = bolur();
  function umferd(k, munst, grunn, skuggi, fra, t) { // t 0..1: hversu langt umferðin er prjónuð
    var r = R0 + k * RH, n = Math.max(16, Math.round(2 * Math.PI * r / SW / 8) * 8), da = 2 * Math.PI / n, m = MUNSTUR[k % MUNSTUR.length], h = Math.ceil(n * 0.31);
    var A = new Path2D(), G = new Path2D(), i, sidasta = null, staf = -h + t * 2 * h;
    for (i = -h; i <= h; i++) {
      if (i > staf) break;
      var a = Math.PI / 2 - i * da, co = Math.cos(a), si = Math.sin(a), ri = r + 1.2, ru = r + RH * 0.98, b = da * 0.36;
      var T = m.charAt(((i + 3) % 8 + 8) % 8) === "#" ? A : G;
      T.moveTo(CX + ri * Math.cos(a - b), CY + ri * Math.sin(a - b)); T.lineTo(CX + ru * co, CY + ru * si); T.lineTo(CX + ri * Math.cos(a + b), CY + ri * Math.sin(a + b));
      sidasta = [CX + (r + RH) * co, CY + (r + RH) * si, a];
    }
    var aS = Math.PI / 2 + h * da, aE = aS - (Math.min(staf, h) + h) * da;
    x.beginPath(); x.arc(CX, CY, r + RH / 2, aE - da / 2, aS + da / 2); x.lineWidth = RH + 0.8; x.strokeStyle = skuggi; x.lineCap = "butt"; x.stroke();
    x.lineWidth = 3.7; x.lineCap = x.lineJoin = "round"; x.strokeStyle = grunn; x.stroke(G); x.strokeStyle = munst; x.stroke(A);
    return t < 1 ? sidasta : null;
  }
  function dokkva(hex) { var n = parseInt(hex.slice(1), 16), f = 0.78; return "rgb(" + [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v * f); }).join(",") + ")"; }
  function teikna(sidT, fyllt) {
    if (!x) return; var q = c.width / W; x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
    x.save(); x.clip(B); x.fillStyle = "#2b2a68"; x.fillRect(0, 0, W, H);
    var prj = null, k, n = umf.length;
    if (litir) { var N = Math.round(RMAX * fyllt); for (k = 0; k < RMAX; k++) { if (k < N) umferd(k, litir[1 + (Math.floor(k / 12) % 2)], litir[0], dokkva(litir[0]), 0, 1); else if (k < n) umferd(k, SVAR[umf[k]], ULL, SKUGGI, 0, 1); } }
    else for (k = 0; k < n; k++) { var s = umferd(k, SVAR[umf[k]], ULL, SKUGGI, 0, k === n - 1 ? sidT : 1); if (s) prj = s; }
    // ermasaumar og stroff við hálsmál
    x.strokeStyle = "rgba(20,14,40,.28)"; x.lineWidth = 3; x.beginPath(); x.moveTo(112, 318); x.quadraticCurveTo(122, 390, 118, 470); x.moveTo(328, 318); x.quadraticCurveTo(318, 390, 322, 470); x.stroke();
    x.restore();
    x.lineWidth = 2.5; x.setLineDash([2, 7]); x.lineCap = "round"; x.strokeStyle = litir ? "transparent" : "rgba(201,199,234,.65)"; x.stroke(B); x.setLineDash([]);
    if (prj) { x.lineWidth = 5; x.strokeStyle = "#d9a15b"; [-0.55, 0.75].forEach(function (d) { var a = prj[2] + d; x.beginPath(); x.moveTo(prj[0] - Math.cos(a) * 16, prj[1] - Math.sin(a) * 16); x.lineTo(prj[0] + Math.cos(a) * 66, prj[1] + Math.sin(a) * 66); x.stroke(); }); }
  }
  function keyra(ms, f) { cancelAnimationFrame(raf); if (ro) { f(1); return; } var t0 = performance.now(); (function skref(t) { var u = Math.min(1, Math.max(0, (t - t0) / ms)); f(u < 1 ? 1 - Math.pow(1 - u, 2) : 1); if (u < 1) raf = requestAnimationFrame(skref); })(t0); }
  window.Peysa = {
    FELAG: FELAG,
    byrja: function (el) { c = el; x = c.getContext("2d"); teikna(1, 0); },
    setja: function (a) { cancelAnimationFrame(raf); umf = a.slice(); litir = null; teikna(1, 0); },
    baeta: function (s) { umf.push(s); litir = null; keyra(620, function (t) { teikna(t, 0); }); },
    felag: function (n) { litir = FELAG[n]; keyra(1100, function (t) { teikna(1, t); }); },
    syna: function (a, n) { umf = a; litir = n ? FELAG[n] : null; teikna(1, 1); }
  };
})();
