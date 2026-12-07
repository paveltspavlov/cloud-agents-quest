"""Custom judges for the Tribunal. QUEST TASK (Realm II, Quest 2): implement both.

Each judge is an Agent Framework EvalCheck: a function that takes an EvalItem
and returns a CheckResult. Expected outputs are encoded as "<category>|<issue id or none>",
for example "timeout|KI-101" or "assertion|none".
"""

from __future__ import annotations

import re

from agent_framework import CheckResult, EvalItem

_CATEGORY = re.compile(r"(?im)^[\s*_#-]*category[\s*_]*:[\s*_]*([a-z]+)")
_ISSUE = re.compile(r"(?im)^[\s*_#-]*known issue[\s*_]*:[\s*_]*([a-z]+-\d+|none)")


def parse_answer(text: str) -> tuple[str | None, str | None]:
    """Extracts (category, issue) from the agent's two-line answer. Provided.

    Uses the LAST match: response.text joins every assistant message in the run, and
    small models often "answer" before the tool result arrives, then answer again
    (the Premature Oracle, seen in verification). The final answer is what counts.
    """
    cats = _CATEGORY.findall(text or "")
    issues = _ISSUE.findall(text or "")
    return (cats[-1].lower() if cats else None, issues[-1].upper() if issues else None)


def category_check(item: EvalItem) -> CheckResult:
    """Passes when the answered category equals the expected category.

    check_name must be "category_check". Put the expected and actual values in
    `reason` so a failing run explains itself.
    """
    raise NotImplementedError("Quest task (Realm II, Quest 2): implement category_check()")


def known_issue_check(item: EvalItem) -> CheckResult:
    """Passes when the answered known issue equals the expected one ("NONE" for none).

    check_name must be "known_issue_check".
    """
    raise NotImplementedError("Quest task (Realm II, Quest 2): implement known_issue_check()")
