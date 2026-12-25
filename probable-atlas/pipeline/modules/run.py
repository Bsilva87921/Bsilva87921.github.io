#!/usr/bin/env python3
"""Refresh the data behind Atlas modules 3 to 12. Usage: OUT_DIR=out PREV_DIR=prev python run.py [module ...]"""
import importlib, os, shutil, sys, traceback
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import places

ALL = ["comm", "wx", "ag", "hunger", "wealth", "tech", "conflict", "pol", "health", "pulse"]


def one(k):
    t = time.time()
    try:
        importlib.import_module(k).run()
        return k, f"ok {time.time() - t:.0f}s"
    except Exception as e:  # noqa
        log(f"[{k}] module failed: {e}\n{traceback.format_exc()[-900:]}")
        return k, f"failed: {str(e)[:160]}"


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    if os.path.isdir(PREV):   # start from the last good copy, then overwrite what refreshes
        for n in os.listdir(PREV):
            if n.endswith(".json"): shutil.copy(os.path.join(PREV, n), os.path.join(OUT, n))
    want = [a for a in sys.argv[1:] if a in ALL] or ALL
    try: places.countries()
    except Exception as e:  # noqa
        log("countries failed", str(e)[:200])
    with ThreadPoolExecutor(5) as ex: res = dict(ex.map(one, want))
    try:
        import links; links.link(OUT, log)
    except Exception as e:  # noqa
        log("links failed", str(e)[:200])
    st = {"at": NOW.strftime("%Y-%m-%dT%H:%MZ"), "run": res, "mods": {}}
    for k in ALL:
        p = os.path.join(OUT, f"m-{k}.json")
        if os.path.exists(p):
            j = json.load(open(p)); st["mods"][k] = {"at": j.get("at"), "kb": round(os.path.getsize(p) / 1024), "bad": {a: b for a, b in (j.get("ok") or {}).items() if b != "ok"}}
    json.dump(st, open(os.path.join(OUT, "mod-status.json"), "w"), indent=0, ensure_ascii=False)
    open(os.path.join(OUT, "mod-log.txt"), "w").write("\n".join(LOG))
    log(json.dumps(res))
