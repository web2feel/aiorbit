import { createAgentUIStreamResponse } from "ai";
import { chatAgent, createAgentWithModel } from "@/ai/agent";
import { ModelId, getDefaultModel } from "@/ai/models";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, modelId } = await req.json();

  // Use the specified model or fall back to default
  const selectedModelId: ModelId = modelId || getDefaultModel();
  const agent = createAgentWithModel(selectedModelId);

  return createAgentUIStreamResponse({
    agent,
    uiMessages: messages,
  });
}
