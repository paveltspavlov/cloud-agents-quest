#!/usr/bin/env python3
"""Validate Learn-layer lessons and emit js/lessons.js plus a coverage table."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "js"
DOCS = ROOT.parent
sys.path.insert(0, str(ROOT))

from outlines import OUTLINES
from lessons_cloud import LESSONS as CLOUD
from lessons_az900 import LESSONS as AZ900
from lessons_ai import LESSONS as AI
from lessons_ai901 import LESSONS as AI901
from lessons_azagents import LESSONS as AZAG
from lessons_adk import LESSONS as ADK
from lessons_awsagents import LESSONS as AWSAG
from lesson_depth import deepen

OFFICIAL = (
    "https://learn.microsoft.com/",
    "https://adk.dev/",
    "https://cloud.google.com/",
    "https://docs.cloud.google.com/",
    "https://services.google.com/fh/files/misc/",
    "https://docs.aws.amazon.com/",
    "https://aws.amazon.com/",
    "https://strandsagents.com/",
)

PACKS = {
    "cloud": deepen("cloud", CLOUD, 280),
    "ai": deepen("ai", AI, 250),
    "az900": deepen("az900", AZ900, 280),
    "ai901": deepen("ai901", AI901, 250),
    "azagents": deepen("azagents", AZAG, 250),
    "adk": deepen("adk", ADK, 250),
    "awsagents": deepen("awsagents", AWSAG, 250),
}

REQUIRED = (
    "id", "objective", "title", "domainId", "explain", "why", "terms",
    "relate", "example", "traps", "remember", "sources",
)


def fail(msg):
    print("LESSON VALIDATION ERROR:", msg, file=sys.stderr)
    sys.exit(1)


def words_of(lesson):
    chunks = []
    chunks.extend(lesson.get("explain") or [])
    chunks.append(lesson.get("why") or "")
    for t in lesson.get("terms") or []:
        chunks.append(t.get("term", "") + " " + t.get("meaning", ""))
    chunks.extend(lesson.get("relate") or [])
    ex = lesson.get("example") or {}
    chunks.append(ex.get("title", "") + " " + ex.get("body", ""))
    cmp_ = lesson.get("compare")
    if cmp_:
        chunks.append(cmp_.get("caption") or "")
        chunks.extend(cmp_.get("headers") or [])
        for row in cmp_.get("rows") or []:
            chunks.extend(row)
    chunks.extend(lesson.get("traps") or [])
    chunks.extend(lesson.get("remember") or [])
    text = " ".join(chunks)
    return len(re.findall(r"[A-Za-z0-9']+", text))


def skill_keys(obj):
    keys = set(obj.get("skills") or [])
    keys.add(obj["title"])
    keys.update(obj.get("aliases") or [])
    return {k for k in keys if k}


def match_encounters(realm, obj, encounters):
    keys = skill_keys(obj)
    hits = []
    for e in encounters:
        skill = e.get("skill") or ""
        if skill in keys:
            hits.append(e["id"])
            continue
        for k in keys:
            if skill.startswith(k) or k.startswith(skill):
                hits.append(e["id"])
                break
    return hits


def load_encounters():
    from build_data import PACKS as ENC, assign_sections
    out = {}
    for rid, items in ENC.items():
        out[rid] = assign_sections(rid, list(items))
    return out


def validate_and_attach(encounters):
    coverage = []
    public = {}
    for rid, outline in OUTLINES.items():
        lessons = PACKS.get(rid) or []
        by_id = {}
        domain_ids = {d["id"] for d in outline["domains"]}
        for les in lessons:
            loc = f"{rid}/{les.get('id')}"
            for key in REQUIRED:
                if not les.get(key):
                    fail(f"{loc} missing {key}")
            if les["id"] in by_id:
                fail(f"duplicate lesson {loc}")
            if les["domainId"] not in domain_ids:
                fail(f"{loc} unknown domain {les['domainId']}")
            if not les["sources"]:
                fail(f"{loc} has no official source")
            for s in les["sources"]:
                if not s.get("url") or not s.get("title"):
                    fail(f"{loc} bad source")
                if not str(s["url"]).startswith(OFFICIAL):
                    fail(f"{loc} source is not an official host: {s['url']}")
            by_id[les["id"]] = les
        obj_ids = [o["id"] for o in outline["objectives"]]
        missing = [oid for oid in obj_ids if oid not in by_id]
        extra = [lid for lid in by_id if lid not in obj_ids]
        if missing:
            fail(f"{rid} objectives without lessons: {missing}")
        # Extra lessons are allowed when they support practice items that are not
        # separate study-guide bullets (Learn background topics).
        attached = []
        for obj in outline["objectives"]:
            les = dict(by_id[obj["id"]])
            les["skills"] = list(dict.fromkeys((les.get("skills") or []) + list(obj.get("skills") or []) + [obj["title"]] + list(obj.get("aliases") or [])))
            les["encounterIds"] = match_encounters(rid, obj, encounters.get(rid) or [])
            les["words"] = words_of(les)
            les["realm"] = rid
            les["background"] = False
            if les["words"] < 220:
                fail(f"{rid}/{les['id']} is too short ({les['words']} words)")
            attached.append(les)
            coverage.append({
                "realm": rid,
                "objective": obj["title"],
                "lesson": les["id"],
                "questions": len(les["encounterIds"]),
                "words": les["words"],
            })
        for lid in extra:
            les = dict(by_id[lid])
            fake = {"title": les["objective"], "skills": les.get("skills") or [], "aliases": les.get("aliases") or []}
            les["encounterIds"] = match_encounters(rid, fake, encounters.get(rid) or [])
            les["words"] = words_of(les)
            les["realm"] = rid
            les["background"] = True
            if les["words"] < 220:
                fail(f"{rid}/{les['id']} is too short ({les['words']} words)")
            attached.append(les)
        public[rid] = {
            "outline": {
                "exam": outline.get("exam"),
                "name": outline["name"],
                "guide": outline["guide"],
                "guideLabel": outline.get("guideLabel"),
                "path": outline.get("path"),
                "skillsAsOf": outline["skillsAsOf"],
                "note": outline.get("note"),
                "domains": outline["domains"],
                "objectives": [{"id": o["id"], "title": o["title"], "domainId": o["domainId"]} for o in outline["objectives"]],
            },
            "lessons": attached,
        }
    return public, coverage


def write_js(public):
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "lessons.js"
    path.write_text(
        "/* Generated from _src/lessons_*.py — original lessons; edit the Python sources and run _src/build_data.py */\n"
        "window.CloudQuestData = window.CloudQuestData || {};\n"
        f"window.CloudQuestData.lessons = {json.dumps(public, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print("wrote lessons.js")


def write_coverage(coverage):
    path = DOCS / "learn-coverage.md"
    lines = [
        "# Learn coverage",
        "",
        "Generated by `_src/build_lessons.py`. Each official outline objective maps to one lesson.",
        "",
        "| Realm | Objective | Lesson | Questions | Words |",
        "| --- | --- | --- | ---: | ---: |",
    ]
    for row in coverage:
        title = row["objective"].replace("|", "/")
        lines.append(f"| {row['realm']} | {title} | `{row['lesson']}` | {row['questions']} | {row['words']} |")
    lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")
    print("wrote", path.name)


def summarise(public, coverage):
    print("LEARN COVERAGE")
    for rid, pack in public.items():
        n = len(pack["lessons"])
        words = sum(l["words"] for l in pack["lessons"])
        qs = sum(len(l["encounterIds"]) for l in pack["lessons"])
        print(f"  {rid}: {n}/{n} objectives, {words} words, {qs} linked question refs")
    print("TOTAL LESSONS", sum(len(p["lessons"]) for p in public.values()))


def build():
    encounters = load_encounters()
    public, coverage = validate_and_attach(encounters)
    write_js(public)
    write_coverage(coverage)
    summarise(public, coverage)
    return public, coverage


if __name__ == "__main__":
    build()
