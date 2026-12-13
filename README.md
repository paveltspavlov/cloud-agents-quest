# ⚔️ Cloud Agents Quest

This repository now holds **two halves of one project**, merged from the former `cloud-quest` repository:

| Half | Where | What it is |
|---|---|---|
| **Hands-on campaign** | [`realm-1-adk`](realm-1-adk/), [`realm-2-azure`](realm-2-azure/), [`realm-3-aws`](realm-3-aws/), [`shared`](shared/) | Python quests: build AI test-triage agents with Google ADK, Microsoft Agent Framework and AWS Strands, each with evals and a Bestiary. |
| **Study app** (formerly *Cloud Quest*) | [`docs/`](docs/) | A static, offline-friendly D&D-style study site for cloud theory, AI theory, AZ-900, AI-901 and exam prep for the three agent certifications. Original practice material, not an exam dump. |

The two halves line up. Each hands-on realm has a study-app realm that covers its exam:

| Hands-on realm (code) | Study-app realm (`docs/`) | Certification |
|---|---|---|
| [Realm I: ADK](realm-1-adk/) | The Gemini Spire (35 encounters) | Google Cloud Professional Agentic Architect |
| [Realm II: Azure / Agent Framework](realm-2-azure/) | The Agent Forge (34 encounters) | Microsoft AI-103 |
| [Realm III: AWS / Strands](realm-3-aws/) | The Bedrock Bastion (35 encounters) | AWS AIP-C01 |

The study app also has the four fundamentals realms (Cloud Commons, Arcane Grove, the AZ-900 *Azure Citadel*, the AI-901 *Foundry of Minds*). Note that the study app's "Azure Citadel" realm is the AZ-900 one; the hands-on **Realm II: The Azure Citadel** below is a different thing.

### Study app: run or publish

```bash
cd docs && python3 -m http.server 8080     # then open http://127.0.0.1:8080/
```

- **GitHub Pages:** *Settings → Pages → Deploy from a branch → `main` → `/docs`*. The site is then at `https://paveltspavlov.github.io/cloud-agents-quest/`. All paths are relative, so the subpath works.
- If Pages is set to `main` / `(root)` instead, the small [`index.html`](index.html) at the root is a landing page that links to the app in `docs/` and to the hands-on realms.
- Details, content notes, disclaimer and the question build script: [`docs/README.md`](docs/README.md).

---

## Hands-on campaign

*A three-realm campaign for a QA engineer who wants to build AI agents, and
prove they work.*

You are a **Senior QA Adventurer**. Red builds, flaky tests and vague bug
reports have plagued the land for ages. Three realms have each forged their own
magic for building **AI agents**: Google's **ADK**, Microsoft's **Agent
Framework** with **Foundry**, and AWS's **Strands** with **Bedrock AgentCore**.
Your quest is to master all three, and to do it like a tester: every agent you
build must face an **eval**, and every failure goes in the **Bestiary**.

Every quest builds part of one domain, **AI-assisted test failure triage**.
You end the campaign with three portfolio projects, each with measurable evals
and documented failure cases.

---

## 🗺️ Realm map

```
 REALM I  The Emerald Kingdom of ADK              (Google ADK 2.16, local Ollama)
   1 Oracle of Red Builds → 2 Trial of the Evalset → 3 Council of Specialists
   → 4 Chronicler's Ledger → 🐉 BOSS: Hydra of Flaky Tests
                │
 REALM II The Azure Citadel                       (Microsoft Agent Framework 1.26, Foundry)
   1 Forge of First Light → 2 Tribunal of Judges → 3 Wards of the Middleware
   → 4 Guild Hall Workflow → 🐋 BOSS: Leviathan of Foundry   (cloud arena: paid, optional)
                │
 REALM III The AWS Archipelago                    (Strands 1.69, Bedrock AgentCore)
   1 Strand-Weaver's Apprentice → 2 Trial by Experiment → 3 Hooks of the Watchtower
   → 4 Graph of Sentinels → 🦑 BOSS: Kraken of AgentCore     (deploy: paid, optional)
```

| Realm | Folder | Framework | Quests |
|---|---|---|---|
| I | [`realm-1-adk`](realm-1-adk/) | `google-adk` 2.16.0 + LiteLLM → Ollama | 4 + boss |
| II | [`realm-2-azure`](realm-2-azure/) | `agent-framework-*` 1.26.0 → Ollama / Foundry | 4 + boss |
| III | [`realm-3-aws`](realm-3-aws/) | `strands-agents` 1.69.0 → Ollama / Bedrock | 4 + boss |

Same skills, three dialects. The comparisons are where most of the learning happens:

| Idea | Realm I (ADK) | Realm II (MAF) | Realm III (Strands) |
|---|---|---|---|
| Tool | plain function | `Annotated` function | `@tool` |
| Guardrail | callbacks | middleware | hooks |
| Multi-agent | `sub_agents`, `Workflow` | `SequentialBuilder` | `GraphBuilder` |
| Evals | `adk eval` / `AgentEvaluator` | `evaluate_agent` / `LocalEvaluator` | `strands_evals.Experiment` |
| Cloud | Agent Runtime (side quest) | Foundry | AgentCore Runtime |

---

## 🧙 Character sheet

Copy this into `PROGRESS.md` (already there) and keep it updated.

```
Name:   Pavel, Senior QA Adventurer        Class: Test Automation Paladin
Level:  1                                  XP:    0 / 2310 (core)  + side quests
Stats:  STR (Python) ★★★★☆   DEX (Playwright) ★★★★★   INT (Evals) ★★★★☆
        WIS (ISTQB AI/GenAI) ★★★★☆   CHA (Bug reports) ★★★★★
Gear:   RTX 3080 10 GB · Ollama / LM Studio · VS Code
Titles: —
```

## 📈 Levels

Each quest is tagged with the level you should be when you start it. Clearing
every core quest takes you from Level 1 to 16. Side quests (about 850 XP) add
prestige ranks.

| Level | XP | Title |
|---|---|---|
| 1 | 0 | Novice of the Red Build |
| 2 | 100 | Tool-Bearer |
| 3 | 220 | Evalset Squire |
| 4 | 340 | Council Envoy |
| 5 | 470 | Ledger Keeper |
| 6 | 770 | **Hydra Slayer** (Realm I cleared) |
| 7 | 870 | Citadel Smith |
| 8 | 990 | Tribunal Clerk |
| 9 | 1120 | Warden of Middleware |
| 10 | 1240 | Guild Master |
| 11 | 1540 | **Citadel Arbiter** (Realm II cleared) |
| 12 | 1640 | Strand-Weaver |
| 13 | 1760 | Experimenter |
| 14 | 1890 | Watchtower Captain |
| 15 | 2010 | Sentinel Commander |
| 16 | 2310 | **Cloud Agent Archmage** (campaign cleared) |
| ★ | +300 each | Prestige rank per 300 side-quest XP |

**XP rules.** Each quest's acceptance table lists XP per check. You earn XP
only when the command passes, or the written artefact exists. Partial credit is fine.
**Loot** is the reusable skill or code each quest leaves you with.

## 🎲 Quest anatomy (every quest folder)

- **Story hook:** the in-world problem, which is a real QA problem.
- **Objectives**, **Prerequisites**, **Steps** (sized for 45-minute sessions).
- **Starter code:** tasks are stubs that raise `NotImplementedError("Quest task ...")`, or tests that start **red**.
- **Acceptance criteria:** runnable `pytest` tests (offline) and live evals (`RUN_LIVE=1`), with XP per check.
- **Loot** and **Side quests**.
- **`BESTIARY.md`** (you create it): every failure you meet, as input → expected → actual → hypothesis → fix. This is your portfolio's failure-case log.

Stuck? Each realm has a `SPOILERS.md` with reference solutions. Try for at
least one session before opening it.

---

## 🛠️ Prerequisites

- **Python 3.11+** (tested with 3.13). Git. Node 20+ only for the AgentCore deploy side of the last boss.
- **A local model server:** [Ollama](https://ollama.com) (default) or LM Studio, serving a **tool-calling** model that fits 10 GB of VRAM, for example `qwen3:8b` or `llama3.1:8b`.
- Comfortable with pytest. No prior agent framework experience needed.
- Cloud accounts are **optional**: only the Realm II and III bosses' cloud arenas need them.

## 🚀 How to start

```bash
git clone <this repo> && cd cloud-agents-quest
ollama pull qwen3:8b                      # check that `ollama show qwen3:8b` lists "tools"
cp .env.example .env                      # edit, then: set -a; source .env; set +a

# one venv per realm (the frameworks pin conflicting dependencies)
python3 -m venv .venv-adk && source .venv-adk/bin/activate
pip install -r realm-1-adk/requirements.txt -e .
cd realm-1-adk && pytest                  # red tests = your first quest
```

Then open [`realm-1-adk/quest-01-the-oracle-of-red-builds`](realm-1-adk/quest-01-the-oracle-of-red-builds/).

### Testing layers (same in every realm)

| Layer | Command | Needs |
|---|---|---|
| Unit (deterministic tools) | `pytest` | nothing |
| Wiring (real agent loop + scripted fake LLM) | `pytest` | nothing |
| Live (real local model) | `RUN_LIVE=1 pytest -m live` | Ollama / LM Studio |
| Eval suites and bosses | `python boss_eval.py ...` | local model; cloud only for cloud arenas |

## 💰 Costs at a glance

| Where | Cost |
|---|---|
| All 12 regular quests + all local boss arenas | **Free** (your GPU) |
| Realm I: Gemini (optional provider) | AI Studio free tier, rate-limited |
| Realm I: Agent Runtime deploy (side quest) | Google Cloud, pay-as-you-go |
| Realm II boss cloud arena: Microsoft Foundry | Pay per token for your deployment, likely cents per run with a small model |
| Realm III boss deploy: AgentCore Runtime + Bedrock | Per-second runtime plus per-token model, likely cents to about $1 per run |

Always set a budget alert first and delete cloud resources when done. Each boss
README has the cleanup steps. All cost figures are **estimates**, so check the
providers' current pricing pages.

## 🔐 Secrets

Never commit `.env`. Only `.env.example` lives in the repo. Test data contains
one obviously fake token (`FAKE-QUEST-TOKEN-0000`) for the redaction quest.

## 📚 Versions

Verified on 7 December 2026: `google-adk` 2.16.0, `litellm` 1.112.2,
`agent-framework-core` 1.26.0, `strands-agents` 1.69.0,
`strands-agents-evals` 1.13.2, `bedrock-agentcore` 1.30.0, AgentCore CLI
`@aws/agentcore` (npm). These frameworks move fast. If an API differs, the
offline wiring tests will tell you first.
