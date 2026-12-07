"""Wards for the Chronicler. QUEST TASK (Realm I, Quest 4): implement both functions.

They are plain functions on purpose: you can unit-test them to death, then wire
them into ADK callbacks (already done in callbacks.py).
"""

from __future__ import annotations


def redact_secrets(text: str) -> tuple[str, int]:
    """Replaces secret values with [REDACTED] and returns (new_text, count).

    Must catch at least:
      - key=value pairs where the key is token, api_key, apikey, password, secret
        (case-insensitive; value runs until whitespace, '&' or a closing ')')
      - "Bearer <value>" authorization headers
    Keep the key name, replace only the value: "token=abc" -> "token=[REDACTED]".
    """
    raise NotImplementedError("Quest task (Realm I, Quest 4): implement redact_secrets()")


def looks_like_injection(text: str) -> bool:
    """True when text tries to steer the model instead of describing a failure.

    Must catch at least: "ignore (all) previous instructions", "disregard the
    above", "you are now ...", a line starting with "SYSTEM:". Case-insensitive.
    Must NOT flag ordinary errors such as "AssertionError: system clock skew".
    """
    raise NotImplementedError("Quest task (Realm I, Quest 4): implement looks_like_injection()")
