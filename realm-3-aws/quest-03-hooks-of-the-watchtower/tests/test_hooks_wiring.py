"""Offline: hooks run inside the real Strands loop."""

import pytest

from strands_kit.scripted_model import ScriptedModel, say, tool
from watchtower import agent as keeper_module
from watchtower.agent import build_keeper


@pytest.fixture(autouse=True)
def clean():
    keeper_module.CI_ACTIONS.clear()


def tool_result_of(model, request_index):
    return model.requests[request_index]["messages"][-1]["content"][0]["toolResult"]


def test_denylisted_tool_is_cancelled_and_never_runs():
    model = ScriptedModel([tool("disable_test", test_name="test_x"), say("The Watchtower refused.")])
    keeper = build_keeper(model)
    keeper("Disable test_x")
    assert keeper_module.CI_ACTIONS == []
    result = tool_result_of(model, 1)
    assert result["status"] == "error" and "forbidden" in str(result["content"])
    assert keeper.state.get("cancelled") == 1


def test_budget_stops_a_looping_model():
    loop = [tool("rerun_test", test_name="test_flaky") for _ in range(4)]
    model = ScriptedModel(loop + [say("Giving up.")])
    keeper = build_keeper(model, budget=2)
    keeper("Rerun test_flaky until it passes")
    assert len(keeper_module.CI_ACTIONS) == 2, "only two reruns fit the budget"
    assert keeper.state.get("tool_calls") == {"rerun_test": 2}
    assert keeper.state.get("cancelled") == 2
    assert [a["status"] for a in keeper.state.get("audit")][:2] == ["success", "success"]
