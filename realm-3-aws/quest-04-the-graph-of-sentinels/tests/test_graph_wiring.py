"""Offline: the graph takes the right branch."""

import pytest

from sentinels.graph import build_graph
from strands_kit.scripted_model import ScriptedModel, say, tool


def models(level):
    return {
        "collector": ScriptedModel([tool("release_snapshot"), say("- facts")]),
        "assessor": ScriptedModel([tool("compute_risk"), say(f"RISK: {level}\nDrivers: ...")]),
        "escalation": ScriptedModel([say("Escalating.")]),
        "release_notes": ScriptedModel([say("- notes")]),
    }


@pytest.mark.parametrize("level, branch, skipped", [("HIGH", "escalation", "release_notes"),
                                                     ("LOW", "release_notes", "escalation")])
def test_branching(level, branch, skipped):
    result = build_graph(models(level))("Assess tonight's release")
    order = [n.node_id for n in result.execution_order]
    assert order == ["collector", "assessor", branch]
    assert skipped not in result.results


def test_unparseable_risk_goes_nowhere():
    m = models("HIGH")
    m["assessor"] = ScriptedModel([tool("compute_risk"), say("Looks risky I guess")])
    order = [n.node_id for n in build_graph(m)("Assess").execution_order]
    assert order == ["collector", "assessor"], "no branch should fire on an unparseable verdict"
