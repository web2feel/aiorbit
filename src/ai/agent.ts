import { ToolLoopAgent, InferAgentUIMessage } from "ai";
import { tools } from "./tools";
import { getModel, ModelId, getDefaultModel } from "./models";

const systemInstructions = `You are a helpful AI assistant with access to various tools to help users.

Available capabilities:
- Get weather information for any location
- Perform mathematical calculations
- Look up stock prices
- Search the web for information

Be conversational and helpful. When using tools, explain what you're doing and present the results clearly.
If you're unsure about something, use the search tool to find more information.`;

// Create the AI agent with tools (default model)
export const chatAgent = new ToolLoopAgent({
  model: getModel(getDefaultModel()),
  instructions: systemInstructions,
  tools,
});

// Create an agent with a specific model
export function createAgentWithModel(modelId: ModelId) {
  return new ToolLoopAgent({
    model: getModel(modelId),
    instructions: systemInstructions,
    tools,
  });
}

// Export the UIMessage type for type-safe components
export type ChatUIMessage = InferAgentUIMessage<typeof chatAgent>;
