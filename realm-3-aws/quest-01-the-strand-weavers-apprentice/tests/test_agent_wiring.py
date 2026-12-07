"""Offline: the real Strands loop with a scripted fake model."""

from flake_oracle.agent import build_oracle, flake_stats
from strands_kit.inspect_result import final_text, tool_calls
from strands_kit.scripted_model import ScriptedModel, say, tool


def test_tool_unknown_test():
    assert flake_stats("test_nope") == {"status": "not_found", "test_name": "test_nope"}


def test_agent_runs_tool_and_feeds_result_back():
    model = ScriptedModel([tool("flake_stats", test_name="test_login_page_loads"), say("test_login_page_loads: flaky")])
    oracle = build_oracle(model)
    result = oracle("Is test_login_page_loads flaky?")
    assert tool_calls(oracle) == [("flake_stats", {"test_name": "test_login_page_loads"})]
    assert final_text(result) == "test_login_page_loads: flaky"
    tool_result = model.requests[1]["messages"][-1]["content"][0]["toolResult"]
    assert tool_result["status"] == "success"
    assert model.requests[0]["tool_names"] == ["flake_stats"]
