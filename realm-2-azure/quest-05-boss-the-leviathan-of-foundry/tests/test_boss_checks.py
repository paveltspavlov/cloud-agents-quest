"""QUEST TASK tests for grade_guild_report."""

from boss_checks import grade_guild_report
from questlib.data import Failure

F = Failure("F02", "test_login_page_loads", "TimeoutError: page.goto: Timeout 30000ms exceeded.", "timeout")
REPORT = """## Title
test_login_page_loads times out (KI-101)
## Steps to reproduce
Run auth.spec.ts
## Expected
Loads
## Actual
Timeout
## Evidence
TimeoutError: page.goto: Timeout 30000ms exceeded.
## Severity
medium
"""


def test_perfect():
    assert grade_guild_report(REPORT, F, "KI-101") == {
        "structure_ok": True, "names_test": True, "has_evidence": True, "cites_issue": True}


def test_paraphrased_evidence():
    assert grade_guild_report(REPORT.replace("TimeoutError: page.goto", "The page"), F, "KI-101")["has_evidence"] is False


def test_hallucinated_issue_when_none_expected():
    assert grade_guild_report(REPORT, F, None)["cites_issue"] is False


def test_missing_issue_when_expected():
    assert grade_guild_report(REPORT.replace(" (KI-101)", ""), F, "KI-101")["cites_issue"] is False


def test_broken_structure():
    assert grade_guild_report("just text test_login_page_loads", F, None)["structure_ok"] is False
