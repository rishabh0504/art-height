import { SYSTEM_PROMPT } from "@/utils/common.constant";
import { streamText } from "ai";
import { createOllama } from "ollama-ai-provider";

const ollama = createOllama({
  baseURL: process.env.OLLAMA_ENPOINT,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      model: ollama("llama3.2:3b"), // ✅ most lightweight controllable option
      messages,
      system: SYSTEM_PROMPT,
      temperature: 0.2, // lower for strict obedience
      topP: 0.9,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error in chat API:", error);
    return new Response("Error processing request", { status: 500 });
  }
}
