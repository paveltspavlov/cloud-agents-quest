"""Layer 1: the deterministic tool. No model, no key, runs in milliseconds."""

import pytest

from failure_classifier.tools import classify_failure
from questlib.data import load_failures


@pytest.mark.parametrize(
    "message, expected",
    [
        ("TimeoutError: page.goto timed out after 30000ms", "timeout"),
        ("AssertionError: expected 200 == 500", "assertion"),
        ("Error: locator('button.submit') element not found", "locator"),
        ("Exception: something went wrong", "unknown"),
    ],
)
def test_original_runes(message, expected):
    result = classify_failure(message)
    assert result["status"] == "success"
    assert result["category"] == expected
    assert result["error_message"] == message


# --- QUEST TASK: these go green once you teach the stone two new runes ---


@pytest.mark.parametrize(
    "message",
    [
        "requests.exceptions.ConnectionError: Max retries exceeded (Connection refused)",
        "WebSocket error: ECONNRESET socket hang up",
        "AssertionError: Expected status 200, got 503 Service Unavailable",
    ],
)
def test_network_rune(message):
    assert classify_failure(message)["category"] == "network"


@pytest.mark.parametrize(
    "message",
    [
        "KeyError: 'S3_BUCKET' environment variable is not set",
        "ModuleNotFoundError: No module named 'pandas'",
        "OSError: [Errno 28] No space left on device",
    ],
)
def test_environment_rune(message):
    assert classify_failure(message)["category"] == "environment"


def test_rule_baseline_on_training_set():
    """At least 20 of 24 labelled failures. Write down the misses in BESTIARY.md."""
    failures = load_failures()
    hits = sum(classify_failure(f.error_message)["category"] == f.category for f in failures)
    assert hits >= 20, f"rule baseline hit {hits}/24"


def test_evalset_is_valid_adk_schema():
    """Catches a broken evalset before you burn GPU minutes on `adk eval`."""
    from pathlib import Path

    from google.adk.evaluation.eval_set import EvalSet

    path = Path(__file__).parents[1] / "failure_classifier" / "failure_classifier.evalset.json"
    eval_set = EvalSet.model_validate_json(path.read_text())
    assert len(eval_set.eval_cases) >= 3
