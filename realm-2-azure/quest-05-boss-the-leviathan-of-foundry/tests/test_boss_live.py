import os

import pytest

import boss_eval


@pytest.mark.live
async def test_leviathan_local_arena():
    card = await boss_eval.fight(os.environ.get("QUEST_PROVIDER", "ollama"))
    failed = {k: v for k, v in card["rates"].items() if v < boss_eval.THRESHOLDS[k]}
    assert not failed, f"below threshold: {failed}"
