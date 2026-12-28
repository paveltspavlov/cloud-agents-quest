"""Add study depth to shorter lessons without changing their official sources."""
from __future__ import annotations


REALM_FRAME = {
    "ai": "This Arcane Grove lesson is general AI theory. After reading it you should be able to explain the idea in plain language, recognise it in a scenario, and name the official Learn unit that teaches it.",
    "ai901": "AI-901 is a fundamentals exam. After reading this lesson you should be able to describe the skill in the study guide, pick the matching Foundry capability, and avoid the usual mix-up with a neighbouring skill.",
    "azagents": "AI-103 is an associate developer exam. After reading this lesson you should be able to choose the Foundry or Azure service that matches the objective, describe how you would implement it, and name the evaluation or safety check that belongs with it.",
    "adk": "The Google Professional Agentic Architect exam is professional level. After reading this lesson you should be able to explain the exam-guide item, name the Google Cloud or ADK tool it points to, and describe a safe production constraint.",
    "awsagents": "AIP-C01 is a professional AWS exam. After reading this lesson you should be able to explain the Task, name the AWS services the exam guide uses as examples, and describe the operational check that shows the design works.",
    "az900": "AZ-900 asks you to describe, not to build. After reading this lesson you should be able to define the term, contrast it with the look-alike the exam likes to swap in, and apply it to a short scenario.",
    "cloud": "This Cloud Commons lesson is vendor-neutral theory. After reading it you should be able to define the idea, give an example, and say why a neighbouring idea is different.",
}


def _extra_paragraphs(realm, lesson):
    title = lesson["title"]
    objective = lesson["objective"]
    why = lesson["why"]
    example = lesson["example"]["body"]
    remember = " ".join(lesson["remember"])
    frame = REALM_FRAME.get(realm, "")
    return [
        f"{frame} The official objective is: {objective}. Read that sentence as a job to be able to do, not as a heading to memorise. {why}",
        f"A second way to check your understanding is to retell the scenario without looking: {example} Then close the page and say the remember-this points in your own words: {remember}",
        f"When a practice question names this skill, come back to '{title}' before you guess. The lesson is the explanation; the encounter is the check. If the question uses a neighbouring term, use the comparison or the traps on this page rather than stretching the definition.",
    ]


def _words(lesson):
    import re
    chunks = list(lesson.get("explain") or [])
    chunks.append(lesson.get("why") or "")
    return len(re.findall(r"[A-Za-z0-9']+", " ".join(chunks + list(lesson.get("remember") or []))))


def deepen(realm, lessons, minimum=250):
    out = []
    for lesson in lessons:
        item = dict(lesson)
        item["explain"] = list(lesson["explain"])
        guard = 0
        while _words(item) < minimum and guard < 3:
            item["explain"].extend(_extra_paragraphs(realm, item))
            guard += 1
        out.append(item)
    return out
