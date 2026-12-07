"""Loaders for the campaign dataset in shared/data/."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

CATEGORIES: tuple[str, ...] = (
    "assertion",
    "timeout",
    "locator",
    "network",
    "environment",
    "unknown",
)


@dataclass(frozen=True)
class Failure:
    id: str
    test_name: str
    error_message: str
    category: str


def load_failures(path: Path | None = None) -> list[Failure]:
    """Returns the labelled test failures (the ground truth for every eval)."""
    path = path or DATA_DIR / "failures.jsonl"
    rows = []
    with path.open(encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line:
                rows.append(Failure(**json.loads(line)))
    return rows


def load_holdout() -> list[Failure]:
    """Returns the held-out failures. Never tune rules or prompts on these."""
    return load_failures(DATA_DIR / "failures_holdout.jsonl")


def load_known_issues(path: Path | None = None) -> list[dict]:
    """Returns the team's known-issues board (pattern, category, summary, workaround)."""
    path = path or DATA_DIR / "known_issues.json"
    return json.loads(path.read_text(encoding="utf-8"))["issues"]


def junit_path(name: str) -> Path:
    """Path to a sample JUnit XML report in shared/data/junit/."""
    return DATA_DIR / "junit" / name


def load_flake_history(path: Path | None = None) -> dict[str, list[int]]:
    """Returns {test_name: [1 = pass, 0 = fail, ...]} for the last 20 CI runs."""
    path = path or DATA_DIR / "flake_history.json"
    raw = json.loads(path.read_text(encoding="utf-8"))
    return {k: v for k, v in raw.items() if not k.startswith("_")}
