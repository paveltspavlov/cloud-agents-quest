#!/usr/bin/env python3
"""Validate encounter data and emit static JS for the app (no runtime Python)."""
from __future__ import annotations
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "js"
sys.path.insert(0, str(ROOT))

from encounters_cloud import ENCOUNTERS as CLOUD
from encounters_ai import ENCOUNTERS as AI
from encounters_az900 import ENCOUNTERS as AZ
from encounters_ai901 import ENCOUNTERS as FY
# Expansion packs (1 December 2026): new items live in their own files, appended here.
from expand_cloud import NEW as CLOUD_NEW
from expand_ai import NEW as AI_NEW
from expand_az900 import NEW as AZ_NEW
from expand_ai901 import NEW as FY_NEW
from sections import SECTIONS, section_of
from concepts import CONCEPTS
# Agent-building realms (12 December 2026)
from realm_adk import NEW as ADK
from realm_awsagents import NEW as AWSAG
from realm_azagents import NEW as AZAG
from concepts_agents import AGENT_CONCEPTS
CONCEPTS.update(AGENT_CONCEPTS)

# Official documentation hosts accepted for "learn" links (Microsoft, Google, AWS).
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

CLOUD = CLOUD + CLOUD_NEW
AI = AI + AI_NEW
AZ = AZ + AZ_NEW
FY = FY + FY_NEW

REALMS = {
    "cloud": {
        "id": "cloud",
        "name": "The Cloud Commons",
        "short": "Cloud Commons",
        "exam": None,
        "tagline": "General cloud theory",
        "blurb": "Shared responsibility, IaaS, PaaS, SaaS, regions of thought about cost, scale, and who runs what. No vendor exam — just the ideas you need before any cloud platform.",
        "lore": "A market crossroads where traders argue about rented workshops versus owned ones. Listen carefully; the best stalls still check the bill.",
        "accent": "sky",
    },
    "ai": {
        "id": "ai",
        "name": "The Arcane Grove",
        "short": "Arcane Grove",
        "exam": None,
        "tagline": "General AI theory",
        "blurb": "Models, tokens, prompts, hallucinations, and responsible use. Machine learning, generative systems, and agents — explained so you can test a claim instead of trusting a fluent answer.",
        "lore": "A quiet stand of trees where every confident inscription is compared with a source. The grove rewards curiosity and a second look.",
        "accent": "grove",
    },
    "az900": {
        "id": "az900",
        "name": "The Azure Citadel",
        "short": "Azure Citadel",
        "exam": "AZ-900",
        "examNote": "Skills measured as of 20 July 2026; Learn paths re-checked 1 December 2026",
        "tagline": "Microsoft Azure Fundamentals (AZ-900)",
        "blurb": "Cloud concepts, Azure architecture and services, and management and governance — aligned to the AZ-900 study guide (skills as of 20 July 2026) and the current Microsoft Learn paths, re-checked 1 December 2026. Original practice encounters, not exam dumps.",
        "lore": "A blue-stoned keep whose halls are labelled with current service names. Entra, not the old directory title; Defender for Cloud, not a retired shield.",
        "accent": "azure",
        "guide": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900",
    },
    "ai901": {
        "id": "ai901",
        "name": "The Foundry of Minds",
        "short": "Foundry of Minds",
        "exam": "AI-901",
        "examNote": "Skills measured as of 15 April 2026; Learn paths re-checked 1 December 2026. AI-901 replaced AI-900.",
        "tagline": "Microsoft Azure AI Fundamentals (AI-901)",
        "blurb": "Responsible AI, model choices, and building beginner-friendly solutions with Microsoft Foundry: models and agents, Azure Language, Azure Speech and Voice Live, vision and image generation, Content Understanding, Foundry IQ, and voice agents. Steps that are more technical are marked.",
        "lore": "A workshop of models and tools. The signs still saying 'AI-900' are out of date — the work here follows the AI-901 study guide.",
        "accent": "foundry",
        "guide": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901",
    },
    "adk": {
        "id": "adk",
        "name": "The Gemini Spire",
        "short": "Gemini Spire",
        "exam": "Google PAA",
        "cert": "Google Cloud Certified Professional Agentic Architect",
        "examNote": "Professional Agentic Architect (Google uses no exam code) · aligned to the exam guide dated 5 November 2026 (PDF date; GA since mid-November 2026)",
        "tagline": "Build agents with Google ADK",
        "blurb": "Learn Google's Agent Development Kit — agents, tools, workflow and graph agents, sessions, state and memory, callbacks and plugins, MCP and A2A, evaluation, and deployment to Agent Runtime (formerly Agent Engine), Cloud Run, or GKE. Encounters follow the five sections of the Professional Agentic Architect exam guide with roughly its weights. The exam is professional level and also requires hands-on labs; there is no separate ADK certification. Original practice encounters, not exam dumps.",
        "lore": "A tower of many floors: the lower halls are low-code, the upper workshops are code. Old signs still say 'Agent Engine' — the door now reads 'Agent Runtime'.",
        "accent": "gcp",
        "guide": "https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf",
        "guideLabel": "Official exam guide",
        "path": "https://cloud.google.com/learn/certification/agentic-architect",
    },
    "awsagents": {
        "id": "awsagents",
        "name": "The Bedrock Bastion",
        "short": "Bedrock Bastion",
        "exam": "AIP-C01",
        "cert": "AWS Certified Generative AI Developer - Professional",
        "examNote": "AWS Certified Generative AI Developer – Professional · aligned to the standard exam guide refreshed 17 March 2026 (live; beta ended 31 March 2026)",
        "tagline": "Build agents on AWS",
        "blurb": "Build agents on AWS with Strands Agents and Amazon Bedrock AgentCore (Runtime, Memory, Gateway, Identity, Observability, Evaluations), Bedrock Knowledge Bases and Guardrails, and the classic Bedrock Agents concepts (action groups, multi-agent collaboration). Encounters follow the five AIP-C01 domains with their weights. AWS has no agent-only certification; AIP-C01 is the closest fit and covers agentic AI inside a broader generative AI developer exam. Original practice encounters, not exam dumps.",
        "lore": "A fortress cut into bedrock. The old 'Agents' gatehouse is closed to newcomers; travellers now enter through the AgentCore halls.",
        "accent": "aws",
        "guide": "https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html",
        "guideLabel": "Official exam guide",
        "path": "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
    },
    "azagents": {
        "id": "azagents",
        "name": "The Agent Forge",
        "short": "Agent Forge",
        "exam": "AI-103",
        "cert": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
        "examNote": "Azure AI Apps and Agents Developer Associate · aligned to skills measured as of 16 April 2026 (live; replaced AI-102, retired 30 June 2026)",
        "tagline": "Build agents on Azure",
        "blurb": "Build agents on Azure with Microsoft Foundry Agent Service (prompt, voice-based, and hosted agents, tools and toolboxes) and Microsoft Agent Framework (the successor to Semantic Kernel and AutoGen), with grounding in Azure AI Search, multi-agent workflows, evaluation, observability, and responsible AI. Encounters follow the five AI-103 skill areas with their weights. Original practice encounters, not exam dumps.",
        "lore": "A forge where Semantic Kernel and AutoGen were melted into one blade. The AI-102 anvil was retired in June 2026.",
        "accent": "forge",
        "guide": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103",
        "path": "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/",
    },
}

CLASSES = [
    {
        "id": "sage",
        "name": "Sage",
        "motto": "Understand first, then decide.",
        "blurb": "You study how systems work and ask for evidence before you trust a claim.",
    },
    {
        "id": "paladin",
        "name": "Paladin",
        "motto": "Protect people, then the platform.",
        "blurb": "You care about safety, access, and responsible use as much as features.",
    },
    {
        "id": "artificer",
        "name": "Artificer",
        "motto": "Build it so others can run it.",
        "blurb": "You like tools, automation, and setups you could host or inspect yourself.",
    },
    {
        "id": "ranger",
        "name": "Ranger",
        "motto": "Know the terrain before you cross it.",
        "blurb": "You map regions, trade-offs, and routes — then you pick a path.",
    },
]

LEVELS = [
    {"name": "Apprentice", "xp": 0},
    {"name": "Initiate", "xp": 40},
    {"name": "Adventurer", "xp": 100},
    {"name": "Pathfinder", "xp": 180},
    {"name": "Warden", "xp": 280},
    {"name": "Archivist", "xp": 400},
    {"name": "Realm Keeper", "xp": 540},
    {"name": "Cloud Knight", "xp": 700},
    {"name": "Agentwright", "xp": 1000},
    {"name": "Archmage of Agents", "xp": 1400},
    {"name": "Legend of the Realms", "xp": 1900},
]

PACKS = {
    "cloud": CLOUD,
    "ai": AI,
    "az900": AZ,
    "ai901": FY,
    "adk": ADK,
    "awsagents": AWSAG,
    "azagents": AZAG,
}

ALLOWED_TYPES = {"mc", "tf", "scenario", "multi", "match", "rank"}


def fail(msg):
    print("VALIDATION ERROR:", msg, file=sys.stderr)
    sys.exit(1)


def validate(realm_id, items):
    ids = set()
    for i, e in enumerate(items, 1):
        loc = f"{realm_id}[{i}] {e.get('id')}"
        for key in ("id", "title", "skill", "type", "prompt", "options", "answer", "explanation", "learn"):
            if key not in e or e[key] in (None, "", []):
                fail(f"{loc} missing {key}")
        if e["type"] not in ALLOWED_TYPES:
            fail(f"{loc} bad type {e['type']}")
        if e["id"] in ids:
            fail(f"duplicate id {e['id']}")
        ids.add(e["id"])
        learn = e["learn"]
        if not isinstance(learn, dict) or not learn.get("url") or not learn.get("title"):
            fail(f"{loc} bad learn link")
        if not str(learn["url"]).startswith(OFFICIAL):
            fail(f"{loc} learn URL is not an official documentation host: {learn['url']}")
        typ = e["type"]
        opts = e["options"]
        ans = e["answer"]
        if typ in {"mc", "tf", "scenario"}:
            ids_opts = [o["id"] for o in opts]
            if ans not in ids_opts:
                fail(f"{loc} answer {ans} not in options")
        elif typ == "multi":
            ids_opts = {o["id"] for o in opts}
            if not isinstance(ans, list) or not ans or set(ans) - ids_opts:
                fail(f"{loc} bad multi answer")
        elif typ == "match":
            left = {o["id"] for o in opts["left"]}
            right = {o["id"] for o in opts["right"]}
            if set(ans.keys()) != left:
                fail(f"{loc} match answer keys != left")
            if set(ans.values()) - right:
                fail(f"{loc} match answer points off the right column")
            if len(set(ans.values())) != len(ans):
                fail(f"{loc} match answer reuses a right item")
        elif typ == "rank":
            ids_opts = [o["id"] for o in opts]
            if list(ans) != list(ans) or set(ans) != set(ids_opts) or len(ans) != len(ids_opts):
                fail(f"{loc} bad rank answer")
    return len(items)


def lint(realm_id, items):
    """Soft quality checks (warnings only): answer-position spread and 'longest option' bias."""
    from collections import Counter
    pos = Counter()
    longest = 0
    single = 0
    for e in items:
        if e["type"] in {"mc", "scenario"}:
            single += 1
            ids = [o["id"] for o in e["options"]]
            pos[ids.index(e["answer"])] += 1
            lens = sorted(((len(o["text"]), o["id"]) for o in e["options"]), reverse=True)
            if lens[0][1] == e["answer"] and lens[0][0] > 1.5 * lens[1][0]:
                longest += 1
    if single:
        spread = ", ".join(f"{'abcdef'[k]}={v}" for k, v in sorted(pos.items()))
        print(f"lint {realm_id}: single-answer positions {spread}; correct option much longer than others in {longest}/{single}")


def to_public(e):
    out = {
        "id": e["id"],
        "title": e["title"],
        "skill": e["skill"],
        "type": e["type"],
        "prompt": e["prompt"],
        "options": e["options"],
        "answer": e["answer"],
        "explanation": e["explanation"],
        "learn": e["learn"],
        "flavor": e.get("flavor") or "",
        "technical": bool(e.get("technical")),
        "section": e["section"],
    }
    return out


def assign_sections(rid, items):
    """Tag each encounter with its section and order the realm by section (stable inside a section)."""
    order = {s["id"]: i for i, s in enumerate(SECTIONS[rid])}
    for e in items:
        sid = e.get("section") or section_of(rid, e["skill"])
        if sid not in order:
            fail(f"{rid} {e['id']} skill has no section: {e['skill']}")
        e["section"] = sid
    return sorted(items, key=lambda e: order[e["section"]])


def validate_concepts(section_counts):
    for rid, secs in SECTIONS.items():
        c = CONCEPTS.get(rid)
        if not c or not c.get("overview"):
            fail(f"concepts: {rid} has no overview")
        for key in ("title", "summary", "learn"):
            if not c["overview"].get(key):
                fail(f"concepts: {rid} overview missing {key}")
        for s in secs:
            sc = c["sections"].get(s["id"])
            if not sc or not sc.get("summary") or not sc.get("topics"):
                fail(f"concepts: {rid}/{s['id']} missing summary or topics")
            for t in sc["topics"]:
                for key in ("title", "points", "learn"):
                    if not t.get(key):
                        fail(f"concepts: {rid}/{s['id']} topic missing {key}: {t.get('title')}")
                if not str(t["learn"]["url"]).startswith(OFFICIAL):
                    fail(f"concepts: {rid}/{s['id']} non-Learn URL {t['learn']['url']}")
        extra = set(c["sections"]) - {s["id"] for s in secs}
        if extra:
            fail(f"concepts: {rid} has unknown sections {extra}")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    counts = {}
    section_counts = {}
    for rid in list(PACKS):
        PACKS[rid] = assign_sections(rid, PACKS[rid])
    for rid, items in PACKS.items():
        n = validate(rid, items)
        lint(rid, items)
        counts[rid] = n
        from collections import Counter
        section_counts[rid] = dict(Counter(e["section"] for e in items))
        payload = [to_public(e) for e in items]
        path = OUT / f"encounters-{rid}.js"
        body = (
            "/* Generated from _src/ — edit the Python sources and run _src/build_data.py */\n"
            "window.CloudQuestData = window.CloudQuestData || {};\n"
            "window.CloudQuestData.encounters = window.CloudQuestData.encounters || {};\n"
            f"window.CloudQuestData.encounters[{json.dumps(rid)}] = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
        )
        path.write_text(body, encoding="utf-8")
        print(f"wrote {path.name}: {n} encounters")

    validate_concepts(section_counts)
    for rid, r in REALMS.items():
        r["sections"] = [dict(s, count=section_counts[rid].get(s["id"], 0)) for s in SECTIONS[rid]]
    path = OUT / "concepts.js"
    path.write_text(
        "/* Generated from _src/concepts.py — original study notes; edit the Python source and run _src/build_data.py */\n"
        "window.CloudQuestData = window.CloudQuestData || {};\n"
        f"window.CloudQuestData.concepts = {json.dumps(CONCEPTS, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print("wrote concepts.js:", {k: sum(len(v["topics"]) for v in c["sections"].values()) for k, c in CONCEPTS.items()}, "topics")

    meta = {
        "realms": [REALMS[k] for k in ("cloud", "ai", "az900", "ai901", "adk", "awsagents", "azagents")],
        "classes": CLASSES,
        "levels": LEVELS,
        "xp": {"correctFirst": 10, "correctRetry": 6, "realmBonus": 25},
        "version": 1,
    }
    path = OUT / "meta.js"
    path.write_text(
        "/* Generated from _src/build_data.py */\n"
        "window.CloudQuestData = window.CloudQuestData || {};\n"
        f"window.CloudQuestData.meta = {json.dumps(meta, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print("wrote meta.js")
    print("COUNTS", counts, "TOTAL", sum(counts.values()))
    print("SECTIONS", section_counts)
    from build_lessons import build as build_lessons
    build_lessons()


if __name__ == "__main__":
    main()
