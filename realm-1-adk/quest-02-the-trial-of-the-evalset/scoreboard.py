"""Race the rune-stone (rules) against the Oracle Unbound (LLM) and write a scorecard.

    python scoreboard.py                 # train + holdout, writes reports/*.md
    python scoreboard.py --split holdout --limit 5

Needs questlib.metrics implemented (this quest's task) and, for the LLM column,
your local model running.
"""

from __future__ import annotations

import argparse
import asyncio
import os
import re
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "quest-01-the-oracle-of-red-builds"))

from failure_classifier.tools import classify_failure  # noqa: E402

from adk_kit.run import run_once  # noqa: E402
from questlib.data import CATEGORIES, Failure, load_failures, load_holdout  # noqa: E402
from questlib.metrics import accuracy, scorecard_markdown  # noqa: E402


def parse_category(answer: str) -> str:
    """Pulls the first allowed category word out of a model answer; 'unknown' if none.

    Small local models add punctuation, markdown or a sentence. Be lenient on
    format, strict on vocabulary.
    """
    words = re.findall(r"[a-z]+", answer.lower())
    for word in words:
        if word in CATEGORIES:
            return word
    return "unknown"


def rules_predict(failures: list[Failure]) -> list[str]:
    return [classify_failure(f.error_message)["category"] for f in failures]


async def agent_predict(agent, failures: list[Failure]) -> tuple[list[str], float]:
    predictions = []
    started = time.perf_counter()
    for f in failures:
        result = await run_once(agent, f"Error message:\n{f.error_message}")
        predictions.append(parse_category(result.final_text))
    return predictions, time.perf_counter() - started


async def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--split", choices=["train", "holdout", "both"], default="both")
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--rules-only", action="store_true")
    args = parser.parse_args()

    splits = {"train": load_failures, "holdout": load_holdout}
    chosen = list(splits) if args.split == "both" else [args.split]
    model_tag = os.environ.get("QUEST_LOCAL_MODEL", "qwen3:8b").replace(":", "-")
    (HERE / "reports").mkdir(exist_ok=True)

    for split in chosen:
        failures = splits[split]()[: args.limit]
        expected = [f.category for f in failures]
        ids = [f.id for f in failures]
        rules = rules_predict(failures)
        (HERE / "reports" / f"rules-{split}.md").write_text(
            scorecard_markdown(f"Rune-stone (rules) on {split}", expected, rules, ids)
        )
        print(f"[{split}] rules accuracy: {accuracy(expected, rules):.0%}")
        if args.rules_only:
            continue
        from oracle_unbound.agent import root_agent

        llm, seconds = await agent_predict(root_agent, failures)
        (HERE / "reports" / f"llm-{model_tag}-{split}.md").write_text(
            scorecard_markdown(f"Oracle Unbound ({model_tag}) on {split}", expected, llm, ids)
            + f"\nWall time: {seconds:.1f}s for {len(failures)} cases\n"
        )
        print(f"[{split}] llm accuracy:   {accuracy(expected, llm):.0%}  ({seconds:.1f}s)")


if __name__ == "__main__":
    sys.path.insert(0, str(HERE))
    asyncio.run(main())
