"""Offline: evaluate_agent + LocalEvaluator end to end, with a scripted model."""

import tribunal
from issue_seer.agent import build_seer, lookup_known_issue
from maf_kit.scripted_client import ScriptedChatClient, call, reply


def test_lookup_known_issue():
    assert lookup_known_issue("page.goto: Timeout 30000ms")["id"] == "KI-101"
    assert lookup_known_issue("assert 1 == 2") == {"status": "no_match"}


async def test_tribunal_scores_a_scripted_seer(monkeypatch):
    monkeypatch.setattr(tribunal, "CASES", [
        ("TimeoutError: page.goto: Timeout 30000ms exceeded.", "timeout|KI-101"),
        ("AssertionError: expected 1", "assertion|none"),
    ])
    client = ScriptedChatClient(script=[
        call("lookup_known_issue", error_message="TimeoutError: page.goto: Timeout 30000ms exceeded."),
        reply("Category: timeout\nKnown issue: KI-101"),
        reply("Category: locator\nKnown issue: none"),  # wrong, and skipped the tool
    ])
    (result,) = await tribunal.run_tribunal(build_seer(client), reps=1)
    assert result.total == 2
    assert result.passed == 1 and result.failed == 1
    assert not result.all_passed
