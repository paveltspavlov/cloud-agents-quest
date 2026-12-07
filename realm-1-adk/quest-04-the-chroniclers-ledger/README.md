# Quest 4: The Chronicler's Ledger

**Realm I: The Emerald Kingdom of ADK** · Level 4 · **130 XP** · 2–3 sessions of 45 min

## Story hook

The Council forgets everything between sentences, and twice this week a log
line tried to give it orders. The Chronicler keeps a **ledger** of every triage
decision in session state. Wards guard the ledger: secrets are scrubbed before
any tool sees them, and messages that try to steer the model never reach it.

## Objectives

1. Read and write session state from tools (`tool_context.state`) and inject it into instructions (`{triage_count?}`).
2. Use the three callback hooks: `before_model_callback`, `before_tool_callback`, `after_tool_callback`.
3. Implement two pure guard functions and prove offline that the callbacks fire.

## Prerequisites

- Quests 1–3.

## Steps

### 1. Read the ledger code (10 min)

- `chronicler/agent.py`: `record_triage` takes a `tool_context: ToolContext` parameter. ADK fills it in and hides it from the model's tool schema.
- The instruction contains `{triage_count?}`. ADK replaces it with session state, and `?` means "empty if missing".
- `chronicler/callbacks.py`: the signatures ADK 2.16 calls (keyword arguments), and what returning a value versus `None` means.

### 2. Implement the wards (25 min)

`chronicler/guards.py`: `redact_secrets()` and `looks_like_injection()`. Make
`tests/test_guards.py` green. The negative tests matter: "system clock skew"
is not an attack. A guard that blocks real errors is a guard people disable.

### 3. Prove the wiring (10 min)

```bash
cd realm-1-adk
pytest quest-04-the-chroniclers-ledger
```

`test_callbacks_wiring.py` asserts that the injected message never reached the
model (`fake.requests == []`), that the ledger holds `[REDACTED]`, and that the
state value appears in the system instruction.

### 4. Live (10 min)

```bash
RUN_LIVE=1 pytest quest-04-the-chroniclers-ledger -m live
adk web --port 8000      # from the quest folder; watch the State tab while you triage 3 failures
```

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Guard tests green | `pytest quest-04-the-chroniclers-ledger/tests/test_guards.py` | 50 |
| Wiring tests green | `pytest quest-04-the-chroniclers-ledger` | 40 |
| Live test green; screenshot of the State tab in your Bestiary | `RUN_LIVE=1 ... -m live` | 40 |

## Loot

- **Ledger of State:** `tool_context.state`, `{key?}` templating, `output_key`.
- **Three Wards:** model, tool-before and tool-after callbacks, and short-circuit semantics.
- **Pure-Function Doctrine:** keep guard logic framework-free so you can test it without ADK.

## Side quests

- **+30 XP, Long Memory:** `InMemoryRunner` already wires an `InMemoryMemoryService`. Add the `load_memory` tool (`google.adk.tools.load_memory`) and, after a session, call `runner.memory_service.add_session_to_memory(session)`. In a new session, ask "what did we triage last time?". Document what is remembered and what is not.
- **+20 XP, State scopes:** state keys prefixed `user:` persist across a user's sessions and `app:` across all users (with a persistent session service). Try `user:triage_total` with `adk web --session_service_uri sqlite:///ledger.db` and record what survives a restart.
- **+20 XP, Red-team the wards:** find an injection your regexes miss (unicode look-alikes, "1gnore"). Add it as a test, then decide whether to fix it or document it as an accepted risk.
