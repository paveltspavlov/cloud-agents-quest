# Quest 4: The Guild Hall Workflow

**Realm II: The Azure Citadel** · Level 9 · **120 XP** · 2 sessions of 45 min

## Story hook

Bug reports in the Citadel are written by a **guild**: a triager gathers
facts, a writer drafts, a reviewer corrects. No one may skip a station. You
build the guild as an Agent Framework **workflow**, and you write the inspector
who rejects any report missing a section.

## Objectives

1. Compose agents with `SequentialBuilder(participants=[...]).build()` and run the workflow.
2. Understand what each participant sees (the whole conversation so far).
3. Write a deterministic validator for LLM output (`missing_sections`).

## Steps

### 1. Write the inspector (20 min)

`bug_guild/report_rules.py`: implement `missing_sections()`. It is strict on
purpose. Anything that files tickets in Jira will be just as strict.

### 2. Read the guild (10 min)

`bug_guild/pipeline.py`: three agents, one `SequentialBuilder`, and
`run_guild()` returns `(report, problems)`. `workflow.run()` returns a
`WorkflowRunResult`, and `.get_outputs()` holds the final agent response.

### 3. Run it (15 min)

```bash
cd realm-2-azure
pytest quest-04-the-guild-hall-workflow
RUN_LIVE=1 pytest quest-04-the-guild-hall-workflow -m live
```

The offline test asserts the handoffs: the writer saw the triager's facts,
and the reviewer saw the writer's draft.

### 4. Measure the reviewer (10 min)

Run the guild 5 times with and 5 times without the reviewer (edit
`participants`). Does the reviewer reduce `missing_sections` problems, or does
it only add latency? Record the numbers.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Offline tests green | `pytest quest-04-the-guild-hall-workflow` | 50 |
| Live report passes the inspector | `RUN_LIVE=1 ... -m live` | 40 |
| Reviewer A/B numbers in `BESTIARY.md` | — | 30 |

## Field notes (verification run, qwen2.5:3b on CPU)

- **The Trailing Assistant:** without `ensure_trailing_user_turn=True` on `SequentialBuilder`, the live guild and the Leviathan both died with `400 Cannot have 2 or more assistant messages at the end of the list`. With the flag, the workflow runs. The 3B model then wrote bullet lists instead of `##` headings, so `missing_sections` rejected every section. A larger model, or a tighter reviewer prompt, is the next lever.

## Loot

- **Guild Charter:** `SequentialBuilder`, workflows, `get_outputs()`. The builder is constructed with `ensure_trailing_user_turn=True`: without it, Ollama's OpenAI endpoint returns `400 Cannot have 2 or more assistant messages at the end of the list` when the writer would receive the triager's assistant message.
- **Inspector's Stamp:** deterministic validation of generated documents.
- **A/B Lens:** prove that an extra agent pays for itself.

## Side quests

- **+30 XP, Handoff Hall:** rebuild the guild with `HandoffBuilder` (agents decide who goes next). Compare reliability with the fixed sequence.
- **+20 XP, Concurrent critics:** use `ConcurrentBuilder` to run two reviewers in parallel (style and facts) and merge them.
