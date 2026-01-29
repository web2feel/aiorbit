import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import { anthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";

// GitHub Models uses OpenAI-compatible API
const github = createOpenAI({
  baseURL: "https://models.inference.ai.azure.com",
  apiKey: process.env.GITHUB_TOKEN,
});

export type ModelId =
  | "gpt-4o-mini"
  | "gpt-4o"
  | "gemini-2.0-flash"
  | "gemini-1.5-pro"
  | "claude-sonnet-4-20250514"
  | "claude-3-5-haiku-20241022"
  | "github-gpt-4o-mini"
  | "github-gpt-4o";

export interface ModelConfig {
  id: ModelId;
  name: string;
  provider: string;
  description: string;
}

export const models: ModelConfig[] = [
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    description: "Fast and affordable",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    description: "Most capable GPT model",
  },
  {
    id: "gemini-2.0-flash",
    name: "Gemini 2.0 Flash",
    provider: "Google",
    description: "Fast and efficient",
  },
  {
    id: "gemini-1.5-pro",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    description: "Advanced reasoning",
  },
  {
    id: "claude-sonnet-4-20250514",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    description: "Balanced performance",
  },
  {
    id: "claude-3-5-haiku-20241022",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    description: "Fast and efficient",
  },
  {
    id: "github-gpt-4o-mini",
    name: "GPT-4o Mini (GitHub)",
    provider: "GitHub",
    description: "Via GitHub Models",
  },
  {
    id: "github-gpt-4o",
    name: "GPT-4o (GitHub)",
    provider: "GitHub",
    description: "Via GitHub Models",
  },
];

export function getModel(modelId: ModelId) {
  switch (modelId) {
    // OpenAI models
    case "gpt-4o-mini":
      return openai("gpt-4o-mini");
    case "gpt-4o":
      return openai("gpt-4o");

    // Google models
    case "gemini-2.0-flash":
      return google("gemini-2.0-flash");
    case "gemini-1.5-pro":
      return google("gemini-1.5-pro");

    // Anthropic models
    case "claude-sonnet-4-20250514":
      return anthropic("claude-sonnet-4-20250514");
    case "claude-3-5-haiku-20241022":
      return anthropic("claude-3-5-haiku-20241022");

    // GitHub models (OpenAI-compatible)
    case "github-gpt-4o-mini":
      return github("gpt-4o-mini");
    case "github-gpt-4o":
      return github("gpt-4o");

    default:
      return openai("gpt-4o-mini");
  }
}

export function getDefaultModel(): ModelId {
  return "gpt-4o-mini";
}
