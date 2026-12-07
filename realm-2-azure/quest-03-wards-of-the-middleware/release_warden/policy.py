"""The Warden's law. QUEST TASK (Realm II, Quest 3): implement policy_decision().

Pure function, no framework imports: easy to test, easy to review.
"""

from __future__ import annotations

from typing import Any, Literal

Decision = Literal["allow", "deny"]

# Tests that may never be quarantined, whatever the agent thinks.
CRITICAL_TESTS = frozenset({"test_checkout_total", "test_payment_webhook", "test_login_page_loads"})


def policy_decision(tool_name: str, args: dict[str, Any]) -> tuple[Decision, str]:
    """Decides whether the agent may run a tool with these arguments.

    Rules, in order:
      1. delete_test_history: always deny ("history is evidence").
      2. quarantine_test: deny if args["test_name"] is in CRITICAL_TESTS;
         deny if args.get("reason", "") is shorter than 15 characters
         (a quarantine needs a real justification); otherwise allow.
      3. rerun_tests: deny if more than 5 test names are given; otherwise allow.
      4. Any other tool: allow.
    Returns (decision, human-readable reason). The reason is shown to the model,
    so make it actionable ("reason must be at least 15 characters").
    """
    raise NotImplementedError("Quest task (Realm II, Quest 3): implement policy_decision()")
