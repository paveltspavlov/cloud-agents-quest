# Quest 2: The Trial of the Evalset

**Realm I: The Emerald Kingdom of ADK** · Level 2 · **120 XP** · 2 sessions of 45 min

## Story hook

The court wants to know whether the Oracle needs its rune-stone at all. A
travelling sage, the **Oracle Unbound**, claims it can read failures with no
rules, from the model alone. The Queen orders a trial: same failures, both
contenders, one scorecard. And because judges can be bribed, half the cases are
sealed in a **holdout** vault that nobody tunes against.

## Objectives

1. Build the scorer you will reuse in all three realms (`shared/questlib/metrics.py`).
2. Race rules against an LLM on a training split and a held-out split.
3. Learn why a 100% score on your own training data means nothing.
4. Start your `BESTIARY.md`: documented misclassifications with a hypothesis for each.

## Prerequisites

- Quest 1 completed (its `classify_failure` is the rules contender).

## Steps

### 1. Forge the scorer (20 min)

Implement `accuracy`, `confusion_matrix` and `per_class_recall` in
`shared/questlib/metrics.py` until this is green:

```bash
cd realm-1-adk
pytest quest-02-the-trial-of-the-evalset/tests/test_metrics.py
```

Edge cases are the point. A model that answers `flaky` (not a category) must
count as `unknown` instead of crashing the scorer.

### 2. Meet the Oracle Unbound (5 min)

Read `oracle_unbound/agent.py`. No tools: the instruction carries category
definitions. `scoreboard.py` has `parse_category()`, which is lenient on format
(`**Timeout**.`) but strict on vocabulary.

### 3. Run the trial (20 min)

```bash
cd quest-02-the-trial-of-the-evalset
python scoreboard.py --rules-only     # instant, no model
python scoreboard.py                  # rules vs your local LLM, train and holdout
```

Open `reports/`. You get one Markdown scorecard per contender and split.

What the campaign author saw while building this (the reference solution's
rules against a tiny `qwen2.5:3b` on CPU):

| Contender | Train (24) | Holdout (12) |
|---|---|---|
| Rune-stone (rules) | 100% | 58% |
| Oracle Unbound (3B LLM) | 96% | 92% |

The rules were overfitted to the cases they were written against, and the gap
shows it. Your numbers will differ. Beat them, or explain why you could not.

### 4. Fill the Bestiary (15 min)

For at least 3 misses (rules or LLM), write in `BESTIARY.md`:

```markdown
## H03 "Navigation failed because page crashed!"
- expected: unknown · rules: unknown · llm: timeout
- hypothesis: "Navigation" + "failed" pattern-matches page.goto timeouts in training data
- fix idea: add a crash definition to the instruction; add 2 crash cases to the holdout
```

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Metrics tests green | `pytest quest-02-the-trial-of-the-evalset` | 50 |
| Live holdout floor (LLM >= 50%) | `RUN_LIVE=1 pytest quest-02-the-trial-of-the-evalset -m live` | 30 |
| 4 scorecards in `reports/` plus 3 Bestiary entries | `python scoreboard.py` | 40 |

## Loot

- **Scales of Judgement:** accuracy, confusion matrix, per-class recall, and why `None` differs from `0.0`.
- **Seal of the Holdout:** train/holdout split for prompts and rules, not only for ML models.
- **Lens of Leniency:** parse model output leniently on format and strictly on vocabulary.
- **Scripted Familiar (again):** `test_scoreboard.py` tests the batch loop with a fake LLM, so plumbing bugs never cost GPU time.

## Side quests

- **+30 XP, The Hybrid Oracle:** give the Oracle Unbound the rules tool as a hint ("you may disagree"). Does holdout accuracy beat both contenders? Record it.
- **+25 XP, Consistency Check:** run the LLM on the holdout 3 times. Count cases whose answer changes. A model that flips is a flaky test; treat it like one.
- **+20 XP, Response metrics:** add a `final_response_match_v2` or `rubric_based_final_response_quality_v1` criterion to Quest 1's `test_config.json` (see adk.dev/evaluate). These need a judge model; note what it costs or which local model you used.
