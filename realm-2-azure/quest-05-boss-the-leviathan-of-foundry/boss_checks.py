"""The Leviathan's scales. QUEST TASK (Realm II, Boss): implement grade_guild_report()."""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "quest-04-the-guild-hall-workflow"))

from bug_guild.report_rules import missing_sections  # noqa: E402

from questlib.data import Failure  # noqa: E402


def grade_guild_report(report: str, failure: Failure, expected_issue: str | None) -> dict[str, bool]:
    """Grades one bug report produced by the Guild workflow.

    Returns exactly these boolean keys:
        structure_ok: missing_sections(report) == []
        names_test:   failure.test_name appears in the report
        has_evidence: the first 30 characters of failure.error_message appear
                      verbatim in the report (the raw error was quoted, not paraphrased)
        cites_issue:  if expected_issue is set, that id (e.g. "KI-101") appears in the
                      report; if expected_issue is None, no "KI-" id appears at all
                      (citing a non-matching known issue is a hallucination)
    """
    raise NotImplementedError("Quest task (Realm II, Boss): implement grade_guild_report()")
