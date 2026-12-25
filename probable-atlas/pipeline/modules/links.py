#!/usr/bin/env python3
"""Readings one module borrows from another, copied after every refresh so each page loads a single file.
Usage: python links.py <folder with the m-*.json files>"""
import json, os, sys
SERIES = {
    "ag": {"comm": "p_wheat p_maize p_soy p_rice p_sugar p_arabica p_cotton p_palm p_barley p_sorghum p_urea p_dap"},
    "hunger": {"ag": "ffpi f_cereal", "comm": "p_rice p_wheat p_maize"},
    "pulse": {"comm": "i_energy brent natgas copper gold p_gaseu", "wx": "gt oni co2 ice_n", "ag": "ffpi f_cereal drought", "conflict": "deaths refug idps", "health": "ed_all", "pol": "usepuindxd gepucurrent", "wealth": "tdsp psavert"},
}


def link(d, log=print):
    load = lambda k: json.load(open(os.path.join(d, f"m-{k}.json"), encoding="utf-8")) if os.path.exists(os.path.join(d, f"m-{k}.json")) else None
    M = {k: load(k) for k in ("comm", "wx", "ag", "hunger", "wealth", "tech", "conflict", "pol", "health", "pulse")}; touched = set()
    for to, frm in SERIES.items():
        if not M[to]: continue
        for a, ids in frm.items():
            for i in ids.split():
                s = M[a] and M[a]["s"].get(i)
                if s:
                    M[to]["s"][i] = dict(s, g=s.get("g") or "Borrowed"); M[to]["src"].setdefault(s["s"], M[a]["src"].get(s["s"])); touched.add(to)
    h, c, a, w = M["hunger"], M["conflict"], M["ag"], M["wx"]
    if h and c and c["x"].get("now"):   # battle-related deaths this year, for the early-warning map
        n = c["x"]["now"]; h["x"]["fight"] = {"from": n["m"][0], "to": n["m"][-1], "d": {i: round(sum(v or 0 for v in q)) for i, q in n["d"].items() if sum(v or 0 for v in q) >= 1}}; h["src"].setdefault("ucdpc", (c["src"].get("cand") or c["src"].get("ucdp"))); touched.add("hunger")
    if h and a and a["c"].get("foodimp"):
        h["c"]["foodimp"] = a["c"]["foodimp"]; touched.add("hunger")
    p = M["pulse"]
    if p:   # small country tables for the risk ring and the world map
        x = {}
        if h and h["x"].get("ipc"): x["ipc"] = [[r["iso"], r["n3"], r["pc3"], r["n5"], r["to"]] for r in h["x"]["ipc"]]
        if h and h["x"].get("foodcpi"): x["food"] = {i: next((v for v in reversed(q) if v is not None), None) for i, q in h["x"]["foodcpi"]["d"].items()}
        if c and c["x"].get("now"): x["now"] = {"m": c["x"]["now"]["m"], "d": h["x"]["fight"]["d"] if h and h["x"].get("fight") else {}, "t": [sum((r[i] or 0) for r in c["x"]["now"]["t"]) for i in range(len(c["x"]["now"]["m"]))]}
        if c and c["x"].get("views"): x["views"] = c["x"]["views"]
        if M["health"] and M["health"]["x"].get("don"): x["don"] = M["health"]["x"]["don"][:40]
        if M["pol"] and M["pol"]["x"].get("elections"): x["elections"] = M["pol"]["x"]["elections"]
        for k, cid, nm in (("tanom", "wx", "tanom"), ("wgi", "pol", "pv")):
            q = M[cid] and M[cid]["c"].get(nm)
            if q: p["c"][k] = q; p["src"].setdefault(q["s"], M[cid]["src"].get(q["s"]))
        for cid, sid in (("hunger", "ipc"), ("hunger", "faocpi"), ("conflict", "views"), ("health", "don"), ("pol", "elections"), ("conflict", "cand")):
            q = M[cid] and M[cid]["src"].get(sid)
            if q: p["src"].setdefault(sid, q)
        p["x"].update(x); touched.add("pulse")
    for k in touched:
        M[k]["src"] = {a: b for a, b in M[k]["src"].items() if b}
        with open(os.path.join(d, f"m-{k}.json"), "w", encoding="utf-8") as f: json.dump(M[k], f, separators=(",", ":"), ensure_ascii=False)
    log("links", sorted(touched))


if __name__ == "__main__": link(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("OUT_DIR", "out"))
