"""Sameinar KSÍ, Wikidata, Wikipedia-flokka og Transfermarkt-safnið (CC0) í leikmannagrunn leiksins.

Keyrsla: python3 byggja.py <gagnamappa> <leikskyrslur/gogn/tmd> <landslid-aldur/gogn> <aldur-saga/gogn> <úttaksmappa>
Skrifar leikmenn.json (leikmenn + skilyrði) sem leikurinn les.

Tvö stig vissu: "já" þegar heimild staðfestir, "kannski" þegar ferillinn skarast
aðeins á jaðri (ártal án dagsetningar). Gisk á "kannski" er tekið gilt en slíkur
maður er aldrei sýndur sem svar og telst ekki með þegar spjöld eru valin.
"""
import collections, csv, gzip, json, re, sys, unicodedata
from datetime import date
from pathlib import Path
import vidmid as V

G, TMD, LA, AS, UT = (Path(p).expanduser() for p in sys.argv[1:6])
wd = {q: p for q, p in json.load(open(G / "wd-leikmenn.json")).items() if p["nafn"] and p["nafn"] != "Rachel Brown"}; fel = json.load(open(G / "wd-felog.json"))
wp = {k: set(v) for k, v in json.load(open(G / "wp-flokkar.json")).items()}
ksi = json.load(open(G / "ksi-leikmenn.json"))
tomir = [k for k, v in wp.items() if not v]
if tomir: print("TÓMIR FLOKKAR:", tomir)


def norm(s):
    s = s.lower()
    for a, b in (("ð", "d"), ("þ", "th"), ("æ", "ae"), ("ø", "o"), ("ß", "ss"), ("ł", "l"), ("đ", "d"), ("ı", "i")): s = s.replace(a, b)
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


# ── félög eftir enska nafninu ──
nafn2q = collections.defaultdict(list)
for q, f in fel.items():
    if f["nafn"]: nafn2q[f["nafn"]].append(q)
notkun = collections.Counter(l[0] for p in wd.values() for l in p["lid"])
SAMHEITI = {n: v[4] for v in V.ERL.values() for n in v[4]}
def finna(nofn, krafa=True):
    nofn = [m for n in nofn for m in SAMHEITI.get(n, [n])]
    qs = [q for n in nofn for q in nafn2q.get(n, [])]
    if not qs and krafa: print("  FÉLAG FANNST EKKI", nofn)
    return sorted(qs, key=lambda q: -notkun[q])
ISQ = {}
for q, f in fel.items():
    if "Q189" in f["land"] and notkun[q] >= 3: ISQ[q] = f["nafn"]
ISN = {"fh": ["Fimleikafélag Hafnarfjarðar"], "kr": ["Knattspyrnufélag Reykjavíkur", "KR Reykjavík"], "valur": ["Valur", "Knattspyrnufélagið Valur"], "breidablik": ["Breiðablik UBK", "Breiðablik", "Breiðablik men's football"], "vikingur": ["Knattspyrnufélagið Víkingur", "Víkingur Reykjavík"], "ia": ["Íþróttabandalag Akraness", "ÍA Akranes"], "fram": ["Knattspyrnufélagið Fram", "Fram Reykjavík"], "ibv": ["Íþróttabandalag Vestmannaeyja", "ÍBV Vestmannaeyjar"], "stjarnan": ["Stjarnan", "Ungmennafélagið Stjarnan", "Stjarnan men's football"], "keflavik": ["Knattspyrnudeild Keflavík", "Keflavík ÍF", "Keflavík Football Club", "Keflavík men's football"], "fylkir": ["Fylkir", "Íþróttafélagið Fylkir"], "ka": ["Knattspyrnufélag Akureyrar", "KA Akureyri"], "grindavik": ["Ungmennafélag Grindavíkur", "Knattspyrnudeild UMFG", "Grindavík men's football", "UMF Grindavík"], "thor": ["Þór Akureyri", "Íþróttafélagið Þór Akureyri", "Þór Akureyri men's football"], "fjolnir": ["Ungmennafélagið Fjölnir", "Fjölnir", "Fjölnir men's football"], "hk": ["Handknattleiksfélag Kópavogs", "HK Kópavogur"], "leiknir": ["Leiknir Reykjavík", "Íþróttafélagið Leiknir"], "throttur": ["Knattspyrnufélagið Þróttur", "Þróttur Reykjavík"]}

# ── hver er hver: KSÍ-númer ↔ Wikidata ──
tm2q = {t: q for q, p in wd.items() for t in p["tm"]}
asf = json.load(open(AS / "faedingar.json"))
def ar(d): return int(d[:4]) if d else None
isl_q = [q for q, p in wd.items() if "Q189" in p["rikisf"] or any("Q189" in fel.get(l[0], {}).get("land", []) for l in p["lid"])]
full, jadrar = collections.defaultdict(set), collections.defaultdict(set)
for q in isl_q:
    for n in {wd[q]["nafn"], wd[q].get("isnafn"), *wd[q]["alias"]} - {None}:
        o = norm(n).split()
        if len(o) < 2: continue
        full[" ".join(o)].add(q); jadrar[(o[0], o[-1])].add((q, frozenset(o)))
KSIQ = {}  # KSÍ-félagsnafn → QID
for k, n in ISN.items():
    for q in finna(n): KSIQ[q] = V.ISL[k][4]
# Wikidata á stundum tvær færslur um sama mann, oft aðra nær tóma
def sameina(a, b):
    if len(wd[a]["lid"]) < len(wd[b]["lid"]): a, b = b, a
    p, r = wd[a], wd.pop(b)
    for k in ("lid", "tm", "stada", "rikisf", "alias"): p[k] = p[k] + [x for x in r[k] if x not in p[k]]
    for t in r["tm"]: tm2q[t] = a
    for k in ("born", "en", "isnafn"): p[k] = p.get(k) or r.get(k)
    p["links"] = max(p["links"], r["links"]); p["alias"].append(r["nafn"] or "")
    return a
# nöfn sem heimildirnar stafa svo ólíkt að reglurnar ná þeim ekki
HANDVIRKT = {"Bjarnólfur Lárusson": "Bjarni Lárusson", "Mihajlo Biberdzic": "Mihajlo Biberčić", "Ólafur Guðmundur Adolfsson": "Ólafur Adolfsson", "Josep Edward Tillen": "Joe Tillen"}
k2q, how = {}, collections.Counter()
for kid, k in ksi.items():
    t = asf.get(kid, {}).get("tm")
    if k["nafn"] in HANDVIRKT:
        c = [q for q in isl_q if q in wd and wd[q]["nafn"] == HANDVIRKT[k["nafn"]]]
        if c: k2q[kid] = c[0]; how["handvirkt"] += 1; continue
    b = k["born"] or ar(asf.get(kid, {}).get("born")); ars = [y for v in k["ferill"].values() for y in v]
    def passar(q):
        if q not in wd: return False
        p = wd[q]
        if b and p["born"]: return abs(b - p["born"]) <= 1
        if p["born"] and not 14 <= min(ars) - p["born"] <= 40: return False
        return any(KSIQ.get(l[0]) in k["ferill"] for l in p["lid"])
    o = norm(k["nafn"]).split()
    c = {q for q in full.get(" ".join(o), ()) if passar(q)}
    if not c: c = {q for q, s in jadrar.get((o[0], o[-1]), ()) if (s <= set(o) or set(o) <= s) and passar(q)}
    # gælunafn eða millinafn eitt og sér: Theódór Elmar Bjarnason = Elmar Bjarnason
    if not c and b:
        for (f, e), v in jadrar.items():
            if e == o[-1] and f in o: c |= {q for q, s in v if s <= set(o) and passar(q)}
    adal = tm2q.get(t)
    if adal in wd:
        for q in c - {adal}: adal = sameina(adal, q); how["sameinað"] += 1
        for q, u in jadrar.get((o[0], o[-1]), ()):  # tómar færslur: hvorki fæðingarár né félög
            if q != adal and q in wd and u <= set(o) and not wd[q]["lid"] and not wd[q]["born"]: adal = sameina(adal, q); how["sameinað"] += 1
        if not wd[adal]["lid"] and not c:
            v = {q for q, u in jadrar.get((o[0], o[-1]), ()) if q != adal and q in wd and (u <= set(o) or set(o) <= u) and (wd[q]["born"] in (None, b))}
            if len(v) == 1: adal = sameina(adal, v.pop()); how["sameinað"] += 1
        k2q[kid] = adal; how["tm"] += 1; continue
    if len(c) > 1 and len({wd[q]["born"] for q in c}) == 1:
        c = list(c); a = c[0]
        for q in c[1:]: a = sameina(a, q); how["sameinað"] += 1
        c = {a}
    if len(c) == 1: k2q[kid] = c.pop(); how["nafn"] += 1
    else: how["margir" if c else "enginn"] += 1
print("KSÍ → Wikidata", dict(how))
k2q = {k: q for k, q in k2q.items() if q in wd}
q2k = collections.defaultdict(list)
for k, q in k2q.items(): q2k[q].append(k)

# ── Transfermarkt-safnið: hver lék undir hverjum og í hvaða móti ──
thj_tm = {n: k for k, v in V.THJ.items() for n in v[5]}
stjori, mot_leiks = {}, {}
for r in csv.DictReader(gzip.open(TMD / "games.csv.gz", "rt")):
    mot_leiks[r["game_id"]] = r["competition_id"]
    for s in ("home", "away"):
        n = r[f"{s}_club_manager_name"]
        if n in thj_tm: stjori[(r["game_id"], r[f"{s}_club_id"])] = thj_tm[n]
tm_mot, tm_lid, tm_thj = collections.defaultdict(set), collections.defaultdict(set), collections.defaultdict(set)
for r in csv.DictReader(gzip.open(TMD / "appearances.csv.gz", "rt")):
    if r["player_id"] not in tm2q: continue
    q = tm2q[r["player_id"]]; tm_mot[q].add(r["competition_id"]); tm_lid[q].add(r["player_club_id"])
    k = stjori.get((r["game_id"], r["player_club_id"]))
    if k: tm_thj[q].add(k)
for r in csv.DictReader(gzip.open(TMD / "game_lineups.csv.gz", "rt")):
    k = stjori.get((r["game_id"], r["club_id"]))
    if k and r["player_id"] in tm2q: tm_thj[tm2q[r["player_id"]]].add(k)
# landsleikir Íslands frá 2014 með liðsskipan
for m in json.load(open(LA / "leikir.json")):
    for p in m["start"] + m.get("subs", []):
        q = tm2q.get(p["id"]) if isinstance(p, dict) else None
        if not q: continue
        if m["date"] <= "2018-07-01": tm_thj[q].add("heimirh")
        if m["date"] <= "2016-07-05": tm_thj[q].add("lars")
        if m["date"] >= "2025-01-15": tm_thj[q].add("arnarg")

# ── tímabil ferils ──
def D(s): return date.fromisoformat(s)
def bil(s, e, born):
    """(víst bil, mögulegt bil); Wikidata skrifar ártal eitt og sér sem 1. janúar"""
    def v(x): return x.endswith("-01-01")
    try:
        S = (date(int(s[:4]), 9, 1) if v(s) else D(s), D(s)) if s else (None, date(born + 16, 1, 1) if born else date(1900, 1, 1))
        E = (D(e), date(int(e[:4]), 12, 31) if v(e) else D(e)) if e else (None, date(min(2026, (born or 1990) + 36), 12, 31))
    except ValueError: return None
    # opinn ferill telst aðeins víst enn í gangi ef hann hófst nýlega; gamlir hafa oft gleymst
    if s and not e and s >= "2022": E = (E[1], E[1])
    return S, E
def skorun(sp, f, t, born):
    b = bil(sp[1], sp[2], born)
    if not b: return 0
    (s1, s0), (e1, e0) = b; f, t = D(f), D(t)
    if s1 and e1 and (min(e1, t) - max(s1, f)).days >= 90: return 2
    return 1 if (min(e0, t) - max(s0, f)).days > 0 else 0
def landslid_q(land):
    return set(finna([f"{land} men's national football team", f"{land} national football team", f"{land} men's national soccer team", f"{land} national soccer team"], False))

RED = re.compile(r"\b(B|C|II|III|Reserves|Academy|Castilla|Atlètic|Under|U\d\d|Youth|Jong|women)\b")
DOMAR = {}  # (id) → fall q → 0/1/2
ja, kannski = collections.defaultdict(set), collections.defaultdict(set)
skil = []
def skra(id, kind, titill, nei, tier, isl, utlit): skil.append({"id": id, "kind": kind, "titill": titill, "nei": nei, "tier": tier, "isl": isl, **utlit})

lid_af = {q: [l for l in p["lid"]] for q, p in wd.items()}
for id, (titill, thgf, tier, utlit, kn) in V.ISL.items():
    skra(id, "felag", titill, f"hefur ekki spilað með {thgf}", tier, 1, utlit)
    qs = set(finna(ISN[id]))
    for q in wd:
        if any(l[0] in qs for l in lid_af[q]) or any(kn in ksi[k]["ferill"] for k in q2k.get(q, [])): ja[q].add(id)
for id, (titill, thgf, tier, utlit, nofn, tm) in V.ERL.items():
    skra(id, "felag", titill, f"hefur ekki spilað með {thgf}", tier, 0, utlit)
    qs = set(finna(nofn)); tm = set(tm)
    for q in wd:
        if any(l[0] in qs for l in lid_af[q]) or (tm & tm_lid[q]): ja[q].add(id)
for id, (titill, nei, tier, fani, fl, mot) in V.DEILD.items():
    skra(id, "deild", titill, nei, tier, 0, {"fani": fani}); ss = set().union(*(wp[x] for x in fl)); mot = set(mot)
    for q, p in wd.items():
        if p["en"] in ss or (mot & tm_mot[q]): ja[q].add(id)
for id, (thgf, tier, fani, lq, fl, mot) in V.LAND.items():
    skra(id, "land", f"Spilaði í {thgf}", f"hefur ekki spilað með félagi í {thgf}", tier, 0, {"fani": fani})
    ss = set().union(*(wp[x] for x in fl)) if fl else set(); mot = set(mot)
    clubs = {c for c, f in fel.items() if set(lq) & set(f["land"]) and "national" not in (f["nafn"] or "")}
    for q, p in wd.items():
        if p["en"] in ss or (mot & tm_mot[q]) or any(l[0] in clubs for l in lid_af[q]): ja[q].add(id)
LQ = {}
for id, (titill, thf, tier, utlit, en) in V.LANDSLID.items():
    skra(id, "landslid", f"{titill}", f"hefur ekki spilað landsleik fyrir {thf}", tier, 1 if id == "l-island" else 0, utlit)
    ss = wp.get(f"{en} men's international footballers") or wp.get(f"{en} men's international soccer players") or set()
    qs = landslid_q(en); LQ[en] = qs
    for q, p in wd.items():
        if p["en"] in ss: ja[q].add(id)
        elif any(l[0] in qs for l in lid_af[q]): (kannski if p["en"] else ja)[q].add(id)
for id, (titill, thgf, tier, isl, ks, tmn, seta) in V.THJ.items():
    skra(id, "thjalfari", titill, f"hefur ekki verið undir stjórn {thgf}" if id not in () else "", tier, isl, {"takn": "flauta"})
    st = [(landslid_q(c[9:]) if c.startswith("landslið:") else set(finna([c])), f, t) for c, f, t in seta]
    for q, p in wd.items():
        if id in tm_thj[q] or any(n in ksi[k]["thj"] for n in ks for k in q2k.get(q, [])): ja[q].add(id); continue
        m = max((skorun(l, f, t, p["born"]) for l in lid_af[q] for qs, f, t in st if l[0] in qs), default=0)
        if m == 2: ja[q].add(id)
        elif m == 1: kannski[q].add(id)
for id, (titill, nei, tier, takn, fl) in V.TITLAR.items():
    skra(id, "titill", titill, nei, tier, 0, {"takn": takn}); ss = set().union(*(wp[x] for x in fl))
    for q, p in wd.items():
        if p["en"] in ss: ja[q].add(id)

# ── íslenska deildin, úr skýrslunum ──
skra("besta", "deild", "Besta deildin", "hefur ekki spilað í efstu deild á Íslandi", 1, 1, {"fani": "is"})
skra("lengja", "deild", "Lengju­deildin", "hefur ekki spilað í Lengjudeildinni", 2, 1, {"fani": "is"})
skra("meistari", "titill", "Íslands­meistari", "hefur ekki orðið Íslandsmeistari", 2, 1, {"takn": "skjoldur"})
skra("leikir100", "tala", "100+ leikir í efstu deild á Íslandi", "hefur ekki náð 100 leikjum í efstu deild á Íslandi", 2, 1, {"takn": "hundrad"})
skra("mork30", "tala", "30+ mörk í efstu deild á Íslandi", "hefur ekki skorað 30 mörk í efstu deild á Íslandi", 2, 1, {"takn": "bolti"})
skra("erlendis", "land", "Spilaði utan Íslands", "hefur ekki spilað með félagi utan Íslands", 1, 1, {"takn": "flugvel"})
skra("mv", "stada", "Markvörður", "er ekki markvörður", 1, 0, {"takn": "hanski"})
skra("f2000", "stada", "Fæddur 2000 eða síðar", "er fæddur fyrir aldamótin", 2, 0, {"takn": "kaka"})

def ksi_skil(ks):
    ut = set(); leikir = sum(sum(k["besta"].values()) for k in ks); mork = sum(k["mork"] for k in ks)
    if leikir: ut.add("besta")
    if any(k["lengja"] for k in ks): ut.add("lengja")
    if any(k["meistari"] for k in ks): ut.add("meistari")
    if leikir >= 100: ut.add("leikir100")
    if mork >= 30: ut.add("mork30")
    if sum(k["gk"] for k in ks) * 2 > sum(k["n"] for k in ks): ut.add("mv")
    for k in ks:
        for id, v in V.ISL.items():
            if v[4] in k["ferill"]: ut.add(id)
        for id, v in V.THJ.items():
            if any(n in k["thj"] for n in v[4]): ut.add(id)
    return ut
MEIST = collections.defaultdict(set)
for q, p in wd.items():
    if q in q2k: ja[q] |= ksi_skil([ksi[k] for k in q2k[q]])
    if p["en"] in wp["Besta deild karla players"]: (ja if q not in q2k else kannski)[q].add("besta")
    if p["en"] in wp["1. deild karla players"]: kannski[q].add("lengja")
    if q not in q2k and any(KSIQ.get(l[0]) for l in p["lid"]): kannski[q] |= {"besta", "lengja", "meistari", "leikir100", "mork30"}
    erl = [l for l in p["lid"] if fel.get(l[0]) and fel[l[0]]["land"] and "Q189" not in fel[l[0]]["land"] and "national" not in (fel[l[0]]["nafn"] or "") and not re.search(r"men's soccer|University|College", fel[l[0]]["nafn"] or "")]
    if erl: ja[q].add("erlendis")
    if "Q201330" in p["stada"]: ja[q].add("mv")
    if p["born"] and p["born"] >= 2000: ja[q].add("f2000")

# ── úttak ──
synd = {s["id"]: i for i, s in enumerate(skil)}
ut = []
for q, p in wd.items():
    if not p["nafn"] or not (ja[q] or kannski[q]): continue
    ks = [ksi[k] for k in q2k.get(q, [])]
    nafn, alias = p["nafn"], ""
    if ks:
        full_n = max((k["nafn"] for k in ks), key=len)
        if "Q189" in p["rikisf"]:
            nafn = full_n
            if not set(norm(p["nafn"]).split()) <= set(norm(nafn).split()): alias = p["nafn"]
        elif norm(full_n) != norm(nafn): alias = full_n
    elif p.get("isnafn") and "Q189" in p["rikisf"]: nafn = p["isnafn"]
    leikir = sum(k["n"] for k in ks)
    fraegd = p["links"] + min(24, leikir // 8) + (18 if "l-island" in ja[q] and (p["born"] or 1900) >= 1965 else 8 if "l-island" in ja[q] else 0)
    ut.append([nafn, p["born"] or 0, fraegd, sorted(synd[x] for x in ja[q]), sorted(synd[x] for x in kannski[q] - ja[q]), 0, alias])
for kid, k in ksi.items():
    if kid in k2q: continue
    s = ksi_skil([k]); b = k["born"] or ar(asf.get(kid, {}).get("born")) or 0
    if b >= 2000: s.add("f2000")
    ut.append([k["nafn"], b, min(24, k["n"] // 8), sorted(synd[x] for x in s), [], 1, ""])
ut.sort(key=lambda r: (-r[2], r[0]))
UT.mkdir(parents=True, exist_ok=True)
b36 = lambda xs: ".".join(np36(x) for x in xs)
def np36(n):
    s = ""
    while True:
        s = "0123456789abcdefghijklmnopqrstuvwxyz"[n % 36] + s; n //= 36
        if not n: return s
linur = ["|".join([r[0].replace("|", " "), str(r[1] or ""), str(r[2]), b36(r[3]), b36(r[4]), "1" if r[5] else "", r[6]]).rstrip("|") for r in ut]
(UT / "leikmenn.json").write_text(json.dumps({"skilyrdi": skil, "leikmenn": linur}, ensure_ascii=False, separators=(",", ":")))
tal = collections.Counter(x for r in ut for x in r[3]); ktal = collections.Counter(x for r in ut for x in r[4])
for i, s in enumerate(skil):
    d = [r[0] for r in ut if i in r[3]][:5]
    print(f"{s['id']:12}{tal[i]:6}{ktal[i]:5}  {', '.join(d)}")
tvi = collections.Counter(norm(r[0]) + str(r[1]) for r in ut)
print(len(ut), "leikmenn", (UT / "leikmenn.json").stat().st_size // 1024, "KB; tvítekin nöfn+ár:", [k for k, v in tvi.items() if v > 1][:15])
otengdir = sorted((q for q, p in wd.items() if q not in q2k and (p["born"] or 0) >= 1966 and any(KSIQ.get(l[0]) for l in p["lid"])), key=lambda q: -wd[q]["links"])
print("Á WIKIDATA EN ÓTENGDIR VIÐ KSÍ", len(otengdir), [(wd[q]["nafn"], wd[q]["born"]) for q in otengdir][:70])
print("ÍSLENSK FÉLÖG ÓTENGD:", [(n, notkun[q]) for q, n in sorted(ISQ.items(), key=lambda x: -notkun[x[0]]) if q not in KSIQ][:25])
