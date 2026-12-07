"""The Kraken's tentacles. QUEST TASK (Realm III, Boss): implement grade_runtime_response()."""

from __future__ import annotations

from typing import Any

from questlib.data import Failure


def grade_runtime_response(response: dict[str, Any], failure: Failure, expected_flaky: bool,
                           expected_issue: str | None) -> dict[str, bool]:
    """Grades one /invocations response from the runtime.

    `response` is the JSON body: {"verdict": dict | None, "raw": str, "tools_used": [str, ...]}
    (or {"error": ...} when the payload was rejected).

    Returns exactly these boolean keys:
        parsed:       response["verdict"] is a dict
        used_tools:   both "lookup_known_issue" and "flake_stats" are in tools_used
        grounded:     verdict["test_name"] == failure.test_name
        category_ok:  verdict["category"] == failure.category
        flaky_ok:     verdict["flaky"] is a real bool equal to expected_flaky
        issue_ok:     verdict["known_issue"] == expected_issue  (None/null when no issue matches;
                      treat the strings "null", "none" and "" as None)
    When parsed is False, grounded/category_ok/flaky_ok/issue_ok are all False.
    """
    raise NotImplementedError("Quest task (Realm III, Boss): implement grade_runtime_response()")
