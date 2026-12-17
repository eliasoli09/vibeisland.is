"""Ferill hvers leikmanns í efstu deild (1985-) og Lengjudeild (2019-) úr KSÍ-leikskýrslum.

Keyrsla: python3 ksi.py <gagnamappa> <leikskyrslur/gogn> <aldur-saga/gogn>
Skrifar ksi-leikmenn.json. Aðeins leikir þar sem maðurinn kom inn á telja.
"""
import collections, json, sys
from pathlib import Path

G, L, A = (Path(p).expanduser() for p in sys.argv[1:4])
LID = {1: "Afturelding", 2: "Breiðablik", 3: "Dalvík/Reynir", 4: "FH", 5: "Fjölnir", 6: "Fram", 7: "Fylkir", 8: "Grindavík", 9: "Grótta", 10: "HK", 11: "Haukar", 12: "KA", 13: "KR", 14: "KV", 15: "Keflavík", 16: "Kórdrengir", 17: "Leiknir F.", 18: "Leiknir R.", 19: "Magni", 20: "Njarðvík", 21: "Selfoss", 22: "Stjarnan", 23: "Valur", 24: "Vestri", 25: "Víkingur R.", 26: "Víkingur Ó.", 27: "Völsungur", 28: "Ægir", 29: "ÍA", 30: "ÍBV", 31: "ÍR", 32: "Þróttur R.", 33: "Þróttur V.", 34: "Þór", 58: "Leiftur", 61: "Skallagrímur", 66: "Víðir"}
leikir = {m["id"]: m for m in json.load(open(L / "ksi-leikir.json"))}
hratt = json.load(open(G / "ksi-lidstjorn.json"))
born = json.load(open(A / "ksi-faedingarar.json"))

# Skýrslan telur liðsstjórn heimaliðs og svo gestaliðs í einni runu. Lið hvers
# þjálfara er því það lið sem kemur oftast fyrir í leikjum hans á tímabilinu.
thjalfarar = {}
for mid, l in hratt.items():
    nofn = []
    for i, x in enumerate(l):
        if x == "Dómarar": break
        if x == "Þjálfari" and i + 1 < len(l): nofn.append(l[i + 1])
    thjalfarar[int(mid)] = nofn
lidin = collections.defaultdict(collections.Counter)
for mid, nofn in thjalfarar.items():
    m = leikir[mid]
    for n in set(nofn):
        for t in (m["home_team"], m["away_team"]): lidin[(n, m["season"])][t] += 1
def thj(mid, side):
    m = leikir[mid]; t = m["home_team"] if side == "home" else m["away_team"]; o = m["away_team"] if side == "home" else m["home_team"]
    nofn = thjalfarar.get(mid, [])
    ut = []
    for i, n in enumerate(nofn):
        c = lidin[(n, m["season"])]
        if c[t] > c[o] or (c[t] == c[o] and len(nofn) == 2 and i == (side == "away")): ut.append(n)
    return ut

# FH - Breiðablik 21. júní 2015 er 0-1 í matches en 1-1 í skýrslunni; með 0-1 yrði Breiðablik meistari í stað FH
leikir[622221]["home_goals"] = 1
# Meistarar: efst í töflu, án úrslitakeppninnar þar sem hún var ekki til
stig = collections.defaultdict(collections.Counter)
for m in leikir.values():
    if m["league"] != "besta" or m["home_goals"] is None: continue
    h, a, s = m["home_goals"], m["away_goals"], m["season"]
    w = 3 if s >= 1984 else 2
    md = 1000 * (w if h > a else h == a) + (h - a); ma = 1000 * (w if a > h else h == a) + (a - h)
    stig[s][m["home_team"]] += md; stig[s][m["away_team"]] += ma
meistarar = {s: c.most_common(1)[0][0] for s, c in stig.items()}
print({s: LID[t] for s, t in sorted(meistarar.items())})

p = {}
for line in open(L / "ksi-lineups.jsonl"):
    r = json.loads(line)
    if not r["minutes"]: continue
    m = leikir[r["match_id"]]; t = m["home_team"] if r["side"] == "home" else m["away_team"]
    q = p.setdefault(r["player_id"], {"nafn": r["player_name"], "born": born.get(str(r["player_id"])), "besta": {}, "lengja": {}, "mork": 0, "thj": {}, "ar": [], "meistari": [], "gk": 0, "n": 0, "ferill": {}})
    d = q["besta" if m["league"] == "besta" else "lengja"]; d[LID[t]] = d.get(LID[t], 0) + 1
    q["n"] += 1; q["gk"] += bool(r["is_gk"])
    q["ferill"].setdefault(LID[t], set()).add(m["season"])
    if m["league"] == "besta":
        q["mork"] += r["goals"] or 0
        if meistarar[m["season"]] == t and m["season"] not in q["meistari"]: q["meistari"].append(m["season"])
    for n in thj(r["match_id"], r["side"]): q["thj"][n] = q["thj"].get(n, 0) + 1
for q in p.values(): q["ferill"] = {k: sorted(v) for k, v in q["ferill"].items()}
json.dump(p, open(G / "ksi-leikmenn.json", "w"), ensure_ascii=False)
c = collections.Counter()
for q in p.values():
    for n in q["thj"]: c[n] += 1
print(len(p), c.most_common(45))
for n in ("Eiður Smári", "Patrick Pedersen", "Atli Guðnason"):
    print([ {k: v for k, v in q.items() if k != "ferill"} for q in p.values() if q["nafn"].startswith(n)][:1])
