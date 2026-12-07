"""QUEST TASK tests: implement shared/questlib/metrics.py until these pass."""

import pytest

from questlib.metrics import accuracy, confusion_matrix, per_class_recall, scorecard_markdown


def test_accuracy_basic():
    assert accuracy(["a", "b", "c", "d"], ["a", "b", "x", "d"]) == 0.75


def test_accuracy_empty_is_zero():
    assert accuracy([], []) == 0.0


def test_accuracy_length_mismatch_raises():
    with pytest.raises(ValueError):
        accuracy(["a"], ["a", "b"])


def test_confusion_matrix_counts_and_shape():
    m = confusion_matrix(["timeout", "timeout", "locator"], ["timeout", "locator", "locator"])
    assert m["timeout"]["timeout"] == 1
    assert m["timeout"]["locator"] == 1
    assert m["locator"]["locator"] == 1
    assert set(m) == set(m["assertion"]) == {"assertion", "timeout", "locator", "network", "environment", "unknown"}
    assert sum(sum(row.values()) for row in m.values()) == 3


def test_confusion_matrix_invented_label_counts_as_unknown():
    m = confusion_matrix(["timeout"], ["flaky"])
    assert m["timeout"]["unknown"] == 1


def test_per_class_recall_none_for_absent_labels():
    r = per_class_recall(["timeout", "timeout", "network"], ["timeout", "unknown", "network"])
    assert r["timeout"] == 0.5
    assert r["network"] == 1.0
    assert r["assertion"] is None


def test_scorecard_renders_misses():
    md = scorecard_markdown("t", ["timeout", "network"], ["timeout", "unknown"], ["F1", "F2"])
    assert "**Accuracy:** 50%" in md
    assert "| F2 | network | unknown |" in md
