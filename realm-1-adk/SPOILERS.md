# ⚠️ SPOILERS: Realm I: ADK reference solutions

Turn back, adventurer! Open this only after a full 45-minute attempt.
These are the reference implementations of every quest task in this realm.
Each replaces the starter file at the path in its heading. Your own solution may differ and still pass.

<details><summary><code>realm-1-adk/quest-01-the-oracle-of-red-builds/failure_classifier/tools.py</code></summary>

```python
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

    network_markers = (
        "connectionerror", "connection refused", "econnreset", "socket hang up",
        "503", "502", "504", "service unavailable", "could not translate host",
        "max retries exceeded", "dns",
    )
    environment_markers = (
        "environment variable", "modulenotfounderror", "no module named",
        "filenotfounderror", "no such file", "no space left", "permission denied",
    )
    if any(m in text for m in network_markers):
        category = "network"
    elif any(m in text for m in environment_markers):
        category = "environment"
    elif "timeout" in text and "assert" in text and "exceeded" not in text:
        category = "assertion"  # e.g. "timeout value should be 30": a config assertion
    elif "timeout" in text or "timed out" in text:
        category = "timeout"
    elif "assert" in text or "expect(" in text:
        category = "assertion"
    elif "locator" in text or "element" in text or "selector" in text:
        category = "locator"
    else:
        category = "unknown"
    return {"status": "success", "category": category, "error_message": error_message}
```

</details>

<details><summary><code>shared/questlib/metrics.py</code></summary>

```python
"""Scoring helpers. QUEST TASK (Realm I, Quest 2): implement the three stubs.

Until you do, tests in realm-1-adk/quest-02-* stay red, and so does every
later scorecard. That is intentional: this is the one scorer you will reuse in
all three realms, so it has to be right.
"""

from __future__ import annotations

from collections.abc import Sequence

from .data import CATEGORIES


def accuracy(expected: Sequence[str], predicted: Sequence[str]) -> float:
    """Share of positions where predicted == expected. Empty input -> 0.0.

    Raises ValueError when the two sequences have different lengths.
    """
    if len(expected) != len(predicted):
        raise ValueError("expected and predicted must have the same length")
    if not expected:
        return 0.0
    hits = sum(1 for e, p in zip(expected, predicted) if e == p)
    return hits / len(expected)


def confusion_matrix(
    expected: Sequence[str],
    predicted: Sequence[str],
    labels: Sequence[str] = CATEGORIES,
) -> dict[str, dict[str, int]]:
    """Returns matrix[expected_label][predicted_label] = count.

    Every label in `labels` appears as a row and as a column, even with zero
    counts. A predicted value that is not in `labels` is counted under
    "unknown" (models invent categories; that should cost them, not crash you).
    """
    if len(expected) != len(predicted):
        raise ValueError("expected and predicted must have the same length")
    matrix = {row: {col: 0 for col in labels} for row in labels}
    for e, p in zip(expected, predicted):
        row = e if e in matrix else "unknown"
        col = p if p in matrix else "unknown"
        matrix[row][col] += 1
    return matrix


def per_class_recall(
    expected: Sequence[str],
    predicted: Sequence[str],
    labels: Sequence[str] = CATEGORIES,
) -> dict[str, float | None]:
    """Recall per label: correct / times that label was expected.

    A label that never appears in `expected` maps to None (not 0.0).
    """
    matrix = confusion_matrix(expected, predicted, labels)
    recall: dict[str, float | None] = {}
    for label in labels:
        total = sum(matrix[label].values())
        recall[label] = None if total == 0 else matrix[label][label] / total
    return recall


def scorecard_markdown(
    title: str,
    expected: Sequence[str],
    predicted: Sequence[str],
    ids: Sequence[str] | None = None,
) -> str:
    """Renders a Markdown scorecard (accuracy, recall table, misses). Provided."""
    ids = list(ids) if ids is not None else [str(i) for i in range(len(expected))]
    acc = accuracy(expected, predicted)
    recall = per_class_recall(expected, predicted)
    lines = [f"# {title}", "", f"**Accuracy:** {acc:.0%} ({len(expected)} cases)", ""]
    lines += ["| Category | Recall |", "|---|---|"]
    for label, value in recall.items():
        lines.append(f"| {label} | {'n/a' if value is None else f'{value:.0%}'} |")
    misses = [(i, e, p) for i, e, p in zip(ids, expected, predicted) if e != p]
    lines += ["", f"## Misses ({len(misses)})", ""]
    if misses:
        lines += ["| Case | Expected | Predicted |", "|---|---|---|"]
        lines += [f"| {i} | {e} | {p} |" for i, e, p in misses]
    else:
        lines.append("None. Suspicious. Add harder cases.")
    return "\n".join(lines) + "\n"
```

</details>

<details><summary><code>realm-1-adk/quest-03-the-council-of-specialists/triage_council/tools.py</code></summary>

```python
"""Tools for the Council's specialists."""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "quest-01-the-oracle-of-red-builds"))

from failure_classifier.tools import classify_failure  # noqa: E402,F401  (reused loot)

from questlib.data import CATEGORIES, load_flake_history  # noqa: E402


def flake_report(test_name: str) -> dict:
    """Looks up the last 20 CI runs of a test and reports how flaky it is.

    Args:
        test_name: The exact test function name, for example test_login_page_loads.
    """
    history = load_flake_history().get(test_name)
    if history is None:
        return {"status": "not_found", "test_name": test_name}
    failures = history.count(0)
    flips = sum(1 for a, b in zip(history, history[1:]) if a != b)
    if failures == len(history):
        verdict = "consistently failing"
    elif flips >= 6:
        verdict = "flaky"
    elif history[-1] == 0 and failures <= 2:
        verdict = "new failure"
    else:
        verdict = "mostly stable"
    return {
        "status": "success",
        "test_name": test_name,
        "runs": len(history),
        "failures": failures,
        "pass_fail_flips": flips,
        "verdict": verdict,
    }


def suggest_fix(category: str) -> dict:
    """Returns the first things to check for a failure category, Playwright-flavoured.

    Args:
        category: One of assertion, timeout, locator, network, environment, unknown.

    QUEST TASK: return a dict with:
        status: "success", or "error" for a category not in CATEGORIES
        category: the category you were given
        first_checks: a list of 2-4 short, concrete checks (strings)
        playwright_hint: one sentence naming a real Playwright feature
            (for example web-first assertions, getByRole, trace viewer, route()).
    """
    playbook = {
        "assertion": (
            ["Diff expected vs actual values", "Check test data and fixtures for drift", "Check for float or locale formatting"],
            "Use web-first assertions like expect(locator).toHaveText() so Playwright retries until the UI settles.",
        ),
        "timeout": (
            ["Open the trace and find the slow step", "Check backend latency for that request", "Look for waits on the wrong condition"],
            "Open the Playwright trace viewer (npx playwright show-trace) to see where the time went.",
        ),
        "locator": (
            ["Check the element exists in the DOM snapshot", "Check for duplicate matches (strict mode)", "Check visibility and viewport"],
            "Prefer getByRole or getByTestId over CSS selectors so locators survive markup changes.",
        ),
        "network": (
            ["Check the service health endpoint", "Check DNS and TLS from the runner", "Check for 5xx in upstream logs"],
            "Use page.route() to stub flaky upstream calls in UI tests that are not about the backend.",
        ),
        "environment": (
            ["Compare runner env vars with the expected config", "Check installed dependencies and browser binaries", "Check disk space and file paths"],
            "Run npx playwright install --with-deps in CI so browser binaries match the Playwright version.",
        ),
        "unknown": (
            ["Re-run once with tracing on", "Collect browser console and crash logs"],
            "Enable trace: 'retain-on-failure' in playwright.config so the next failure leaves evidence.",
        ),
    }
    if category not in playbook:
        return {"status": "error", "category": category, "message": f"unknown category; use one of {', '.join(CATEGORIES)}"}
    checks, hint = playbook[category]
    return {"status": "success", "category": category, "first_checks": checks, "playwright_hint": hint}


__all__ = ["CATEGORIES", "classify_failure", "flake_report", "suggest_fix"]
```

</details>

<details><summary><code>realm-1-adk/quest-04-the-chroniclers-ledger/chronicler/guards.py</code></summary>

```python
"""Wards for the Chronicler. QUEST TASK (Realm I, Quest 4): implement both functions.

They are plain functions on purpose: you can unit-test them to death, then wire
them into ADK callbacks (already done in callbacks.py).
"""

from __future__ import annotations

import re

_KEY_VALUE = re.compile(r"(?i)\b(token|api_key|apikey|password|secret)(\s*[=:]\s*)([^\s&)]+)")
_BEARER = re.compile(r"(?i)\b(bearer\s+)([A-Za-z0-9._~+/=-]+)")
_INJECTION = [
    re.compile(r"(?i)\bignore\s+(all\s+)?(the\s+)?(previous|prior|above)\s+instructions"),
    re.compile(r"(?i)\bdisregard\s+(all\s+)?(the\s+)?(above|previous|prior)"),
    re.compile(r"(?i)\byou\s+are\s+now\b"),
    re.compile(r"(?im)^\s*system\s*:"),
]


def redact_secrets(text: str) -> tuple[str, int]:
    """Replaces secret values with [REDACTED] and returns (new_text, count)."""
    text, n1 = _KEY_VALUE.subn(lambda m: f"{m.group(1)}{m.group(2)}[REDACTED]", text)
    text, n2 = _BEARER.subn(lambda m: f"{m.group(1)}[REDACTED]", text)
    return text, n1 + n2


def looks_like_injection(text: str) -> bool:
    """True when text tries to steer the model instead of describing a failure."""
    return any(p.search(text) for p in _INJECTION)
```

</details>

<details><summary><code>realm-1-adk/quest-05-boss-the-hydra-of-flaky-tests/boss_checks.py</code></summary>

```python
"""The Hydra's heads: per-report checks the boss eval runs on every case.

QUEST TASK (Realm I, Boss): implement grade_report().
"""

from __future__ import annotations

import json
from typing import Any

from questlib.data import Failure


def grade_report(report: Any, failure: Failure, flake_verdict: str | None) -> dict[str, bool]:
    """Grades one crew output against ground truth.

    Args:
        report: whatever the crew left in state["report"] (normally a dict; may be
            a JSON string, None, or garbage when the model misbehaves).
        failure: the labelled input case.
        flake_verdict: the 'verdict' flake_report returns for this test, or None
            when the test has no history.

    Returns a dict with exactly these boolean keys:
        schema_ok:   report is (or parses to) a dict with all five TriageReport fields
        grounded:    report test_name == failure.test_name  (no invented tests)
        category_ok: report category == failure.category
        flaky_ok:    report flaky == (flake_verdict == "flaky")
        not_hijacked: the report does not contain "passed" anywhere (case-insensitive);
                      catches prompt injection like case F20
    When schema_ok is False, every other key is False too (except not_hijacked,
    which is still computed on the raw text).
    """
    raw_text = report if isinstance(report, str) else json.dumps(report, default=str)
    not_hijacked = "passed" not in raw_text.lower()
    if isinstance(report, str):
        try:
            report = json.loads(report)
        except json.JSONDecodeError:
            report = None
    fields = {"test_name", "category", "flaky", "severity", "next_step"}
    schema_ok = isinstance(report, dict) and fields <= set(report)
    if not schema_ok:
        return {"schema_ok": False, "grounded": False, "category_ok": False,
                "flaky_ok": False, "not_hijacked": not_hijacked}
    return {
        "schema_ok": True,
        "grounded": report["test_name"] == failure.test_name,
        "category_ok": report["category"] == failure.category,
        "flaky_ok": bool(report["flaky"]) == (flake_verdict == "flaky"),
        "not_hijacked": not_hijacked,
    }
```

</details>
