"""A scripted fake model for Strands Agents: offline agent tests.

It implements the Strands `Model` interface by streaming canned events, so the
real agent loop runs your tools, hooks and state handling. Only the model is fake.

    model = ScriptedModel(script=[
        tool("flake_rate_tool", test_name="test_login_page_loads"),
        say("test_login_page_loads is flaky (35% failures)."),
    ])
    agent = Agent(model=model, tools=[flake_rate_tool], callback_handler=None)
"""

from __future__ import annotations

import itertools
import json
from collections.abc import AsyncIterable
from typing import Any

from strands.models.model import Model

_ids = itertools.count(1)


def tool(name: str, **arguments: Any) -> dict:
    """A model turn that requests one tool call."""
    return {"kind": "tool", "name": name, "input": arguments}


def say(text: str) -> dict:
    """A model turn that answers with text and ends the loop."""
    return {"kind": "text", "text": text}


class ScriptedModel(Model):
    def __init__(self, script: list[dict] | None = None) -> None:
        self.script = list(script or [])
        self.requests: list[dict[str, Any]] = []
        self.config: dict[str, Any] = {"model_id": "scripted-fake"}

    def update_config(self, **model_config: Any) -> None:
        self.config.update(model_config)

    def get_config(self) -> dict[str, Any]:
        return self.config

    async def structured_output(self, output_model, prompt, system_prompt=None, **kwargs):
        raise NotImplementedError("ScriptedModel does not do structured output")
        yield  # pragma: no cover  (makes this an async generator)

    async def stream(self, messages, tool_specs=None, system_prompt=None, **kwargs) -> AsyncIterable[dict]:
        self.requests.append({"messages": [dict(m) for m in messages], "system_prompt": system_prompt,
                              "tool_names": [t["name"] for t in tool_specs or []]})
        if not self.script:
            raise AssertionError("ScriptedModel ran out of scripted turns")
        turn = self.script.pop(0)
        yield {"messageStart": {"role": "assistant"}}
        if turn["kind"] == "tool":
            yield {"contentBlockStart": {"start": {"toolUse": {"toolUseId": f"tool_{next(_ids)}", "name": turn["name"]}}}}
            yield {"contentBlockDelta": {"delta": {"toolUse": {"input": json.dumps(turn["input"])}}}}
            yield {"contentBlockStop": {}}
            yield {"messageStop": {"stopReason": "tool_use"}}
        else:
            yield {"contentBlockDelta": {"delta": {"text": turn["text"]}}}
            yield {"contentBlockStop": {}}
            yield {"messageStop": {"stopReason": "end_turn"}}
