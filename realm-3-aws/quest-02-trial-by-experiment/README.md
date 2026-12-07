# Quest 2: Trial by Experiment

**Realm III: The AWS Archipelago** · Level 12 · **120 XP** · 2 sessions of 45 min

## Story hook

The islanders don't hold tribunals; they run **experiments**. Each case is a
failure with a known answer. Each evaluator is an instrument. Your **Issue
Hunter** classifies failures and checks the known-issues board, and an
Experiment measures it on data it has never seen: the holdout set.

## Objectives

1. Use `strands_evals`: `Case`, `Experiment(cases, evaluators).run_evaluations(task)`.
2. Write a custom deterministic `Evaluator` (`CategoryMatch`).
3. Add an LLM-as-judge (`OutputEvaluator` with a rubric) and compare it with your deterministic evaluator.

## Steps

### 1. Build the instrument (20 min)

Implement `CategoryMatch.evaluate()` in `evaluators.py`. The docstring gives
the exact `EvaluationOutput` contract. `label` makes failure clustering easy later.

### 2. Run the experiment (15 min)

```bash
cd realm-3-aws
pytest quest-02-trial-by-experiment
cd quest-02-trial-by-experiment
python experiment.py --split holdout          # 12 unseen cases -> reports/experiment-holdout.json
```

The task returns `{"output": ..., "trajectory": [tool names]}`, and the
built-in `ToolCalled("lookup_known_issue")` evaluator reads the trajectory.

### 3. Judge the judges (10 min)

```bash
python experiment.py --split holdout --judge
```

Find every case where `OutputEvaluator` and `CategoryMatch` disagree. Which
one was right? Write it up in `BESTIARY.md`. A small local model is a weak
judge, and measuring that is the point.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Evaluator + offline experiment green | `pytest quest-02-trial-by-experiment` | 50 |
| Live holdout experiment >= floor | `RUN_LIVE=1 ... -m live` | 40 |
| Judge disagreement analysis | `BESTIARY.md` | 30 |

## Field notes (verification run, qwen2.5:3b on CPU)

- **The Skipper returns:** with a polite prompt ("first call lookup_known_issue"), the model called the tool in only **3 of 12** holdout cases, and still got 11 of 12 categories right. The category metric alone would have hidden that. A firmer prompt ("you do NOT know the known issues yourself... never answer before you have the tool result") raised tool use to **9 of 12**, with 12 of 12 categories. The live floor for tool use is 75%. Getting it to 12 of 12 (better prompt, or `qwen3:8b`) is worth +20 XP.
- Moral: a passing output metric does not show that the agent did the work. Always pair it with a trajectory metric.

## Loot

- **Experimenter's Kit:** `Case`, `Experiment`, `EvaluationReport` (`overall_score`, `to_file`).
- **Custom Instrument:** `Evaluator.evaluate()` returns `EvaluationOutput(score, test_pass, reason, label)`.
- **Judge Skepticism:** LLM-as-judge agreement measured against ground truth.

## Side quests

- **+30 XP, Trajectory:** `strands_evals.evaluators.TrajectoryEvaluator` (LLM-graded) against the trajectory you already record. Do the deterministic and LLM grades agree?
- **+20 XP, Generated cases:** strands-agents-evals ships experiment generators that write new cases from a description. Generate 10 extra failures, label them by hand, and see how many generated "expected" answers were wrong.
