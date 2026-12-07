"""Live routing eval: right specialist, right tool, for each kind of question."""

import pytest

from adk_kit.run import run_once
from triage_council.agent import build_council

ROUTES = [
    ("What kind of failure is this? TimeoutError: page.goto: Timeout 30000ms exceeded.", "classifier", "classify_failure"),
    ("It's a locator failure. What should I check first?", "fix_advisor", "suggest_fix"),
    ("Is test_dashboard_widgets flaky?", "flake_historian", "flake_report"),
]


@pytest.mark.live
@pytest.mark.parametrize("question, specialist, tool", ROUTES)
async def test_routing(question, specialist, tool):
    result = await run_once(build_council(), question)
    assert specialist in result.authors, f"went to {result.authors}"
    assert tool in [name for name, _ in result.tool_calls], f"tools: {result.tool_calls}"
