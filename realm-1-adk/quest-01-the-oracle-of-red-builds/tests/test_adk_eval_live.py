"""The same evalset `adk eval` uses, run from pytest (ADK's AgentEvaluator)."""

from pathlib import Path

import pytest

from google.adk.evaluation.agent_evaluator import AgentEvaluator

AGENT_DIR = Path(__file__).parents[1] / "failure_classifier"


@pytest.mark.live
async def test_oracle_trial_evalset():
    await AgentEvaluator.evaluate(
        agent_module="failure_classifier",
        eval_dataset_file_path_or_dir=str(AGENT_DIR / "failure_classifier.evalset.json"),
        num_runs=1,
    )
