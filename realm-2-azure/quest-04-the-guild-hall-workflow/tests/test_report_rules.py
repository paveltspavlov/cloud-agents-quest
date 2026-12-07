"""QUEST TASK tests for missing_sections."""

from bug_guild.report_rules import missing_sections

GOOD = """## Title
Login page times out on staging
## Steps to reproduce
1. Run auth.spec.ts on staging
## Expected
Page loads within 30s
## Actual
page.goto timed out
## Evidence
TimeoutError: page.goto: Timeout 30000ms exceeded.
## Severity
medium
"""


def test_good_report_passes():
    assert missing_sections(GOOD) == []


def test_missing_and_empty_sections():
    bad = GOOD.replace("## Expected\nPage loads within 30s\n", "").replace("page.goto timed out\n", "")
    assert missing_sections(bad) == ["Expected", "Actual"]


def test_headings_are_case_insensitive():
    assert missing_sections(GOOD.replace("## Steps to reproduce", "##   steps TO reproduce  ")) == []


def test_bad_severity_value():
    assert missing_sections(GOOD.replace("medium", "pretty bad")) == ["Severity value"]


def test_empty_report():
    assert missing_sections("") == ["Title", "Steps to reproduce", "Expected", "Actual", "Evidence", "Severity"]
