"""Realm III test setup: put each quest folder on sys.path and gate live tests."""

import os
import sys
from pathlib import Path

import pytest

REALM = Path(__file__).resolve().parent
for quest_dir in sorted(REALM.glob("quest-*")):
    if str(quest_dir) not in sys.path:
        sys.path.insert(0, str(quest_dir))


def pytest_collection_modifyitems(config, items):
    if os.environ.get("RUN_LIVE") == "1":
        return
    skip_live = pytest.mark.skip(reason="live model test; set RUN_LIVE=1 with Ollama/LM Studio/Bedrock ready")
    for item in items:
        if "live" in item.keywords:
            item.add_marker(skip_live)
