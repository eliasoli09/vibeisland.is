/* Boltavölvan - spurningavélin. Sama skrá keyrir í vafranum og í herminum (node), svo tölurnar um
   fjölda spurninga eru mældar á nákvæmlega því sem spilarinn fær. Engin slembni: aðeins `frae` (0-5) ræður fyrstu spurningu. */
(function (root) {
  "use strict";
  var MED = { "KR":"KR","Valur":"Val","FH":"FH","ÍA":"ÍA","ÍBV":"ÍBV","Fram":"Fram","Keflavík":"Keflavík","Breiðablik":"Breiðabliki","Fylkir":"Fylki","Víkingur R.":"Víkingi Reykjavík","Stjarnan":"Stjörnunni","KA":"KA","Grindavík":"Grindavík","Þór Ak.":"Þór Akureyri","Fjölnir":"Fjölni","HK":"HK","Þróttur R.":"Þrótti Reykjavík","Leiftur":"Leiftri","Víðir":"Víði í Garði","Leiknir R.":"Leikni Reykjavík","Víkingur Ó.":"Víkingi Ólafsvík","Vestri":"Vestra","Selfoss":"Selfossi","Völsungur":"Völsungi","Afturelding":"Aftureldingu","Haukar":"Haukum","Grótta":"Gróttu","ÍR":"ÍR","Skallagrímur":"Skallagrími" };
  var FYRIR = Object.assign({}, MED, { "Breiðablik":"Breiðablik","Víkingur R.":"Víking Reykjavík","Stjarnan":"Stjörnuna","Þróttur R.":"Þrótt Reykjavík","Leiftur":"Leiftur","Víkingur Ó.":"Víking Ólafsvík","Selfoss":"Selfoss","Völsungur":"Völsung","Haukar":"Hauka","Skallagrímur":"Skallagrím" });
  var RVK = ["KR","Valur","Fram","Fylkir","Víkingur R.","Fjölnir","Þróttur R.","Leiknir R.","ÍR"];
  var LAND = ["ÍA","ÍBV","Keflavík","KA","Grindavík","Þór Ak.","Leiftur","Víðir","Víkingur Ó.","Vestri","Selfoss","Völsungur","Skallagrímur"];
  var NORD = ["KA","Þór Ak.","Leiftur","Völsungur"];
  var SUDN = ["Keflavík","Grindavík","Víðir"];
  var STAF = "AÁBCDÐEÉFGHIÍJKLMNOÓPQRSTUÚVWXYÝZÞÆÖ";
  var MAN = ["janúar","febrúar","mars","apríl","maí","júní","júlí","ágúst","september","október","nóvember","desember"];
  function upph(s) { // grunnstafur, svo É raðast með E o.s.frv. nema íslensku stafirnir sem eru sérstakir
    var c = s.trim().charAt(0).toLocaleUpperCase("is");
    if (STAF.indexOf(c) >= 0) return c;
    if (c === "Ø") return "Ö";
    return c.normalize("NFD").charAt(0);
  }
  function nafnhlutar(n) { var w = n.split(/\s+/); return { e: w[0], k: w[w.length - 1], mid: w.length > 2 }; }
  function soft(x, t, k) { return 1 / (1 + Math.exp(-k * (Math.log(x + 1) - Math.log(t + 0.5)))); } // x>=t, mjúkt um þröskuldinn
  function softAr(x, t, k) { return 1 / (1 + Math.exp(-k * (x - t + 0.5))); }

  function leikmenn(D) {
    return D.p.map(function (r, i) {
      var s = r[1], cl = {}, o = { i: i, nafn: r[0], timabil: s, no: r[2], gk: r[3], red: r[4], hat: r[5], og: r[6], pen: r[7], cap: r[8], st: r[9], fl: r[10], leikir: 0, mork: 0, min: 0, lid: [], ar: {} };
      s.forEach(function (x) {
        o.leikir += x[2]; o.mork += x[3]; o.min += x[4]; o.ar[x[0] + 1985] = 1;
        if (!cl[x[1]]) { cl[x[1]] = { t: x[1], leikir: 0, mork: 0, fra: x[0] + 1985, til: 0 }; o.lid.push(cl[x[1]]); }
        var c = cl[x[1]]; c.leikir += x[2]; c.mork += x[3]; c.til = x[0] + 1985;
      });
      o.fra = s[0][0] + 1985; o.til = s[s.length - 1][0] + 1985; o.nar = Object.keys(o.ar).length;
      o.n = nafnhlutar(o.nafn); o.s1 = upph(o.n.e); o.s2 = upph(o.n.k); o.son = /son$/i.test(o.n.k);
      o.ovissar = !!(o.fl & 8); // Þróttur 1985: skýrslur vantar, leikjafjöldi óviss
      return o;
    });
  }
  function mork(D, P) {
    var perM = {}, out = D.g.map(function (g, i) {
      var m = D.m[g[0]], d = m[0], o = { i: i, mi: g[0], p: P[g[1]], side: g[2], min: g[3], teg: g[4], sub: g[5], no: g[6], dags: d, ar: m[8], man: +d.slice(4, 6), h: m[1], a: m[2], hs: m[3], as: m[4], umf: m[5], vollur: D.vellir[m[6]], hluti: m[7] & 3, loka: !!(m[7] & 4), ok: !(m[7] & 8) };
      o.lid = g[2] ? m[2] : m[1]; o.mot = g[2] ? m[1] : m[2]; o.f = g[2] ? m[4] : m[3]; o.g = g[2] ? m[3] : m[4];
      (perM[g[0]] = perM[g[0]] || []).push(o); return o;
    });
    Object.keys(perM).forEach(function (k) {
      var L = perM[k], sc = [0, 0], per = {}, kn = L.every(function (o) { return o.min > 0; });
      L.forEach(function (o) {
        var f = sc[o.side], g = sc[1 - o.side], jafnt = L.some(function (q) { return q !== o && q.min === o.min; });
        o.rodVist = kn && !jafnt; // röð marka þekkt
        o.fyrst = L.length === 1 ? 1 : !kn || (jafnt && o.min === L[0].min) ? null : o === L[0] ? 1 : 0;
        o.sidast = L.length === 1 ? 1 : !kn || (jafnt && o.min === L[L.length - 1].min) ? null : o === L[L.length - 1] ? 1 : 0;
        o.yfir = !o.rodVist ? null : f === g ? 1 : 0; o.jafna = !o.rodVist ? null : g - f === 1 ? 1 : 0;
        sc[o.side]++; o.stada = o.rodVist ? (o.side ? [sc[0], sc[1]] : [sc[0], sc[1]]) : null;
        if (o.teg !== 2) { per[o.p.i] = per[o.p.i] || []; per[o.p.i].push(o); }
      });
      if (!L[0].ok) L.forEach(function (o) { o.fyrst = o.sidast = o.yfir = o.jafna = o.stada = null; });
      L.forEach(function (o) {
        var me = per[o.p.i] || [o]; o.ileik = o.teg === 2 ? 1 : me.length;
        o.fyrstaHans = o.teg === 2 ? (per[o.p.i] ? null : 1) : me.length === 1 ? 1 : me.some(function (q) { return q !== o && q.min === o.min; }) || me.some(function (q) { return !q.min; }) ? null : me[0] === o ? 1 : 0;
      });
    });
    return out;
  }

  /* spurning: {id, fl(okkur), t(exti), f(gildisfall 0..1|null), e(villulíkur), w(vægi)} */
  function leikmannaSpurningar(D, P, mode) {
    var Q = [], M = mode === "mark";
    var hann = M ? "markaskorarinn" : "hann", Hans = M ? "markaskorarans" : "hans";
    function q(id, fl, t, f, e, w) { Q.push({ id: id, fl: fl, t: t, f: M ? function (o) { return f(o.p); } : f, e: e, w: M ? w * 0.8 : w }); }
    var cnt = function (key) { var c = {}; P.forEach(function (p) { var k = key(p); c[k] = (c[k] || 0) + 1; }); return c; };
    D.lid.forEach(function (n, t) { if (!M) q("lid" + t, "lid", "Lék hann með " + MED[n] + " í deildinni?", function (p) { return p.lid.some(function (c) { return c.t === t; }) ? 1 : 0; }, 0.012, 1); });
    if (!M) {
      var hop = function (A) { var s = A.map(function (n) { return D.lid.indexOf(n); }); return function (p) { return p.lid.some(function (c) { return s.indexOf(c.t) >= 0; }) ? 1 : 0; }; };
      q("rvk", "svaedi", "Lék hann með liði úr Reykjavík í deildinni?", hop(RVK), 0.012, 1.02);
      q("land", "svaedi", "Lék hann með liði utan höfuðborgarsvæðisins í deildinni?", hop(LAND), 0.012, 1.02);
      q("nord", "svaedi", "Lék hann með liði af Norðurlandi í deildinni?", hop(NORD), 0.012, 1);
      q("sudn", "svaedi", "Lék hann með liði af Suðurnesjum í deildinni?", hop(SUDN), 0.012, 1);
      var y;
      for (y = 1987; y <= 2026; y++) (function (y) {
        q("fra" + y, "timi", "Lék hann sinn fyrsta leik í deildinni árið " + y + " eða síðar?", function (p) { return softAr(p.fra, y, 2.2); }, 0.02, 0.92);
        q("til" + y, "timi", y === 2026 ? "Lék hann í deildinni í sumar, árið 2026?" : "Lék hann í deildinni árið " + y + " eða síðar?", function (p) { return softAr(p.til, y, 2.2); }, 0.02, 0.97);
      })(y);
      q("eittar", "timi", "Lék hann aðeins eitt tímabil í deildinni?", function (p) { return p.nar === 1 ? 1 : 0; }, 0.04, 0.9);
      [[2, "fleiri en einu liði"], [3, "þremur liðum eða fleiri"], [4, "fjórum liðum eða fleiri"]].forEach(function (a) {
        q("nlid" + a[0], "fjoldi", "Lék hann með " + a[1] + " í deildinni?", function (p) { return p.lid.length >= a[0] ? 1 : 0; }, 0.04, 0.95); });
      [[2, "fleiri en einn leik"], [5, "fimm leiki eða fleiri"], [10, "tíu leiki eða fleiri"], [20, "20 leiki eða fleiri"], [40, "40 leiki eða fleiri"], [70, "70 leiki eða fleiri"], [100, "100 leiki eða fleiri"], [150, "150 leiki eða fleiri"], [200, "200 leiki eða fleiri"], [250, "250 leiki eða fleiri"]].forEach(function (a) {
        q("leik" + a[0], "leikir", "Lék hann " + a[1] + " í deildinni?", function (p) { return p.ovissar ? null : soft(p.leikir, a[0], 9); }, 0.05, 0.85); });
      q("st", "leikir", "Var hann einhvern tímann í byrjunarliði í deildinni?", function (p) { return p.ovissar ? null : p.st > 0 ? 1 : 0; }, 0.04, 0.8);
      q("gk", "stada", "Er hann markvörður?", function (p) { return p.gk * 2 >= p.leikir ? 1 : 0; }, 0.006, 1);
    }
    [[1, "einhvern tímann mark"], [3, "þrjú mörk eða fleiri"], [5, "fimm mörk eða fleiri"], [10, "tíu mörk eða fleiri"], [20, "20 mörk eða fleiri"], [35, "35 mörk eða fleiri"], [50, "50 mörk eða fleiri"], [75, "75 mörk eða fleiri"], [100, "100 mörk eða fleiri"]].forEach(function (a) {
      if (M && a[0] < 10) return;
      q("mork" + a[0], "mork", M ? "Skoraði markaskorarinn " + a[1] + " í deildinni á ferlinum?" : "Skoraði hann " + a[1] + " í deildinni?", function (p) { return a[0] === 1 ? (p.mork ? 1 : 0) : soft(p.mork, a[0], 9); }, 0.035, 0.95); });
    q("kongur", "verdl", "Var " + hann + " einhvern tímann markahæstur í deildinni?", function (p) { return p.fl & 4 ? 1 : p.fra === 1985 ? null : 0; }, 0.02, 1);
    if (!M) {
      q("meist", "verdl", "Varð hann Íslandsmeistari?", function (p) { return p.fl & 1 ? 1 : p.fra === 1985 ? null : 0; }, 0.04, 1);
      q("fall", "verdl", "Féll hann einhvern tímann úr deildinni með liði sínu?", function (p) { return p.fl & 2 ? 1 : p.fra === 1985 ? null : 0; }, 0.06, 0.85);
      q("fyrirl", "verdl", "Var hann einhvern tímann fyrirliði í deildarleik?", function (p) { return p.cap ? 1 : 0; }, 0.1, 0.75);
      q("raudt", "spjold", "Fékk hann einhvern tímann rautt spjald í deildinni?", function (p) { return p.red ? 1 : 0; }, 0.1, 0.7);
      q("threnna", "mork", "Skoraði hann einhvern tímann þrennu í deildarleik?", function (p) { return p.hat >= 3 ? 1 : 0; }, 0.06, 0.8);
      q("viti", "mork", "Skoraði hann einhvern tímann úr víti í deildinni?", function (p) { return p.pen ? 1 : 0; }, 0.08, 0.7);
      q("sjalfs", "mork", "Skoraði hann einhvern tímann sjálfsmark í deildinni?", function (p) { return p.og ? 1 : 0; }, 0.1, 0.6);
      for (var nr = 1; nr <= 30; nr++) (function (nr) { q("nr" + nr, "numer", "Var hann oftast í treyju númer " + nr + "?", function (p) { return p.no === nr ? 1 : 0; }, 0.1, 0.5); })(nr);
    }
    q("son", "nafn", "Endar eftirnafn " + Hans + " á „-son“?", function (p) { return p.son ? 1 : 0; }, 0.008, 0.97);
    var e = cnt(function (p) { return p.n.e; }), k = cnt(function (p) { return p.n.k; }), s1 = cnt(function (p) { return p.s1; }), s2 = cnt(function (p) { return p.s2; });
    Object.keys(e).filter(function (n) { return e[n] >= 12; }).sort().forEach(function (n) { q("h" + n, "eigin", "Heitir " + hann + " " + n + "?", function (p) { return p.n.e === n ? 1 : 0; }, 0.01, 0.72); });
    Object.keys(k).filter(function (n) { return k[n] >= 12; }).sort().forEach(function (n) { q("k" + n, "kenni", "Er " + hann + " " + n + "?", function (p) { return p.n.k === n ? 1 : 0; }, 0.015, 0.7); });
    Object.keys(s1).sort().forEach(function (c) { q("a" + c, "stafur", "Byrjar eiginnafn " + Hans + " á " + c + "?", function (p) { return p.s1 === c ? 1 : 0; }, 0.01, 0.66); });
    Object.keys(s2).sort().forEach(function (c) { q("b" + c, "stafur2", "Byrjar eftirnafn " + Hans + " á " + c + "?", function (p) { return p.s2 === c ? 1 : 0; }, 0.012, 0.62); });
    "DGIKNRTÞ".split("").forEach(function (c) { var ix = STAF.indexOf(c);
      q("as" + c, "stafrof", "Er upphafsstafur " + Hans + " fyrir framan " + c + " í stafrófinu?", function (p) { return STAF.indexOf(p.s1) < ix ? 1 : 0; }, 0.015, 0.6);
      q("bs" + c, "stafrof2", "Er fyrsti stafur eftirnafns " + Hans + " fyrir framan " + c + " í stafrófinu?", function (p) { return STAF.indexOf(p.s2) < ix ? 1 : 0; }, 0.02, 0.55); });
    [5, 6, 7].forEach(function (n) { q("len" + n, "lengd", "Er eiginnafn " + Hans + " " + ["fimm", "sex", "sjö"][n - 5] + " stafir eða lengra?", function (p) { return p.n.e.length >= n ? 1 : 0; }, 0.015, 0.55); });
    [8, 10, 12].forEach(function (n) { q("klen" + n, "lengd", "Er eftirnafn " + Hans + " " + { 8: "átta", 10: "tíu", 12: "tólf" }[n] + " stafir eða lengra?", function (p) { return p.n.k.length >= n ? 1 : 0; }, 0.02, 0.5); });
    q("mid", "lengd", "Er " + hann + " skráður með millinafn hjá KSÍ?", function (p) { return p.n.mid ? 1 : 0; }, 0.14, 0.5);
    return Q;
  }
  function markaSpurningar(D, P) {
    var Q = [];
    function q(id, fl, t, f, e, w) { Q.push({ id: id, fl: fl, t: t, f: f, e: e, w: w }); }
    var b = function (x) { return x ? 1 : 0; };
    var i; D.lid.forEach(function (n, t) {
      q("f" + t, "lid", "Var markið skorað fyrir " + FYRIR[n] + "?", function (o) { return b(o.lid === t); }, 0.01, 1);
      q("m" + t, "mot", "Var markið skorað gegn " + MED[n] + "?", function (o) { return b(o.mot === t); }, 0.012, 0.98); });
    var hop = function (A, key) { var s = A.map(function (n) { return D.lid.indexOf(n); }); return function (o) { return b(s.indexOf(o[key]) >= 0); }; };
    q("frvk", "lid", "Var markið skorað fyrir lið úr Reykjavík?", hop(RVK, "lid"), 0.01, 1.02);
    q("mrvk", "mot", "Var markið skorað gegn liði úr Reykjavík?", hop(RVK, "mot"), 0.012, 1);
    q("fland", "lid", "Var markið skorað fyrir lið utan höfuðborgarsvæðisins?", hop(LAND, "lid"), 0.01, 1.02);
    q("mland", "mot", "Var markið skorað gegn liði utan höfuðborgarsvæðisins?", hop(LAND, "mot"), 0.012, 1);
    for (i = 1986; i <= 2026; i++) (function (y) {
      q("y" + y, "timi", y === 2026 ? "Var markið skorað í sumar, árið 2026?" : "Var markið skorað árið " + y + " eða síðar?", function (o) { return softAr(o.ar, y, 2.6); }, 0.015, 1); 
      if (y > 1986 && y < 2026) q("x" + y, "timi", "Var markið skorað nákvæmlega árið " + y + "?", function (o) { return b(o.ar === y); }, 0.04, 0.8); })(i);
    q("heima", "leikur", "Skoraði liðið á heimavelli?", function (o) { return b(!o.side); }, 0.03, 0.97);
    q("viti", "tegund", "Var skorað úr vítaspyrnu?", function (o) { return b(o.teg === 1); }, 0.02, 1);
    q("sjalfs", "tegund", "Var þetta sjálfsmark?", function (o) { return b(o.teg === 2); }, 0.005, 1);
    q("sub", "tegund", "Kom markaskorarinn inn á sem varamaður?", function (o) { return b(o.sub); }, 0.05, 0.85);
    q("h2", "minuta", "Kom markið í seinni hálfleik?", function (o) { return o.min ? b(o.min > 45) : null; }, 0.04, 0.9);
    [[11, "eftir 10. mínútu"], [21, "eftir 20. mínútu"], [31, "eftir 30. mínútu"], [61, "eftir 60. mínútu"], [71, "eftir 70. mínútu"], [81, "eftir 80. mínútu"], [89, "á 89. mínútu eða síðar"]].forEach(function (a) {
      q("min" + a[0], "minuta", "Kom markið " + a[1] + "?", function (o) { return o.min ? softAr(o.min, a[0], 1.1) : null; }, 0.05, 0.78); });
    q("sigur", "urslit", "Vann liðið sem skoraði leikinn?", function (o) { return o.ok ? b(o.f > o.g) : null; }, 0.025, 0.95);
    q("jafnt", "urslit", "Endaði leikurinn með jafntefli?", function (o) { return o.ok ? b(o.f === o.g) : null; }, 0.025, 0.95);
    q("mun1", "urslit", "Munaði aðeins einu marki á liðunum í leikslok?", function (o) { return o.ok ? b(Math.abs(o.f - o.g) === 1) : null; }, 0.035, 0.88);
    q("mun3", "urslit", "Munaði þremur mörkum eða fleiri á liðunum í leikslok?", function (o) { return o.ok ? b(Math.abs(o.f - o.g) >= 3) : null; }, 0.035, 0.88);
    q("hreint", "urslit", "Skoruðu bæði liðin í leiknum?", function (o) { return o.ok ? b(o.g > 0) : null; }, 0.035, 0.85);
    [3, 4, 5, 6].forEach(function (n) { q("samt" + n, "urslit", "Voru skoruð " + ["þrjú", "fjögur", "fimm", "sex"][n - 3] + " mörk eða fleiri í leiknum?", function (o) { return o.ok ? b(o.f + o.g >= n) : null; }, 0.05, 0.82); });
    [[1, 0], [2, 0], [2, 1], [1, 1], [3, 0], [3, 1], [3, 2], [2, 2], [4, 1], [4, 0]].forEach(function (r) { q("r" + r.join(""), "urslit", "Fór leikurinn " + r.join("-") + "?", function (o) { return o.ok ? b(Math.max(o.f, o.g) === r[0] && Math.min(o.f, o.g) === r[1]) : null; }, 0.05, 0.72); });
    q("fyrst", "rod", "Var þetta fyrsta mark leiksins?", function (o) { return o.fyrst; }, 0.05, 0.85);
    q("sidast", "rod", "Var þetta síðasta mark leiksins?", function (o) { return o.sidast; }, 0.05, 0.82);
    q("yfir", "rod", "Kom markið liðinu yfir í leiknum?", function (o) { return o.yfir; }, 0.05, 0.85);
    q("jafna", "rod", "Var þetta jöfnunarmark?", function (o) { return o.jafna; }, 0.04, 0.85);
    q("tvo", "ileik", "Skoraði hann fleiri en eitt mark í leiknum?", function (o) { return b(o.ileik >= 2); }, 0.04, 0.9);
    q("thr", "ileik", "Skoraði hann þrennu eða meira í leiknum?", function (o) { return b(o.ileik >= 3); }, 0.02, 0.92);
    q("fhans", "ileik", "Var þetta fyrsta mark hans í leiknum?", function (o) { return o.fyrstaHans; }, 0.04, 0.8);
    [5, 6, 7, 8, 9, 10].forEach(function (m) { q("man" + m, "manudur", "Var markið skorað í " + MAN[m - 1] + "?", function (o) { return b(o.man === m); }, 0.06, 0.72); });
    q("man7", "manudur", "Var markið skorað í júlí eða síðar á tímabilinu?", function (o) { return b(o.man >= 7); }, 0.06, 0.78); Q[Q.length - 1].id = "manS";
    q("loka", "umferd", "Var þetta í lokaumferð Íslandsmótsins?", function (o) { return b(o.loka); }, 0.03, 0.85);
    q("umf1", "umferd", "Var þetta í fyrstu umferð Íslandsmótsins?", function (o) { return b(o.umf === 1 && !o.hluti); }, 0.04, 0.8);
    q("split", "umferd", "Var markið skorað eftir að deildinni var skipt í efri og neðri hluta?", function (o) { return b(o.hluti); }, 0.02, 0.85);
    q("meist", "lok", "Varð liðið sem skoraði Íslandsmeistari þetta ár?", function (o) { return b(D.champ[o.ar - 1985] === o.lid); }, 0.03, 0.97);
    q("fall", "lok", "Féll liðið sem skoraði úr deildinni þetta ár?", function (o) { return b(D.releg[o.ar - 1985].indexOf(o.lid) >= 0); }, 0.04, 0.9);
    q("mmeist", "lok", "Varð liðið sem fékk markið á sig Íslandsmeistari þetta ár?", function (o) { return b(D.champ[o.ar - 1985] === o.mot); }, 0.04, 0.85);
    q("mfall", "lok", "Féll liðið sem fékk markið á sig úr deildinni þetta ár?", function (o) { return b(D.releg[o.ar - 1985].indexOf(o.mot) >= 0); }, 0.05, 0.82);
    [7, 8, 9, 10, 11].forEach(function (n) { q("no" + n, "numer", "Var markaskorarinn í treyju númer " + n + " í leiknum?", function (o) { return b(o.no === n); }, 0.08, 0.55); });
    return Q.concat(leikmannaSpurningar(D, P, "mark").map(function (x) { x.id = "p_" + x.id; return x; }));
  }

  var SVAR = { ja: 1, lja: 0.78, oviss: 0.5, lnei: 0.22, nei: 0 };
  var STEPS = 254;
  function Vel(D, mode) {
    this.D = D; this.mode = mode; this.P = leikmenn(D); this.G = mode === "mark" ? mork(D, this.P) : null;
    this.items = this.G || this.P; var N = this.N = this.items.length;
    this.Q = mode === "mark" ? markaSpurningar(D, this.P) : leikmannaSpurningar(D, this.P, "leikmadur");
    this.ix = {};
    this.Q.forEach((q, j) => { q.j = j; this.ix[q.id] = j; this._fylla(q); });
    this.dyn = {};
    this.prior = new Float64Array(N); var s = 0, i, o;
    for (i = 0; i < N; i++) {
      o = this.items[i];
      this.prior[i] = mode === "mark"
        ? Math.pow(o.p.mork + 2, 0.25) * (0.6 + 0.6 * (o.ar - 1985) / 41) * (o.loka ? 1.3 : 1) * (o.ileik >= 3 ? 1.2 : 1)
        : Math.pow(o.leikir + 3, 0.5) * (1 + o.mork / 60) * (0.7 + 0.5 * (o.til - 1985) / 41);
      s += this.prior[i];
    }
    for (i = 0; i < N; i++) this.prior[i] /= s;
  }
  Vel.prototype._fylla = function (q) {
    var N = this.N, v = new Uint8Array(N), x, i; // 0..254 sannleiksgildi, 255 óþekkt
    for (i = 0; i < N; i++) { x = q.f(this.items[i]); v[i] = x === null ? 255 : Math.round(x * STEPS); }
    q.v = v; q.p = new Float64Array(256); q.h = new Float64Array(256);
    for (i = 0; i < 256; i++) { x = i === 255 ? 0.5 : q.e + (i / STEPS) * (1 - 2 * q.e); q.p[i] = x; q.h[i] = H(x); }
  };
  function H(x) { return x <= 0 || x >= 1 ? 0 : -(x * Math.log2(x) + (1 - x) * Math.log2(1 - x)); }
  Vel.prototype.nyr = function (frae) {
    return { frae: frae || 0, w: Float64Array.from(this.prior), spurt: {}, saga: [], ut: {}, n: 0, gisk: 0 };
  };
  Vel.prototype.spurning = function (id) {
    if (this.ix[id] !== undefined) return this.Q[this.ix[id]];
    if (this.dyn[id]) return this.dyn[id];
    var pi = +id.slice(1), p = this.P[pi]; // "@123": skoraði X markið?
    var q = { id: id, fl: "madur", t: "Var það " + p.nafn + " sem skoraði?", f: function (o) { return o.p.i === pi ? 1 : 0; }, e: 0.006, w: 0.9 };
    this._fylla(q); this.dyn[id] = q; return q;
  };
  Vel.prototype.virk = function (S) { // virk mengi: aðeins þau sem skipta máli
    var w = S.w, N = this.N, mx = 0, i, A = [], s = 0;
    for (i = 0; i < N; i++) if (w[i] > mx) mx = w[i];
    for (i = 0; i < N; i++) if (w[i] > mx * 1e-5) { A.push(i); s += w[i]; }
    return { A: A, s: s };
  };
  Vel.prototype.stigun = function (q, V, w) {
    var A = V.A, v = q.v, P = q.p, h = q.h, a = 0, b = 0, i, x, n = A.length, ww;
    for (i = 0; i < n; i++) { x = v[A[i]]; ww = w[A[i]]; a += ww * P[x]; b += ww * h[x]; }
    return H(a / V.s) - b / V.s;
  };
  /* Næsta skref: {gisk: index} eða {q: spurning} */
  Vel.prototype.naest = function (S) {
    var V = this.virk(S), w = S.w, A = V.A, i, top = -1, sec = 0;
    for (i = 0; i < A.length; i++) { if (top < 0 || w[A[i]] > w[top]) { if (top >= 0) sec = Math.max(sec, w[top]); top = A[i]; } else if (w[A[i]] > sec) sec = w[A[i]]; }
    if (top < 0) return { tomt: true };
    var pt = w[top] / V.s, thr = this.mode === "mark" ? 0.72 : 0.8;
    if (S.n > 0 && (pt >= thr || A.length === 1)) return { gisk: top, p: pt };
    if (S.n >= MAX) return { gisk: top, p: pt, sidasta: true };
    var best = null, bs = 0, sidast = S.saga.length ? S.saga[S.saga.length - 1].fl : "", R = [], best_g = 0;
    var prufa = (q) => {
      if (S.spurt[q.id]) return;
      var g = this.stigun(q, V, w), s = g * q.w * (q.fl === sidast ? 0.93 : 1);
      if (S.n === 0) R.push([s, q]);
      if (s > bs) { bs = s; best = q; best_g = g; }
    };
    this.Q.forEach(prufa);
    if (this.mode === "mark" && S.n >= 4) { // líklegustu markaskorararnir sem beinar spurningar
      var m = {}, k; for (i = 0; i < A.length; i++) { k = this.G[A[i]].p.i; m[k] = (m[k] || 0) + w[A[i]]; }
      Object.keys(m).map(Number).sort(function (a, b) { return m[b] - m[a] || a - b; }).slice(0, 6).forEach((k) => { if (m[k] / V.s > 0.06) prufa(this.spurning("@" + k)); });
    }
    if (S.n === 0) { // sex ólíkar opnanir, ein úr hverjum flokki
      R.sort(function (a, b) { return b[0] - a[0] || a[1].j - b[1].j; }); var seen = {}, O = [];
      for (i = 0; i < R.length && O.length < FRAE; i++) if (!seen[R[i][1].fl]) { seen[R[i][1].fl] = 1; O.push(R[i][1]); }
      best = O[S.frae % O.length];
    }
    if (!best || best_g < 0.03) return { gisk: top, p: pt };
    return { q: best };
  };
  Vel.prototype.svara = function (S, q, svar) {
    var a = SVAR[svar], i, w = S.w, v = q.v, L = new Float64Array(256), s = 0;
    for (i = 0; i < 256; i++) L[i] = a === 0.5 ? 1 : a * q.p[i] + (1 - a) * (1 - q.p[i]);
    for (i = 0; i < this.N; i++) { w[i] *= L[v[i]]; s += w[i]; }
    for (i = 0; i < this.N; i++) w[i] /= s;
    S.spurt[q.id] = 1; S.saga.push({ id: q.id, fl: q.fl, svar: svar }); S.n++;
  };
  Vel.prototype.rangt = function (S, i) { S.ut[i] = 1; S.gisk++; S.w[i] = 0; var s = 0, k; for (k = 0; k < this.N; k++) s += S.w[k]; if (s > 0) for (k = 0; k < this.N; k++) S.w[k] /= s; };
  Vel.prototype.endurreikna = function (saga, frae, ut) { // til baka um spurningu
    var S = this.nyr(frae); saga.forEach((x) => { this.svara(S, this.spurning(x.id), x.svar); }); Object.keys(ut || {}).forEach((i) => { this.rangt(S, +i); }); return S;
  };
  Vel.prototype.satt = function (q, i) { var v = q.v[i]; return v === 255 ? "oviss" : v > 127 ? "ja" : "nei"; };
  var MAX = 45, FRAE = 6;
  root.Volva = { Vel: Vel, MED: MED, FYRIR: FYRIR, MAN: MAN, MAX: MAX, FRAE: FRAE };
})(typeof globalThis !== "undefined" ? globalThis : this);
