import pytest

from bug_guild.pipeline import build_guild, run_guild


@pytest.mark.live
async def test_live_guild_writes_an_acceptable_report():
    report, problems = await run_guild(
        build_guild(), "test_login_page_loads failed: TimeoutError: page.goto: Timeout 30000ms exceeded."
    )
    assert problems == [], f"problems {problems} in:\n{report}"
    assert "test_login_page_loads" in report or "login" in report.lower()
