import { ask } from "../lib/llm.js";

/** Draft -> evaluate -> revise until threshold or the bounded iteration limit. */
export async function evaluatorOptimizer(task: string, maxIterations = 3) {
  let draft = await ask("Create a strong first draft that fulfils the user's task.", task);
  const history: Array<{ iteration: number; score: number; feedback: string }> = [];
  for (let iteration = 1; iteration <= maxIterations; iteration++) {
    const evaluation = await ask(
      "Evaluate the candidate against correctness, completeness, clarity, and relevance. Return JSON only: {\"score\": number from 1 to 10, \"feedback\": \"specific feedback\"}. Be strict.",
      `Task: ${task}\nCandidate:\n${draft}`
    );
    let score = 0;
    let feedback = "Improve correctness, completeness, and clarity.";
    try {
      const data = JSON.parse(evaluation.match(/\{[\s\S]*\}/)?.[0] ?? "");
      score = Math.max(1, Math.min(10, Number(data.score) || 0));
      feedback = String(data.feedback || feedback);
    } catch { /* malformed evaluator output triggers another improvement pass */ }
    history.push({ iteration, score, feedback });
    if (score >= 8) break;
    draft = await ask(
      "Improve the candidate using the evaluator feedback. Preserve correct content; do not invent facts.",
      `Task: ${task}\nCurrent candidate:\n${draft}\nEvaluator feedback:\n${feedback}`
    );
  }
  return { final: draft, history };
}
