#!/usr/bin/env python3
"""Sam Foundation's own best reels for the /Hooks/ page (Sam 2026-12-08: "to hooks y bakhsh ekhtesas bede b hooks haye
samfoundation ... 10 taa az video hayee k ... view khub gereftan ... har hafte bebin, agar sharayet ok bud ... bezar").

Weekly (site routine, Mondays): python3 .site/sf_hooks.py <path to the sam-hooks-autopilot repo>
Reads the views the learn step saved from Business Suite (2026-11-08-hook-autopilot/retention/*.json) and the captions
in registry.json, keeps the 10 reels with the most views (only reels with at least MIN_VIEWS, so a weak week adds nothing),
and writes sf/sf-hooks.js (window.SF_HOOKS). The page puts them one by one between the first 20 hooks, in the
"Sam Foundation" filter. Prints what changed. No change -> file untouched.
"""
import json, glob, os, sys

MIN_VIEWS = 2000
TOP = 10
SKIP = {"2960451057640648"}  # already hook 01 on the page (Sam's 437K+ reel)

def main(repo):
    base = os.path.join(repo, "2026-11-08-hook-autopilot")
    reg = json.load(open(os.path.join(base, "registry.json")))
    items = reg if isinstance(reg, list) else reg.get("items", reg)
    by_id = {}
    for x in items:
        for k in (x.get("fb_video_id"), x.get("content_id")):
            if k:
                by_id[str(k)] = x
    rows = []
    for f in glob.glob(os.path.join(base, "retention", "*.json")):
        d = json.load(open(f))
        cid = str(d.get("content_id") or os.path.basename(f)[:-5])
        x = by_id.get(cid)
        if not x:
            continue
        vid = str(x.get("fb_video_id") or cid)
        views = int(d.get("views") or 0)
        title = (x.get("caption_first") or "").strip()
        if vid in SKIP or views < MIN_VIEWS or not title or not vid.isdigit():
            continue
        rows.append({"id": vid, "url": f"https://www.facebook.com/reel/{vid}/", "views": views, "title": title,
                     "date": x.get("date"), "read_on": d.get("read_on")})
    seen, top = set(), []
    for r in sorted(rows, key=lambda r: -r["views"]):
        if r["id"] in seen:
            continue
        seen.add(r["id"]); top.append(r)
    top = top[:TOP]
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sf", "sf-hooks.js")
    js = ("// Sam Foundation's own best reels for /Hooks/ (written by .site/sf_hooks.py, weekly; do not edit by hand)\n"
          "window.SF_HOOKS=" + json.dumps(top, ensure_ascii=False, indent=0) + ";\n")
    old = open(out).read() if os.path.exists(out) else ""
    if old == js:
        print("sf-hooks.js: no change"); return
    open(out, "w").write(js)
    print(f"sf-hooks.js: {len(top)} reels")
    for r in top:
        print(f"  {r['views']:>8,}  {r['date']}  {r['title'][:70]}")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/Documents/Claude Projects/Sam Foundation/work"))
