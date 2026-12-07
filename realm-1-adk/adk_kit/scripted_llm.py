"""A scripted fake LLM: the test double that makes agent wiring testable offline.

You queue the exact responses the "model" will give (tool calls or text), run
the real ADK agent loop, and assert on what ADK did with them: which tool ran,
what the callbacks blocked, what landed in session state. No GPU, no API key,
no flakiness. This is the agent equivalent of mocking an HTTP backend.

    llm = ScriptedLlm(script=[
        call("classify_failure", error_message="assert 1 == 2"),
        text("Category: assertion"),
    ])
    agent = Agent(name="x", model=llm, tools=[classify_failure])
"""

from __future__ import annotations

from collections.abc import AsyncGenerator
from typing import Any

from google.adk.models import BaseLlm
from google.adk.models.llm_request import LlmRequest
from google.adk.models.llm_response import LlmResponse
from google.genai import types
from pydantic import Field


def call(name: str, **args: Any) -> types.Content:
    """A model turn that asks ADK to call tool `name` with `args`."""
    return types.Content(
        role="model",
        parts=[types.Part(function_call=types.FunctionCall(name=name, args=args))],
    )


def text(value: str) -> types.Content:
    """A model turn that answers with plain text (ends the agent loop)."""
    return types.Content(role="model", parts=[types.Part(text=value)])


class ScriptedLlm(BaseLlm):
    model: str = "scripted-fake"
    script: list[types.Content] = Field(default_factory=list)
    requests: list[LlmRequest] = Field(default_factory=list)

    async def generate_content_async(
        self, llm_request: LlmRequest, stream: bool = False
    ) -> AsyncGenerator[LlmResponse, None]:
        self.requests.append(llm_request)
        if not self.script:
            raise AssertionError("ScriptedLlm ran out of scripted turns")
        yield LlmResponse(content=self.script.pop(0))
