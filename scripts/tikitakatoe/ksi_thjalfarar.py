"""Les þjálfara beggja liða úr KSÍ-leikskýrslum í skyndiminni.

Keyrsla: python3 ksi_thjalfarar.py <úttak.json> <mappa með html> [<mappa> ...]
Skrifar {leikjanúmer: [þjálfarar heima, þjálfarar úti]}.
"""
import html, json, re, sys
from multiprocessing import Pool
from pathlib import Path


def lesa(f):
    t = f.read_text(errors="ignore")
    t = re.sub(r"<(script|style).*?</\1>", "", t, flags=re.S)
    l = [html.unescape(x).strip() for x in re.sub(r"<[^>]*>", "\n", t).split("\n")]
    l = [x for x in l if x]
    return f.stem, l


def vinna(f):
    mid, l = lesa(f)
    ix = [i for i, x in enumerate(l) if x == "Liðstjórn"]
    return mid, l[ix[-1] + 1: ix[-1] + 90] if ix else []


if __name__ == "__main__":
    fs = {}
    for d in sys.argv[2:]:
        for f in Path(d).glob("*.html"): fs[f.stem.lstrip("r")] = f
    with Pool() as p: r = p.map(vinna, list(fs.values()), chunksize=20)
    Path(sys.argv[1]).write_text(json.dumps(dict(r), ensure_ascii=False))
    print(len(r), sum(1 for x in r if x[1]))
