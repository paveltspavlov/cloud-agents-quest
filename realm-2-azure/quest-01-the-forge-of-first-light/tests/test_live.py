import pytest

from junit_scribe.agent import build_scribe
from maf_kit.inspect import tool_calls
from questlib.data import junit_path


@pytest.mark.live
async def test_live_summary_quotes_tool_facts():
    xml = junit_path("nightly-e2e.xml").read_text()
    response = await build_scribe().run(f"Summarise this run:\n{xml}")
    names = [n for n, _ in tool_calls(response)]
    # Small models sometimes call the tool twice with the same XML ("the Echo"): wasteful
    # but harmless, so allow up to 2. Zero calls means the numbers were invented.
    assert names and set(names) == {"parse_junit_xml"} and len(names) <= 2, names
    text = response.text.lower()
    for fact in ("6 tests", "2 passed", "test_login_page_loads", "test_profile_avatar_upload"):
        assert fact in text, f"missing {fact!r} in: {response.text}"
