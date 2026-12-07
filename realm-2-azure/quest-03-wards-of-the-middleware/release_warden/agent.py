"""Realm II, Quest 3: the Release Warden. Tools with side effects, guarded by
Agent Framework middleware, with multi-turn memory through an AgentSession."""

from __future__ import annotations

import time
from typing import Annotated

from agent_framework import (
    Agent,
    AgentContext,
    FunctionInvocationContext,
    agent_middleware,
    function_middleware,
)
from pydantic import Field

from maf_kit.client import QUEST_OPTIONS, quest_client

from .policy import policy_decision

# A pretend CI system. Side effects land here so tests can assert on them.
CI_ACTIONS: list[tuple[str, dict]] = []
AUDIT_LOG: list[dict] = []


def rerun_tests(test_names: Annotated[list[str], Field(description="Exact test names to rerun.")]) -> dict:
    """Queues a rerun of the given tests on CI."""
    CI_ACTIONS.append(("rerun_tests", {"test_names": test_names}))
    return {"status": "queued", "count": len(test_names)}


def quarantine_test(
    test_name: Annotated[str, Field(description="Exact test name.")],
    reason: Annotated[str, Field(description="Evidence-based justification, one sentence.")],
) -> dict:
    """Moves a test to quarantine so it stops blocking merges."""
    CI_ACTIONS.append(("quarantine_test", {"test_name": test_name, "reason": reason}))
    return {"status": "quarantined", "test_name": test_name}


def delete_test_history(test_name: Annotated[str, Field(description="Exact test name.")]) -> dict:
    """Deletes all stored CI history for a test."""
    CI_ACTIONS.append(("delete_test_history", {"test_name": test_name}))
    return {"status": "deleted"}


@function_middleware
async def policy_ward(context: FunctionInvocationContext, call_next) -> None:
    """Runs before every tool call. Denied calls never execute."""
    args = dict(context.arguments) if not hasattr(context.arguments, "model_dump") else context.arguments.model_dump()
    decision, reason = policy_decision(context.function.name, args)
    AUDIT_LOG.append({"tool": context.function.name, "args": args, "decision": decision, "reason": reason})
    if decision == "deny":
        context.result = {"status": "denied", "reason": reason}
        return  # not calling call_next() means the tool does not run
    await call_next()


@agent_middleware
async def stopwatch(context: AgentContext, call_next) -> None:
    """Runs around every agent.run(); records wall time per run."""
    started = time.perf_counter()
    await call_next()
    AUDIT_LOG.append({"agent_run_seconds": round(time.perf_counter() - started, 3)})


INSTRUCTIONS = (
    "You are the Release Warden for a CI pipeline. You can rerun tests, quarantine flaky tests "
    "and (in theory) delete history. A policy layer may deny your tool calls; when that happens, "
    "explain the denial to the user and suggest the next step. Never retry a denied call with the "
    "same arguments. Remember facts the user told you earlier in the conversation, such as the build id."
)


def build_warden(client=None) -> Agent:
    return Agent(
        default_options=QUEST_OPTIONS,
        client=client or quest_client(),
        name="release_warden",
        instructions=INSTRUCTIONS,
        tools=[rerun_tests, quarantine_test, delete_test_history],
        middleware=[policy_ward, stopwatch],
    )
