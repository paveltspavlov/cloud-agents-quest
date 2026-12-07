"""The Watchtower's rules. QUEST TASK (Realm III, Quest 3): implement budget_verdict()."""

from __future__ import annotations

from collections.abc import Collection, Mapping


def budget_verdict(
    tool_name: str,
    calls_so_far: Mapping[str, int],
    budget: int,
    denylist: Collection[str],
) -> str | None:
    """Decides whether one more tool call may run. None means "allow".

    Otherwise return the cancel message the model will see:
      - tool in denylist                         -> "<tool> is forbidden by the Watchtower"
      - total calls so far (all tools) >= budget -> "tool budget of <budget> calls exhausted"
      - this tool already called 3 times         -> "<tool> called 3 times already; stop looping"
    Check in that order. calls_so_far does NOT include the call being decided.
    """
    raise NotImplementedError("Quest task (Realm III, Quest 3): implement budget_verdict()")
