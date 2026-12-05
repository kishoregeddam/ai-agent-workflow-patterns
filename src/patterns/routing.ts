import { ask } from "../lib/llm.js";

export type Route = "code" | "math" | "writing" | "general";

/** A lightweight classifier selects a specialized downstream workflow. */
export async function routing(request: string) {
  const raw = await ask(
    "Classify the request into exactly one label: code, math, writing, general. Return only the label.",
    request
  );
  const match = raw.toLowerCase().match(/\b(code|math|writing|general)\b/);
  const route: Route = (match?.[1] as Route) ?? "general";
  const instructions: Record<Route, string> = {
    code: "Act as a senior software engineer. Give a correct, maintainable solution and explain key choices.",
    math: "Solve carefully, show the essential steps, and verify the result.",
    writing: "Produce polished, audience-appropriate writing. Preserve the user's intent.",
    general: "Answer clearly, accurately, and directly."
  };
  const answer = await ask(instructions[route], request);
  return { route, answer };
}
