"""Realm III, Quest 4: the Graph of Sentinels. A Strands multi-agent Graph with a
conditional branch:

    collector -> assessor --(RISK: HIGH)--> escalation
                          \\-(otherwise)--> release_notes
"""

from __future__ import annotations

import re

from strands import Agent, tool
from strands.multiagent import GraphBuilder

from strands_kit.model import quest_model

from .risk import build_snapshot, risk_level, risk_score


@tool
def release_snapshot() -> dict:
    """Returns tonight's CI facts: failures by category, flaky, consistently failing and critical failing tests."""
    return build_snapshot()


@tool
def compute_risk() -> dict:
    """Computes the release risk score (0-100) and level (LOW, MEDIUM, HIGH) from tonight's CI facts."""
    score = risk_score(build_snapshot())
    return {"score": score, "level": risk_level(score)}


_RISK = re.compile(r"RISK:\s*(LOW|MEDIUM|HIGH)")


def assessed_level(state) -> str | None:
    """Reads 'RISK: <LEVEL>' from the assessor node's output in the graph state."""
    node = state.results.get("assessor")
    match = _RISK.search(str(node.result)) if node else None
    return match.group(1) if match else None


def is_high(state) -> bool:
    return assessed_level(state) == "HIGH"


def is_not_high(state) -> bool:
    return assessed_level(state) in ("LOW", "MEDIUM")


def build_graph(models: dict | None = None):
    models = models or {}

    def model_for(name):
        return models.get(name) or quest_model()

    collector = Agent(model=model_for("collector"), name="collector", callback_handler=None, tools=[release_snapshot],
                      system_prompt="Call release_snapshot once and restate the facts as short bullet points.")
    assessor = Agent(model=model_for("assessor"), name="assessor", callback_handler=None, tools=[compute_risk],
                     system_prompt=("Call compute_risk once. Reply with a first line exactly 'RISK: <LEVEL>' using the "
                                    "level the tool returned, then two sentences on the main drivers."))
    escalation = Agent(model=model_for("escalation"), name="escalation", callback_handler=None,
                       system_prompt="Write a short escalation message to the release manager: what blocks the release and who should look.")
    release_notes = Agent(model=model_for("release_notes"), name="release_notes", callback_handler=None,
                          system_prompt="Write three bullet points of QA release notes, including known flaky tests.")

    builder = GraphBuilder()
    for name, agent in [("collector", collector), ("assessor", assessor),
                        ("escalation", escalation), ("release_notes", release_notes)]:
        builder.add_node(agent, name)
    builder.add_edge("collector", "assessor")
    builder.add_edge("assessor", "escalation", condition=is_high)
    builder.add_edge("assessor", "release_notes", condition=is_not_high)
    builder.set_entry_point("collector")
    builder.set_max_node_executions(10)  # a guard rail: graphs with cycles can otherwise run forever
    builder.set_execution_timeout(600)
    return builder.build()
