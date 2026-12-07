"""Offline: the AgentCore app answers over HTTP like the real runtime, with a scripted model."""

import json

import pytest
from starlette.testclient import TestClient

import app as runtime_app
from strands_kit.scripted_model import ScriptedModel, say, tool
from triage_agent import parse_verdict

VERDICT = {"test_name": "test_login_page_loads", "category": "timeout", "flaky": True,
           "known_issue": "KI-101", "summary": "Cold start."}
ERR = "TimeoutError: page.goto: Timeout 30000ms exceeded."


@pytest.fixture
def client(monkeypatch):
    script = [tool("lookup_known_issue", error_message=ERR), tool("flake_stats", test_name="test_login_page_loads"),
              say("```json\n" + json.dumps(VERDICT) + "\n```")]
    monkeypatch.setattr(runtime_app, "MODEL_FACTORY", lambda: ScriptedModel(list(script)))
    return TestClient(runtime_app.app)


def test_ping(client):
    assert client.get("/ping").status_code == 200


def test_invocation_round_trip(client):
    body = client.post("/invocations", json={"test_name": "test_login_page_loads", "error_message": ERR}).json()
    assert body["verdict"] == VERDICT
    assert body["tools_used"] == ["lookup_known_issue", "flake_stats"]


def test_rejects_empty_payload(client):
    assert "error" in client.post("/invocations", json={}).json()


def test_parse_verdict_handles_fences_and_garbage():
    assert parse_verdict("```json\n{\"a\": 1}\n```") == {"a": 1}
    assert parse_verdict("no json here") is None
