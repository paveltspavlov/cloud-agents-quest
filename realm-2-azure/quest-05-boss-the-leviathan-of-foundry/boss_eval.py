"""BOSS EVAL: the Leviathan of Foundry. Same Guild workflow, two arenas.

    python boss_eval.py --provider ollama            # local arena (free)
    python boss_eval.py --provider foundry           # cloud arena (costs money, see README)
    python boss_eval.py --compare reports/scorecard-ollama.json reports/scorecard-foundry.json

Writes reports/scorecard-<provider>.json and .md. The Leviathan falls when one
arena clears every threshold AND you have published the local-vs-cloud comparison.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from boss_checks import grade_guild_report  # noqa: E402
from bug_guild.pipeline import build_guild, run_guild  # noqa: E402  (path set by boss_checks)
from issue_seer.agent import lookup_known_issue  # noqa: E402  (path set by bug_guild.pipeline)

from questlib.data import load_failures  # noqa: E402

THRESHOLDS = {"structure_ok": 0.90, "names_test": 0.95, "has_evidence": 0.80, "cites_issue": 0.90}
# The arena: every training failure that matches a known issue, plus as many that don't.
CASE_IDS = ["F02", "F05", "F08", "F04", "F24", "F01", "F03", "F11", "F16", "F20"]


async def fight(provider: str, limit: int | None = None) -> dict:
    os.environ["QUEST_PROVIDER"] = provider
    cases = [f for f in load_failures() if f.id in CASE_IDS][:limit]
    rows = []
    for f in cases:
        workflow = build_guild()
        started = time.perf_counter()
        report, _ = await run_guild(workflow, f"{f.test_name} failed: {f.error_message}")
        seconds = time.perf_counter() - started
        issue = lookup_known_issue(f.error_message).get("id")
        rows.append({"id": f.id, "seconds": round(seconds, 1), "grades": grade_guild_report(report, f, issue)})
    rates = {k: sum(r["grades"][k] for r in rows) / len(rows) for k in THRESHOLDS}
    return {"provider": provider, "model": os.environ.get("FOUNDRY_MODEL") if provider == "foundry"
            else os.environ.get("QUEST_LOCAL_MODEL", "qwen3:8b"),
            "rates": rates, "mean_seconds": round(sum(r["seconds"] for r in rows) / len(rows), 1), "rows": rows}


def render(card: dict) -> str:
    slain = all(card["rates"][k] >= t for k, t in THRESHOLDS.items())
    lines = [f"# Leviathan scorecard: {card['provider']} ({card['model']})", "",
             f"**Status: {'SLAIN' if slain else 'STILL STANDING'}** · mean {card['mean_seconds']}s per report", "",
             "| Check | Rate | Threshold |", "|---|---|---|"]
    lines += [f"| {k} | {card['rates'][k]:.0%} | {t:.0%} |" for k, t in THRESHOLDS.items()]
    lines += ["", "| Case | Failed checks | Seconds |", "|---|---|---|"]
    lines += [f"| {r['id']} | {', '.join(k for k, v in r['grades'].items() if not v) or '-'} | {r['seconds']} |"
              for r in card["rows"]]
    return "\n".join(lines) + "\n"


def compare(a: dict, b: dict) -> str:
    """Markdown table: each metric for both arenas and who wins it."""
    lines = [f"# {a['provider']} ({a['model']}) vs {b['provider']} ({b['model']})", "",
             f"| Metric | {a['provider']} | {b['provider']} | Winner |", "|---|---|---|---|"]
    for k in THRESHOLDS:
        x, y = a["rates"][k], b["rates"][k]
        lines.append(f"| {k} | {x:.0%} | {y:.0%} | {a['provider'] if x > y else b['provider'] if y > x else 'tie'} |")
    x, y = a["mean_seconds"], b["mean_seconds"]
    lines.append(f"| seconds per report (lower wins) | {x} | {y} | {a['provider'] if x < y else b['provider'] if y < x else 'tie'} |")
    lines += ["", "Add one paragraph: was the cloud worth its cost for this task? That paragraph is the portfolio piece."]
    return "\n".join(lines) + "\n"


async def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--provider", choices=["ollama", "lmstudio", "foundry"])
    parser.add_argument("--limit", type=int)
    parser.add_argument("--compare", nargs=2, metavar=("A_JSON", "B_JSON"))
    args = parser.parse_args()
    out = HERE / "reports"
    out.mkdir(exist_ok=True)
    if args.compare:
        a, b = (json.loads(Path(p).read_text()) for p in args.compare)
        (out / "comparison.md").write_text(compare(a, b))
        print((out / "comparison.md").read_text())
        return 0
    if not args.provider:
        parser.error("--provider or --compare is required")
    card = await fight(args.provider, args.limit)
    (out / f"scorecard-{args.provider}.json").write_text(json.dumps(card, indent=2))
    (out / f"scorecard-{args.provider}.md").write_text(render(card))
    print(render(card))
    return 0 if all(card["rates"][k] >= t for k, t in THRESHOLDS.items()) else 1


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
