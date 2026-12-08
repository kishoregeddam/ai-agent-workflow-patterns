# Five Core AI Agent Workflow Patterns

A from-scratch implementation of the five foundational agent workflow patterns in the project brief. The project uses **AI SDK Core** directly (no agent orchestration framework) with TypeScript and the OpenAI provider.

## Patterns

| Pattern | Implementation | Core idea |
|---|---|---|
| Prompt Chaining | `src/patterns/prompt-chaining.ts` | Sequential stages; each stage consumes the previous stage's output |
| Routing | `src/patterns/routing.ts` | Classify a request, then dispatch it to a specialized workflow |
| Parallelization | `src/patterns/parallelization.ts` | Run independent analyses concurrently and synthesize them |
| Orchestrator-Worker | `src/patterns/orchestrator-worker.ts` | Decompose a goal, delegate subtasks to workers, merge results |
| Evaluator-Optimizer | `src/patterns/evaluator-optimizer.ts` | Draft, evaluate, and iteratively improve with a bounded loop |

## Enterprise AI Stakeholder & Productization Strategy Review

A 1,793-word executive strategy memo prepared against the stakeholder management and productization assessment brief. It includes the stakeholder influence/interest matrix, engagement and escalation plan, ten-dimension adoption scorecard, enterprise productization/readiness assessment, and prioritized 90-day action plan. The scenario is treated as an internal AI knowledge assistant; assumptions and evidence gaps are explicitly identified.

**[Read the final strategy review](docs/ENTERPRISE-AI-STAKEHOLDER-PRODUCTIZATION-REVIEW.md)**

## Executive stakeholder demo & productization workshop

The selected business use case is daily regression-test execution and end-of-day (EOD) evidence processing. The architecture decision memo recommends a deterministic workflow rather than an autonomous agent for this predictable, control-sensitive process.

**Start here:**
1. [One-page executive summary](docs/EXECUTIVE-SUMMARY.md) — recommendation and readiness snapshot.
2. [Executive demo deck and 6-minute script](docs/EXECUTIVE-DEMO.md) — presentation artifact, walkthrough, evidence boundaries, and live-demo checklist.
3. [Productization workshop facilitator guide](docs/WORKSHOP-FACILITATOR-GUIDE.md) — 30-minute agenda and expected outputs.
4. [Stakeholder feedback and decision log](docs/STAKEHOLDER-FEEDBACK-LOG.md) — capture feedback, objections, decisions, and follow-ups.
5. [Productization plan](docs/PRODUCTIZATION-PLAN.md) — scope, release gates, onboarding, adoption, metrics, support, operations, risks, dependencies, mitigations, and backlog.

**Evidence transparency:** The demo is a high-fidelity presentation walkthrough. No live stakeholder session, recording, production integration, or pilot metric is claimed. The feedback log is a ready-to-use template until a real workshop is held. Proposed metrics are targets, not achieved results.

## Assessment: Workflow vs. AI Agent Decision Memo

See [docs/DECISION-MEMO.md](docs/DECISION-MEMO.md) for the architecture decision and measurable success metrics.

## Requirements

- Node.js 20+
- An OpenAI API key

## Setup

```bash
npm install
cp .env.example .env
# Add your OPENAI_API_KEY to .env
npm run build
```

Set `OPENAI_MODEL` in `.env` to select another model supported by your OpenAI account. The default is `gpt-4o-mini`.

## Run

Run all five examples:

```bash
npm run dev
```

Run one pattern:

```bash
npm run dev -- chaining
npm run dev -- routing
npm run dev -- parallel
npm run dev -- orchestrator
npm run dev -- evaluator
```

Build and run the compiled JavaScript:

```bash
npm run build
npm start
```

## Project structure

```text
src/
  index.ts
  lib/llm.ts
  patterns/
    prompt-chaining.ts
    routing.ts
    parallelization.ts
    orchestrator-worker.ts
    evaluator-optimizer.ts
docs/
  DECISION-MEMO.md
  PATTERNS.md
  EXECUTION.md
  REFLECTION.md
  EXECUTIVE-DEMO.md
  EXECUTIVE-SUMMARY.md
  WORKSHOP-FACILITATOR-GUIDE.md
  STAKEHOLDER-FEEDBACK-LOG.md
  PRODUCTIZATION-PLAN.md
```

## Design notes

- Each workflow is a standalone async function and returns intermediate artifacts as well as its final answer, making the control flow inspectable.
- `Promise.all` is used only where tasks are independent.
- The orchestrator validates the planner's JSON and falls back to a small safe plan if parsing fails.
- The evaluator-optimizer has a maximum iteration count to prevent unbounded cost and latency.
- The shared `ask` helper keeps provider setup in one place.

## Security and cost

Keep API keys in `.env`; never commit the file. Review model-generated plans and outputs before using them for consequential actions. Parallel calls and refinement loops can increase token usage; tune task count and iteration limits for your use case.

## References

- [AI SDK documentation](https://ai-sdk.dev/docs/introduction)
- [AI SDK Core](https://ai-sdk.dev/docs/ai-sdk-core/overview)
- [AI SDK 6 migration guide](https://ai-sdk.dev/docs/migration-guides/migration-guide-6-0)
- [Scrum Guide — Sprint Review](https://scrumguides.org/scrum-guide.html)
- [SAFe System Demo](https://framework.scaledagile.com/system-demo/)
- [Prosci ADKAR](https://www.prosci.com/methodology/adkar)
- [Google HEART metrics](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/)
- [Aha! product launch checklist](https://www.aha.io/roadmapping/guide/release-management/what-is-a-good-product-launch-checklist)

