#!/usr/bin/env python3
"""Quality gate for the Learn layer: sources, coverage, internal links, official URLs."""
from __future__ import annotations

import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DOCS = ROOT.parent
sys.path.insert(0, str(ROOT))

from outlines import OUTLINES
from build_lessons import PACKS, OFFICIAL, load_encounters, match_encounters

INTERNAL = re.compile(r"#/(learn|quest|realm|codex)(/[A-Za-z0-9._%-]+)*")


def fail(msg):
    print("CHECK FAILED:", msg)
    sys.exit(1)


def load_public():
    text = (DOCS / "js" / "lessons.js").read_text(encoding="utf-8")
    marker = "window.CloudQuestData.lessons = "
    start = text.index(marker) + len(marker)
    payload = text[start:].strip()
    if payload.endswith(";"):
        payload = payload[:-1]
    return json.loads(payload)


def check_sources(public):
    urls = set()
    for rid, pack in public.items():
        urls.add(pack["outline"]["guide"])
        if pack["outline"].get("path"):
            urls.add(pack["outline"]["path"])
        for les in pack["lessons"]:
            if not les.get("sources"):
                fail(f"{rid}/{les['id']} has no official source")
            for s in les["sources"]:
                if not str(s["url"]).startswith(OFFICIAL):
                    fail(f"{rid}/{les['id']} unofficial source {s['url']}")
                urls.add(s["url"])
    return sorted(urls)


def check_coverage(public):
    rows = []
    for rid, outline in OUTLINES.items():
        have = {les["id"] for les in public[rid]["lessons"]}
        missing = [o["id"] for o in outline["objectives"] if o["id"] not in have]
        if missing:
            fail(f"{rid} missing lessons for {missing}")
        rows.append((rid, len(outline["objectives"]), len(outline["objectives"])))
    return rows


def check_internal(public):
    encounters = load_encounters()
    broken = []
    for rid, pack in public.items():
        lesson_ids = {les["id"] for les in pack["lessons"]}
        enc_ids = {e["id"] for e in encounters[rid]}
        for les in pack["lessons"]:
            for eid in les.get("encounterIds") or []:
                if eid not in enc_ids:
                    broken.append(f"{rid}/{les['id']} -> missing encounter {eid}")
        # every official objective lesson id is a valid hash target
        for obj in OUTLINES[rid]["objectives"]:
            if obj["id"] not in lesson_ids:
                broken.append(f"missing lesson route {rid}/{obj['id']}")
    if broken:
        fail("broken internal links: " + "; ".join(broken[:12]))
    return True


def check_urls(urls):
    results = []
    for url in urls:
        status = None
        err = None
        for method in ("HEAD", "GET"):
            try:
                req = urllib.request.Request(url, method=method, headers={"User-Agent": "CloudQuestLearnCheck/1.0"})
                with urllib.request.urlopen(req, timeout=25) as res:
                    status = res.status
                    break
            except urllib.error.HTTPError as e:
                status = e.code
                if method == "GET":
                    err = str(e)
            except Exception as e:
                err = str(e)
                status = None
        results.append((status, url, err))
    bad = [r for r in results if r[0] != 200]
    return results, bad


def main():
    public = load_public()
    urls = check_sources(public)
    coverage = check_coverage(public)
    check_internal(public)
    print("COVERAGE")
    for rid, have, total in coverage:
        words = sum(les["words"] for les in public[rid]["lessons"] if not les.get("background"))
        print(f"  {rid}: {have}/{total} objectives, {words} lesson words")
    print("INTERNAL LINKS ok")
    print("Checking", len(urls), "official URLs...")
    results, bad = check_urls(urls)
    for status, url, err in results:
        print(f"  {status} {url}")
    if bad:
        fail(f"{len(bad)} official URLs did not return 200")
    print("URL CHECK ok:", len(results), "urls")
    print("ALL CHECKS PASSED")


if __name__ == "__main__":
    main()
