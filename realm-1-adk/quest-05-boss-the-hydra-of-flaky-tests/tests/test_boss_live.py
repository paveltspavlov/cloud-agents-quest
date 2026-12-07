"""The boss fight from pytest. Slow: about 36 cases x 2 model calls each."""

import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parents[1]))


@pytest.mark.live
async def test_hydra_is_slain():
    import boss_eval
    from questlib.data import load_failures, load_holdout
    from triage_crew.agent import build_crew

    rows = await boss_eval.run_boss(build_crew(), load_failures() + load_holdout())
    rates = boss_eval.summarise(rows)
    failed = {k: f"{rates[k]:.0%} < {t:.0%}" for k, t in boss_eval.THRESHOLDS.items() if rates[k] < t}
    assert not failed, f"Hydra heads still standing: {failed}"
