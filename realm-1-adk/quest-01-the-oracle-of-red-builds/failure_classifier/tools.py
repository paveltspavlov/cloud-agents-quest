"""The Oracle's rune-stone: a deterministic, rule-based failure classifier.

QUEST TASK: the stone only knows four runes (timeout, assertion, locator,
unknown). Teach it `network` and `environment` so the tests in
tests/test_tools.py go green. Keep it rule-based: the point of this quest is a
cheap, testable baseline you will later race against the LLM.
"""

from __future__ import annotations


def classify_failure(error_message: str) -> dict:
    """Classifies a test failure from its error message.

    Args:
        error_message: The raw assertion or exception message from a failing test,
            passed unchanged.

    Returns:
        A dict with status, category (one of assertion, timeout, locator, network,
        environment, unknown) and the original error_message.
    """
    text = error_message.lower()

    # QUEST TASK: add `network` and `environment` checks here. Think about order:
    # "AssertionError: Expected status 200, got 503" is a network failure wearing
    # an assertion's armour.

    if "timeout" in text or "timed out" in text:
        category = "timeout"
    elif "assert" in text or "expect(" in text:
        category = "assertion"
    elif "locator" in text or "element" in text or "selector" in text:
        category = "locator"
    else:
        category = "unknown"
    return {"status": "success", "category": category, "error_message": error_message}
