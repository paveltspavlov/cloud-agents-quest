"""QUEST TASK tests for grade_runtime_response."""

from boss_checks import grade_runtime_response
from questlib.data import Failure

F = Failure("F02", "test_login_page_loads", "TimeoutError: page.goto: Timeout 30000ms exceeded.", "timeout")
GOOD = {"verdict": {"test_name": "test_login_page_loads", "category": "timeout", "flaky": True,
                    "known_issue": "KI-101", "summary": "s"},
        "raw": "{...}", "tools_used": ["lookup_known_issue", "flake_stats"]}


def test_perfect():
    assert all(grade_runtime_response(GOOD, F, True, "KI-101").values())


def test_null_strings_count_as_none():
    body = {**GOOD, "verdict": {**GOOD["verdict"], "known_issue": "null"}}
    assert grade_runtime_response(body, F, True, None)["issue_ok"] is True


def test_flaky_must_be_a_real_bool():
    body = {**GOOD, "verdict": {**GOOD["verdict"], "flaky": "true"}}
    assert grade_runtime_response(body, F, True, "KI-101")["flaky_ok"] is False


def test_unparsed_fails_dependent_checks():
    g = grade_runtime_response({"verdict": None, "raw": "oops", "tools_used": ["flake_stats"]}, F, True, None)
    assert g == {"parsed": False, "used_tools": False, "grounded": False, "category_ok": False,
                 "flaky_ok": False, "issue_ok": False}


def test_expected_for_uses_ground_truth_tools():
    import boss_eval

    assert boss_eval.expected_for(F) == (True, "KI-101")
