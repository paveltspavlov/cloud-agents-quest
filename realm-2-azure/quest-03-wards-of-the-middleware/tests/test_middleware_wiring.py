"""Offline: middleware really blocks side effects; sessions really remember."""

import pytest

from maf_kit.inspect import tool_results
from maf_kit.scripted_client import ScriptedChatClient, call, reply
from release_warden import agent as warden_module
from release_warden.agent import build_warden


@pytest.fixture(autouse=True)
def clean_ci():
    warden_module.CI_ACTIONS.clear()
    warden_module.AUDIT_LOG.clear()


async def test_denied_tool_never_runs():
    client = ScriptedChatClient(script=[call("delete_test_history", test_name="test_x"), reply("I can't do that.")])
    response = await build_warden(client).run("Wipe test_x history")
    assert warden_module.CI_ACTIONS == [], "the side effect happened despite the deny"
    assert tool_results(response)[0]["status"] == "denied"
    assert warden_module.AUDIT_LOG[0]["decision"] == "deny"


async def test_allowed_tool_runs():
    client = ScriptedChatClient(script=[call("rerun_tests", test_names=["test_a"]), reply("Queued.")])
    await build_warden(client).run("Rerun test_a")
    assert warden_module.CI_ACTIONS == [("rerun_tests", {"test_names": ["test_a"]})]
    assert any("agent_run_seconds" in e for e in warden_module.AUDIT_LOG), "agent middleware did not run"


async def test_session_carries_history_between_turns():
    client = ScriptedChatClient(script=[reply("Noted: build 4711."), reply("You said build 4711.")])
    warden = build_warden(client)
    session = warden.create_session()
    await warden.run("We are looking at build 4711.", session=session)
    await warden.run("Which build was it?", session=session)
    second_turn_texts = [m.text for m in client.requests[1]]
    assert any("4711" in (t or "") for t in second_turn_texts), "turn 1 was not sent with turn 2"
