"""Run an ADK agent once, in memory, and return what a test needs to assert on."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from google.adk.agents import BaseAgent
from google.adk.runners import InMemoryRunner
from google.genai import types


@dataclass
class RunResult:
    final_text: str
    tool_calls: list[tuple[str, dict[str, Any]]] = field(default_factory=list)
    authors: list[str] = field(default_factory=list)
    state: dict[str, Any] = field(default_factory=dict)


async def run_once(
    agent: BaseAgent,
    message: str,
    *,
    state: dict[str, Any] | None = None,
    user_id: str = "pavel",
) -> RunResult:
    """Sends one user message and collects final text, tool calls and session state."""
    runner = InMemoryRunner(agent=agent, app_name="quest")
    session = await runner.session_service.create_session(
        app_name="quest", user_id=user_id, state=state or {}
    )
    result = RunResult(final_text="")
    content = types.Content(role="user", parts=[types.Part(text=message)])
    async for event in runner.run_async(
        user_id=user_id, session_id=session.id, new_message=content
    ):
        if event.author and event.author not in result.authors:
            result.authors.append(event.author)
        for call in event.get_function_calls() or []:
            result.tool_calls.append((call.name, dict(call.args or {})))
        if event.is_final_response() and event.content and event.content.parts:
            text = "".join(p.text or "" for p in event.content.parts if p.text)
            if text:
                result.final_text = text
    final = await runner.session_service.get_session(
        app_name="quest", user_id=user_id, session_id=session.id
    )
    result.state = dict(final.state) if final else {}
    return result
