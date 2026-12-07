# BOSS: The Leviathan of Foundry

**Realm II: The Azure Citadel** · Level 10 · **300 XP** · 3 sessions of 45 min

## Story hook

Beneath the Citadel sleeps the Leviathan, a cloud the size of a sea. Its
priests swear that cloud models are better than anything you can run on your
own hardware. Prove it or disprove it. Take your Guild workflow into **two
arenas**, your local GPU and **Microsoft Foundry**, grade every bug report
with the same scales, and publish the comparison.

## Objectives

1. Implement `grade_guild_report()` (`boss_checks.py`).
2. Clear every threshold in at least one arena.
3. Run the same eval in the cloud through `FoundryChatClient`, and only the client changes.
4. Publish `reports/comparison.md` with a cost/benefit paragraph.

## Arena 1: local (free)

```bash
cd realm-2-azure/quest-05-boss-the-leviathan-of-foundry
python boss_eval.py --provider ollama --limit 3     # smoke
python boss_eval.py --provider ollama               # 10 cases -> reports/scorecard-ollama.{md,json}
```

## Arena 2: Microsoft Foundry (paid)

One-time setup (portal steps change often, so follow the current Microsoft Learn quickstart, "Set up Microsoft Foundry resources"):

1. An Azure subscription. New accounts get a time-limited free credit; check the current terms.
2. Create a **Foundry project** and deploy one chat model **with tool-calling support**. Pick the cheapest small or "mini" tier your region offers.
3. `az login`, then:

```bash
export FOUNDRY_PROJECT_ENDPOINT="https://<resource>.services.ai.azure.com/api/projects/<project>"
export FOUNDRY_MODEL="<your deployment name>"
python boss_eval.py --provider foundry
python boss_eval.py --compare reports/scorecard-ollama.json reports/scorecard-foundry.json
```

**Cost estimate:** 10 cases × 3 agents × roughly 1.5–3k tokens is about
50–100k tokens per full run. At small-model prices that is cents, but check your
model's price page and set a **budget alert** on the subscription first.
**Cleanup:** delete the resource group when you are done. Deployments and some
platform tools can bill while idle.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| `grade_guild_report` tests green | `pytest quest-05-boss-the-leviathan-of-foundry` | 60 |
| One arena SLAIN | `python boss_eval.py --provider ...` exits 0 | 120 |
| Cloud arena run plus `comparison.md` with a cost/benefit paragraph | `--compare` | 90 |
| Resource group deleted (screenshot in Bestiary) | — | 30 |

No Azure subscription, or no wish to pay? Clear the local arena, write the
comparison against your Realm I boss scorecard instead, and take 200 of the 300 XP.

## Loot

- **Leviathan's Scale:** one eval, many providers, because only the client changes.
- **Ledger of Coin:** tokens, latency and quality on one table.
- **Title unlocked:** *Citadel Arbiter*.

## Side quests

- **+50 XP, Hosted agent:** host the Guild in Foundry Agent Service as a hosted agent (Microsoft Learn: "Foundry Hosted Agents" for Agent Framework, using `ResponsesHostServer` and `azd`). These APIs are new. Verify against the current docs, and record what changed.
- **+30 XP, Cloud judges:** add `FoundryEvals` to Quest 2's Tribunal and compare model-graded scores with your deterministic judges.
