# Executive Stakeholder Demo — Daily Test Run & EOD Evidence Workflow

**Audience:** Operations leadership, QA / automation leads, platform engineering, security, service owners  
**Duration:** 6 minutes (within the 5–8 minute brief)  
**Format:** Slide-by-slide presentation artifact plus live walkthrough script  
**Decision sought:** Approve a time-boxed pilot with release gates; do not authorize broad production launch yet.

> **Evidence boundary:** The repository currently demonstrates five AI SDK workflow patterns. The daily test-run/EOD workflow is the selected business use case from the existing architecture decision memo. This artifact is a high-fidelity product walkthrough and proposed target-state demo, not proof that the production integration is already implemented. Replace illustrative screens/data with a real, access-controlled run before claiming operational performance.

## Demo storyline and slides

### Slide 1 — The operational problem (0:00–0:40)
**Daily regression runs should produce trusted evidence, not manual follow-up work.**

- Users: QA / automation operators, test leads, release managers, operations stakeholders.
- Today: scheduled or manual starts, prerequisite checks, status monitoring, EOD file validation, evidence upload, and completion/exception communication can require repeated manual handling.
- Consequence: delayed triage, inconsistent reporting, missing evidence, duplicate handling, and unclear ownership.
- Product goal: one traceable run record from authorized trigger to validated EOD evidence and stakeholder notification.

**Say:** “We are not trying to make an AI agent autonomously operate a critical test process. We are productizing a controlled workflow that makes each run observable, repeatable, and auditable.”

### Slide 2 — Value and measurable outcomes (0:40–1:20)
**Proposed pilot targets — not yet measured results**

| Outcome | Proposed target | Measurement |
|---|---:|---|
| On-time completion | ≥98% | Runs completed within agreed operating window / scheduled runs |
| EOD validation | 100% enforced checks | Required schema/completeness checks; zero invalid files marked successful |
| Evidence capture | ≥99% | Completed runs with logs and artifacts linked to run ID |
| Routine operator effort | ≥60% reduction | Baseline vs pilot time study |
| Duplicate final reports | 0 | Duplicate report count per run ID |
| Transient recovery | ≥95% | Transient failures recovered within bounded retry policy |
| Auditability | 100% | Runs with trigger, timestamps, transitions, validation result, artifact location |

**Say:** “These are acceptance targets. We will establish a baseline and report actuals; we are not presenting targets as achieved performance.”

### Slide 3 — The workflow at a glance (1:20–2:00)
1. Authorized schedule/manual trigger creates a unique run ID.
2. Prerequisites checked: runner, inputs, credentials, destination access.
3. Approved suite starts; run ID and logs are captured.
4. Completion is monitored with timeout and bounded retry.
5. EOD file is validated against a fixed schema and required fields.
6. Results and evidence are stored against the run ID.
7. Standard completion/exception summary is generated and sent.
8. Failed checks or exhausted retries route to a named human owner.

**Show:** the state progression: `REQUESTED → PREFLIGHT → RUNNING → VALIDATING → PUBLISHING → COMPLETED`; exception branch: `RETRY_PENDING → HUMAN_REVIEW / FAILED`.

### Slide 4 — Focused walkthrough (2:00–4:00)
**Use one representative run. All identifiers and records in this script are illustrative.**

1. Submit an authorized manual run request (or show the scheduled trigger).
2. Show the generated run ID and preflight checklist. Demonstrate that a missing runner or inaccessible destination blocks start and produces an actionable reason.
3. Show the execution status and timestamped log link.
4. Show a valid EOD file passing schema/completeness checks.
5. Show the evidence bundle linked to the same run ID and the generated completion summary.
6. Show one negative path: required field missing or transient storage failure. The workflow must not report success; it retries only within policy and escalates when unresolved.

**Operator narration:** “The system can automate repeatable checks and evidence handling. A human still owns exceptions, reruns requiring approval, and any consequential release decision.”

### Slide 5 — What is ready vs. what is not (4:00–4:45)

| Area | Current evidence/status |
|---|---|
| Five AI SDK workflow patterns | Source code exists in this repository; local execution requires a user-supplied API key |
| Workflow-vs-agent architecture decision | Documented in `docs/DECISION-MEMO.md` |
| Proposed run lifecycle and control points | Specified in this walkthrough and productization plan |
| Production scheduler/runner/storage/notification integrations | Not evidenced by this repository; implementation and access validation required |
| EOD schema and representative test fixtures | Must be confirmed with process owner and added before pilot |
| Live end-to-end performance and user evidence | Not measured; pilot evidence required |
| Security, operational support, alerting, recovery | Design gates defined; operational sign-off pending |

### Slide 6 — Risks and controls (4:45–5:25)
- **False success / malformed EOD:** schema validation; fail closed; human escalation.
- **Duplicate or overwritten evidence:** immutable run ID, idempotency key, append-only artifact naming, retention controls.
- **Credential / access failure:** least privilege, managed secrets, preflight checks, rotation owner.
- **Runner or storage outage:** bounded retries, timeout, alerting, documented recovery runbook.
- **AI-generated summary error:** summary is advisory; derive status from deterministic fields; human review for exceptions.
- **Scope creep into autonomous operations:** no production data changes, no auto-waiver of failed tests, no unapproved reruns.

### Slide 7 — Productization workshop and decision (5:25–6:00)
**Decision requested:** authorize a limited pilot only after the release gates in `docs/PRODUCTIZATION-PLAN.md` are met.

Workshop outputs:
- Confirm target user and pilot process owner.
- Agree the EOD schema, run window, severity/exception ownership, and baseline.
- Assign integration, security, operations, and adoption owners.
- Rank the next backlog using value, risk reduction, dependency, and effort.
- Record decisions and dissent in `docs/STAKEHOLDER-FEEDBACK-LOG.md`.

**Close:** “Recommendation: launch with conditions for a controlled pilot, not a general production release. Expand only after the evidence supports the targets.”

## Live demo checklist
- [ ] Use a non-production environment and synthetic or approved masked data.
- [ ] Confirm access to scheduler, runner, evidence store, and notification sandbox.
- [ ] Have one successful run and one controlled negative-path fixture.
- [ ] Show run ID continuity from trigger through artifacts and summary.
- [ ] Show logs, timestamps, validation result, and human escalation.
- [ ] Do not expose credentials, customer data, internal endpoints, or personal information.
- [ ] If live integrations are unavailable, use the slide walkthrough and label all screens/records as illustrative.

## Presenter notes
Keep the demo focused on one end-to-end workflow and one failure path. Do not tour all five AI SDK pattern examples: they are learning artifacts, not the proposed production architecture. Invite stakeholders to challenge assumptions and record feedback verbatim in the feedback log.

## Presentation artifact / recording
This Markdown deck and timed script are the durable presentation artifact required for review. No recording is claimed. Add an approved recording URL here after a real session: **Pending — no stakeholder session recording supplied.**
