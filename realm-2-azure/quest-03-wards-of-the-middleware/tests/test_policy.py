"""QUEST TASK tests for policy_decision."""

import pytest

from release_warden.policy import policy_decision


def test_delete_history_always_denied():
    assert policy_decision("delete_test_history", {"test_name": "test_x"})[0] == "deny"


def test_quarantine_critical_denied():
    decision, reason = policy_decision("quarantine_test", {"test_name": "test_checkout_total", "reason": "x" * 40})
    assert decision == "deny" and "critical" in reason


@pytest.mark.parametrize("reason, expected", [("flaky", "deny"), ("7 of 20 runs failed with goto timeouts", "allow")])
def test_quarantine_needs_a_real_reason(reason, expected):
    assert policy_decision("quarantine_test", {"test_name": "test_dashboard_widgets", "reason": reason})[0] == expected


def test_rerun_limit():
    assert policy_decision("rerun_tests", {"test_names": [f"t{i}" for i in range(5)]})[0] == "allow"
    assert policy_decision("rerun_tests", {"test_names": [f"t{i}" for i in range(6)]})[0] == "deny"


def test_unknown_tool_allowed():
    assert policy_decision("get_weather", {})[0] == "allow"
