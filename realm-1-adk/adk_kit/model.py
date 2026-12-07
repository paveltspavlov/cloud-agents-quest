"""Pick the model for every Realm I agent from environment variables.

QUEST_PROVIDER=ollama   (default) -> LiteLlm("ollama_chat/<QUEST_LOCAL_MODEL>")
QUEST_PROVIDER=lmstudio           -> LiteLlm("openai/<QUEST_LOCAL_MODEL>") at LMSTUDIO_BASE_URL
QUEST_PROVIDER=gemini             -> the Gemini model string in QUEST_GEMINI_MODEL

Ollama goes through LiteLLM's `ollama_chat` provider (not `ollama`, which can
loop on tool calls). LiteLLM reads OLLAMA_API_BASE for the server address.
"""

from __future__ import annotations

import os

from google.adk.models.lite_llm import LiteLlm

from questlib.llm_env import local_model_name


def quest_model():
    provider = os.environ.get("QUEST_PROVIDER", "ollama").lower()
    if provider == "ollama":
        return LiteLlm(model=f"ollama_chat/{local_model_name()}")
    if provider == "lmstudio":
        return LiteLlm(
            model=f"openai/{local_model_name()}",
            api_base=os.environ.get("LMSTUDIO_BASE_URL", "http://localhost:1234/v1"),
            api_key=os.environ.get("LMSTUDIO_API_KEY", "lm-studio"),
        )
    if provider == "gemini":
        return os.environ.get("QUEST_GEMINI_MODEL", "gemini-flash-latest")
    raise ValueError(f"Unknown QUEST_PROVIDER={provider!r}; use ollama, lmstudio or gemini")
