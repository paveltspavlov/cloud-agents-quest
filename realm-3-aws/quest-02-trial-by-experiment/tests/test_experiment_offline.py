"""Offline: Experiment + evaluators + a scripted agent, end to end."""

import experiment
from issue_hunter.agent import build_hunter
from questlib.data import Failure
from strands_kit.scripted_model import ScriptedModel, say, tool

CASES = [Failure("F02", "t1", "TimeoutError: page.goto: Timeout 30000ms exceeded.", "timeout"),
         Failure("F01", "t2", "AssertionError: expected 42.00 but got 41.99", "assertion")]

SCRIPTS = {
    CASES[0].error_message: [tool("lookup_known_issue", error_message=CASES[0].error_message), say("Category: timeout")],
    CASES[1].error_message: [say("Category: locator")],  # wrong and skipped the tool
}


def scripted_factory_for(case_input):
    return lambda: build_hunter(ScriptedModel(SCRIPTS[case_input]))


def test_experiment_scores_each_case_and_evaluator():
    def task(case):
        return experiment.make_task(scripted_factory_for(case.input))(case)

    report = experiment.make_experiment(experiment.make_cases(CASES)).run_evaluations(task)
    rows = {(c["name"], c["evaluator"]): p for c, p in zip(report.cases, report.test_passes)}
    assert rows[("F02", "CategoryMatch")] and rows[("F02", "ToolCalled")]
    assert not rows[("F01", "CategoryMatch")] and not rows[("F01", "ToolCalled")]
    assert report.overall_score == 0.5
