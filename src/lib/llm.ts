import "dotenv/config";
import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";

const provider = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
export const model = provider(process.env.OPENAI_MODEL || "gpt-4o-mini");

export async function ask(system: string, prompt: string): Promise<string> {
  const result = await generateText({ model, system, prompt, temperature: 0.2 });
  return result.text.trim();
}

export function requireApiKey(): void {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing. Copy .env.example to .env and add your key.");
  }
}
