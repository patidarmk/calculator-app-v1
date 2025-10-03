"use client";
import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CalculatorDisplayProps {
  value: string;
  className?: string;
}

export const CalculatorDisplay = React.forwardRef<HTMLDivElement, CalculatorDisplayProps>(
  ({ value, className }, ref) => {
    return (
      <Card className={cn("w-full mb-4", className)}>
        <CardContent className="p-6 pt-8">
          <div
            ref={ref}
            className="text-right text-4xl md:text-6xl font-mono break-all min-h-[4rem] md:min-h-[6rem] flex items-end justify-end"
          >
            {value || "0"}
          </div>
        </CardContent>
      </Card>
    );
  }
);

CalculatorDisplay.displayName = "CalculatorDisplay";