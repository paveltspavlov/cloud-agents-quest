import boss_eval


def card(provider, rate, secs):
    return {"provider": provider, "model": "m", "rates": {k: rate for k in boss_eval.THRESHOLDS},
            "mean_seconds": secs, "rows": []}


def test_compare_picks_winners():
    md = boss_eval.compare(card("ollama", 0.8, 12.0), card("foundry", 0.9, 4.0))
    assert "| structure_ok | 80% | 90% | foundry |" in md
    assert "| seconds per report (lower wins) | 12.0 | 4.0 | foundry |" in md


def test_render_marks_status():
    assert "SLAIN" in boss_eval.render(card("ollama", 1.0, 1.0))
    assert "STILL STANDING" in boss_eval.render(card("ollama", 0.1, 1.0))
