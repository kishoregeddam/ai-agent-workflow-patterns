import { ask } from "../lib/llm.js";

/** Each stage consumes the previous stage's output. */
export async function promptChaining(topic: string) {
  const outline = await ask("You are a concise research planner. Return a 4-point outline.", `Create an outline about: ${topic}`);
  const draft = await ask("You are a technical writer. Expand the supplied outline into a clear short explanation.", outline);
  const final = await ask("You are an editor. Improve clarity and remove repetition without adding unsupported claims.", draft);
  return { outline, draft, final };
}
