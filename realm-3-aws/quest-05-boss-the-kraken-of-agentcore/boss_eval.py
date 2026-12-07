"""BOSS EVAL: hit the runtime over its real interface and grade every answer.

    python app.py &                                    # local runtime on :8080
    python boss_eval.py --url http://localhost:8080/invocations
    python boss_eval.py --arn arn:aws:bedrock-agentcore:...:runtime/...   # deployed runtime (costs money)

The Kraken sinks when every threshold holds on the DEPLOYED runtime. Clearing it
locally first is mandatory (and free).
"""

from __future__ import annotations

import argparse
import json
import sys
import time
import uuid
from pathlib import Path

import httpx

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from boss_checks import grade_runtime_response  # noqa: E402
from triage_agent import flake_stats, lookup_known_issue  # noqa: E402

from questlib.data import load_failures, load_holdout  # noqa: E402

THRESHOLDS = {"parsed": 0.95, "used_tools": 0.90, "grounded": 1.0, "category_ok": 0.70, "flaky_ok": 0.90, "issue_ok": 0.90}


def invoke_http(url: str, payload: dict) -> dict:
    response = httpx.post(url, json=payload, timeout=300)
    response.raise_for_status()
    return response.json()


def invoke_agentcore(arn: str, payload: dict, region: str) -> dict:
    import boto3

    client = boto3.client("bedrock-agentcore", region_name=region)
    out = client.invoke_agent_runtime(
        agentRuntimeArn=arn,
        runtimeSessionId=str(uuid.uuid4()) + "-kraken",  # session ids must be at least 33 characters
        payload=json.dumps(payload).encode(),
    )
    return json.loads(out["response"].read())


def expected_for(failure):
    """Ground truth from the deterministic tools (Strands @tool functions stay callable)."""
    flaky = flake_stats(failure.test_name).get("verdict") == "flaky"
    return flaky, lookup_known_issue(failure.error_message).get("id")


def run(invoke, failures) -> list[dict]:
    rows = []
    for f in failures:
        started = time.perf_counter()
        body = invoke({"test_name": f.test_name, "error_message": f.error_message})
        flaky, issue = expected_for(f)
        rows.append({"id": f.id, "seconds": round(time.perf_counter() - started, 1),
                     "grades": grade_runtime_response(body, f, flaky, issue)})
    return rows


def main() -> int:
    parser = argparse.ArgumentParser()
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--url")
    target.add_argument("--arn")
    parser.add_argument("--region", default="us-east-1")
    parser.add_argument("--limit", type=int)
    args = parser.parse_args()
    failures = (load_failures() + load_holdout())[: args.limit]
    invoke = (lambda p: invoke_http(args.url, p)) if args.url else (lambda p: invoke_agentcore(args.arn, p, args.region))
    rows = run(invoke, failures)
    rates = {k: sum(r["grades"][k] for r in rows) / len(rows) for k in THRESHOLDS}
    sunk = all(rates[k] >= t for k, t in THRESHOLDS.items())
    lines = [f"# Kraken scorecard ({'deployed' if args.arn else 'local'})", "",
             f"**Status: {'SUNK' if sunk else 'STILL RISING'}** · "
             f"mean {sum(r['seconds'] for r in rows) / len(rows):.1f}s per call", "",
             "| Check | Rate | Threshold |", "|---|---|---|"]
    lines += [f"| {k} | {rates[k]:.0%} | {t:.0%} |" for k, t in THRESHOLDS.items()]
    lines += ["", "| Case | Failed checks |", "|---|---|"]
    lines += [f"| {r['id']} | {', '.join(k for k, v in r['grades'].items() if not v) or '-'} |" for r in rows]
    (HERE / "reports").mkdir(exist_ok=True)
    out = HERE / "reports" / f"kraken-{'deployed' if args.arn else 'local'}.md"
    out.write_text("\n".join(lines) + "\n")
    print(out.read_text())
    return 0 if sunk else 1


if __name__ == "__main__":
    raise SystemExit(main())
