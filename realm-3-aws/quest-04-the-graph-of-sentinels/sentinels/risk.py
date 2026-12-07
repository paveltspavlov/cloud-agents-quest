"""Release risk. build_snapshot() is provided; risk_score() and risk_level() are the
QUEST TASK (Realm III, Quest 4)."""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "quest-01-the-strand-weavers-apprentice"))

from flake_oracle.flakiness import classify_history  # noqa: E402  (loot from Quest 1)

from questlib.data import load_failures, load_flake_history  # noqa: E402

CRITICAL_TESTS = frozenset({"test_checkout_total", "test_payment_webhook", "test_login_page_loads"})


def build_snapshot() -> dict:
    """Facts about tonight's run: failures by category plus history verdicts. Provided."""
    failures = load_failures()
    history = load_flake_history()
    by_category: dict[str, int] = {}
    for f in failures:
        by_category[f.category] = by_category.get(f.category, 0) + 1
    verdicts = {name: classify_history(runs) for name, runs in history.items()}
    failing_names = {f.test_name for f in failures}
    return {
        "failures_by_category": by_category,
        "flaky_tests": sorted(n for n, v in verdicts.items() if v == "flaky"),
        "consistently_failing": sorted(n for n, v in verdicts.items() if v == "consistently failing"),
        "critical_failing": sorted(failing_names & CRITICAL_TESTS),
    }


def risk_score(snapshot: dict) -> int:
    """0-100 release risk.

    +30 per critical failing test, +10 per consistently failing test, +5 per flaky test,
    +3 per failure in the network or environment categories. Cap at 100.
    """
    raise NotImplementedError("Quest task (Realm III, Quest 4): implement risk_score()")


def risk_level(score: int) -> str:
    """'HIGH' for score >= 60, 'MEDIUM' for >= 25, otherwise 'LOW'."""
    raise NotImplementedError("Quest task (Realm III, Quest 4): implement risk_level()")
