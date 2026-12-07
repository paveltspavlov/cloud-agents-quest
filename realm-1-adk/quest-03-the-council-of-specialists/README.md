# Quest 3: The Council of Specialists

**Realm I: The Emerald Kingdom of ADK** · Level 3 · **120 XP** · 2 sessions of 45 min

## Story hook

One Oracle cannot do everything. The Queen convenes a **Council**: a classifier,
a fix advisor who knows Playwright lore, and a flake historian who keeps CI run
records. A coordinator sits at the head of the table. It answers nothing itself;
its only job is to send each question to the right specialist.

## Objectives

1. Build a coordinator `Agent` with `sub_agents` and see ADK's `transfer_to_agent` in the trace.
2. Learn that routing is decided by each sub-agent's `description`.
3. Write the fix advisor's tool (`suggest_fix`).
4. Eval the routing: right specialist, right tool, per question type.

## Prerequisites

- Quest 1 (its tool is reused by the classifier).

## Steps

### 1. Read the Council (10 min)

`triage_council/agent.py` has a `build_council(model=None)` factory. Factories
let tests inject a fake model into every agent in the tree. Note the three
`description` strings: the coordinator's model sees them when it decides where
to transfer. A vague description means misrouted questions.

### 2. Write `suggest_fix` (20 min)

In `triage_council/tools.py`, return 2–4 concrete first checks per category and
one Playwright hint naming a real feature (web-first assertions, `getByRole`,
trace viewer, `page.route()`, `npx playwright install --with-deps`). Make
`tests/test_tools.py` green.

### 3. Watch a transfer (10 min)

```bash
cd quest-03-the-council-of-specialists
adk web --port 8000
```

Ask the three question types (see `tests/test_live.py`). In the trace, find the
`transfer_to_agent` call, then the specialist's own tool call.

### 4. Eval the routing (15 min)

```bash
cd realm-1-adk
pytest quest-03-the-council-of-specialists                  # offline, includes a scripted handoff
RUN_LIVE=1 pytest quest-03-the-council-of-specialists -m live
```

`test_council_wiring.py` shows how to test a handoff offline: the scripted
model emits `transfer_to_agent(agent_name="flake_historian")`, and the test
asserts the specialist ran and called its tool.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Offline tests green | `pytest quest-03-the-council-of-specialists` | 50 |
| Live routing eval 3/3 | `RUN_LIVE=1 pytest quest-03-the-council-of-specialists -m live` | 50 |
| One misroute recorded in `BESTIARY.md` (create one by blurring a description, then fix it) | — | 20 |

## Loot

- **Banner of Delegation:** `sub_agents` plus automatic `transfer_to_agent`.
- **Rune of Description:** sub-agent descriptions are routing prompts.
- **Factory Sigil:** `build_*()` factories make agent trees testable.
- **Playwright Lore:** a fix playbook you can reuse in real triage.

## Side quests

- **+30 XP, Agents as Tools:** build a second coordinator that wraps each specialist in `AgentTool(agent=...)` (from `google.adk.tools`) instead of `sub_agents`. Compare: who writes the final answer? Which is easier to eval? Write 5 lines in `BESTIARY.md`.
- **+20 XP, Mode Switch:** ADK 2.x adds `mode` to `LlmAgent` (`chat`, `task`, `single_turn`). Set the classifier to `single_turn` and observe how control returns to the coordinator.
