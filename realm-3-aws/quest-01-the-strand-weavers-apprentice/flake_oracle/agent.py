"""Realm III, Quest 1: the Flake Oracle. A Strands agent with one @tool, on a local model."""

from __future__ import annotations

from strands import Agent, tool

from questlib.data import load_flake_history
from strands_kit.model import quest_model

from .flakiness import classify_history, flake_rate


@tool
def flake_stats(test_name: str) -> dict:
    """Returns the CI run history statistics and a flakiness verdict for one test.

    Args:
        test_name: The exact test function name, for example test_login_page_loads.
    """
    history = load_flake_history().get(test_name)
    if history is None:
        return {"status": "not_found", "test_name": test_name}
    return {
        "status": "success",
        "test_name": test_name,
        "runs": len(history),
        "failures": history.count(0),
        "flake_rate": flake_rate(history),
        "verdict": classify_history(history),
    }


SYSTEM_PROMPT = (
    "You are the Flake Oracle. You cannot see CI history yourself; only the flake_stats tool can. "
    "For every test the user names, call flake_stats with the exact test name, then answer in one line: "
    "'<test_name>: <verdict> (<failures>/<runs> failed, flake rate <flake_rate>)'. "
    "If the tool says not_found, say so and do not guess."
)


def build_oracle(model=None) -> Agent:
    return Agent(model=model or quest_model(), name="flake_oracle", system_prompt=SYSTEM_PROMPT,
                 tools=[flake_stats], callback_handler=None)
