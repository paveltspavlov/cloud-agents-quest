"""Small helpers to read what happened inside an AgentResponse."""

from __future__ import annotations

import json
from typing import Any


def tool_calls(response) -> list[tuple[str, dict[str, Any]]]:
    """(name, arguments) for every function call in the response, in order."""
    calls = []
    for message in response.messages:
        for content in message.contents:
            if content.type == "function_call":
                args = content.arguments
                if isinstance(args, str):
                    args = json.loads(args or "{}")
                calls.append((content.name, dict(args or {})))
    return calls


def tool_results(response) -> list[Any]:
    """The result of every function call in the response, in order.

    The framework serialises tool results to text for the model; JSON text is
    decoded back to Python objects here so tests can assert on fields.
    """
    results = []
    for message in response.messages:
        for content in message.contents:
            if content.type == "function_result":
                value = content.result
                if isinstance(value, str):
                    try:
                        value = json.loads(value)
                    except json.JSONDecodeError:
                        pass
                results.append(value)
    return results
