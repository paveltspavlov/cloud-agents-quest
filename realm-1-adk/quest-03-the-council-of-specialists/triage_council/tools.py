"""Tools for the Council's specialists."""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "quest-01-the-oracle-of-red-builds"))

from failure_classifier.tools import classify_failure  # noqa: E402,F401  (reused loot)

from questlib.data import CATEGORIES, load_flake_history  # noqa: E402


def flake_report(test_name: str) -> dict:
    """Looks up the last 20 CI runs of a test and reports how flaky it is.

    Args:
        test_name: The exact test function name, for example test_login_page_loads.
    """
    history = load_flake_history().get(test_name)
    if history is None:
        return {"status": "not_found", "test_name": test_name}
    failures = history.count(0)
    flips = sum(1 for a, b in zip(history, history[1:]) if a != b)
    if failures == len(history):
        verdict = "consistently failing"
    elif flips >= 6:
        verdict = "flaky"
    elif history[-1] == 0 and failures <= 2:
        verdict = "new failure"
    else:
        verdict = "mostly stable"
    return {
        "status": "success",
        "test_name": test_name,
        "runs": len(history),
        "failures": failures,
        "pass_fail_flips": flips,
        "verdict": verdict,
    }


def suggest_fix(category: str) -> dict:
    """Returns the first things to check for a failure category, Playwright-flavoured.

    Args:
        category: One of assertion, timeout, locator, network, environment, unknown.

    QUEST TASK: return a dict with:
        status: "success", or "error" for a category not in CATEGORIES
        category: the category you were given
        first_checks: a list of 2-4 short, concrete checks (strings)
        playwright_hint: one sentence naming a real Playwright feature
            (for example web-first assertions, getByRole, trace viewer, route()).
    """
    raise NotImplementedError("Quest task (Realm I, Quest 3): implement suggest_fix()")


__all__ = ["CATEGORIES", "classify_failure", "flake_report", "suggest_fix"]
