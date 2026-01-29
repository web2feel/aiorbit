"use client";

import { Calculator, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CalculatorProps {
  expression: string;
  result?: number;
  error?: string;
  success: boolean;
}

export function CalculatorCard({
  expression,
  result,
  error,
  success,
}: CalculatorProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Calculator className="h-5 w-5 text-purple-500" />
          Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="rounded-lg bg-muted p-3 font-mono">{expression}</div>
        {success ? (
          <div className="flex items-center gap-2 rounded-lg bg-green-50 dark:bg-green-950/30 p-3">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="font-mono text-xl font-bold text-green-700 dark:text-green-400">
              = {result}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3">
            <XCircle className="h-5 w-5 text-destructive" />
            <span className="text-destructive">
              {error || "Calculation error"}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
