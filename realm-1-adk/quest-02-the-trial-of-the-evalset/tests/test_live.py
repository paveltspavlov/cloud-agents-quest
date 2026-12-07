"""Live: the LLM must clear a floor on data it was never tuned on."""

import importlib.util
from pathlib import Path

import pytest

from questlib.data import load_holdout
from questlib.metrics import accuracy

spec = importlib.util.spec_from_file_location("scoreboard", Path(__file__).parents[1] / "scoreboard.py")
scoreboard = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scoreboard)


@pytest.mark.live
async def test_oracle_unbound_holdout_floor():
    from oracle_unbound.agent import root_agent

    failures = load_holdout()
    predictions, _ = await scoreboard.agent_predict(root_agent, failures)
    score = accuracy([f.category for f in failures], predictions)
    # 0.5 is a floor for a 7-8B local model, not a goal. Record your real number.
    assert score >= 0.5, f"holdout accuracy {score:.0%}"
