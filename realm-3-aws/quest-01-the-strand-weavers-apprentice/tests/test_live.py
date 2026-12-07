import pytest

from flake_oracle.agent import build_oracle
from strands_kit.inspect_result import final_text, tool_calls

CASES = [("test_dashboard_widgets", "flaky"), ("test_search_results_count", "consistently failing"),
         ("test_checkout_total", "new failure"), ("test_does_not_exist", "not")]


@pytest.mark.live
@pytest.mark.parametrize("test_name, verdict", CASES)
def test_live_oracle(test_name, verdict):
    oracle = build_oracle()
    result = oracle(f"What is the flakiness verdict for {test_name}?")
    assert ("flake_stats", {"test_name": test_name}) in tool_calls(oracle)
    assert verdict in final_text(result).lower()
