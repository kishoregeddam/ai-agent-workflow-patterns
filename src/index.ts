import { requireApiKey } from "./lib/llm.js";
import { promptChaining } from "./patterns/prompt-chaining.js";
import { routing } from "./patterns/routing.js";
import { parallelization } from "./patterns/parallelization.js";
import { orchestratorWorker } from "./patterns/orchestrator-worker.js";
import { evaluatorOptimizer } from "./patterns/evaluator-optimizer.js";

const examples: Record<string, string> = {
  chaining: "Explain how an API request travels through a web application.",
  routing: "Write a Python function to remove duplicates while preserving order.",
  parallel: "Assess whether a small business should adopt an AI customer-support assistant.",
  orchestrator: "Design a practical plan to launch a secure internal knowledge assistant.",
  evaluator: "Write a concise checklist for reviewing a production API before release."
};

async function main() {
  requireApiKey();
  const pattern = process.argv[2] || "all";
  const selected = pattern === "all" ? Object.keys(examples) : [pattern];
  for (const name of selected) {
    if (!(name in examples)) throw new Error(`Unknown pattern '${name}'. Choose: ${Object.keys(examples).join(", ")}, all`);
    console.log(`\n===== ${name.toUpperCase()} =====`);
    let result: unknown;
    switch (name) {
      case "chaining": result = await promptChaining(examples[name]); break;
      case "routing": result = await routing(examples[name]); break;
      case "parallel": result = await parallelization(examples[name]); break;
      case "orchestrator": result = await orchestratorWorker(examples[name]); break;
      case "evaluator": result = await evaluatorOptimizer(examples[name]); break;
    }
    console.log(JSON.stringify(result, null, 2));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
