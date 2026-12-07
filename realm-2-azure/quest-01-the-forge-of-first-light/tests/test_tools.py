"""QUEST TASK tests: parse_junit_xml."""

from junit_scribe.tools import parse_junit_xml
from questlib.data import junit_path


def test_nightly_totals_counted_from_testcases():
    r = parse_junit_xml(junit_path("nightly-e2e.xml").read_text())
    assert r["status"] == "success"
    assert r["totals"] == {"tests": 6, "passed": 2, "failed": 2, "errored": 1, "skipped": 1}


def test_nightly_problems_listed_with_messages():
    r = parse_junit_xml(junit_path("nightly-e2e.xml").read_text())
    by_test = {p["test"]: p for p in r["problems"]}
    assert by_test["test_login_page_loads"]["kind"] == "failure"
    assert "Timeout 30000ms" in by_test["test_login_page_loads"]["message"]
    assert by_test["test_profile_avatar_upload"]["kind"] == "error"
    assert by_test["test_sso_login"]["kind"] == "skipped"
    assert by_test["test_checkout_total"]["suite"] == "checkout.spec.ts"


def test_bare_testsuite_root_all_green():
    r = parse_junit_xml(junit_path("smoke-green.xml").read_text())
    assert r["totals"]["passed"] == 2 and r["problems"] == []


def test_invalid_xml_is_an_error_not_a_crash():
    r = parse_junit_xml("<testsuite><testcase></testsuite>")
    assert r["status"] == "error" and "message" in r
