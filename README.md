# AI Agent Chat App

A modern AI agent chat application built with **Vercel AI SDK v6**, **Next.js 16**, and **TypeScript**. Features a beautiful chat interface with generative UI components that dynamically render based on AI tool calls.

## Features

- 🤖 **AI Agent with Tools** - Powered by AI SDK v6's `ToolLoopAgent` for multi-step reasoning
- 🎨 **Generative UI** - Dynamic tool result cards (weather, stocks, calculator, search)
- ⚡ **Real-time Streaming** - Messages stream in real-time as the AI responds
- 🎯 **Type-Safe** - Full TypeScript support with inferred types from tools
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS
- 🔄 **Multi-Model Support** - Switch between OpenAI, Google Gemini, Anthropic Claude, and GitHub Models

## Supported AI Models

| Provider      | Models                                  |
| ------------- | --------------------------------------- |
| **OpenAI**    | GPT-4o, GPT-4o Mini                     |
| **Google**    | Gemini 2.0 Flash, Gemini 1.5 Pro        |
| **Anthropic** | Claude Sonnet 4, Claude 3.5 Haiku       |
| **GitHub**    | GPT-4o, GPT-4o Mini (via GitHub Models) |

## Available Tools

The AI agent has access to the following tools:

| Tool            | Description                           |
| --------------- | ------------------------------------- |
| **Weather**     | Get current weather for any location  |
| **Calculator**  | Perform mathematical calculations     |
| **Stock Price** | Look up stock prices by ticker symbol |
| **Web Search**  | Search the web for information        |

## Getting Started

### Prerequisites

- Node.js 18+
- API key for at least one AI provider (OpenAI, Google, Anthropic, or GitHub)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file with your API keys:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your API keys (only the ones you need):

```bash
# OpenAI - https://platform.openai.com/api-keys
OPENAI_API_KEY=your-openai-api-key-here

# Google AI (Gemini) - https://aistudio.google.com/apikey
GOOGLE_GENERATIVE_AI_API_KEY=your-google-api-key-here

# Anthropic (Claude) - https://console.anthropic.com/
ANTHROPIC_API_KEY=your-anthropic-api-key-here

# GitHub Models - https://github.com/marketplace/models
GITHUB_TOKEN=your-github-token-here
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── ai/
│   ├── agent.ts      # AI agent configuration with ToolLoopAgent
│   ├── models.ts     # Multi-model configuration and provider setup
│   └── tools.ts      # Tool definitions (weather, calculator, stock, search)
├── app/
│   ├── api/chat/     # Chat API route handler
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Main chat page
├── components/
│   ├── chat/         # Chat UI components
│   │   ├── chat.tsx
│   │   ├── chat-input.tsx
│   │   ├── chat-message.tsx
│   │   └── model-selector.tsx  # Model selection dropdown
│   └── tools/        # Tool result card components
│       ├── weather-card.tsx
│       ├── stock-card.tsx
│       ├── calculator-card.tsx
│       └── search-card.tsx
└── lib/
    └── utils.ts      # Utility functions
```

## How It Works

1. **User selects a model** → Choose from OpenAI, Google, Anthropic, or GitHub Models
2. **User sends a message** → The message is sent to the `/api/chat` endpoint
3. **AI Agent processes** → The `ToolLoopAgent` decides which tools to use
4. **Tools execute** → Tools run and return results
5. **UI renders** → Tool results are rendered as beautiful cards in the chat

## Example Prompts

Try these prompts to see the tools in action:

- "What's the weather in Tokyo?"
- "Calculate 125 \* 8 + 42"
- "Get the stock price for AAPL"
- "Search for React tutorials"
- "What's the weather in London and the MSFT stock price?"

## Tech Stack

- [Next.js 16](https://nextjs.org/) - React framework
- [AI SDK v6](https://ai-sdk.dev/) - Vercel's AI SDK for building AI applications
- [OpenAI](https://openai.com/) - GPT-4o, GPT-4o Mini models
- [Google AI](https://ai.google.dev/) - Gemini 2.0 Flash, Gemini 1.5 Pro models
- [Anthropic](https://anthropic.com/) - Claude Sonnet 4, Claude 3.5 Haiku models
- [GitHub Models](https://github.com/marketplace/models) - Access to various models via GitHub
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Zod](https://zod.dev/) - Schema validation

## Customization

### Adding New Models

1. Add the provider SDK if needed:

```bash
npm install @ai-sdk/[provider]
```

2. Update `src/ai/models.ts`:

```typescript
// Add to ModelId type
export type ModelId = "gpt-4o-mini" | "new-model-id" | ...;

// Add to models array
export const models: ModelConfig[] = [
  // ... existing models
  {
    id: "new-model-id",
    name: "Display Name",
    provider: "Provider Name",
    description: "Short description",
  },
];

// Add to getModel function
export function getModel(modelId: ModelId) {
  switch (modelId) {
    // ... existing cases
    case "new-model-id":
      return provider("model-name");
  }
}
```

### Adding New Tools

1. Define your tool in `src/ai/tools.ts`:

```typescript
export const myTool = tool({
  description: "Description of what the tool does",
  inputSchema: z.object({
    param: z.string().describe("Parameter description"),
  }),
  execute: async ({ param }) => {
    // Your tool logic
    return { result: "..." };
  },
});
```

2. Add it to the tools collection:

```typescript
export const tools = {
  // ... existing tools
  myTool: myTool,
};
```

3. Create a card component in `src/components/tools/`

4. Update `chat-message.tsx` to render your new tool's results

## Learn More

- [AI SDK Documentation](https://ai-sdk.dev/docs)
- [Generative UI Guide](https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces)
- [Building Agents](https://ai-sdk.dev/docs/agents/building-agents)

## Deploy on Vercel

Deploy your own version with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-agent-chat&env=OPENAI_API_KEY)

## License

MIT
