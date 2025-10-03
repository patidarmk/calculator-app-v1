"use client";
import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface HistoryItemProps {
  entry: { expression: string; result: string };
  onDelete: (expression: string) => void;
  className?: string;
}

export const HistoryItem = React.forwardRef<HTMLDivElement, HistoryItemProps>(
  ({ entry, onDelete, className }, ref) => {
    const navigate = useNavigate();

    return (
      <Card ref={ref} className={cn("w-full mb-2", className)}>
        <CardContent className="p-4 flex justify-between items-center">
          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-1">{entry.expression}</p>
            <p className="text-lg font-bold text-blue-600">= {entry.result}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(entry.expression)}
            className="ml-4"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    );
  }
);

HistoryItem.displayName = "HistoryItem";