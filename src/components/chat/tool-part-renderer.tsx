"use client";

import {
  WeatherCard,
  StockCard,
  CalculatorCard,
  SearchCard,
  ToolLoading,
} from "@/components/tools";
import type { ChatUIMessage } from "@/ai/agent";

type MessagePart = ChatUIMessage["parts"][number];

interface ToolPartRendererProps {
  part: MessagePart;
}

export function ToolPartRenderer({ part }: ToolPartRendererProps) {
  // Handle weather tool
  if (part.type === "tool-getWeather") {
    if (part.state === "input-streaming" || part.state === "input-available") {
      return <ToolLoading toolName="getWeather" />;
    }
    if (part.state === "output-available" && part.output) {
      return (
        <WeatherCard
          location={part.output.location}
          condition={part.output.condition}
          temperature={part.output.temperature}
          humidity={part.output.humidity}
          unit={part.output.unit}
        />
      );
    }
  }

  // Handle stock tool
  if (part.type === "tool-getStockPrice") {
    if (part.state === "input-streaming" || part.state === "input-available") {
      return <ToolLoading toolName="getStockPrice" />;
    }
    if (part.state === "output-available" && part.output) {
      return (
        <StockCard
          symbol={part.output.symbol}
          price={part.output.price}
          change={part.output.change}
          changePercent={part.output.changePercent}
          currency={part.output.currency}
        />
      );
    }
  }

  // Handle calculator tool
  if (part.type === "tool-calculate") {
    if (part.state === "input-streaming" || part.state === "input-available") {
      return <ToolLoading toolName="calculate" />;
    }
    if (part.state === "output-available" && part.output) {
      return (
        <CalculatorCard
          expression={part.output.expression}
          result={part.output.result}
          error={part.output.error}
          success={part.output.success}
        />
      );
    }
  }

  // Handle search tool
  if (part.type === "tool-searchWeb") {
    if (part.state === "input-streaming" || part.state === "input-available") {
      return <ToolLoading toolName="searchWeb" />;
    }
    if (part.state === "output-available" && part.output) {
      return (
        <SearchCard
          query={part.output.query}
          results={part.output.results}
          totalResults={part.output.totalResults}
        />
      );
    }
  }

  return null;
}
