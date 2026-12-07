"""Tiny helpers for reading local-model settings from the environment."""

from __future__ import annotations

import os
import socket
from urllib.parse import urlparse


def ollama_host() -> str:
    return os.environ.get("OLLAMA_HOST_URL", os.environ.get("OLLAMA_API_BASE", "http://localhost:11434"))


def local_model_name() -> str:
    """Bare Ollama model tag, e.g. 'qwen3:8b'."""
    return os.environ.get("QUEST_LOCAL_MODEL", "qwen3:8b")


def endpoint_reachable(url: str, timeout: float = 0.5) -> bool:
    """True when something listens on the URL's host:port (used to skip live tests)."""
    parsed = urlparse(url)
    port = parsed.port or (443 if parsed.scheme == "https" else 80)
    try:
        with socket.create_connection((parsed.hostname or "localhost", port), timeout=timeout):
            return True
    except OSError:
        return False
