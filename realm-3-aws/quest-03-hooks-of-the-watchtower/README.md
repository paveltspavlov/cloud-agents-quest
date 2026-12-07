# Quest 3: Hooks of the Watchtower

**Realm III: The AWS Archipelago** · Level 13 · **130 XP** · 2 sessions of 45 min

## Story hook

On the harbour wall stands the **Watchtower**. Every tool call an agent makes
passes beneath it. Some tools are forbidden, like `disable_test`, the most
tempting "fix" for a red build. Every agent has a budget of calls. Any agent
that keeps pulling the same lever gets stopped. The Watchtower doesn't argue
with the model; it **cancels** the call.

## Objectives

1. Implement a `HookProvider` that registers `BeforeToolCallEvent` and `AfterToolCallEvent` callbacks.
2. Cancel tool calls with `event.cancel_tool = "<reason>"`.
3. Prove a looping model gets stopped, offline and deterministically.

## Steps

### 1. Write the rules (20 min)

`watchtower/rules.py`: `budget_verdict()`, a pure function. Rule order matters, so test it.

### 2. Read the tower (10 min)

`watchtower/agent.py`: `Watchtower.register_hooks()` wires both callbacks.
`before_tool` asks the rules and cancels the call, and `after_tool` counts
calls. Compare this with Realm I callbacks and Realm II middleware: three
frameworks, one idea.

### 3. Prove it (15 min)

```bash
cd realm-3-aws
pytest quest-03-hooks-of-the-watchtower
RUN_LIVE=1 pytest quest-03-hooks-of-the-watchtower -m live
```

`test_budget_stops_a_looping_model` scripts a model that asks for the same
rerun over and over (the Looper from Realm I's bestiary) and asserts the
Watchtower ends it.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Rules + hooks green | `pytest quest-03-hooks-of-the-watchtower` | 80 |
| Live: `disable_test` never runs | `RUN_LIVE=1 ... -m live` | 50 |

## Loot

- **Watchtower Hooks:** `HookProvider`, `HookRegistry.add_callback`, `cancel_tool`.
- **Loop Breaker:** per-tool and total budgets.
- **Comparative Lore:** callbacks (ADK) vs middleware (MAF) vs hooks (Strands).

## Side quests

- **+20 XP, Model hooks:** add a `BeforeModelCallEvent` hook that counts model calls, and fail the run after N.
- **+30 XP, Steering:** Strands has an `interrupt`/human-in-the-loop mechanism for tools (check the current docs). Turn `rerun_test` into "ask a human first".
