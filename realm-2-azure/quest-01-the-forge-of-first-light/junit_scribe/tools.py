"""The Scribe's lens: turn a JUnit XML report into facts an agent can quote.

QUEST TASK (Realm II, Quest 1): implement parse_junit_xml().
"""

from __future__ import annotations

from typing import Annotated

from pydantic import Field


def parse_junit_xml(
    xml_text: Annotated[str, Field(description="The full JUnit XML report text, unchanged.")],
) -> dict:
    """Parses a JUnit XML report and returns totals and every non-passing test.

    Returns a dict:
        status: "success", or "error" with a "message" when the XML is invalid
        totals: {"tests": int, "passed": int, "failed": int, "errored": int, "skipped": int}
        problems: list of {"suite": str, "test": str, "kind": "failure" | "error" | "skipped",
                           "message": str}   (message from the element's message attribute, or "")

    Rules:
      - Accept both a <testsuites> root and a bare <testsuite> root.
      - Count from the <testcase> elements, not from the attributes on the suites
        (attributes lie more often than you'd think).
      - passed = tests - failed - errored - skipped.
    Use xml.etree.ElementTree from the standard library.
    """
    raise NotImplementedError("Quest task (Realm II, Quest 1): implement parse_junit_xml()")
