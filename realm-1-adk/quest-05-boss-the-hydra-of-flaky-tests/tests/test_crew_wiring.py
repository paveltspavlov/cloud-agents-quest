"""Offline: the crew passes state between stages and validates the final schema."""

import json

from adk_kit.run import run_once
from adk_kit.scripted_llm import ScriptedLlm, call, text
from triage_crew.agent import build_crew


async def test_two_stage_pipeline_fills_state():
    report = {"test_name": "test_login_page_loads", "category": "timeout", "flaky": True,
              "severity": "medium", "next_step": "Open the trace."}
    fake = ScriptedLlm(script=[
        call("classify_failure", error_message="TimeoutError: page.goto: Timeout 30000ms exceeded."),
        call("flake_report", test_name="test_login_page_loads"),
        text("test_login_page_loads: timeout (goto exceeded 30s). Flake verdict: flaky."),
        text(json.dumps(report)),
    ])
    result = await run_once(build_crew(fake), "Test: test_login_page_loads\nError: TimeoutError: page.goto: Timeout 30000ms exceeded.")
    assert result.authors[:2] == ["investigator", "reporter"]
    assert "Flake verdict: flaky" in result.state["investigation"]
    assert result.state["report"] == report
    # the reporter's prompt got the investigator's notes through {investigation}
    assert "Flake verdict: flaky" in str(fake.requests[-1].config.system_instruction)
