import { tool } from "ai";
import { z } from "zod";

// Weather tool - demonstrates a simple API-like tool
export const weatherTool = tool({
  description: "Get the current weather for a location",
  inputSchema: z.object({
    location: z
      .string()
      .describe("The city and state/country, e.g., San Francisco, CA"),
  }),
  execute: async ({ location }) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulated weather data
    const conditions = ["Sunny", "Cloudy", "Partly Cloudy", "Rainy", "Stormy"];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const temperature = Math.floor(Math.random() * 30) + 50;
    const humidity = Math.floor(Math.random() * 50) + 30;

    return {
      location,
      condition,
      temperature,
      humidity,
      unit: "fahrenheit",
    };
  },
});

// Calculator tool - demonstrates computation capabilities
export const calculatorTool = tool({
  description: "Perform mathematical calculations",
  inputSchema: z.object({
    expression: z
      .string()
      .describe("A mathematical expression to evaluate, e.g., '2 + 2 * 3'"),
  }),
  execute: async ({ expression }) => {
    try {
      // Simple safe evaluation (in production, use a proper math parser)
      const sanitized = expression.replace(/[^0-9+\-*/().%\s]/g, "");
      const result = Function(`"use strict"; return (${sanitized})`)();
      return {
        expression,
        result,
        success: true,
        error: undefined,
      };
    } catch {
      return {
        expression,
        error: "Invalid expression",
        success: false,
        result: undefined,
      };
    }
  },
});

// Stock price tool - demonstrates financial data retrieval
export const stockTool = tool({
  description: "Get the current stock price for a company",
  inputSchema: z.object({
    symbol: z
      .string()
      .describe("The stock ticker symbol, e.g., AAPL, GOOGL, MSFT"),
  }),
  execute: async ({ symbol }) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Simulated stock data
    const basePrice = Math.random() * 500 + 50;
    const change = (Math.random() - 0.5) * 20;
    const changePercent = (change / basePrice) * 100;

    return {
      symbol: symbol.toUpperCase(),
      price: parseFloat(basePrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      currency: "USD",
    };
  },
});

// Web search tool - demonstrates search capability
export const searchTool = tool({
  description: "Search the web for information",
  inputSchema: z.object({
    query: z.string().describe("The search query"),
    maxResults: z
      .number()
      .optional()
      .default(3)
      .describe("Maximum number of results to return"),
  }),
  execute: async ({ query, maxResults = 3 }) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Simulated search results
    const results = [
      {
        title: `Understanding ${query}`,
        snippet: `A comprehensive guide to ${query} covering all the essential aspects...`,
        url: `https://example.com/guide/${encodeURIComponent(query)}`,
      },
      {
        title: `${query} - Latest News and Updates`,
        snippet: `Stay up to date with the latest developments in ${query}...`,
        url: `https://example.com/news/${encodeURIComponent(query)}`,
      },
      {
        title: `${query} Tutorial for Beginners`,
        snippet: `Learn everything you need to know about ${query} from scratch...`,
        url: `https://example.com/tutorial/${encodeURIComponent(query)}`,
      },
    ].slice(0, maxResults);

    return {
      query,
      results,
      totalResults: results.length,
    };
  },
});

// Export all tools as a collection
export const tools = {
  getWeather: weatherTool,
  calculate: calculatorTool,
  getStockPrice: stockTool,
  searchWeb: searchTool,
};

// Type for the tools collection
export type Tools = typeof tools;
