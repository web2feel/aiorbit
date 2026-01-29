"use client";

import type { ChatUIMessage } from "@/ai/agent";
import { AssistantText } from "./assistant-text";
import { ToolPartRenderer } from "./tool-part-renderer";
import { Bot } from "lucide-react";

interface AssistantMessageProps {
  parts: ChatUIMessage["parts"];
  isLoading?: boolean;
}

export function AssistantMessage({ parts, isLoading }: AssistantMessageProps) {
  const hasContent = parts.length > 0;

  return (
    <div className="p-4 pl-6">
      <div className="space-y-3">
        {parts.map((part, index) => {
          if (part.type === "text") {
            return <AssistantText key={index} text={part.text} />;
          }
          return <ToolPartRenderer key={index} part={part} />;
        })}
        {isLoading && !hasContent && <AssistantLoader />}
      </div>
    </div>
  );
}

function AssistantLoader() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1 pt-2">
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"
          style={{ animationDelay: "0ms" }}
        />
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"
          style={{ animationDelay: "150ms" }}
        />
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
}
