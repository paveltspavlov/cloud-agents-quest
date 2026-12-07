"""Realm II, Quest 1: the JUnit Scribe. A Microsoft Agent Framework agent with one tool."""

from __future__ import annotations

from agent_framework import Agent

from maf_kit.client import QUEST_OPTIONS, quest_client

from .tools import parse_junit_xml

INSTRUCTIONS = (
    "You summarise automated test runs for a QA team. "
    "When the user gives a JUnit XML report, call parse_junit_xml with the full XML unchanged. "
    "Then answer in this shape:\n"
    "Totals: <tests> tests, <passed> passed, <failed> failed, <errored> errored, <skipped> skipped\n"
    "Problems:\n- <test>: <kind> - <message>\n"
    "Use only facts the tool returned. If there are no problems, write 'Problems: none'."
)


def build_scribe(client=None) -> Agent:
    return Agent(
        default_options=QUEST_OPTIONS,
        client=client or quest_client(),
        name="junit_scribe",
        instructions=INSTRUCTIONS,
        tools=[parse_junit_xml],
    )
