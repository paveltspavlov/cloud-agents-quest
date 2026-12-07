import pytest

from questlib.data import CATEGORIES
from triage_council.tools import flake_report, suggest_fix


def test_flake_report_flaky_test():
    r = flake_report("test_dashboard_widgets")
    assert r["status"] == "success" and r["verdict"] == "flaky"


def test_flake_report_consistent_failure():
    assert flake_report("test_search_results_count")["verdict"] == "consistently failing"


def test_flake_report_unknown_test_does_not_guess():
    assert flake_report("test_does_not_exist") == {"status": "not_found", "test_name": "test_does_not_exist"}


# --- QUEST TASK: suggest_fix ---


@pytest.mark.parametrize("category", CATEGORIES)
def test_suggest_fix_shape(category):
    r = suggest_fix(category)
    assert r["status"] == "success"
    assert r["category"] == category
    assert 2 <= len(r["first_checks"]) <= 4
    assert all(isinstance(c, str) and c.strip() for c in r["first_checks"])
    assert isinstance(r["playwright_hint"], str) and len(r["playwright_hint"]) > 10


def test_suggest_fix_rejects_invented_category():
    assert suggest_fix("cosmic_rays")["status"] == "error"
