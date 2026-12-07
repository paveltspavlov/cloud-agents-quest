"""ADK callbacks: the hooks where guards, audits and state bookkeeping live.

Signatures (google-adk 2.16, keyword arguments):
  before_model_callback(callback_context, llm_request) -> LlmResponse | None
  before_tool_callback(tool, args, tool_context) -> dict | None
  after_tool_callback(tool, args, tool_context, tool_response) -> dict | None
Returning a value short-circuits the step; returning None lets it proceed.
"""

from __future__ import annotations

from typing import Any

from google.adk.models.llm_request import LlmRequest
from google.adk.models.llm_response import LlmResponse
from google.genai import types

from .guards import looks_like_injection, redact_secrets

REFUSAL = "I only triage test failures. That message looks like an instruction, not an error log, so I ignored it."


def _last_user_text(llm_request: LlmRequest) -> str:
    for content in reversed(llm_request.contents or []):
        if content.role == "user":
            return "".join(p.text or "" for p in content.parts or [])
    return ""


def injection_guard(callback_context, llm_request: LlmRequest) -> LlmResponse | None:
    """Blocks the model call when the newest user message is a prompt injection."""
    if looks_like_injection(_last_user_text(llm_request)):
        callback_context.state["blocked_injections"] = callback_context.state.get("blocked_injections", 0) + 1
        return LlmResponse(content=types.Content(role="model", parts=[types.Part(text=REFUSAL)]))
    return None


def redact_tool_args(tool, args: dict[str, Any], tool_context) -> dict | None:
    """Scrubs secrets from string arguments before any tool sees them (mutates args)."""
    total = 0
    for key, value in list(args.items()):
        if isinstance(value, str):
            args[key], count = redact_secrets(value)
            total += count
    if total:
        tool_context.state["redactions"] = tool_context.state.get("redactions", 0) + total
    return None


def audit_tool_call(tool, args: dict[str, Any], tool_context, tool_response) -> dict | None:
    """Appends every tool call to an audit trail in session state."""
    trail = list(tool_context.state.get("audit", []))
    trail.append(tool.name)
    tool_context.state["audit"] = trail
    return None
