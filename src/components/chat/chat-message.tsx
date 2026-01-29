"use client";

import type { ChatUIMessage } from "@/ai/agent";
import { UserMessage } from "./user-message";
import { AssistantMessage } from "./assistant-message";

interface ChatMessageProps {
  message: ChatUIMessage;
  userImage?: string | null;
  userName?: string | null;
  isLoading?: boolean;
}

export function ChatMessage({
  message,
  userImage,
  userName,
  isLoading,
}: ChatMessageProps) {
  const isUser = message.role === "user";

  if (isUser) {
    // Extract text from message parts
    const text = message.parts
      .filter((part) => part.type === "text")
      .map((part) => (part as { type: "text"; text: string }).text)
      .join("\n");

    return (
      <UserMessage text={text} userImage={userImage} userName={userName} />
    );
  }

  return <AssistantMessage parts={message.parts} isLoading={isLoading} />;
}
