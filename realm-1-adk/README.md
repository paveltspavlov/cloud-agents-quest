# Realm I: The Emerald Kingdom of ADK

> *Where every red build begins.* Google's **Agent Development Kit** (`google-adk` 2.16.0).

```
   [1] Oracle of Red Builds ──► [2] Trial of the Evalset ──► [3] Council of Specialists
                                                                      │
                     [BOSS] Hydra of Flaky Tests ◄── [4] Chronicler's Ledger
```

| # | Quest | You learn | XP |
|---|---|---|---|
| 1 | [The Oracle of Red Builds](quest-01-the-oracle-of-red-builds/) | single `Agent`, function tool, `adk web`, `adk eval`, three test layers | 100 |
| 2 | [The Trial of the Evalset](quest-02-the-trial-of-the-evalset/) | scoring, confusion matrix, train/holdout, rules vs LLM | 120 |
| 3 | [The Council of Specialists](quest-03-the-council-of-specialists/) | `sub_agents`, `transfer_to_agent`, routing evals | 120 |
| 4 | [The Chronicler's Ledger](quest-04-the-chroniclers-ledger/) | session state, `ToolContext`, callbacks, guardrails | 130 |
| B | [BOSS: The Hydra of Flaky Tests](quest-05-boss-the-hydra-of-flaky-tests/) | ADK 2.x graph `Workflow`, `output_schema`, multi-metric eval suite | 300 |

## Setup (once, about 15 minutes)

```bash
# from the repo root
python3 -m venv .venv-adk && source .venv-adk/bin/activate    # Windows: .venv-adk\Scripts\activate
pip install -U pip
pip install -r realm-1-adk/requirements.txt -e .               # -e . installs questlib + adk_kit

# local model (default): Ollama with a tool-capable model that fits 10 GB of VRAM
ollama pull qwen3:8b            # or llama3.1:8b; check `ollama show <tag>` lists "tools"
cp .env.example .env            # then edit; load with `set -a; source .env; set +a`
```

Key variables (see `.env.example`):

| Variable | Default | Meaning |
|---|---|---|
| `QUEST_PROVIDER` | `ollama` | `ollama`, `lmstudio` or `gemini` |
| `QUEST_LOCAL_MODEL` | `qwen3:8b` | Ollama tag or LM Studio model id |
| `OLLAMA_API_BASE` | `http://localhost:11434` | read by LiteLLM |
| `GOOGLE_API_KEY` | none | only for `QUEST_PROVIDER=gemini` (AI Studio free tier) |

## How tests work in this realm

```bash
cd realm-1-adk
pytest                       # offline: tools + wiring with a scripted fake LLM (seconds, no GPU)
RUN_LIVE=1 pytest -m live    # live: your real model (minutes)
```

Quest tasks start **red**. A stub raises `NotImplementedError("Quest task ...")`
or a test asserts behaviour you have not built yet. Making them green is the quest.
Stuck? `SPOILERS.md` has reference solutions behind a warning.

## Cost

Everything in this realm runs locally for free. Gemini is optional: the AI
Studio API key has a free tier with rate limits. The boss's side quest (deploy to
Agent Runtime on Google Cloud) is the only paid step, and it is optional.
