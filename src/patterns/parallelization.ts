import { ask } from "../lib/llm.js";

/** Independent analyses run concurrently; a final call synthesizes them. */
export async function parallelization(topic: string) {
  const tasks = [
    ["opportunities", "Identify the main opportunities and benefits."],
    ["risks", "Identify the main risks, limitations, and failure modes."],
    ["implementation", "Suggest a practical implementation plan."]
  ] as const;
  const results = await Promise.all(tasks.map(async ([name, instruction]) => ({
    name, result: await ask(instruction, topic)
  })));
  const synthesis = await ask(
    "Synthesize the independent findings into a balanced, actionable response. Resolve overlaps and preserve important disagreements.",
    results.map(x => `## ${x.name}\n${x.result}`).join("\n\n")
  );
  return { results, synthesis };
}
