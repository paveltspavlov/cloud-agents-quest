"""Pick the chat client for every Realm II agent from environment variables.

QUEST_PROVIDER=ollama    (default) OpenAI-compatible client -> Ollama's /v1 endpoint
QUEST_PROVIDER=lmstudio            OpenAI-compatible client -> LM Studio's /v1 endpoint
QUEST_PROVIDER=foundry             FoundryChatClient (Microsoft Foundry project, needs `az login`)

One OpenAI-compatible code path serves both local servers. A native
OllamaChatClient exists too (package agent-framework-ollama, still beta); trying
it is a side quest in Quest 1.
"""

from __future__ import annotations

import os

from questlib.llm_env import local_model_name, ollama_host


def quest_client():
    provider = os.environ.get("QUEST_PROVIDER", "ollama").lower()
    if provider in ("ollama", "lmstudio"):
        from agent_framework.openai import OpenAIChatCompletionClient

        if provider == "ollama":
            base_url = ollama_host().rstrip("/") + "/v1"
            api_key = "ollama"  # ignored by Ollama, required by the OpenAI SDK
        else:
            base_url = os.environ.get("LMSTUDIO_BASE_URL", "http://localhost:1234/v1")
            api_key = os.environ.get("LMSTUDIO_API_KEY", "lm-studio")
        return OpenAIChatCompletionClient(model=local_model_name(), base_url=base_url, api_key=api_key)
    if provider == "foundry":
        from agent_framework.foundry import FoundryChatClient
        from azure.identity import AzureCliCredential

        # Reads FOUNDRY_PROJECT_ENDPOINT and FOUNDRY_MODEL from the environment.
        return FoundryChatClient(credential=AzureCliCredential())
    raise ValueError(f"Unknown QUEST_PROVIDER={provider!r}; use ollama, lmstudio or foundry")


# Every quest agent passes these as Agent(default_options=...). The max_tokens cap
# exists because small local models sometimes degenerate into thousands of
# repeated tokens; without a cap one live test can hang for 30+ minutes
# (seen with a 3B model during quest verification). temperature 0 makes evals
# more repeatable (but not deterministic: see Quest 2's repetitions).
QUEST_OPTIONS = {"max_tokens": 800, "temperature": 0.0}
