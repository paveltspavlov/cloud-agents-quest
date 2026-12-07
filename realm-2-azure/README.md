# Realm II: The Azure Citadel

> *Where agents are forged with discipline.* **Microsoft Agent Framework** (Python
> `agent-framework-core` 1.26.0), the successor that merges Semantic Kernel and
> AutoGen, with **Microsoft Foundry** as the cloud arena.

```
   [1] Forge of First Light ──► [2] Tribunal of Judges ──► [3] Wards of the Middleware
                                                                     │
               [BOSS] Leviathan of Foundry ◄── [4] Guild Hall Workflow
```

| # | Quest | You learn | XP |
|---|---|---|---|
| 1 | [The Forge of First Light](quest-01-the-forge-of-first-light/) | `Agent`, function tools, OpenAI-compatible local models | 100 |
| 2 | [The Tribunal of Judges](quest-02-the-tribunal-of-judges/) | `evaluate_agent`, `LocalEvaluator`, custom checks, repetitions = agent flakiness | 120 |
| 3 | [Wards of the Middleware](quest-03-wards-of-the-middleware/) | function and agent middleware, policy enforcement, `AgentSession` | 130 |
| 4 | [The Guild Hall Workflow](quest-04-the-guild-hall-workflow/) | orchestrations: `SequentialBuilder` workflows | 120 |
| B | [BOSS: The Leviathan of Foundry](quest-05-boss-the-leviathan-of-foundry/) | `FoundryChatClient`, local vs cloud scorecards | 300 |

## A word on names (checked December 2026)

- **Microsoft Agent Framework** is the SDK, and it replaces Semantic Kernel's agent APIs and AutoGen. Semantic Kernel (`semantic-kernel` 1.47) still exists, but new agent work goes to Agent Framework.
- **Microsoft Foundry** (earlier "Azure AI Foundry") is the platform. **Foundry Agent Service** hosts agents. The Python client is `agent_framework.foundry.FoundryChatClient`, configured with `FOUNDRY_PROJECT_ENDPOINT` and `FOUNDRY_MODEL`.
- Agent Framework's eval helpers (`evaluate_agent`, `LocalEvaluator`) are marked **experimental**. Expect warnings and the occasional API change.

## Setup

```bash
python3 -m venv .venv-azure && source .venv-azure/bin/activate
pip install -U pip
pip install -r realm-2-azure/requirements.txt -e .
```

Local model: the same Ollama server as Realm I. This realm talks to it through
Ollama's OpenAI-compatible `/v1` endpoint, so LM Studio works the same way
(`QUEST_PROVIDER=lmstudio`, `LMSTUDIO_BASE_URL=http://localhost:1234/v1`).

| Variable | Default | Meaning |
|---|---|---|
| `QUEST_PROVIDER` | `ollama` | `ollama`, `lmstudio` or `foundry` |
| `QUEST_LOCAL_MODEL` | `qwen3:8b` | model name on your local server |
| `OLLAMA_HOST_URL` | `http://localhost:11434` | the realm adds `/v1` |
| `FOUNDRY_PROJECT_ENDPOINT`, `FOUNDRY_MODEL` | none | Boss only (cloud) |

Agent Framework does **not** load `.env` by itself. Export the variables
(`set -a; source .env; set +a`) or call `load_dotenv()`.

## Tests

```bash
cd realm-2-azure
pytest                       # offline: scripted fake chat client drives the real Agent loop
RUN_LIVE=1 pytest -m live    # live: your local model
```

Every agent passes `maf_kit.client.QUEST_OPTIONS` (`max_tokens=800`, `temperature=0`). The cap is there because a small local model once generated 6,000+ repeated tokens on a single call and hung a live test for half an hour.

## Cost

Quests 1–4 are free and local. The Boss's cloud arena needs an Azure
subscription and a model deployment in a Foundry project, billed per token. See
the Boss README for the cost estimate and cleanup steps.
