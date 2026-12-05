# Pattern Walkthroughs

These implementations use the AI SDK's `generateText` API as the model-call primitive. The workflow logic (sequencing, routing, fan-out/fan-in, delegation, and feedback) is implemented explicitly in application code.

## 1. Prompt Chaining

**Flow:** outline → draft → edit.

The first call creates a structured outline. The second call receives that outline and expands it. The third receives the draft and edits it. This pattern is useful when a task naturally decomposes into dependent stages and intermediate results can be inspected or validated.

**Trade-off:** predictable stages and easier debugging, at the cost of multiple sequential model round trips and accumulated latency.

## 2. Routing

**Flow:** request → classifier → specialized prompt → answer.

A classification call selects one of four routes: `code`, `math`, `writing`, or `general`. The selected route determines the system instruction for the answer call. The classifier output is constrained to a known set; unexpected output falls back to `general`.

**Trade-off:** specialized instructions improve task fit, but classification mistakes can send a request down the wrong path. Production systems should add confidence thresholds or a clarification/fallback path.

## 3. Parallelization

**Flow:** topic → {opportunities, risks, implementation} concurrently → synthesis.

Three independent calls analyze different dimensions of the same topic. `Promise.all` starts them together; a synthesis call combines the results.

**Trade-off:** wall-clock time can be lower than sequential execution, while token use and provider concurrency increase. Only independent tasks should be parallelized.

## 4. Orchestrator-Worker

**Flow:** goal → orchestrator plan → worker calls concurrently → orchestrator merge.

The orchestrator asks the model for a JSON array of subtasks. The application validates the response, caps the plan at five tasks, and uses a deterministic fallback plan if parsing fails. Each worker receives the overall goal and one assigned subtask. A final orchestrator call merges the worker results.

**Trade-off:** supports larger, decomposable goals, but planning quality and merge quality become important failure points. Real applications should add task budgets, worker timeouts, retries, and provenance.

## 5. Evaluator-Optimizer

**Flow:** task → draft → evaluator → (revise → evaluate)* → final.

The first call creates a draft. The evaluator scores it from 1–10 and gives feedback. If the score is below 8, the optimizer revises the draft and repeats. The loop stops when the threshold is met or the maximum number of iterations is reached. Every evaluation is returned in `history`.

**Trade-off:** improves quality on criteria the evaluator can judge, but adds cost and can reinforce evaluator bias. The iteration cap prevents an infinite loop; important outputs still need external validation.

## Shared implementation

`src/lib/llm.ts` creates the OpenAI provider and exposes a small `ask(system, prompt)` helper backed by AI SDK Core's `generateText`. No agent framework hides the workflow control flow.
