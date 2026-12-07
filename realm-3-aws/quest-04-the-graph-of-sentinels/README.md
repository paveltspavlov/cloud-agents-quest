# Quest 4: The Graph of Sentinels

**Realm III: The AWS Archipelago** · Level 14 · **120 XP** · 2 sessions of 45 min

## Story hook

Every night, before a release ship leaves the harbour, four sentinels meet.
The **collector** gathers the facts, the **assessor** scores the risk, and then
the path forks. On HIGH risk the **escalation** sentinel writes a release-blocker
alert. Otherwise the **release-notes** sentinel writes the QA summary. One
sentinel never does both jobs.

## Objectives

1. Build a `GraphBuilder` graph with conditional edges driven by node output.
2. Bound execution with `set_max_node_executions` and `set_execution_timeout`.
3. Keep the decision deterministic: the score is code, and the LLM only reports it.

## Steps

### 1. Score the risk (20 min)

`sentinels/risk.py`: implement `risk_score()` and `risk_level()`.
`build_snapshot()` is provided and reuses your Quest 1 `classify_history`.

### 2. Read the graph (10 min)

`sentinels/graph.py`: `is_high(state)` reads the assessor's output from the
graph state (`RISK: <level>`). An unparseable answer takes **neither** branch,
which is the safe default, and a test proves it.

### 3. Run it (15 min)

```bash
cd realm-3-aws
pytest quest-04-the-graph-of-sentinels
RUN_LIVE=1 pytest quest-04-the-graph-of-sentinels -m live
```

```python
from sentinels.graph import build_graph
result = build_graph()("Assess tonight's release.")
print([n.node_id for n in result.execution_order])
```

## Acceptance criteria

| Check | Command | XP |
|---|---|---|
| Risk + branching green | `pytest quest-04-the-graph-of-sentinels` | 70 |
| Live: tonight escalates | `RUN_LIVE=1 ... -m live` | 50 |

## Loot

- **Sentinel Graph:** `GraphBuilder`, `add_edge(condition=...)`, `execution_order`.
- **Fail-safe Fork:** unparseable output means no action.
- **Bounded Watch:** execution limits, so graphs cannot loop forever.

## Side quests

- **+20 XP, Swarm:** rebuild it with `strands.multiagent.Swarm` (agents hand off to each other). Which is easier to test, and why?
- **+30 XP, Graph eval:** write a 6-case strands_evals experiment whose task returns `execution_order` as the trajectory, with cases at LOW, MEDIUM and HIGH snapshots (monkeypatch `build_snapshot`).
