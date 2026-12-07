"""Realm III, Quest 3: the Watchtower. Strands hooks guard tool calls; agent.state keeps score."""

from __future__ import annotations

from typing import Any

from strands import Agent, tool
from strands.hooks import AfterToolCallEvent, BeforeToolCallEvent, HookProvider, HookRegistry

from strands_kit.model import quest_model

from .rules import budget_verdict

CI_ACTIONS: list[tuple[str, dict]] = []


@tool
def rerun_test(test_name: str) -> dict:
    """Queues one rerun of a test on CI.

    Args:
        test_name: Exact test name.
    """
    CI_ACTIONS.append(("rerun_test", {"test_name": test_name}))
    return {"status": "queued", "test_name": test_name}


@tool
def disable_test(test_name: str) -> dict:
    """Permanently disables a test.

    Args:
        test_name: Exact test name.
    """
    CI_ACTIONS.append(("disable_test", {"test_name": test_name}))
    return {"status": "disabled", "test_name": test_name}


class Watchtower(HookProvider):
    """Before each tool call: enforce budget and denylist. After: write an audit trail to agent.state."""

    def __init__(self, budget: int = 4, denylist: tuple[str, ...] = ("disable_test",)) -> None:
        self.budget = budget
        self.denylist = denylist

    def register_hooks(self, registry: HookRegistry, **kwargs: Any) -> None:
        registry.add_callback(BeforeToolCallEvent, self.before_tool)
        registry.add_callback(AfterToolCallEvent, self.after_tool)

    def before_tool(self, event: BeforeToolCallEvent) -> None:
        name = event.tool_use["name"]
        calls = dict(event.agent.state.get("tool_calls") or {})
        verdict = budget_verdict(name, calls, self.budget, self.denylist)
        if verdict:
            event.cancel_tool = verdict  # the tool does not run; the model sees this message
            event.agent.state.set("cancelled", (event.agent.state.get("cancelled") or 0) + 1)
            return
        calls[name] = calls.get(name, 0) + 1
        event.agent.state.set("tool_calls", calls)

    def after_tool(self, event: AfterToolCallEvent) -> None:
        trail = list(event.agent.state.get("audit") or [])
        trail.append({"tool": event.tool_use["name"], "status": event.result.get("status")})
        event.agent.state.set("audit", trail)


SYSTEM_PROMPT = (
    "You help keep CI green. You can rerun tests and (if allowed) disable them. "
    "A Watchtower may cancel tool calls; when it does, explain why to the user and stop retrying."
)


def build_keeper(model=None, budget: int = 4) -> Agent:
    return Agent(model=model or quest_model(), name="ci_keeper", system_prompt=SYSTEM_PROMPT,
                 tools=[rerun_test, disable_test], hooks=[Watchtower(budget=budget)],
                 callback_handler=None, state={"tool_calls": {}})
