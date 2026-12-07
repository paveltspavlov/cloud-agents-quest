"""QUEST TASK tests for CategoryMatch."""

from strands_evals.types import EvaluationData

from evaluators import CategoryMatch


def data(output, expected):
    return EvaluationData(input="x", actual_output=output, expected_output=expected)


def test_match():
    (out,) = CategoryMatch().evaluate(data("Category: **Timeout**", "timeout"))
    assert out.test_pass is True and out.score == 1.0 and out.label == "timeout"


def test_mismatch_explains_itself():
    (out,) = CategoryMatch().evaluate(data("Category: locator", "timeout"))
    assert out.test_pass is False and out.score == 0.0
    assert "timeout" in out.reason and "locator" in out.reason


def test_unparseable():
    (out,) = CategoryMatch().evaluate(data("I think it's flaky", "timeout"))
    assert out.test_pass is False and out.label == "unparseable"
