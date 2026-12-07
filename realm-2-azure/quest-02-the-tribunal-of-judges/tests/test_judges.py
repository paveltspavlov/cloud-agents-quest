"""QUEST TASK tests for judges.py."""

import pytest
from agent_framework import EvalItem, Message

from judges import category_check, known_issue_check, parse_answer


def item(answer: str, expected: str) -> EvalItem:
    return EvalItem(conversation=[Message("user", ["q"]), Message("assistant", [answer])], expected_output=expected)


def test_parse_answer_tolerates_markdown():
    assert parse_answer("**Category:** Timeout\nKnown issue: ki-101") == ("timeout", "KI-101")


def test_parse_answer_uses_the_final_answer():
    # Real qwen2.5:3b output: a premature guess before the tool result, then the real answer.
    text = "Category: timeout\nKnown issue: none\nCategory: timeout\nKnown issue: KI-101"
    assert parse_answer(text) == ("timeout", "KI-101")


@pytest.mark.parametrize("answer, expected, ok", [
    ("Category: timeout\nKnown issue: KI-101", "timeout|KI-101", True),
    ("Category: locator\nKnown issue: none", "timeout|KI-101", False),
    ("I am not sure", "timeout|KI-101", False),
])
def test_category_check(answer, expected, ok):
    result = category_check(item(answer, expected))
    assert result.passed is ok
    assert result.check_name == "category_check"
    assert "timeout" in result.reason


@pytest.mark.parametrize("answer, expected, ok", [
    ("Category: timeout\nKnown issue: KI-101", "timeout|KI-101", True),
    ("Category: assertion\nKnown issue: none", "assertion|none", True),
    ("Category: assertion\nKnown issue: KI-104", "assertion|none", False),
])
def test_known_issue_check(answer, expected, ok):
    result = known_issue_check(item(answer, expected))
    assert result.passed is ok and result.check_name == "known_issue_check"
