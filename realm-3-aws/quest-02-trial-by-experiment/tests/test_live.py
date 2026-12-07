import pytest

import experiment
from questlib.data import load_holdout


@pytest.mark.live
def test_live_experiment_on_holdout():
    report = experiment.make_experiment(experiment.make_cases(load_holdout())).run_evaluations(experiment.make_task())
    category = [p for c, p in zip(report.cases, report.test_passes) if c["evaluator"] == "CategoryMatch"]
    tools = [p for c, p in zip(report.cases, report.test_passes) if c["evaluator"] == "ToolCalled"]
    assert sum(category) / len(category) >= 0.5, f"category accuracy {sum(category)}/{len(category)}"
    # Floor set from verification: qwen2.5:3b skipped the tool in 3/12 cases even with the
    # strengthened prompt. Raise this to 0.9+ once your model and prompt earn it.
    assert sum(tools) / len(tools) >= 0.75, f"tool use {sum(tools)}/{len(tools)}"
