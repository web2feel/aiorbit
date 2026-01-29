"use client";

import { Search, ExternalLink } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface SearchResult {
  title: string;
  snippet: string;
  url: string;
}

interface SearchProps {
  query: string;
  results: SearchResult[];
  totalResults: number;
}

export function SearchCard({ query, results, totalResults }: SearchProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Search className="h-5 w-5 text-blue-500" />
          <span className="text-muted-foreground font-normal">
            Search results for:{" "}
            <span className="font-medium text-foreground">
              &quot;{query}&quot;
            </span>
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {results.map((result, index) => (
          <a
            key={index}
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg border p-3 transition-colors hover:border-primary hover:bg-accent"
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-medium text-primary hover:underline">
                {result.title}
              </h4>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {result.snippet}
            </p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              {result.url}
            </p>
          </a>
        ))}
      </CardContent>
      <CardFooter className="pt-0">
        <p className="text-xs text-muted-foreground">
          Showing {results.length} of {totalResults} results
        </p>
      </CardFooter>
    </Card>
  );
}
