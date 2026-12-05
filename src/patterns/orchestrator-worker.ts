import { ask } from "../lib/llm.js";

/** An orchestrator decomposes a goal, workers execute subtasks, and a merger combines results. */
export async function orchestratorWorker(goal: string) {
  const planText = await ask(
    "You are an orchestrator. Decompose the goal into 3 independent, focused worker tasks. Return a JSON array of short strings only.",
    goal
  );
  let tasks: string[];
  try {
    const parsed = JSON.parse(planText.match(/\[[\s\S]*\]/)?.[0] ?? "");
    if (!Array.isArray(parsed) || parsed.length === 0 || !parsed.every(x => typeof x === "string")) throw new Error();
    tasks = parsed.slice(0, 5);
  } catch {
    tasks = ["Identify requirements and constraints.", "Develop the solution approach.", "Review risks and validation steps."];
  }
  const workerResults = await Promise.all(tasks.map(async (task, index) => ({
    task, output: await ask("You are a specialist worker. Complete only the assigned subtask; be specific.", `Overall goal: ${goal}\nYour task: ${task}`)
  })));
  const final = await ask(
    "You are the orchestrator. Merge worker outputs into one coherent solution. Remove duplication and call out unresolved gaps.",
    workerResults.map((w, i) => `Worker ${i + 1}: ${w.task}\n${w.output}`).join("\n\n")
  );
  return { tasks, workerResults, final };
}
