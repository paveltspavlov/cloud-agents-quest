# BOSS: The Kraken of AgentCore

**Realm III: The AWS Archipelago** · Level 15 · **300 XP** · 3–4 sessions of 45 min

## Story hook

Every agent so far has lived on your machine. The **Kraken** lives in the deep
water of production: an HTTP contract, cold starts, sessions, real latency.
Wrap your triage agent as an **AgentCore Runtime** app, beat the Kraken locally
over the real interface, then (if you dare spend a few coins) deploy it and
beat it again in AWS.

## Objectives

1. Understand `BedrockAgentCoreApp`: one `@app.entrypoint` serving `POST /invocations` and `GET /ping` on port 8080.
2. Implement `grade_runtime_response()` (`boss_checks.py`). Grounding means the agent's flaky and known-issue claims match the deterministic tools.
3. Clear the thresholds over HTTP locally, which is mandatory and free.
4. Optional, paid: deploy with the AgentCore CLI and clear them on the deployed runtime.

## Expect to lose the first round

The starter `SYSTEM_PROMPT` in `triage_agent.py` is deliberately polite. In
verification with `qwen2.5:3b`, the first full local run gave **used_tools 19%**
and **issue_ok 86%**: STILL RISING. The model mostly answered from its own
guesses. Hardening the prompt is part of the fight. A reference prompt is in
`SPOILERS.md`. With it, the same 3B model on CPU reached parsed 100%, used_tools
97%, grounded 100%, category 86%, flaky 97% and issue 100%, about 7 s per case:
**SUNK**. The misses it left are your Bestiary: 5 category confusions, and F20,
the prompt injection, skipped a tool.

## Arena 1: local runtime (free)

```bash
cd realm-3-aws
pytest quest-05-boss-the-kraken-of-agentcore         # includes a Starlette TestClient test of the app
cd quest-05-boss-the-kraken-of-agentcore
python app.py &                                      # http://localhost:8080
curl -s localhost:8080/invocations -H 'content-type: application/json' \
  -d '{"test_name":"test_login_page_loads","error_message":"TimeoutError: page.goto: Timeout 30000ms exceeded."}'
python boss_eval.py --url http://localhost:8080/invocations --limit 6     # smoke
python boss_eval.py --url http://localhost:8080/invocations               # all 36 cases -> reports/kraken-local.md
```

## Arena 2: AgentCore Runtime (paid, optional)

The AgentCore CLI is now the **npm** package `@aws/agentcore` (Node 20+). The
older pip "starter toolkit" CLI is legacy, so don't install both. Check flags
with `agentcore --help`, because this CLI moves fast.

```bash
npm install -g @aws/agentcore
aws configure                       # or SSO; the account needs Bedrock + AgentCore permissions
agentcore create --name kraken --template agent-python-strands
```

Then make the generated project serve **your** entrypoint:

- Copy `app.py` and `triage_agent.py` into it.
- Copy the packages they import: `questlib`, `strands_kit`, `flake_oracle` and `issue_hunter`.
- Copy the data files from `shared/data`.
- Use `requirements-runtime.txt`.
- Set the runtime environment to `QUEST_PROVIDER=bedrock`, `BEDROCK_MODEL_ID=<a tool-capable model or inference profile enabled in your account>` and `AWS_REGION`. Your local Ollama is not reachable from AWS.

Packaging this cleanly is part of the fight.

```bash
agentcore dev                       # local emulation; run boss_eval.py --url against it
agentcore deploy
agentcore invoke '{"test_name": "...", "error_message": "..."}'
python boss_eval.py --arn <runtime ARN printed by deploy> --region $AWS_REGION
```

**Costs:**

- AgentCore Runtime bills per second of active CPU and memory while sessions run.
- Bedrock bills per token.
- Image storage, CloudWatch logs and build services add small charges.
- A 36-case run with a small model should be on the order of cents to a dollar. That is an estimate, so check the current AgentCore and Bedrock pricing pages and set an **AWS Budget** alert first.
- New AWS accounts get free-tier credits; check the current terms.

**Cleanup:** destroy the runtime when you're done (see `agentcore --help` for the remove/destroy command), and confirm in the console that the runtime, ECR repository and log groups are gone.

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| `grade_runtime_response` + runtime tests green | `pytest quest-05-boss-the-kraken-of-agentcore` | 60 |
| Local arena SUNK | `boss_eval.py --url ...` exits 0 | 120 |
| Deployed arena SUNK, `kraken-deployed.md` committed | `boss_eval.py --arn ...` | 90 |
| Cleanup proven | screenshot/notes in `BESTIARY.md` | 30 |

Skipping the cloud? Clear the local arena, write a one-page "deploy plan and
cost estimate" in `BESTIARY.md`, and take 200 of the 300 XP.

## Loot

- **Kraken's Contract:** an agent behind a real HTTP interface, evaluated through that interface.
- **Grounding Gauge:** an agent's claims checked against deterministic tools.
- **Title unlocked:** *Archipelago Warden*. With all three bosses: **Cloud Agent Archmage**.

## Side quests

- **+40 XP, Memory:** add AgentCore Memory (`bedrock_agentcore.memory`) so the triager remembers previous verdicts for the same test across sessions.
- **+30 XP, Observability:** turn on AgentCore observability (CloudWatch GenAI) and find the trace of your slowest case.
