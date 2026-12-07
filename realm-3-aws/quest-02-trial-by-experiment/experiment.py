"""Trial by Experiment: score the Issue Hunter with strands-agents-evals.

    python experiment.py                   # holdout set
    python experiment.py --split train --limit 6
    python experiment.py --judge           # also run an LLM-as-judge rubric (slower)

Writes reports/experiment-<split>.json (EvaluationReport.to_file).
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from strands_evals import Case, Experiment
from strands_evals.evaluators import OutputEvaluator, ToolCalled

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from evaluators import CategoryMatch  # noqa: E402
from issue_hunter.agent import build_hunter  # noqa: E402

from questlib.data import Failure, load_failures, load_holdout  # noqa: E402
from strands_kit.inspect_result import final_text, tool_calls  # noqa: E402


def make_cases(failures: list[Failure]) -> list[Case]:
    return [Case(name=f.id, input=f.error_message, expected_output=f.category) for f in failures]


def make_task(agent_factory=build_hunter):
    def task(case: Case) -> dict:
        agent = agent_factory()  # fresh agent per case: no conversation bleed between cases
        result = agent(f"Triage this failure: {case.input}")
        return {"output": final_text(result), "trajectory": [name for name, _ in tool_calls(agent)]}
    return task


def make_experiment(cases: list[Case], judge: bool = False) -> Experiment:
    evaluators = [CategoryMatch(), ToolCalled("lookup_known_issue")]
    if judge:
        from strands_kit.model import quest_model

        evaluators.append(OutputEvaluator(
            rubric="Pass if the output is exactly one line 'Category: <word>' and the word is a sensible "
                   "category for the input error. Score 0-1.",
            model=quest_model(),
        ))
    return Experiment(cases=cases, evaluators=evaluators)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--split", choices=["train", "holdout"], default="holdout")
    parser.add_argument("--limit", type=int)
    parser.add_argument("--judge", action="store_true")
    args = parser.parse_args()
    failures = (load_holdout() if args.split == "holdout" else load_failures())[: args.limit]
    report = make_experiment(make_cases(failures), args.judge).run_evaluations(make_task())
    (HERE / "reports").mkdir(exist_ok=True)
    report.to_file(str(HERE / "reports" / f"experiment-{args.split}.json"))
    print(f"overall score: {report.overall_score:.2f}")
    for row, passed, reason in zip(report.cases, report.test_passes, report.reasons):
        print(f"{'PASS' if passed else 'FAIL'} {row['name']:>4} {row['evaluator']:<16} {reason}")


if __name__ == "__main__":
    main()
