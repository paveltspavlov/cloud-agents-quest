"""QUEST TASK tests for budget_verdict."""

from watchtower.rules import budget_verdict


def test_allow():
    assert budget_verdict("rerun_test", {}, budget=4, denylist=["disable_test"]) is None


def test_denylist_first():
    assert "forbidden" in budget_verdict("disable_test", {}, 4, ["disable_test"])


def test_budget():
    assert "budget of 2" in budget_verdict("rerun_test", {"rerun_test": 1, "x": 1}, 2, [])


def test_loop_guard():
    assert "3 times" in budget_verdict("rerun_test", {"rerun_test": 3}, 10, [])
