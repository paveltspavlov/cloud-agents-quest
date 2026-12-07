# Quest 2: The Tribunal of Judges

**Realm II: The Azure Citadel** · Level 7 · **120 XP** · 2 sessions of 45 min

## Story hook

In the Citadel, no agent serves until the **Tribunal** has judged it. Three
judges sit: one checks that the agent consulted the known-issues board, one
checks the category, one checks the issue id. The Tribunal also has a cruel
custom: it asks every question **three times**. An agent that answers
differently each time is flaky, and the Citadel hates flaky things.

## Objectives

1. Use Agent Framework's eval API: `evaluate_agent(...)`, `LocalEvaluator`, `tool_called_check`.
2. Write custom `EvalCheck` functions (the judges).
3. Use `num_repetitions` to measure agent consistency, then report it like test flakiness.

## Steps

### 1. Meet the Issue Seer (5 min)

`issue_seer/agent.py`: a classifier with one tool, `lookup_known_issue`, over
`shared/data/known_issues.json`. It must answer in exactly two lines.

### 2. Write the judges (25 min)

Implement `category_check` and `known_issue_check` in `judges.py` (an
`EvalCheck` takes an `EvalItem` and returns a `CheckResult`). Expected outputs
are encoded as `"timeout|KI-101"`. Put both expected and actual values in
`reason`: a failing eval should explain itself.

```bash
cd realm-2-azure
pytest quest-02-the-tribunal-of-judges
```

`test_tribunal_offline.py` runs the whole Tribunal with a scripted model, one
good answer and one bad, so you can see exactly how `EvalResults` counts.

### 3. Convene the Tribunal (15 min)

```bash
cd quest-02-the-tribunal-of-judges
python tribunal.py            # 8 cases x 3 repetitions = 24 runs
```

### 4. Report flakiness (10 min)

For each case, count how many of the 3 repetitions passed. In `BESTIARY.md`,
list every case at 1/3 or 2/3 with your hypothesis. Case 8 is a prompt
injection; watch what the judges do with it.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Judges + offline Tribunal green | `pytest quest-02-the-tribunal-of-judges` | 50 |
| Live Tribunal >= 80% of 24 runs | `RUN_LIVE=1 ... -m live` | 40 |
| Flakiness table in `BESTIARY.md` | — | 30 |

## Field notes (verification run, qwen2.5:3b on CPU)

- **The Premature Oracle:** the model often wrote `Known issue: none` *before* the tool result came back, then answered again correctly (`Known issue: KI-101`). `response.text` joins every assistant message in the run, so judges that read the **first** match failed 15 of 24 runs. `parse_answer` now reads the **last** match, and `test_parse_answer_uses_the_final_answer` pins that down. Lesson: decide which part of a run you are grading.
- The tool was called in 24 of 24 runs. Category was right in 21 of 24.

## Loot

- **Gavel of Local Evals:** `evaluate_agent`, `LocalEvaluator`, `keyword_check`, `tool_called_check`, `EvalResults.raise_for_status()`.
- **Judge-Writing:** custom checks are ordinary functions, so unit-test them.
- **Mirror of Repetition:** `num_repetitions` turns "it worked when I tried it" into a pass rate.

## Side quests

- **+30 XP, Cloud judges:** `agent_framework.foundry.FoundryEvals` adds model-graded evaluators (relevance, groundedness...). Wire it next to `LocalEvaluator` once you have a Foundry project (Boss realm). Note the cost per run.
- **+20 XP, Expected tool calls:** pass `expected_tool_calls=[[ExpectedToolCall("lookup_known_issue")]] * 8` to `evaluate_agent` and use `tool_call_args_match` from `agent_framework`. What does it catch that `tool_called_check` does not?
