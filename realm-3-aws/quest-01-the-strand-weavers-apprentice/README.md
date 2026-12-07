# Quest 1: The Strand-Weaver's Apprentice

**Realm III: The AWS Archipelago** · Level 11 · **100 XP** · 1–2 sessions of 45 min

## Story hook

The islanders weave agents from three strands: a model, a prompt, and tools.
They let the model drive the loop. Your apprenticeship starts with the **Flake
Oracle**: ask it about any test and it reads that test's run history and judges
it stable, flaky or broken. It does the maths in Python, never in its head.

## Objectives

1. Build a Strands `Agent` with `OllamaModel` and one `@tool`.
2. Implement flakiness maths, the loot this whole realm reuses.
3. Read the agent's message history to see the tool loop happen.

## Steps

### 1. Implement the maths (20 min)

`flake_oracle/flakiness.py`: `flake_rate()` (flips per transition) and
`classify_history()` (rules applied in order). The table in
`tests/test_flakiness.py` is your spec.

### 2. Read the weave (10 min)

`flake_oracle/agent.py`: the `@tool` docstring is the tool spec, and
`callback_handler=None` silences the default console streamer. `@tool`
functions stay plain callables, so `flake_stats("test_x")` works in tests and evals.

### 3. Run it (15 min)

```bash
cd realm-3-aws
pytest quest-01-the-strand-weavers-apprentice
RUN_LIVE=1 pytest quest-01-the-strand-weavers-apprentice -m live
```

```python
from flake_oracle.agent import build_oracle
agent = build_oracle()
print(agent("Is test_login_page_loads flaky?"))
for m in agent.messages: print(m["role"], [list(c) for c in m["content"]])
```

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Maths + wiring green | `pytest quest-01-the-strand-weavers-apprentice` | 60 |
| Live verdicts correct | `RUN_LIVE=1 ... -m live` | 40 |

## Loot

- **Loom of Strands:** `Agent(model, tools, system_prompt)`, `@tool`, `agent.messages`.
- **Flake Lens:** `flake_rate` and `classify_history`, reused in Quests 4 and 5.
- **Scripted Familiar, island edition:** `strands_kit.scripted_model.ScriptedModel`.

## Side quests

- **+20 XP, LM Studio:** `pip install 'strands-agents[openai]'` and run with `QUEST_PROVIDER=lmstudio`. Same verdicts?
- **+20 XP, Structured output:** have the agent return a Pydantic `FlakeVerdict` via `agent.structured_output(FlakeVerdict, prompt)` and compare its reliability with parsing text.
