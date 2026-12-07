import pytest

from adk_kit.run import run_once
from chronicler.agent import build_chronicler


@pytest.mark.live
async def test_live_records_with_redaction():
    msg = ("test_oauth_redirect failed: AssertionError: redirect URL mismatch, got "
           "https://app.local/cb?token=FAKE-QUEST-TOKEN-0000. Record it.")
    result = await run_once(build_chronicler(), msg)
    assert "record_triage" in [n for n, _ in result.tool_calls]
    assert "FAKE-QUEST-TOKEN-0000" not in str(result.state.get("triage_log")), "secret reached the ledger"
