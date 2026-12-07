"""Read what happened inside a Strands agent run."""

from __future__ import annotations

from typing import Any


def tool_calls(agent) -> list[tuple[str, dict[str, Any]]]:
    """(name, input) for every toolUse block in the agent's conversation, in order."""
    calls = []
    for message in agent.messages:
        for block in message.get("content", []):
            if "toolUse" in block:
                calls.append((block["toolUse"]["name"], dict(block["toolUse"].get("input") or {})))
    return calls


def final_text(result) -> str:
    """Concatenated text blocks of the final assistant message in an AgentResult."""
    return "".join(b.get("text", "") for b in result.message.get("content", []))
