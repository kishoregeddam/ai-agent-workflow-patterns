# Productization Plan — Daily Test Run & EOD Evidence Workflow

**Status:** Proposed plan; readiness is conditional.  
**Product decision:** Launch with conditions as a controlled pilot after release gates pass. Not approved for broad production rollout.  
**Scope basis:** Existing architecture decision memo in `docs/DECISION-MEMO.md`. This plan distinguishes documented design from integrations and metrics that still require evidence.

## 1. Product goal and target users

Deliver a reliable, auditable workflow for a recurring regression-test run: authorized trigger → prerequisite checks → execution → EOD validation → evidence storage → status communication → human-owned exception handling.

| User | Need | Product outcome |
|---|---|---|
| QA / automation operator | Start/monitor runs and resolve exceptions | Clear status, actionable failure reason, less routine handling |
| Test lead / QA manager | Trust completeness and run history | Consistent validation and run-level evidence |
| Release / operations manager | Know whether evidence is complete | Timely, traceable summary; no hidden failures |
| Platform / support engineer | Diagnose and recover failures | Logs, correlation IDs, alerts, runbook |
| Security / governance | Control access and audit actions | Least privilege, secret management, immutable audit events |

## 2. Launch scope

### In scope for pilot
- One agreed regression suite and one environment.
- Scheduled trigger plus authorized manual trigger.
- Unique run ID and idempotent processing.
- Preflight checks for runner, required inputs, credentials, and evidence destination.
- Execution status, timestamps, logs, timeout, and bounded retry.
- Fixed EOD schema/completeness validation; fail closed.
- Evidence bundle stored and linked to run ID.
- Standard completion/exception summary.
- Human escalation for failed checks, missing evidence, exhausted retries, and approval-required reruns.
- Basic operational dashboard/report and audit trail.

### Out of scope for pilot
- Autonomous agent deciding which production action to take.
- Automatic waiver of failed tests or release approvals.
- Unapproved reruns or changes to production data.
- Multiple suites/environments, broad multi-tenant rollout, predictive analytics, or complex incident investigation.
- AI-generated pass/fail decisions. Deterministic validation remains authoritative.

## 3. Architecture and operating principles

Use a deterministic state machine/orchestration pipeline. AI may assist with drafting a concise explanation from already-validated structured fields, but cannot change the underlying status.

**Proposed state model**

`REQUESTED → PREFLIGHT → RUNNING → VALIDATING → PUBLISHING → COMPLETED`

Exception states: `BLOCKED`, `RETRY_PENDING`, `HUMAN_REVIEW`, `FAILED`, `CANCELLED`.

**Required controls**
- Stable unique run ID and idempotency key on every trigger.
- Explicit state transitions and timestamped audit events.
- Configured timeout and bounded retry count/backoff.
- Schema versioning and deterministic required-field validation.
- No success status until execution, validation, and evidence publication are complete.
- Separate operational status from test pass/fail outcome.
- Least-privilege service identities and managed secrets; no secrets in logs.
- Human approval for reruns outside the retry policy and for consequential release decisions.
- Correlation between run ID, runner logs, EOD file, evidence objects, and notification.
- Retention, access, and deletion policy agreed with data owner.

## 4. Release criteria and acceptance gates

| Gate | Pass condition | Evidence required | Owner (role) |
|---|---|---|---|
| Functional | Happy path and defined exception paths work end-to-end | Test cases, run records, screenshots/logs | Engineering lead |
| Data quality | 100% of required schema/completeness checks enforced; malformed file never marked successful | Valid/invalid fixture results | QA lead |
| Reliability | Timeout, bounded retry, idempotency, and recovery verified | Fault-injection results; duplicate check | SRE / platform |
| Evidence | ≥99% completed runs have complete artifacts linked to run ID | Pilot evidence audit | QA operations |
| Performance | ≥98% on-time completion during agreed window | Baseline and pilot run report | Product owner |
| Efficiency | ≥60% reduction in routine operator handling time | Before/after time study | Operations lead |
| Security | Access review, secrets, logging, retention, and threat review approved | Security sign-off | Security |
| Support | Alert routing, escalation, runbook, on-call and ownership confirmed | Tabletop exercise and support sign-off | Service owner |
| Adoption | Pilot users trained; usage and feedback mechanism active | Attendance, quick-start, feedback log | Change lead |
| Governance | No auto-waiver, no unapproved reruns, clear rollback/disable path | Control test and approval record | Business owner |

All criteria are gates, not claims of achieved results. Any critical security, evidence-integrity, or false-success defect blocks release.

## 5. Onboarding and adoption

1. Identify a named pilot owner and 3–5 representative operators/test leads (final cohort to be agreed).
2. Publish a one-page quick start: request run, read status, locate evidence, interpret exceptions, escalate.
3. Run a 30-minute operator walkthrough using synthetic data and one negative-path exercise.
4. Provide a role-based access guide and support contact/escalation path.
5. Collect weekly user feedback: task completion, confusion points, trust in evidence, and manual workarounds.
6. Review adoption and outcome metrics at weekly pilot check-ins; adapt onboarding before expanding.

Apply Prosci ADKAR as a change checklist:
- **Awareness:** explain why manual evidence handling is changing.
- **Desire:** involve operators in workflow design and exception policy.
- **Knowledge:** provide role-based training and runbooks.
- **Ability:** supervised practice and first-run support.
- **Reinforcement:** publish pilot outcomes, resolve feedback, and reinforce the standard process.

## 6. Metrics and instrumentation

Use a Google HEART-inspired structure (Goal → Signal → Metric). Establish baseline before pilot; report numerator, denominator, time window, and exclusions.

| Goal | Signal | Metric / proposed target |
|---|---|---|
| Happiness / trust | Operators report clear, trustworthy status | ≥4/5 average pilot pulse score; response rate disclosed |
| Engagement | Intended users use the workflow for eligible runs | ≥90% eligible pilot runs initiated through workflow |
| Adoption | Pilot cohort completes onboarding and first run | 100% cohort trained; ≥90% complete first run without unplanned assistance |
| Retention | Users continue using standard workflow | ≥90% of eligible runs use workflow by final pilot week |
| Task success | Run finishes with valid evidence and correct summary | ≥98% on-time; ≥99% evidence capture; 100% validation checks enforced |
| Operational efficiency | Less routine handling | ≥60% reduction vs measured baseline |
| Safety / quality | No false-success or duplicate reporting | Zero invalid files marked successful; zero duplicate final reports per run ID |

Instrument: trigger source, actor/service identity, run ID, state transition timestamps, retry count, runner outcome, validation outcome, artifact URI/reference, notification outcome, exception category, and manual intervention duration. Do not log secrets or unnecessary personal/customer data.

## 7. Support and operations model

| Area | Proposed responsibility |
|---|---|
| Product owner | Scope, outcomes, backlog, release decision |
| Engineering / automation | Workflow implementation, tests, integrations, defect fixes |
| QA operations | EOD schema ownership, validation fixtures, pilot execution |
| Platform / SRE | Runner, scheduler, storage availability, monitoring, recovery |
| Security | Identity/access, secrets, audit, retention review |
| Service desk / support | Intake, triage, routing, known-error articles |
| Business owner | Exception policy, rerun approvals, pilot acceptance |

**Support tiers**
- L1: operator checks run status, captures run ID, follows quick-start and known-error guide.
- L2: automation/platform investigates runner, scheduler, credentials, storage, or integration faults.
- L3: engineering resolves code defects and schema/contract issues.
- Security incidents follow the organization's incident process, not the routine support queue.

**Operational readiness:** alert on blocked/failed runs, timeout, retry exhaustion, invalid EOD, missing evidence, and notification failure. Define severity, response hours, on-call coverage, recovery objectives, and escalation contacts before pilot start. These values require stakeholder agreement; do not assume 24×7 coverage.

## 8. Risks, dependencies, mitigations

| Risk / dependency | Impact | Mitigation / exit condition |
|---|---|---|
| Scheduler or runner availability | Run cannot start or finish | Preflight, health monitoring, owner and recovery runbook |
| Credential/access provisioning | Blocked execution or publication | Managed secrets, least privilege, rotation owner, preflight |
| EOD schema ambiguity or drift | False pass / failed validation | Named schema owner, versioned contract, positive/negative fixtures |
| Storage permissions or outage | Evidence missing | Preflight, bounded retry, publication gate, escalation |
| Duplicate triggers / retries | Duplicate reports or overwritten evidence | Idempotency key, immutable run ID, deduplication tests |
| Misleading AI summary | Stakeholders misunderstand result | Deterministic status fields authoritative; summary advisory and reviewable |
| Unclear exception ownership | Long unresolved failures | Named owner per exception category and escalation SLA |
| Adoption resistance / shadow process | Benefits not realized | Operator co-design, training, feedback loop, usage metrics |
| No baseline / unreliable metrics | Cannot prove value | Baseline time study and metric definitions before pilot |
| Over-broad rollout | Operational risk grows too early | One suite/one environment pilot; staged expansion gates |

## 9. Prioritized backlog

Scoring method: value and risk reduction first; dependencies and effort inform sequencing. Priority is provisional until workshop owners confirm.

| Priority | Backlog item | Why now | Acceptance evidence |
|---:|---|---|---|
| P0 | Confirm EOD schema, version, owner, and fixtures | Blocks validation implementation | Approved schema + valid/invalid test fixtures |
| P0 | Build end-to-end run ID, state machine, and audit events | Core traceability | One run trace across every state |
| P0 | Integrate scheduler, runner, and evidence store in non-prod | Core product workflow | Successful and failed integration tests |
| P0 | Implement idempotency, timeout, bounded retry, fail-closed validation | Prevents integrity/reliability failures | Fault-injection and duplicate tests |
| P0 | Security/access/secret review | Required release gate | Written approval and least-privilege evidence |
| P1 | Alerting, dashboards, runbook, escalation ownership | Enables support | Tabletop exercise passed |
| P1 | Standard summary and notification integration | Completes user workflow | Sandbox notification and content review |
| P1 | Baseline and HEART metric instrumentation | Proves business value | Baseline report and metric dashboard |
| P1 | Operator quick start and training | Enables adoption | Pilot cohort trained |
| P2 | Multi-suite / multi-environment configuration | Scale after pilot | Repeatable onboarding and isolation tests |
| P2 | Optional AI explanation of exception context | Reduce triage effort only if safe | Human-reviewed evaluation; no status authority |

## 10. Pilot sequence and decision checkpoints

- **Phase 0 — Align (1 week, indicative):** confirm scope, owners, baseline, schema, security classification, support hours.
- **Phase 1 — Build and verify (2–3 weeks, indicative):** integrate one suite/environment, add controls, test positive and negative paths.
- **Phase 2 — Controlled pilot (2 weeks, indicative):** small cohort, daily monitoring, weekly feedback, incident review.
- **Phase 3 — Go/no-go:** evaluate all gates and targets. Expand only with business, engineering, operations, and security sign-off.

Indicative durations are planning assumptions, not commitments. Re-estimate after dependency discovery.

## 11. Workshop decisions to obtain
- Which suite/environment and run window are in pilot scope?
- Who owns the EOD schema and exception categories?
- What is the required support window and escalation response target?
- Which reruns require human approval?
- What baseline period and sample size will be used?
- Who signs each release gate and final pilot exit?
- What data retention and access policy applies to evidence?

## Frameworks used
- **Scrum Guide — Sprint Review:** use the review to inspect the increment against the goal, discuss changes in the environment, and adapt the backlog with stakeholders. The workshop below converts feedback into prioritized backlog decisions.
- **Prosci ADKAR:** structure adoption work across Awareness, Desire, Knowledge, Ability, and Reinforcement.
- **Google HEART:** connect user-centered goals to observable signals and measurable outcomes.
- **Aha! release planning checklist:** use launch readiness across product, communication, support, and operational preparation.

References: [Scrum Guide](https://scrumguides.org/scrum-guide.html) · [Prosci ADKAR](https://www.prosci.com/methodology/adkar) · [Google HEART paper](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) · [Aha! product launch checklist](https://www.aha.io/roadmapping/guide/release-management/what-is-a-good-product-launch-checklist)
