# Reflection

Building the five patterns with direct model calls makes the orchestration logic visible rather than hiding it behind an agent framework.

## Challenges

- **Unstructured model responses:** classifiers and planners can return extra prose or malformed JSON. The implementations normalize route labels, validate task arrays, and provide a fallback plan.
- **Coordination:** sequential stages must pass the correct intermediate result forward; parallel stages must remain independent before synthesis.
- **Quality loops:** evaluator feedback needs a clear scoring rubric and a hard stop condition. The implementation uses a threshold and iteration cap.
- **Observability:** returning intermediate outputs makes it easier to understand where a workflow failed and why it produced its final answer.

## Lessons learned

- Use chaining when later work depends on earlier work.
- Use routing when requests need materially different instructions or capabilities.
- Use parallelization only for independent work, then synthesize.
- Use an orchestrator when a goal must be decomposed into specialist subtasks.
- Use evaluator-optimizer when a measurable review-and-revision cycle is valuable.
- Bound concurrency, retries, and refinement loops to control latency and cost.

## Next improvements

Add structured output schemas for route decisions and plans, request-level tracing, cancellation and timeout handling, retries with backoff, token/cost telemetry, and deterministic tests using mocked language models. For production use, validate important outputs against trusted data and human review.
