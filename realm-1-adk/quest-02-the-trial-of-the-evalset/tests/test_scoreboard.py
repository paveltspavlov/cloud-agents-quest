"""Offline tests for the scoreboard plumbing, using the scripted fake LLM."""

import importlib.util
from pathlib import Path

from adk_kit.scripted_llm import ScriptedLlm, text
from oracle_unbound.agent import root_agent
from questlib.data import load_failures

spec = importlib.util.spec_from_file_location("scoreboard", Path(__file__).parents[1] / "scoreboard.py")
scoreboard = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scoreboard)


def test_parse_category_is_lenient_on_format():
    assert scoreboard.parse_category("**Timeout**.") == "timeout"
    assert scoreboard.parse_category("I think this is a network issue") == "network"
    assert scoreboard.parse_category("flaky!") == "unknown"


async def test_agent_predict_uses_one_turn_per_failure():
    failures = load_failures()[:3]
    fake = ScriptedLlm(script=[text("assertion"), text("Timeout."), text("no idea")])
    agent = root_agent.clone(update={"model": fake})
    predictions, _ = await scoreboard.agent_predict(agent, failures)
    assert predictions == ["assertion", "timeout", "unknown"]
    assert len(fake.requests) == 3
