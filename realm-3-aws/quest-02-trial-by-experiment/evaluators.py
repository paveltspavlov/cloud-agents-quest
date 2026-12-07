"""Custom evaluators for strands-agents-evals. QUEST TASK (Realm III, Quest 2): implement CategoryMatch."""

from __future__ import annotations

import re

from strands_evals.evaluators import Evaluator
from strands_evals.types import EvaluationData, EvaluationOutput

_CATEGORY = re.compile(r"(?i)category[\s*_]*:[\s*_]*([a-z]+)")


def extract_category(text: str | None) -> str | None:
    """Pulls the category word out of 'Category: <x>'. Provided."""
    match = _CATEGORY.search(text or "")
    return match.group(1).lower() if match else None


class CategoryMatch(Evaluator):
    """Deterministic evaluator: does the answered category equal the expected one?

    QUEST TASK: implement evaluate(). It must return a one-element list with an
    EvaluationOutput where:
      score     = 1.0 on match, 0.0 otherwise
      test_pass = True on match
      reason    = a string naming both the expected and the actual category
      label     = the actual category, or "unparseable" when extract_category() returns None
    """

    def evaluate(self, evaluation_case: EvaluationData) -> list[EvaluationOutput]:
        raise NotImplementedError("Quest task (Realm III, Quest 2): implement CategoryMatch.evaluate()")

    async def evaluate_async(self, evaluation_case: EvaluationData) -> list[EvaluationOutput]:
        return self.evaluate(evaluation_case)
