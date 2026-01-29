"use client";

import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface StockProps {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
}

export function StockCard({
  symbol,
  price,
  change,
  changePercent,
  currency,
}: StockProps) {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-muted">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-bold">{symbol}</h3>
              <p className="text-xs text-muted-foreground">{currency}</p>
            </div>
          </div>
          <Badge
            variant={isPositive ? "default" : "destructive"}
            className="gap-1"
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {isPositive ? "+" : ""}
            {changePercent.toFixed(2)}%
          </Badge>
        </div>
        <div className="mt-4">
          <p className="text-3xl font-bold">${price.toFixed(2)}</p>
          <p
            className={cn(
              "text-sm",
              isPositive ? "text-green-600" : "text-destructive",
            )}
          >
            {isPositive ? "+" : ""}
            {change.toFixed(2)} today
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
