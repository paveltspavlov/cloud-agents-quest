"""Live: run the entrypoint in-process against the real local model (no HTTP server needed)."""

import pytest

import boss_eval
from app import invoke
from questlib.data import load_failures, load_holdout


@pytest.mark.live
def test_kraken_local():
    rows = boss_eval.run(invoke, load_failures() + load_holdout())
    rates = {k: sum(r["grades"][k] for r in rows) / len(rows) for k in boss_eval.THRESHOLDS}
    failed = {k: f"{v:.0%}" for k, v in rates.items() if v < boss_eval.THRESHOLDS[k]}
    assert not failed, f"Kraken still rising: {failed}"
