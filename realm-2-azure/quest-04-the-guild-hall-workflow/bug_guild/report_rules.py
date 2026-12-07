"""What makes a bug report acceptable. QUEST TASK (Realm II, Quest 4): implement missing_sections()."""

from __future__ import annotations

REQUIRED_SECTIONS = ("Title", "Steps to reproduce", "Expected", "Actual", "Evidence", "Severity")
SEVERITIES = ("low", "medium", "high", "critical")


def missing_sections(report_md: str) -> list[str]:
    """Returns the problems with a Markdown bug report, empty list when it is acceptable.

    A section counts as present when a line is exactly "## <Section name>"
    (case-insensitive, surrounding whitespace ignored) AND at least one
    non-empty line follows before the next "## " heading or the end.

    Return one entry per problem, in REQUIRED_SECTIONS order:
      - "<Section>" for a missing or empty section
      - "Severity value" (after the section checks) when the Severity section exists
        but its first non-empty line is not one of SEVERITIES (case-insensitive)
    """
    raise NotImplementedError("Quest task (Realm II, Quest 4): implement missing_sections()")
