# Execution and Log Capture

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `OPENAI_API_KEY`.
4. Run `npm run build` to type-check and compile.
5. Run `npm run dev` to execute all five examples, or pass one pattern name as shown in the README.

The CLI prints a heading and the returned JSON for each pattern. Intermediate stages, routes, worker results, and evaluator scores are included to make each workflow observable.

## Capture execution logs

Capture a terminal transcript after configuring a valid API key:

```bash
npm run build
npm run dev 2>&1 | tee execution.log
```

For individual pattern evidence:

```bash
npm run dev -- chaining 2>&1 | tee chaining.log
npm run dev -- routing 2>&1 | tee routing.log
npm run dev -- parallel 2>&1 | tee parallel.log
npm run dev -- orchestrator 2>&1 | tee orchestrator.log
npm run dev -- evaluator 2>&1 | tee evaluator.log
```

**Evidence status:** this repository contains reproducible commands and output instrumentation. A live provider run requires the repository user to supply their own API key; no live model execution is claimed by this document. Add your generated terminal logs or screenshots here after running the project locally.
