"""Offline: does the coordinator actually hand off, and does the specialist run its tool?"""

from adk_kit.run import run_once
from adk_kit.scripted_llm import ScriptedLlm, call, text
from triage_council.agent import build_council


def test_council_shape():
    council = build_council(model=ScriptedLlm())
    assert [a.name for a in council.sub_agents] == ["classifier", "fix_advisor", "flake_historian"]
    assert all(a.description for a in council.sub_agents), "the coordinator routes on descriptions"
    assert not council.tools, "the coordinator should delegate, not do the work"


async def test_handoff_to_flake_historian():
    fake = ScriptedLlm(
        script=[
            call("transfer_to_agent", agent_name="flake_historian"),
            call("flake_report", test_name="test_login_page_loads"),
            text("test_login_page_loads is flaky: 7 failures in 20 runs."),
        ]
    )
    result = await run_once(build_council(model=fake), "Is test_login_page_loads flaky?")
    assert "flake_historian" in result.authors
    assert ("flake_report", {"test_name": "test_login_page_loads"}) in result.tool_calls
    assert "flaky" in result.final_text
