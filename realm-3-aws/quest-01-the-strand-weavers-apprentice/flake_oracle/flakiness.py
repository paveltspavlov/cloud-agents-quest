"""Flakiness maths. QUEST TASK (Realm III, Quest 1): implement both functions."""

from __future__ import annotations

from collections.abc import Sequence


def flake_rate(history: Sequence[int]) -> float:
    """Share of pass/fail FLIPS between consecutive runs (1 = pass, 0 = fail).

    A test that always fails has rate 0.0 (broken, not flaky). One that alternates
    every run has rate 1.0. Fewer than 2 runs -> 0.0.
    Example: [1, 0, 1, 1] has 2 flips over 3 transitions -> 0.6667 (round to 4 places).
    """
    raise NotImplementedError("Quest task (Realm III, Quest 1): implement flake_rate()")


def classify_history(history: Sequence[int]) -> str:
    """Returns one verdict for a run history:

    "no data"              empty history
    "consistently failing" every run failed
    "stable"               every run passed
    "flaky"                flake_rate >= 0.25
    "new failure"          the last run failed, and at most 2 runs failed in total
    "mostly stable"        anything else
    Check the rules in this order.
    """
    raise NotImplementedError("Quest task (Realm III, Quest 1): implement classify_history()")
