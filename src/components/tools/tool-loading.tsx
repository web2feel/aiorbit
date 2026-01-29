"use client";

import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ToolLoadingProps {
  toolName: string;
}

export function ToolLoading({ toolName }: ToolLoadingProps) {
  const loadingMessages: Record<string, string> = {
    getWeather: "Fetching weather data...",
    calculate: "Calculating...",
    getStockPrice: "Looking up stock price...",
    searchWeb: "Searching the web...",
  };

  return (
    <Card className="bg-muted/50">
      <CardContent className="flex items-center gap-2 p-3">
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
        <span className="text-sm text-muted-foreground">
          {loadingMessages[toolName] || "Processing..."}
        </span>
      </CardContent>
    </Card>
  );
}
