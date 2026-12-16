(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); }, app = $("app"), V = window.Volva, P = window.Peysa;
  var D = null, T = null, velar = {}, hamur = null, vel = null, S = null, nu = null, fraTala = Math.floor(Math.random() * V.FRAE), MAXGISK = 5, SLOD = "https://www.vibeisland.is/verkefni/boltavolvan";
  var fyrriSkjar = "byrjun", sott = null;
  var tala = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }, komma = function (n) { return String(n).replace(".", ","); };
  function skjar(s, fokus) {
    if (app.dataset.skjar !== "nord") fyrriSkjar = app.dataset.skjar; app.dataset.skjar = s;
    $("heim").hidden = s === "byrjun"; $("nordar").hidden = s === "nord"; $("teljari").hidden = !(s === "spurn" || s === "gisk");
    $("volva").classList.toggle("serd", s === "gisk" || s === "vann"); window.scrollTo(0, 0);
    if (fokus !== false) $("efni").focus({ preventScroll: true });
  }
  function el(t, txt, cl) { var e = document.createElement(t); if (txt !== undefined) e.textContent = txt; if (cl) e.className = cl; return e; }
  function dags(d) { var a = d.indexOf("-") > 0 ? d.split("-") : [d.slice(0, 4), d.slice(4, 6), d.slice(6, 8)]; return +a[2] + ". " + V.MAN[a[1] - 1] + " " + a[0]; }
  function ar(a, b) { return a === b ? String(a) : a + "-" + b; }
  function bil(x) { return x.min + "\u2060-\u2060" + x.max; } // brotnar ekki á bandstrikinu
  function ft(n, e, f) { return tala(n) + " " + (n % 10 === 1 && n % 100 !== 11 ? e : f); }

  function saekja() {
    if (sott) return sott;
    sott = Promise.all(["gogn.json", "tolur.json"].map(function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); })).then(function (r) {
      D = r[0]; T = r[1];
      $("t-mark").textContent = tala(T.mark.fjoldi) + " mörk. Völvan þarf " + bil(T.mark) + " spurningar.";
      $("t-leikmadur").textContent = tala(T.leikmadur.fjoldi) + " leikmenn. Völvan þarf " + bil(T.leikmadur) + " spurningar.";
      $("heimild").textContent = "Byggt á " + tala(T.leikir) + " leikskýrslum KSÍ, 1985-2026. Fjöldi spurninga miðast við rétt svör.";
    });
    sott.catch(function () { sott = null; });
    return sott;
  }
  function naVel(h) { return velar[h] || (velar[h] = new V.Vel(D, h)); }

  function hefja(h) {
    hamur = h; skjar("bid"); $("aftur-saekja").hidden = true; $("bidtexti").textContent = "Hún er að fletta í gegnum leikskýrslurnar."; P.setja([]);
    saekja().then(function () {
      setTimeout(function () { vel = naVel(h); fraTala = (fraTala + 1) % V.FRAE; S = vel.nyr(fraTala); afram(); }, 60);
    }, function () { $("bidtexti").textContent = "Leikskýrslurnar bárust ekki. Athugaðu nettenginguna og reyndu aftur."; $("aftur-saekja").hidden = false; });
  }
  function afram() {
    var s = vel.naest(S);
    if (s.tomt || (s.gisk !== undefined && S.gisk >= MAXGISK)) return tapa();
    nu = s; $("teljari").textContent = (s.q ? S.n + 1 : S.n) + ". umferð";
    if (s.q) {
      $("spurning").textContent = s.q.t; $("aftur").hidden = !S.saga.length;
      $("abending").textContent = hamur === "mark" ? (S.n ? "" : "Sjálfsmark telst skorað fyrir liðið sem græddi á því.") : "Aðeins leikir í efstu deild karla frá 1985 telja með.";
      skjar("spurn", app.dataset.skjar !== "spurn");
    } else syna(s.gisk);
  }
  function svara(a) {
    if (app.dataset.skjar !== "spurn" || !nu || !nu.q) return; var q = nu.q; nu = null;
    vel.svara(S, q, a); P.baeta(a); var v = $("volva"); v.classList.remove("hugsar"); void v.offsetWidth; v.classList.add("hugsar"); afram();
  }
  function tilBaka() {
    if (!S || !S.saga.length) return; var saga = S.saga.slice(0, -1);
    S = vel.endurreikna(saga, S.frae, S.ut); P.setja(saga.map(function (x) { return x.svar; })); afram();
  }
  function umLeikmann(p, e) {
    var ul = el("ul"); p.lid.forEach(function (c) { var li = el("li"); li.append(el("span", D.lid[c.t]), el("span", ar(c.fra, c.til) + ", " + ft(c.leikir, "leikur", "leikir") + (c.mork ? ", " + ft(c.mork, "mark", "mörk") : ""))); ul.append(li); }); e.replaceChildren(ul);
  }
  function umMark(o, e) {
    var l = [], r = D.lid[o.h] + " - " + D.lid[o.a] + (o.ok ? " " + o.hs + "-" + o.as : "");
    l.push([r, (o.min ? o.min + ". mínúta" : "mínúta óþekkt")]); l.push([dags(o.dags), o.vollur]);
    var t = []; if (o.teg === 1) t.push("Vítaspyrna"); if (o.teg === 2) t.push("Sjálfsmark"); if (o.sub) t.push("Kom inn á sem varamaður"); if (o.hluti) t.push(o.hluti === 1 ? "Efri hluti" : "Neðri hluti");
    if (t.length) l.push([t.join(", "), ""]);
    var ul = el("ul"); l.forEach(function (x) { var li = el("li"); li.append(el("span", x[0]), el("span", x[1])); ul.append(li); }); e.replaceChildren(ul);
  }
  function syna(i) {
    var o = vel.items[i], m = hamur === "mark";
    $("gisk-fyrir").textContent = m ? "Er þetta markið?" : "Ertu að hugsa um þennan?"; $("gisk-nafn").textContent = m ? o.p.nafn : o.nafn; (m ? umMark : umLeikmann)(o, $("gisk-um")); skjar("gisk");
  }
  function rett() {
    var i = nu.gisk, o = vel.items[i], m = hamur === "mark", p = m ? o.p : o, hs = m ? T.hg : T.hl, lo = hs.charCodeAt(2 * i) - 48, hi = hs.charCodeAt(2 * i + 1) - 48;
    $("vann-fyrir").textContent = "Völvan sá það eftir " + ft(S.n, "spurningu", "spurningar") + "."; $("vann-nafn").textContent = p.nafn; (m ? umMark : umLeikmann)(o, $("vann-um"));
    var R = [["Spurningar þegar öllum er svarað rétt", lo === hi ? String(lo) : lo + "-" + hi]];
    if (m) {
      if (o.teg !== 2) { var hans = vel.G.filter(function (g) { return g.p === p && g.teg !== 2; }); R.push(hans.length === 1 ? ["Eina mark hans í deildinni frá 1985", "1"] : ["Mörk hans í deildinni frá 1985", tala(hans.length)]); }
    } else {
      var faerri = vel.P.filter(function (q) { return q.leikir < p.leikir; }).length;
      R.push(["Leikir í deildinni frá 1985", tala(p.leikir)]); R.push(["Leikmenn sem eiga færri leiki", tala(faerri)]);
      R.push(["Nördastig af 100", String(Math.round(100 * vel.P.filter(function (q) { return q.leikir > p.leikir || (q.leikir === p.leikir && q.min > p.min); }).length / vel.P.length))]);
    }
    $("vann-tolur").replaceChildren.apply($("vann-tolur"), R.map(function (r) { var d = el("div"); d.append(el("dt", r[0]), el("dd", r[1])); return d; }));
    $("deilt").textContent = ""; P.felag(D.lid[m ? o.lid : p.lid.slice().sort(function (a, b) { return b.leikir - a.leikir; })[0].t]); skjar("vann");
  }
  function rangt() { var s = nu; vel.rangt(S, s.gisk); if (S.gisk >= MAXGISK || s.sidasta) return tapa(); afram(); }
  function einfalt(s) { return s.toLocaleLowerCase("is").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").replace(/ø/g, "o"); }
  function tapa() { $("leit").value = ""; $("nidurst").replaceChildren(); $("uppgjor").replaceChildren(); $("tap-texti").textContent = hamur === "mark" ? "Hún fann ekki markið. Hver skoraði það?" : "Hún fann hann ekki. Hvern varstu að hugsa um?"; skjar("tap"); }
  function stuttLid(p) { return p.lid.slice(0, 3).map(function (c) { return D.lid[c.t]; }).join(", ") + (p.lid.length > 3 ? " o.fl." : "") + " " + ar(p.fra, p.til); }
  function leita() {
    var o = einfalt($("leit").value).split(/\s+/).filter(Boolean), ul = $("nidurst"); $("uppgjor").replaceChildren(); if (!o.length) return ul.replaceChildren();
    var R = vel.P.filter(function (p) { var n = p.leitn || (p.leitn = einfalt(p.nafn).split(/\s+/)); return o.every(function (w) { return n.some(function (x) { return x.indexOf(w) === 0; }); }) && (hamur !== "mark" || p.mork || p.og); }).sort(function (a, b) { return b.leikir - a.leikir; }).slice(0, 8);
    if (!R.length) { ul.replaceChildren(el("li", hamur === "mark" ? "Enginn með þessu nafni hefur skorað í deildinni frá 1985." : "Enginn með þessu nafni er í leikskýrslum deildarinnar frá 1985.")); return; }
    ul.replaceChildren.apply(ul, R.map(function (p) { var li = el("li"), b = el("button"); b.type = "button"; b.append(el("span", p.nafn), el("small", stuttLid(p))); b.onclick = function () { $("leit").value = p.nafn; if (hamur === "mark") markalisti(p); else uppgjor(p.i, p.nafn); }; li.append(b); return li; }));
  }
  function markalisti(p) {
    var ul = $("nidurst"); ul.replaceChildren.apply(ul, vel.G.filter(function (g) { return g.p === p; }).map(function (g) { var li = el("li"), b = el("button"); b.type = "button"; b.append(el("span", D.lid[g.h] + " - " + D.lid[g.a] + (g.ok ? " " + g.hs + "-" + g.as : "")), el("small", (g.min ? g.min + ". mín., " : "") + dags(g.dags))); b.onclick = function () { uppgjor(g.i, p.nafn + ", " + dags(g.dags)); }; li.append(b); return li; }));
  }
  function uppgjor(i, nafn) {
    $("nidurst").replaceChildren(); var u = $("uppgjor"), ol = [], TX = { ja: "Já", lja: "Líklega", nei: "Nei", lnei: "Líklega ekki" };
    S.saga.forEach(function (x) { var q = vel.spurning(x.id), r = vel.satt(q, i), g = x.svar === "ja" || x.svar === "lja" ? "ja" : x.svar === "oviss" ? null : "nei"; if (g && r !== "oviss" && r !== g) ol.push([q.t, TX[x.svar], TX[r]]); });
    var h = el("h3", nafn); if (!ol.length) return u.replaceChildren(h, el("p", S.ut[i] ? "Völvan giskaði reyndar á þetta svar en þú sagðir nei." : "Öll svörin þín passa við skýrslurnar. Völvan þurfti bara fleiri spurningar."));
    var ul = el("ul"); ol.forEach(function (x) { ul.append(el("li", x[0] + " Þú svaraðir „" + x[1] + "“ en í skýrslunum er svarið „" + x[2] + "“.")); });
    u.replaceChildren(h, el("p", ol.length === 1 ? "Eitt svar passar ekki við skýrslur KSÍ:" : ol.length + " svör passa ekki við skýrslur KSÍ:"), ul);
  }
  function deila() {
    var t = "Boltavölvan sá " + (hamur === "mark" ? "markið" : "leikmanninn") + " sem ég hugsaði mér eftir " + ft(S.n, "spurningu", "spurningar") + ". Getur þú platað hana?";
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { navigator.share({ text: t, url: SLOD }).catch(function () {}); return; }
    var ok = function () { $("deilt").textContent = "Textinn er kominn á klippiborðið."; }, nei = function () { $("deilt").textContent = t + " " + SLOD; };
    if (navigator.clipboard) navigator.clipboard.writeText(t + " " + SLOD).then(ok, nei); else nei();
  }
  function nordar() {
    skjar("bid"); saekja().then(function () { skjar("nord"); $("nord-inn").textContent = "Af " + tala(T.leikmadur.fjoldi) + " leikmönnum frá 1985 eiga " + T.eins + " aðeins einn leik. " + T.ein.length + " þeirra spiluðu eina mínútu."; flipi("ein"); },
      function () { $("bidtexti").textContent = "Listinn barst ekki. Athugaðu nettenginguna og farðu aftur á upphafssíðuna."; });
  }
  function flipi(f) {
    document.querySelectorAll("[data-fl]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.fl === f); });
    var nafn = function (i) { return D.p[i][0]; }, s = function (i) { return D.p[i][1]; }, sum = function (i, k) { return s(i).reduce(function (a, x) { return a + x[k]; }, 0); };
    var lidAr = function (i) { var m = {}, o = []; s(i).forEach(function (x) { if (!m[x[1]]) { m[x[1]] = [x[0] + 1985, 0]; o.push(x[1]); } m[x[1]][1] = x[0] + 1985; }); return o.map(function (t) { return D.lid[t] + " " + ar(m[t][0], m[t][1]); }).join(", "); };
    var L, sky;
    if (f === "ein") { sky = "Komu inn á undir lokin og hafa ekki spilað annan leik í deildinni. Elsti leikurinn fyrst."; L = T.ein.map(function (x) { return [x.n, x.inn + ". mín.", D.lid[x.lid] + ". " + x.h + " - " + x.a + " " + x.s.join("-") + ", " + dags(x.d)]; }); }
    if (f === "erf") { sky = "Völvan þarf flestar spurningar á þessa að meðaltali, þótt öllu sé svarað rétt."; L = T.erf.map(function (x) { return [nafn(x.i), komma(x.med.toFixed(1)), lidAr(x.i) + ". " + ft(sum(x.i, 2), "leikur", "leikir") + ", " + x.lo + "-" + x.hi + " spurningar"]; }); }
    if (f === "skor") { sky = "Markaskorararnir með fæstar mínútur í deildinni."; L = T.skor.map(function (i) { return [nafn(i), tala(sum(i, 4)) + " mín.", lidAr(i) + ". " + ft(sum(i, 3), "mark", "mörk") + " í " + sum(i, 2) + (sum(i, 2) === 1 ? " leik" : " leikjum")]; }); }
    $("nord-sky").textContent = sky; var ol = $("nord-listi"); ol.replaceChildren.apply(ol, L.map(function (r) { var li = el("li"); li.append(el("b", r[0]), el("em", r[1]), el("small", r[2])); return li; })); ol.scrollTop = 0;
  }
  function upphaf() { S = null; nu = null; P.setja(["ja", "nei", "nei", "ja", "oviss", "ja", "nei", "lja", "ja", "nei"]); skjar("byrjun"); }

  document.querySelectorAll("[data-hamur]").forEach(function (b) { b.onclick = function () { hefja(b.dataset.hamur); }; });
  document.querySelectorAll("[data-svar]").forEach(function (b) { b.onclick = function () { svara(b.dataset.svar); }; });
  document.querySelectorAll("[data-aftur]").forEach(function (b) { b.onclick = function () { if (app.dataset.skjar === "nord" && S && (fyrriSkjar === "spurn" || fyrriSkjar === "gisk") && nu) return skjar(fyrriSkjar); upphaf(); }; });
  document.querySelectorAll("[data-fl]").forEach(function (b) { b.onclick = function () { flipi(b.dataset.fl); }; });
  $("aftur").onclick = tilBaka; $("haetta").onclick = upphaf; $("heim").onclick = upphaf; $("rett").onclick = rett; $("rangt").onclick = rangt; $("deila").onclick = deila; $("nordar").onclick = nordar; $("leit").oninput = leita; $("aftur-saekja").onclick = function () { hefja(hamur); };
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === "INPUT") return; var k = e.key.toLowerCase(), s = app.dataset.skjar;
    if (s === "spurn") { var m = { j: "ja", n: "nei", v: "oviss", l: "lja" }[k]; if (m) { e.preventDefault(); svara(m); } else if (k === "backspace") { e.preventDefault(); tilBaka(); } }
    else if (s === "gisk") { if (k === "j") rett(); else if (k === "n") rangt(); }
  });
  P.byrja($("peysa")); upphaf(); saekja().catch(function () {});
  if (window.__snemma) hefja(window.__snemma);
  window.__volva = { stada: function () { return { skjar: app.dataset.skjar, S: S, nu: nu, vel: vel, D: D, T: T }; } };
})();
