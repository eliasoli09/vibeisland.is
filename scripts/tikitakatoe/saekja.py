"""Sækir leikmenn, ferla og Wikipedia-flokka fyrir Tiki Taka Toe.

Keyrsla: python3 saekja.py <gagnamappa>
Skrifar wd-leikmenn.json, wd-felog.json og wp-flokkar.json í gagnamöppuna.
Öll svör fara í skyndiminni svo það má keyra aftur.
"""
import hashlib, json, sys, time, urllib.parse, urllib.request, urllib.error
from pathlib import Path

GOGN = Path(sys.argv[1]).expanduser()
CACHE = GOGN / "cache"
CACHE.mkdir(parents=True, exist_ok=True)
UA = "football-grid-quiz/1.0 (data build for a quiz game)"
MIN_LINKS = 16


def sparql(q):
    f = CACHE / f"wd-{hashlib.sha1(q.encode()).hexdigest()[:16]}.json"
    if f.exists():
        return json.loads(f.read_text())
    for n in range(1, 12):
        try:
            req = urllib.request.Request(
                "https://query.wikidata.org/sparql",
                data=urllib.parse.urlencode({"query": q}).encode(),
                headers={"User-Agent": UA, "Accept": "application/sparql-results+json"},
            )
            with urllib.request.urlopen(req, timeout=90) as r:
                rows = json.loads(r.read())["results"]["bindings"]
            out = [{k: v["value"].replace("http://www.wikidata.org/entity/", "") for k, v in b.items()} for b in rows]
            f.write_text(json.dumps(out))
            time.sleep(1.2)
            return out
        except urllib.error.HTTPError as e:
            bid = int(e.headers.get("Retry-After") or n * 15)
        except Exception as e:  # tímamörk eða skorið svar
            bid = n * 10
            print("  ", type(e).__name__, flush=True)
        time.sleep(min(bid, 120))
    raise SystemExit("Wikidata svarar ekki")


def flokkur(nafn):
    f = CACHE / f"wp-{hashlib.sha1(nafn.encode()).hexdigest()[:16]}.json"
    if f.exists():
        return json.loads(f.read_text())
    titlar, cont = [], {}
    while True:
        p = {"action": "query", "format": "json", "list": "categorymembers", "cmtitle": "Category:" + nafn,
             "cmlimit": "500", "cmnamespace": "0", "maxlag": "5", **cont}
        req = urllib.request.Request("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(p), headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.loads(r.read())
        except Exception as e:
            print("  wp", e, flush=True); time.sleep(15); continue
        if "error" in d:
            time.sleep(6); continue
        titlar += [m["title"] for m in d["query"]["categorymembers"]]
        time.sleep(0.3)
        if "continue" not in d:
            break
        cont = d["continue"]
    f.write_text(json.dumps(titlar))
    return titlar


LOND = {
    "England": "England", "France": "France", "Germany": "Germany", "Spain": "Spain", "Italy": "Italy",
    "Netherlands": "Netherlands", "Portugal": "Portugal", "Belgium": "Belgium", "Brazil": "Brazil",
    "Argentina": "Argentina", "Uruguay": "Uruguay", "Colombia": "Colombia", "Chile": "Chile", "Mexico": "Mexico",
    "Denmark": "Denmark", "Sweden": "Sweden", "Norway": "Norway", "Finland": "Finland", "Iceland": "Iceland",
    "Scotland": "Scotland", "Wales": "Wales", "Republic of Ireland": "Republic of Ireland", "Croatia": "Croatia",
    "Serbia": "Serbia", "Poland": "Poland", "Czech Republic": "Czech Republic", "Switzerland": "Switzerland",
    "Austria": "Austria", "Turkey": "Turkey", "Ivory Coast": "Ivory Coast", "Nigeria": "Nigeria", "Ghana": "Ghana",
    "Cameroon": "Cameroon", "Senegal": "Senegal", "Morocco": "Morocco", "Japan": "Japan",
    "Jamaica": "Jamaica", "Faroe Islands": "Faroe Islands",
}
FLOKKAR = [f"{l} men's international footballers" for l in LOND] + [
    "United States men's international soccer players",
    "Premier League players", "La Liga players", "Serie A players", "Bundesliga players", "Ligue 1 players",
    "Eredivisie players", "Eliteserien players", "Allsvenskan players", "Danish Superliga players",
    "Primeira Liga players", "Belgian Pro League players", "Scottish Premier League players",
    "Scottish Professional Football League players", "Süper Lig players", "Major League Soccer players", "Saudi Pro League players",
    "Super League Greece players", "Swiss Super League players", "English Football League players",
    "Besta deild karla players", "1. deild karla players", "Chinese Super League players", "Russian Premier League players",
    "FIFA World Cup–winning players", "UEFA European Championship–winning players", "UEFA Champions League–winning players",
    "UEFA Europa League–winning players", "Copa América–winning players",
    "Africa Cup of Nations–winning players", "Copa Libertadores–winning players",
    "Ballon d'Or winners", "FIFA Men's Century Club", "2018 FIFA World Cup players", "UEFA Euro 2016 players",
    "2014 FIFA World Cup players", "2022 FIFA World Cup players", "2010 FIFA World Cup players", "2006 FIFA World Cup players", "2002 FIFA World Cup players", "1998 FIFA World Cup players",
    "UEFA Euro 2020 players", "UEFA Euro 2024 players", "2026 FIFA World Cup players", "UEFA Euro 2012 players", "UEFA Euro 2008 players", "UEFA Euro 2004 players",
]

# "an-flokka" sem önnur breyta sleppir Wikipediu, svo hlutarnir geti keyrt samhliða
HLUTI = sys.argv[2] if len(sys.argv) > 2 else ""
wp = {}
for n in [] if HLUTI == "an-flokka" else FLOKKAR:
    wp[n] = flokkur(n)
    print(f"  {len(wp[n]):6} {n}", flush=True)
if wp: (GOGN / "wp-flokkar.json").write_text(json.dumps(wp, ensure_ascii=False))

# ── hverjir eru í leiknum ──
# leikmannalisti.json er úr Leikmannalistanum (Besta spáin): allir með 20+ Wikipediu-útgáfur
# og allir úr fimm stærstu deildunum frá 2005
hopur = {p["qid"] for p in json.loads((GOGN / "leikmannalisti.json").read_text()) if p["links"] >= MIN_LINKS}
print("af listanum", len(hopur), flush=True)
isl = {b["p"] for b in sparql("SELECT DISTINCT ?p WHERE { ?p wdt:P106 wd:Q937857; wdt:P21 wd:Q6581097; wdt:P27 wd:Q189 }")}
isf = {b["p"] for b in sparql("SELECT DISTINCT ?p WHERE { ?p wdt:P106 wd:Q937857; wdt:P21 wd:Q6581097; wdt:P54 ?c. ?c wdt:P17 wd:Q189. }")}
hopur |= isl | isf
print("hópur", len(hopur), "íslenskir", len(isl), "í ísl. félagi", len(isf), flush=True)

ids = sorted(hopur, key=lambda q: int(q[1:]))
leikm = {}
N = 250
for i in range(0, len(ids), N):
    v = " ".join("wd:" + q for q in ids[i:i + N])
    for b in sparql(f"""SELECT ?p ?links ?en ?is ?mul ?born ?tm ?art WHERE {{ VALUES ?p {{ {v} }} ?p wikibase:sitelinks ?links.
 OPTIONAL {{ ?p rdfs:label ?en FILTER(LANG(?en)="en") }} OPTIONAL {{ ?p rdfs:label ?is FILTER(LANG(?is)="is") }} OPTIONAL {{ ?p rdfs:label ?mul FILTER(LANG(?mul)="mul") }}
 OPTIONAL {{ ?p wdt:P569 ?born }} OPTIONAL {{ ?p wdt:P2446 ?tm }} OPTIONAL {{ ?art schema:about ?p; schema:isPartOf <https://en.wikipedia.org/> }} }}"""):
        p = leikm.setdefault(b["p"], {"links": int(b["links"]), "nafn": None, "born": None, "tm": [], "en": None, "lid": [], "stada": [], "rikisf": [], "alias": []})
        p["nafn"] = b.get("en") or b.get("mul") or b.get("is") or p["nafn"]
        if b.get("is"): p["isnafn"] = b["is"]
        if b.get("born") and b["born"][:4].isdigit(): p["born"] = int(b["born"][:4])
        if b.get("tm") and b["tm"] not in p["tm"]: p["tm"].append(b["tm"])
        if b.get("art"): p["en"] = urllib.parse.unquote(b["art"].split("/wiki/")[1]).replace("_", " ")
    for b in sparql(f"""SELECT ?p ?c ?s ?e WHERE {{ VALUES ?p {{ {v} }} ?p p:P54 ?st. ?st ps:P54 ?c. MINUS {{ ?st wikibase:rank wikibase:DeprecatedRank }}
 OPTIONAL {{ ?st pq:P580 ?s }} OPTIONAL {{ ?st pq:P582 ?e }} }}"""):
        if b["p"] in leikm and b["c"].startswith("Q"):
            d = lambda x: b[x][:10] if b.get(x, "")[:4].isdigit() else None
            leikm[b["p"]]["lid"].append([b["c"], d("s"), d("e")])
    for b in sparql(f"SELECT ?p ?x ?n WHERE {{ VALUES ?p {{ {v} }} {{ ?p wdt:P413 ?x. BIND('s' AS ?n) }} UNION {{ ?p wdt:P27 ?x. BIND('r' AS ?n) }} }}"):
        if b["p"] in leikm: leikm[b["p"]]["stada" if b["n"] == "s" else "rikisf"].append(b["x"])
    if (i // N) % 10 == 0: print(f"  {i + N}/{len(ids)}", flush=True)
isids = sorted(isl | isf, key=lambda q: int(q[1:]))
for i in range(0, len(isids), N):
    v = " ".join("wd:" + q for q in isids[i:i + N])
    for b in sparql(f"SELECT ?p ?a WHERE {{ VALUES ?p {{ {v} }} ?p skos:altLabel ?a. FILTER(LANG(?a) IN ('en','is','no','nb','sv','da','de')) }}"):
        if b["p"] in leikm: leikm[b["p"]]["alias"].append(b["a"])
(GOGN / "wd-leikmenn.json").write_text(json.dumps(leikm, ensure_ascii=False))

felog = sorted({l[0] for p in leikm.values() for l in p["lid"]}, key=lambda q: int(q[1:]))
print("félög", len(felog), flush=True)
fl = {}
for i in range(0, len(felog), 300):
    v = " ".join("wd:" + q for q in felog[i:i + 300])
    for b in sparql(f"""SELECT ?c ?en ?land ?teg ?of WHERE {{ VALUES ?c {{ {v} }} OPTIONAL {{ ?c rdfs:label ?en FILTER(LANG(?en)="en") }}
 OPTIONAL {{ ?c wdt:P17 ?land }} OPTIONAL {{ ?c wdt:P31 ?teg }} OPTIONAL {{ ?c wdt:P361 ?of }} }}"""):
        c = fl.setdefault(b["c"], {"nafn": b.get("en"), "land": [], "teg": [], "hluti": []})
        for k, kk in (("land", "land"), ("teg", "teg"), ("of", "hluti")):
            if b.get(k) and b[k] not in c[kk]: c[kk].append(b[k])
(GOGN / "wd-felog.json").write_text(json.dumps(fl, ensure_ascii=False))
print("búið", len(leikm), len(fl))
