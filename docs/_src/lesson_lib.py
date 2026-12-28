"""Helpers for original Learn-layer lessons. Unofficial study aid."""
from __future__ import annotations


def src(title, url):
    return {"title": title, "url": url}


def L(
    id,
    objective,
    title,
    domain,
    explain,
    why,
    terms,
    relate,
    example,
    traps,
    remember,
    sources,
    compare=None,
    diagram=None,
    skills=None,
    aliases=None,
):
    """One detailed lesson mapped to an outline objective."""
    if isinstance(explain, str):
        explain = [explain]
    if isinstance(relate, str):
        relate = [relate]
    if isinstance(traps, str):
        traps = [traps]
    if isinstance(remember, str):
        remember = [remember]
    if isinstance(example, str):
        example = {"title": "A concrete scenario", "body": example}
    term_list = []
    for t in terms:
        if isinstance(t, dict):
            term_list.append(t)
        else:
            term_list.append({"term": t[0], "meaning": t[1]})
    return {
        "id": id,
        "objective": objective,
        "title": title,
        "domainId": domain,
        "explain": list(explain),
        "why": why,
        "terms": term_list,
        "relate": list(relate),
        "example": example,
        "compare": compare,
        "traps": list(traps),
        "remember": list(remember),
        "sources": list(sources),
        "diagram": diagram,
        "skills": list(skills or [objective]),
        "aliases": list(aliases or []),
    }


def table(caption, headers, rows):
    return {"caption": caption, "headers": list(headers), "rows": [list(r) for r in rows]}
