"""QUEST TASK tests for risk_score and risk_level."""

import pytest

from sentinels.risk import build_snapshot, risk_level, risk_score


def test_snapshot_is_provided():
    snap = build_snapshot()
    assert "test_login_page_loads" in snap["critical_failing"]
    assert "test_search_results_count" in snap["consistently_failing"]


def test_risk_score_formula():
    snap = {"failures_by_category": {"network": 2, "environment": 1, "timeout": 5},
            "flaky_tests": ["a", "b"], "consistently_failing": ["c"], "critical_failing": []}
    assert risk_score(snap) == 10 + 10 + 9


def test_risk_score_caps_at_100():
    assert risk_score({"critical_failing": ["a", "b", "c", "d"]}) == 100


@pytest.mark.parametrize("score, level", [(0, "LOW"), (24, "LOW"), (25, "MEDIUM"), (59, "MEDIUM"), (60, "HIGH")])
def test_risk_level(score, level):
    assert risk_level(score) == level


def test_tonight_is_high_risk():
    assert risk_level(risk_score(build_snapshot())) == "HIGH"
