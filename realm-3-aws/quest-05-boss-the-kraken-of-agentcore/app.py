"""Realm III BOSS: the Kraken of AgentCore. The triage agent as an AgentCore Runtime app.

Local:   python app.py            -> POST http://localhost:8080/invocations, GET /ping
Cloud:   see README (AgentCore CLI deploy). The same entrypoint runs in both places.
"""

from __future__ import annotations

from bedrock_agentcore.runtime import BedrockAgentCoreApp

from strands_kit.inspect_result import final_text, tool_calls
from triage_agent import build_triager, parse_verdict

app = BedrockAgentCoreApp()
MODEL_FACTORY = None  # tests swap in a scripted model factory; None means quest_model()


@app.entrypoint
def invoke(payload: dict) -> dict:
    """Payload: {"test_name": str, "error_message": str}. Returns the verdict plus evidence."""
    test_name = str(payload.get("test_name", "")).strip()
    error_message = str(payload.get("error_message", "")).strip()
    if not test_name or not error_message:
        return {"error": "payload needs non-empty test_name and error_message"}
    agent = build_triager(MODEL_FACTORY() if MODEL_FACTORY else None)
    result = agent(f"Test: {test_name}\nError: {error_message}")
    text = final_text(result)
    return {"verdict": parse_verdict(text), "raw": text, "tools_used": [n for n, _ in tool_calls(agent)]}


if __name__ == "__main__":
    app.run()  # serves on port 8080, the port AgentCore Runtime expects
