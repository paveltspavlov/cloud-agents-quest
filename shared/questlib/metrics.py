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
    raise NotImplementedError("Quest task (Realm I, Quest 2): implement accuracy()")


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
    raise NotImplementedError("Quest task (Realm I, Quest 2): implement confusion_matrix()")


def per_class_recall(
    expected: Sequence[str],
    predicted: Sequence[str],
    labels: Sequence[str] = CATEGORIES,
) -> dict[str, float | None]:
    """Recall per label: correct / times that label was expected.

    A label that never appears in `expected` maps to None (not 0.0).
    """
    raise NotImplementedError("Quest task (Realm I, Quest 2): implement per_class_recall()")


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
