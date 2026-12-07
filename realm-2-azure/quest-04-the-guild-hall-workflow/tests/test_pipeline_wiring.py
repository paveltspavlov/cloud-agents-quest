"""Offline: three scripted agents, one real workflow."""

from bug_guild.pipeline import build_guild, run_guild
from maf_kit.scripted_client import ScriptedChatClient, call, reply

REPORT = "## Title\nT\n## Steps to reproduce\nS\n## Expected\nE\n## Actual\nA\n## Evidence\nX\n## Severity\nhigh\n"


async def test_sequential_handoff_and_final_output():
    err = "TimeoutError: page.goto: Timeout 30000ms exceeded."
    triager = ScriptedChatClient(script=[call("lookup_known_issue", error_message=err), reply("- KI-101 matched")])
    writer = ScriptedChatClient(script=[reply("## Title\nDraft")])
    reviewer = ScriptedChatClient(script=[reply(REPORT)])
    workflow = build_guild({"triager": triager, "writer": writer, "reviewer": reviewer})

    report, problems = await run_guild(workflow, f"test_login_page_loads failed: {err}")

    assert report == REPORT and problems == []
    writer_saw = " ".join(m.text or "" for m in writer.requests[0])
    assert "KI-101 matched" in writer_saw, "the writer must see the triager's facts"
    reviewer_saw = " ".join(m.text or "" for m in reviewer.requests[0])
    assert "Draft" in reviewer_saw, "the reviewer must see the writer's draft"
