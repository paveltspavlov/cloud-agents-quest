import pytest

from sentinels.graph import build_graph


@pytest.mark.live
def test_live_graph_escalates_tonight():
    result = build_graph()("Assess tonight's release readiness.")
    order = [n.node_id for n in result.execution_order]
    assert order[:2] == ["collector", "assessor"]
    assert "escalation" in order, f"tonight is HIGH risk, but the path was {order}"
