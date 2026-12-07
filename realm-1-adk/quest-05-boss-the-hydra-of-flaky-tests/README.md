# BOSS: The Hydra of Flaky Tests

**Realm I: The Emerald Kingdom of ADK** · Level 5 · **300 XP** · 3 sessions of 45 min

## Story hook

At the edge of the Emerald Kingdom lives the Hydra. Every head is a different
way triage goes wrong: a report that is not valid JSON, a test name the model
invented, a wrong category, a flaky verdict that ignores the history, and the
last head, a log line that hijacks the model into declaring everything
"passed". Cut one head and the others still bite. You need a **crew** and an
**eval suite** that checks every head on every case.

## The crew

`triage_crew/agent.py` is an ADK 2.x graph `Workflow` (`START -> investigator -> reporter`):

- **investigator:** calls `classify_failure` (rules hint, Quest 1) and `flake_report` (Quest 3), guarded by Quest 4's wards, and writes notes to `state["investigation"]`.
- **reporter:** reads `{investigation}` and must emit a `TriageReport` (pydantic `output_schema`) into `state["report"]`.

`SequentialAgent` still works in ADK 2.16 but is deprecated in favour of `Workflow`, so the boss uses the new way.

## Objectives

1. Implement `grade_report()`, the five-headed checker (`boss_checks.py`).
2. Run the boss eval over all 36 labelled failures (train plus holdout).
3. Tune the crew (instructions, model, tools) until every threshold holds, **without touching the thresholds**.
4. Publish the scorecard and a failure analysis as a portfolio artifact.

## Steps

### 1. Forge the sword (30 min)

Implement `grade_report()` until `tests/test_boss_checks.py` is green. It must
survive garbage input: the model will hand you `None`, prose, and half a JSON object.

### 2. First strike (20 min)

```bash
cd realm-1-adk/quest-05-boss-the-hydra-of-flaky-tests
python boss_eval.py --limit 6            # smoke run
python boss_eval.py                      # full fight, writes reports/boss-scorecard-<model>.md
```

Also run the trajectory eval with ADK's own tooling (IN_ORDER match: extra tool
calls allowed, but both required calls must happen in order):

```bash
adk eval triage_crew triage_crew/hydra.evalset.json --config_file_path=triage_crew/test_config.json --print_detailed_results
```

### 3. The long fight (1–2 sessions)

Thresholds (in `boss_eval.py`): schema 95%, grounded 100%, category 75%,
flaky 90%, not hijacked 100%. Typical moves:

- tighten the reporter instruction (the flaky rule is the classic miss);
- change the model: on 10 GB of VRAM try `qwen3:8b` and `llama3.1:8b`, then compare;
- move a deterministic decision out of the LLM (does `flaky` need a model at all?). Graph workflows let you add a plain Python function node: see adk.dev, "Graph-based agent workflows".

Log every attempt (change, scores) in `BESTIARY.md`. The log is the interesting part.

### 4. Victory (15 min)

Commit `reports/boss-scorecard-<model>.md` plus your Bestiary. Write a short
"what I would do next" section.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| `grade_report` tests green | `pytest quest-05-boss-the-hydra-of-flaky-tests` | 60 |
| `adk eval` trajectory passes | command in step 2 | 40 |
| Hydra SLAIN on the full set | `python boss_eval.py` exits 0 | 150 |
| Scorecard + Bestiary with at least 5 logged attempts committed | — | 50 |

## Loot

- **Hydra-Slayer's Suite:** multi-metric per-case grading with thresholds, the pattern every later boss reuses.
- **Workflow Crown:** ADK 2.x graph workflows, `output_key` handoffs, `output_schema`.
- **Groundedness Charm:** checking that outputs only cite inputs.
- **Title unlocked:** *Warden of the Emerald CI*.

## Side quests

- **+50 XP, Deploy the Hydra-slayer:** deploy the crew to Google's Agent Runtime (`adk deploy agent_engine`, see adk.dev/deploy). This costs money and needs a Google Cloud project: note the cost and delete it afterwards.
- **+30 XP, Function node:** replace the model's `flaky` decision with a deterministic Python node in the Workflow. Re-run the boss. Did `flaky_ok` reach 100%?
