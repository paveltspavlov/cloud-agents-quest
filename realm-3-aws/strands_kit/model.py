"""Pick the model for every Realm III agent from environment variables.

QUEST_PROVIDER=ollama   (default) strands OllamaModel   (pip install "strands-agents[ollama]")
QUEST_PROVIDER=lmstudio           strands OpenAIModel against LM Studio's /v1 (pip install "strands-agents[openai]")
QUEST_PROVIDER=bedrock            strands BedrockModel   (AWS credentials; BEDROCK_MODEL_ID, AWS_REGION)
"""

from __future__ import annotations

import os

from questlib.llm_env import local_model_name, ollama_host


# Cap output: small local models can degenerate into endless repetition (seen in
# verification with a 3B model). Raise it if a quest's answers get cut off.
MAX_TOKENS = 800


def quest_model():
    provider = os.environ.get("QUEST_PROVIDER", "ollama").lower()
    if provider == "ollama":
        from strands.models.ollama import OllamaModel

        return OllamaModel(host=ollama_host(), model_id=local_model_name(), temperature=0.1,
                           max_tokens=MAX_TOKENS)
    if provider == "lmstudio":
        from strands.models.openai import OpenAIModel

        return OpenAIModel(
            client_args={"base_url": os.environ.get("LMSTUDIO_BASE_URL", "http://localhost:1234/v1"),
                         "api_key": os.environ.get("LMSTUDIO_API_KEY", "lm-studio")},
            model_id=local_model_name(),
            params={"max_tokens": MAX_TOKENS, "temperature": 0.1},
        )
    if provider == "bedrock":
        from strands.models import BedrockModel

        model_id = os.environ.get("BEDROCK_MODEL_ID")
        if not model_id:
            raise ValueError("Set BEDROCK_MODEL_ID to a model (or inference profile) enabled in your account")
        return BedrockModel(model_id=model_id, region_name=os.environ.get("AWS_REGION", "us-east-1"), temperature=0.1,
                            max_tokens=MAX_TOKENS)
    raise ValueError(f"Unknown QUEST_PROVIDER={provider!r}; use ollama, lmstudio or bedrock")
