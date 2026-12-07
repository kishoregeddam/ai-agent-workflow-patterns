# Decision Memo: Workflow vs. AI Agent

**To:** Operations and Engineering Leadership  
**From:** Automation Architecture Team  
**Date:** 7 December 2026  
**Subject:** Architecture choice for daily test-run and end-of-day results processing

## Decision

**Choose a deterministic workflow, not an autonomous AI agent**, to automate the daily execution and end-of-day (EOD) processing of a recurring enterprise regression-test run.

## 1. Problem Description

A business operations team runs a scheduled regression suite each day, collects execution outputs, validates an EOD results file, stores the evidence, and shares a completion or exception summary. Today, these steps can involve manual starts, repeated status checks, file-format and completeness checks, uploads, and follow-up messages.

The process is important because delayed or inconsistent results slow down defect triage and can leave stakeholders without reliable evidence of the day's execution. Manual handling also introduces avoidable omissions, duplicate work, and inconsistent reporting.

## 2. Recommended Solution

Implement a **workflow with explicit, ordered steps and controlled exception paths**:

1. Trigger the run on a schedule or an authorized manual request.
2. Check prerequisites (runner availability, required inputs, credentials, and destination access).
3. Start the approved test suite and capture its run identifier and logs.
4. Wait for completion, applying a defined timeout and bounded retry policy.
5. Validate the EOD file against a fixed schema and required-field rules.
6. Store the results and evidence in the designated repository or object store.
7. Generate a standard status summary and notify the appropriate team.
8. Route failed checks, missing evidence, or repeated execution failures to a human owner; do not silently mark the run successful.

The workflow should be idempotent where possible: each scheduled run has a unique identifier, and a retry must not create duplicate reports or overwrite evidence from another run.

## 3. Justification

- **Complexity:** The main process is a known sequence with stable rules and clear inputs/outputs. It does not require an agent to invent plans or decide among open-ended actions.
- **Cost:** A workflow uses predictable, bounded model usage—or no model call for deterministic validation—so operating cost is easier to estimate. An agent's repeated reasoning and tool calls would add cost without clear value.
- **Reliability:** Explicit transitions, schema validation, timeouts, retries, and audit logs make outcomes testable and reproducible. Critical pass/fail decisions remain rule-based.
- **Latency:** Scheduled execution and event-driven status checks avoid unnecessary reasoning loops. A fixed pipeline is likely to complete faster and with more consistent timing.
- **Scalability:** Independent test suites or batches can be queued and processed with controlled concurrency, while each run retains isolated evidence and status.
- **Operational risk:** Least-privilege credentials, approval for manual reruns, bounded retries, immutable run identifiers, and human escalation limit the impact of failures. The automation reports results; it does not independently change production data or waive failed checks.

An AI agent would be more appropriate only if the task later expands to interpreting highly variable, unstructured incidents and choosing among multiple investigative actions. That is not required for the core daily process.

## 4. Architecture Pattern

**Not applicable.** This is a workflow decision, so none of the agent patterns (prompt chaining, routing, parallelization, orchestrator-worker, or evaluator-optimizer) is needed. Use a state machine or orchestration pipeline with explicit success, retry, and human-review branches.

## 5. Success Metrics

Establish a baseline during a pilot, then measure:

- **On-time completion rate:** at least 98% of scheduled runs finish within the agreed operating window.
- **EOD validation accuracy:** 100% of required schema and completeness checks are enforced; zero invalid files reported as successful.
- **Evidence capture rate:** at least 99% of completed runs have logs and result artifacts stored and linked to the run ID.
- **Manual effort:** reduce routine operator handling time by at least 60% against the measured baseline.
- **Duplicate processing:** zero duplicate final reports for the same run ID.
- **Recovery:** at least 95% of transient failures recover within the configured retry policy; all unresolved failures create an actionable human escalation.
- **Auditability:** 100% of runs record trigger, timestamps, status transitions, validation outcome, and artifact location.

**Recommendation:** Deliver the workflow first, monitor these metrics over a pilot period, and reconsider agentic behavior only if evidence shows that unstructured decision-making—not predictable execution—is the main remaining bottleneck.
