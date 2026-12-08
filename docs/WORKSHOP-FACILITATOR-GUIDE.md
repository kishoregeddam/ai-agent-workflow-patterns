# Productization Workshop — Facilitator Guide

**Duration:** 30 minutes  
**Participants:** Business owner, QA/test lead, automation engineering, platform/SRE, security, support/service owner, operator representative, change/adoption lead.  
**Output:** Confirmed pilot scope, decision log, named owners, release blockers, and ranked backlog.

## Preparation
- Share [Executive Demo](EXECUTIVE-DEMO.md), [Executive Summary](EXECUTIVE-SUMMARY.md), and [Productization Plan](PRODUCTIZATION-PLAN.md).
- Bring a representative successful run and one controlled failure-path walkthrough if available.
- Bring the proposed EOD schema, run-window expectations, current support model, and baseline data. If unavailable, record as a dependency rather than assuming.
- Open [Stakeholder Feedback Log](STAKEHOLDER-FEEDBACK-LOG.md).

## Agenda and facilitation prompts

### 1. Problem and outcomes — 5 minutes
- Who experiences the problem most?
- Which manual steps consume the most time or create the greatest risk?
- Are the proposed metrics meaningful? What baseline period is representative?

### 2. Workflow inspection — 8 minutes
- Is the run lifecycle complete?
- What should happen when preflight fails, the runner times out, the EOD file is invalid, or evidence publication fails?
- Which states require human approval?
- Can every result be traced to one immutable run ID?

### 3. Release readiness — 7 minutes
- Who owns the EOD contract and schema changes?
- What data may be stored, who may access it, and how long is it retained?
- What are the required support hours, severity levels, and escalation targets?
- Which security and operational approvals are mandatory?

### 4. Prioritization — 7 minutes
Rank each backlog item using:
- Business/user value (1–5)
- Risk reduction (1–5)
- Dependency criticality (1–5)
- Effort (1–5; higher means more effort)

Prioritize blockers and high-risk controls before convenience features. Do not treat the score as an automatic decision; capture rationale and dissent.

### 5. Decision read-back — 3 minutes
Confirm:
- Pilot scope and success measures.
- Go/no-go conditions.
- Decision approvers.
- Owner and due date for every P0 action.
- Unresolved objections and next review date.

## Required outputs
1. Completed feedback and decision log.
2. Approved or amended pilot scope.
3. Named owners for product, schema, security, operations, support, and adoption.
4. Prioritized backlog with dependencies and acceptance evidence.
5. Updated executive summary recommendation.

## Facilitation guardrails
- Distinguish evidence from assumptions and targets.
- Do not invent stakeholder consensus.
- A failed validation must never be presented as success.
- Keep AI-generated explanations advisory; deterministic run status is authoritative.
- Escalate unresolved security, evidence-integrity, and ownership questions as release blockers.
