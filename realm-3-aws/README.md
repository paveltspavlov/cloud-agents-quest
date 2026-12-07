# Realm III: The AWS Archipelago

> *Where agents learn to survive in production.* **Strands Agents** (`strands-agents`
> 1.69.0), AWS's open-source agent SDK, plus **strands-agents-evals** and
> **Amazon Bedrock AgentCore** as the cloud runtime.

```
   [1] Strand-Weaver's Apprentice ──► [2] Trial by Experiment ──► [3] Hooks of the Watchtower
                                                                            │
                  [BOSS] Kraken of AgentCore ◄── [4] Graph of Sentinels
```

| # | Quest | You learn | XP |
|---|---|---|---|
| 1 | [The Strand-Weaver's Apprentice](quest-01-the-strand-weavers-apprentice/) | `Agent`, `@tool`, `OllamaModel`, the model-driven loop | 100 |
| 2 | [Trial by Experiment](quest-02-trial-by-experiment/) | `strands_evals`: `Case`, `Experiment`, custom `Evaluator`, LLM judge | 120 |
| 3 | [Hooks of the Watchtower](quest-03-hooks-of-the-watchtower/) | `HookProvider`, `BeforeToolCallEvent`, cancelling tools, budgets | 130 |
| 4 | [The Graph of Sentinels](quest-04-the-graph-of-sentinels/) | `GraphBuilder`, conditional edges, execution limits | 120 |
| B | [BOSS: The Kraken of AgentCore](quest-05-boss-the-kraken-of-agentcore/) | `BedrockAgentCoreApp`, local runtime, deploy, eval over the real interface | 300 |

## Setup

```bash
python3 -m venv .venv-aws && source .venv-aws/bin/activate
pip install -U pip
pip install -r realm-3-aws/requirements.txt -e .
```

Strands talks to Ollama natively (`OllamaModel`). Use the same server and model as before.

| Variable | Default | Meaning |
|---|---|---|
| `QUEST_PROVIDER` | `ollama` | `ollama`, `lmstudio` or `bedrock` |
| `QUEST_LOCAL_MODEL` | `qwen3:8b` | Ollama tag / LM Studio model id |
| `OLLAMA_HOST_URL` | `http://localhost:11434` | Ollama server |
| `AWS_REGION`, `BEDROCK_MODEL_ID` | none | Bedrock only (Boss, cloud) |

Keep this realm in its **own venv**. Strands and google-adk pin
conflicting OpenTelemetry versions.

## Tests

```bash
cd realm-3-aws
pytest                       # offline: ScriptedModel drives the real Strands event loop
RUN_LIVE=1 pytest -m live    # live: your local model
```

`strands_kit.model.MAX_TOKENS` (800) caps every model's output, so a degenerate local model can't hang a live test (it happened during verification).

## Cost

Quests 1–4 and the Boss's local arena are free. Only the Boss's deploy step
(AgentCore Runtime plus Bedrock model calls) costs money. See the Boss README.
