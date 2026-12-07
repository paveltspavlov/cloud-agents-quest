# Quest 1: The Forge of First Light

**Realm II: The Azure Citadel** · Level 6 · **100 XP** · 1–2 sessions of 45 min

## Story hook

The Citadel's smiths forge agents differently: everything is a client, a tool
or a middleware, bolted together in plain Python. Your first commission is the
**JUnit Scribe**. It reads a raw JUnit XML report, the format every CI system
speaks, and summarises it without inventing a single number.

## Objectives

1. Build an Agent Framework `Agent` with one tool, running on your local model through an OpenAI-compatible endpoint.
2. Implement a deterministic XML parsing tool that the model must rely on.
3. Test with the scripted fake chat client (`maf_kit/scripted_client.py`), then live.

## Prerequisites

- Realm setup (see `../README.md`). Realm I done, or at least its Quest 1, for the testing mindset.

## Steps

### 1. Read the forge (10 min)

`junit_scribe/agent.py`: `Agent(client=..., instructions=..., tools=[...])`.
Parameter descriptions come from `Annotated[str, Field(description=...)]`; the
function docstring becomes the tool description. `maf_kit/client.py` shows the
one-client-for-two-servers trick: `OpenAIChatCompletionClient(base_url=".../v1")`.

### 2. Implement `parse_junit_xml` (25 min)

Make `tests/test_tools.py` green. Count from `<testcase>` elements and not
from suite attributes; real CI tools emit wrong totals more often than you'd
expect. Sample reports live in `shared/data/junit/`.

### 3. Wiring and live (10 min)

```bash
cd realm-2-azure
pytest quest-01-the-forge-of-first-light
RUN_LIVE=1 pytest quest-01-the-forge-of-first-light -m live
```

Quick manual run:

```python
import asyncio
from junit_scribe.agent import build_scribe
from questlib.data import junit_path
print(asyncio.run(build_scribe().run(junit_path("nightly-e2e.xml").read_text())).text)
```

(Run it from the quest folder, or put it on `sys.path`.)

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Offline tests green | `pytest quest-01-the-forge-of-first-light` | 60 |
| Live summary quotes the tool's facts | `RUN_LIVE=1 ... -m live` | 40 |

## Field notes (verification run, qwen2.5:3b on CPU)

- On a later live run the model called the tool, then answered `Problems: none` and quoted none of the counts. The live test stays strict: the summary must contain the tool's facts. A 3B model is not a reliable scribe.
- **The Echo:** the model called `parse_junit_xml` **twice** with the same XML and then answered correctly. The live test allows at most 2 calls. Zero calls would mean invented numbers. Try to get it down to one with instructions, and record what worked.

## Loot

- **Hammer of Clients:** the chat client is swappable: OpenAI-compatible local, Foundry, or a scripted fake.
- **Annotated Runes:** `Annotated` plus `Field(description=...)` for tool parameter docs.
- **Scripted Familiar, Citadel edition:** a fake `BaseChatClient` with the function-invocation layer, so tools really run in tests.

## Side quests

- **+20 XP, Native Ollama:** `pip install agent-framework-ollama` (beta) and swap in `agent_framework.ollama.OllamaChatClient(model=...)`. Same tests, any differences? Record them.
- **+20 XP, Streaming:** `async for update in agent.run(msg, stream=True): print(update.text, end="")`. When would streaming hurt your evals?
