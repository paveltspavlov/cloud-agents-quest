"""A scripted fake chat client for Microsoft Agent Framework: offline agent tests.

It plugs into the real `Agent` loop (with function invocation and middleware
layers), so your tools, middleware and sessions really run. Only the model's
replies are canned.

    client = ScriptedChatClient(script=[
        call("parse_junit_xml", xml_text="<testsuite .../>"),
        reply("3 tests, 1 failure"),
    ])
    agent = Agent(client=client, tools=[parse_junit_xml])
"""

from __future__ import annotations

import itertools
from collections.abc import Mapping, Sequence
from typing import Any

from agent_framework import (
    BaseChatClient,
    ChatMiddlewareLayer,
    ChatResponse,
    ChatResponseUpdate,
    Content,
    FunctionInvocationLayer,
    Message,
)

_ids = itertools.count(1)


def call(name: str, **arguments: Any) -> Message:
    """A model turn that asks the framework to call tool `name`."""
    return Message(
        role="assistant",
        contents=[Content.from_function_call(call_id=f"call_{next(_ids)}", name=name, arguments=arguments)],
    )


def reply(text: str) -> Message:
    """A plain-text model turn (ends the tool loop)."""
    return Message(role="assistant", contents=[Content.from_text(text)])


class ScriptedChatClient(FunctionInvocationLayer, ChatMiddlewareLayer, BaseChatClient):
    OTEL_PROVIDER_NAME = "scripted"

    def __init__(self, script: Sequence[Message] = (), **kwargs: Any) -> None:
        super().__init__(**kwargs)
        self.script: list[Message] = list(script)
        self.requests: list[list[Message]] = []

    def _next(self, messages: Sequence[Message]) -> Message:
        self.requests.append(list(messages))
        if not self.script:
            raise AssertionError("ScriptedChatClient ran out of scripted turns")
        return self.script.pop(0)

    def _inner_get_response(self, *, messages: Sequence[Message], stream: bool, options: Mapping[str, Any], **kwargs: Any):
        message = self._next(messages)
        if stream:
            async def _stream():
                yield ChatResponseUpdate(role="assistant", contents=list(message.contents))

            return _stream()

        async def _response() -> ChatResponse:
            return ChatResponse(messages=[message], response_id=f"scripted_{len(self.requests)}")

        return _response()
