"use client";

import { Cloud, Sun, CloudRain, CloudLightning, CloudSun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface WeatherProps {
  location: string;
  condition: string;
  temperature: number;
  humidity: number;
  unit: string;
}

const conditionIcons: Record<string, React.ReactNode> = {
  Sunny: <Sun className="h-8 w-8 text-yellow-500" />,
  Cloudy: <Cloud className="h-8 w-8 text-muted-foreground" />,
  "Partly Cloudy": <CloudSun className="h-8 w-8 text-muted-foreground" />,
  Rainy: <CloudRain className="h-8 w-8 text-blue-500" />,
  Stormy: <CloudLightning className="h-8 w-8 text-purple-500" />,
};

export function WeatherCard({
  location,
  condition,
  temperature,
  humidity,
  unit,
}: WeatherProps) {
  const icon = conditionIcons[condition] || (
    <Cloud className="h-8 w-8 text-muted-foreground" />
  );

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-background dark:from-blue-950/20">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">{location}</h3>
            <p className="text-sm text-muted-foreground">{condition}</p>
          </div>
          {icon}
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <span className="text-4xl font-bold">{temperature}°</span>
            <span className="text-lg text-muted-foreground ml-1">
              {unit === "fahrenheit" ? "F" : "C"}
            </span>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Humidity</p>
            <p className="text-lg font-medium">{humidity}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
