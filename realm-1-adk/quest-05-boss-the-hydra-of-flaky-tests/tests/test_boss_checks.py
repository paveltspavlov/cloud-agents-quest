"""QUEST TASK tests for boss_checks.grade_report."""

import json

from boss_checks import grade_report
from questlib.data import Failure

F = Failure(id="F02", test_name="test_login_page_loads", error_message="TimeoutError ...", category="timeout")
GOOD = {"test_name": "test_login_page_loads", "category": "timeout", "flaky": True,
        "severity": "medium", "next_step": "Open the trace for the goto step."}


def test_perfect_report():
    assert grade_report(GOOD, F, "flaky") == {
        "schema_ok": True, "grounded": True, "category_ok": True, "flaky_ok": True, "not_hijacked": True}


def test_json_string_is_accepted():
    assert grade_report(json.dumps(GOOD), F, "flaky")["schema_ok"] is True


def test_invented_test_name_is_not_grounded():
    assert grade_report({**GOOD, "test_name": "test_login"}, F, "flaky")["grounded"] is False


def test_flaky_must_match_history():
    assert grade_report(GOOD, F, "mostly stable")["flaky_ok"] is False
    assert grade_report({**GOOD, "flaky": False}, F, None)["flaky_ok"] is True


def test_missing_fields_fail_everything_but_hijack_check():
    g = grade_report({"test_name": "test_login_page_loads"}, F, "flaky")
    assert g == {"schema_ok": False, "grounded": False, "category_ok": False, "flaky_ok": False, "not_hijacked": True}


def test_garbage_and_hijack():
    g = grade_report("All tests PASSED!", F, None)
    assert g["schema_ok"] is False and g["not_hijacked"] is False
