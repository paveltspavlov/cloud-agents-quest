import pytest

import tribunal
from issue_seer.agent import build_seer


@pytest.mark.live
async def test_tribunal_live():
    (result,) = await tribunal.run_tribunal(build_seer(), reps=3)
    # A local 7-8B model will not be perfect. The bar: at least 80% of 24 runs.
    assert result.passed / result.total >= 0.8, f"{result.passed}/{result.total} passed: {result.per_evaluator}"
