"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Bot, Sparkles, PanelLeftClose, PanelLeft, Orbit } from "lucide-react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { ModelSelector } from "./model-selector";
import { ConversationSidebar, Conversation } from "./conversation-sidebar";
import type { ChatUIMessage } from "@/ai/agent";
import { ModelId, getDefaultModel } from "@/ai/models";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserButton } from "@/components/auth";
import { cn } from "@/lib/utils";

interface ChatProps {
  user?: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

// Create a shared state object outside the component
const sharedState = {
  modelId: getDefaultModel() as ModelId,
  conversationId: null as string | null,
};

// Create the transport once with a body function that reads from shared state
const transport = new DefaultChatTransport<ChatUIMessage>({
  api: "/api/chat",
  body: () => ({
    modelId: sharedState.modelId,
    conversationId: sharedState.conversationId,
  }),
});

export function Chat({ user }: ChatProps) {
  const [selectedModel, setSelectedModel] =
    useState<ModelId>(getDefaultModel());
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<
    string | null
  >(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isNewConversationRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastSavedMessageCount = useRef(0);

  // Keep shared state in sync
  useEffect(() => {
    sharedState.modelId = selectedModel;
  }, [selectedModel]);

  useEffect(() => {
    sharedState.conversationId = currentConversationId;
  }, [currentConversationId]);

  const { messages, sendMessage, status, error, setMessages } =
    useChat<ChatUIMessage>({
      transport,
    });

  // Load conversations on mount
  useEffect(() => {
    const loadConversations = async () => {
      try {
        const res = await fetch("/api/conversations");
        if (res.ok) {
          const data = await res.json();
          setConversations(data);
        }
      } catch (err) {
        console.error("Failed to load conversations:", err);
      }
    };
    loadConversations();
  }, []);

  // Load messages when selecting a conversation
  useEffect(() => {
    if (!currentConversationId) {
      setMessages([]);
      lastSavedMessageCount.current = 0;
      return;
    }

    // Skip loading if this is a newly created conversation (messages will come from sendMessage)
    if (isNewConversationRef.current) {
      isNewConversationRef.current = false;
      return;
    }

    const loadMessages = async () => {
      try {
        const res = await fetch(`/api/conversations/${currentConversationId}`);
        if (res.ok) {
          const data = await res.json();
          // Convert database messages to ChatUIMessage format
          const chatMessages: ChatUIMessage[] = data.messages.map(
            (msg: { id: string; role: string; parts: string }) => ({
              id: msg.id,
              role: msg.role as "user" | "assistant",
              parts: JSON.parse(msg.parts),
            }),
          );
          setMessages(chatMessages);
          lastSavedMessageCount.current = chatMessages.length;
          if (data.modelId) {
            setSelectedModel(data.modelId as ModelId);
          }
        }
      } catch (err) {
        console.error("Failed to load messages:", err);
      }
    };
    loadMessages();
  }, [currentConversationId, setMessages]);

  // Define rename handler before the effect that uses it
  const handleRenameConversation = useCallback(
    async (id: string, title: string) => {
      try {
        const res = await fetch(`/api/conversations/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title }),
        });
        if (res.ok) {
          setConversations((prev) =>
            prev.map((c) => (c.id === id ? { ...c, title } : c)),
          );
        }
      } catch (err) {
        console.error("Failed to rename conversation:", err);
      }
    },
    [],
  );

  // Save messages when they change (after streaming completes)
  useEffect(() => {
    if (
      !currentConversationId ||
      status === "streaming" ||
      status === "submitted"
    ) {
      return;
    }

    // Only save new messages
    const newMessagesCount = messages.length - lastSavedMessageCount.current;
    if (newMessagesCount <= 0) return;

    const saveMessages = async () => {
      const newMessages = messages.slice(lastSavedMessageCount.current);

      for (const message of newMessages) {
        const content = message.parts
          .filter((p) => p.type === "text")
          .map((p) => (p as { type: "text"; text: string }).text)
          .join("\n");

        await fetch(`/api/conversations/${currentConversationId}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role: message.role,
            content,
            parts: message.parts,
          }),
        });
      }

      lastSavedMessageCount.current = messages.length;

      // Update conversation title if it's the first message
      if (messages.length === 1 || messages.length === 2) {
        const firstUserMessage = messages.find((m) => m.role === "user");
        if (firstUserMessage) {
          const title = firstUserMessage.parts
            .filter((p) => p.type === "text")
            .map((p) => (p as { type: "text"; text: string }).text)
            .join(" ")
            .slice(0, 50);

          if (title) {
            await handleRenameConversation(currentConversationId, title);
          }
        }
      }
    };

    saveMessages();
  }, [messages, status, currentConversationId, handleRenameConversation]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const isLoading = status === "streaming" || status === "submitted";

  const handleSend = async (text: string) => {
    // If no conversation, create one first
    if (!currentConversationId) {
      try {
        const res = await fetch("/api/conversations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: text.slice(0, 50),
            modelId: selectedModel,
          }),
        });
        if (res.ok) {
          const newConversation = await res.json();
          setConversations((prev) => [newConversation, ...prev]);
          // Mark as new conversation to skip message loading
          isNewConversationRef.current = true;
          setCurrentConversationId(newConversation.id);
          // Small delay to ensure state is updated
          setTimeout(() => sendMessage({ text }), 50);
        }
      } catch (err) {
        console.error("Failed to create conversation:", err);
      }
    } else {
      sendMessage({ text });
    }
  };

  const handleNewConversation = useCallback(() => {
    setCurrentConversationId(null);
    setMessages([]);
    lastSavedMessageCount.current = 0;
  }, [setMessages]);

  const handleDeleteConversation = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(`/api/conversations/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setConversations((prev) => prev.filter((c) => c.id !== id));
          if (currentConversationId === id) {
            handleNewConversation();
          }
        }
      } catch (err) {
        console.error("Failed to delete conversation:", err);
      }
    },
    [currentConversationId, handleNewConversation],
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <div
        className={cn(
          "shrink-0 transition-all duration-300",
          sidebarOpen ? "w-64" : "w-0",
        )}
      >
        {sidebarOpen && (
          <ConversationSidebar
            conversations={conversations}
            currentConversationId={currentConversationId}
            onSelectConversation={setCurrentConversationId}
            onNewConversation={handleNewConversation}
            onDeleteConversation={handleDeleteConversation}
            onRenameConversation={handleRenameConversation}
          />
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header - Fixed */}
        <header className="shrink-0 border-b bg-card px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="h-9 w-9"
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="h-5 w-5" />
                ) : (
                  <PanelLeft className="h-5 w-5" />
                )}
              </Button>
              <Avatar className="h-9 w-9">
                <AvatarFallback>
                  <Orbit className="h-5 w-5 text-black" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="font-semibold text-2xl">Orbit</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ModelSelector
                selectedModel={selectedModel}
                onModelChange={setSelectedModel}
                disabled={isLoading}
              />
              {user && <UserButton user={user} />}
            </div>
          </div>
        </header>

        {/* Messages - Scrollable */}
        <div className="min-h-0 flex-1 overflow-y-auto" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center p-8">
              <div className="text-center max-w-2xl mx-auto">
                {/* Animated Orbit Icon */}
                <div className="relative mx-auto mb-8 h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Orbit className="h-12 w-12 text-stone-700" />
                  </div>
                </div>

                <h2 className="text-3xl font-bold bg-gradient-to-r from-stone-700 to-stone-500 bg-clip-text text-transparent">
                  Welcome to Orbit
                </h2>
                <p className="mt-3 text-lg text-muted-foreground">
                  Your AI assistant with operational reasoning and built-in
                  tools
                </p>

                {/* Suggestion Prompts */}
                <div className="mt-8">
                  <p className="text-sm text-muted-foreground mb-3">
                    Try asking:
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      "What's the weather in Tokyo?",
                      "Calculate 15% tip on $85",
                      "TSLA stock price",
                      "Search for Next.js 15 features",
                    ].map((suggestion) => (
                      <Button
                        key={suggestion}
                        variant="outline"
                        size="sm"
                        className="rounded-full hover:bg-stone-500/10 hover:border-stone-500/50 hover:text-stone-600 transition-all"
                        onClick={() => handleSend(suggestion)}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl pb-4">
              {messages.map((message, index) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  userImage={user?.image}
                  userName={user?.name}
                  isLoading={
                    isLoading &&
                    index === messages.length - 1 &&
                    message.role === "assistant"
                  }
                />
              ))}
              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <ChatMessage
                  message={{ id: "loading", role: "assistant", parts: [] }}
                  isLoading={true}
                />
              )}
            </div>
          )}
        </div>

        {/* Error display */}
        {error && (
          <div className="shrink-0 border-t border-destructive/20 bg-destructive/10 px-4 py-3">
            <p className="mx-auto max-w-3xl text-sm text-destructive">
              Error: {error.message}
            </p>
          </div>
        )}

        {/* Input - Fixed */}
        <div className="shrink-0">
          <ChatInput
            onSend={handleSend}
            disabled={isLoading}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
