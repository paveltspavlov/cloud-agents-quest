"""Offline: the real Agent loop with a scripted fake model."""

from junit_scribe.agent import build_scribe
from maf_kit.inspect import tool_calls, tool_results
from maf_kit.scripted_client import ScriptedChatClient, call, reply

XML = '<testsuite name="s"><testcase name="t1"/></testsuite>'


async def test_tool_runs_with_the_models_arguments():
    client = ScriptedChatClient(script=[call("parse_junit_xml", xml_text=XML), reply("Totals: 1 tests, 1 passed")])
    response = await build_scribe(client).run(f"Summarise:\n{XML}")
    assert tool_calls(response) == [("parse_junit_xml", {"xml_text": XML})]
    assert response.text == "Totals: 1 tests, 1 passed"
    assert len(client.requests) == 2, "one call to pick the tool, one to answer"


def test_tool_schema_has_a_description():
    agent = build_scribe(ScriptedChatClient())
    (tool,) = agent.default_options["tools"]
    assert tool.name == "parse_junit_xml"
    assert "JUnit" in tool.description
    _ = tool_results  # imported for your own experiments
