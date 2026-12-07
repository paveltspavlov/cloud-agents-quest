"""Layer 2: the agent loop, with a scripted fake model. Still offline.

We are not testing the LLM here. We are testing that ADK wires our tool in,
runs it with the arguments the model asked for, and returns the model's answer.
"""

from adk_kit.run import run_once
from adk_kit.scripted_llm import ScriptedLlm, call, text
from failure_classifier.agent import root_agent


async def test_tool_is_called_and_answer_returned():
    msg = "TimeoutError: page.goto: Timeout 30000ms exceeded."
    fake = ScriptedLlm(script=[call("classify_failure", error_message=msg), text("Category: timeout")])
    agent = root_agent.clone(update={"model": fake})

    result = await run_once(agent, f"Classify this failure: {msg}")

    assert result.tool_calls == [("classify_failure", {"error_message": msg})]
    assert result.final_text == "Category: timeout"
    # The second model request must contain the tool's response: proof the loop closed.
    second_request = fake.requests[1]
    responses = [
        p.function_response.response
        for c in second_request.contents
        for p in (c.parts or [])
        if p.function_response
    ]
    assert responses and responses[0]["category"] == "timeout"


def test_agent_declares_exactly_one_tool():
    assert [getattr(t, "__name__", getattr(t, "name", None)) for t in root_agent.tools] == ["classify_failure"]
