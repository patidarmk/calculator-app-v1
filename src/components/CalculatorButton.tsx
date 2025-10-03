"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost";
  className?: string;
  disabled?: boolean;
}

export const CalculatorButton = React.forwardRef<HTMLButtonElement, CalculatorButtonProps>(
  ({ label, onClick, variant = "secondary", className, disabled = false }, ref) => {
    return (
      <Button
        ref={ref}
        onClick={onClick}
        variant={variant}
        disabled={disabled}
        className={cn(
          "h-16 text-lg font-bold rounded-md flex-1 m-1 shadow-md hover:shadow-lg transition-all",
          variant === "default" && "bg-blue-600 hover:bg-blue-700 text-white",
          variant === "secondary" && "bg-gray-200 hover:bg-gray-300 text-gray-800",
          variant === "destructive" && "bg-red-600 hover:bg-red-700 text-white",
          className
        )}
      >
        {label}
      </Button>
    );
  }
);

CalculatorButton.displayName = "CalculatorButton";