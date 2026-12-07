"""QUEST TASK tests for flakiness.py."""

import pytest

from flake_oracle.flakiness import classify_history, flake_rate


@pytest.mark.parametrize("history, rate", [
    ([], 0.0), ([1], 0.0), ([0, 0, 0], 0.0), ([1, 0, 1, 0, 1], 1.0), ([1, 0, 1, 1], 0.6667),
])
def test_flake_rate(history, rate):
    assert flake_rate(history) == rate


@pytest.mark.parametrize("history, verdict", [
    ([], "no data"),
    ([0] * 20, "consistently failing"),
    ([1] * 20, "stable"),
    ([1, 0] * 10, "flaky"),
    ([1] * 19 + [0], "new failure"),
    ([1] * 10 + [0] * 10, "mostly stable"),
])
def test_classify_history(history, verdict):
    assert classify_history(history) == verdict
