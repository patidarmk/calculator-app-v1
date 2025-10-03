"use client";
import * as React from "react";
import { evaluate, format } from "mathjs";

export interface CalculationEntry {
  expression: string;
  result: string;
}

export function useCalculator() {
  const [current, setCurrent] = React.useState<string>("0");
  const [history, setHistory] = React.useState<CalculationEntry[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const stored = localStorage.getItem("calculatorHistory");
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  React.useEffect(() => {
    localStorage.setItem("calculatorHistory", JSON.stringify(history));
  }, [history]);

  const append = (value: string) => {
    setError(null);
    if (current === "0" && !["+", "-", "*", "/", "%", "^"].includes(value)) {
      setCurrent(value);
    } else {
      setCurrent((prev) => prev + value);
    }
  };

  const clear = () => {
    setCurrent("0");
    setError(null);
  };

  const backspace = () => {
    setCurrent((prev) => prev.slice(0, -1) || "0");
    setError(null);
  };

  const evaluateExpression = () => {
    try {
      setError(null);
      const result = evaluate(current);
      const formatted = format(result, { precision: 10 });
      setHistory((prev) => [
        ...prev,
        { expression: current, result: formatted },
      ].slice(-50)); // Limit to last 50 entries
      setCurrent(formatted);
    } catch (err) {
      setError("Invalid expression");
      setCurrent("0");
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("calculatorHistory");
  };

  const deleteHistoryItem = (expression: string) => {
    setHistory((prev) => prev.filter((item) => item.expression !== expression));
  };

  const insertFunction = (fn: string) => {
    setError(null);
    setCurrent((prev) => {
      if (prev === "0") return fn + "(";
      return prev + fn + "(";
    });
  };

  const insertConstant = (constValue: string) => {
    setError(null);
    setCurrent((prev) => prev + constValue);
  };

  const square = () => {
    setError(null);
    setCurrent((prev) => `(${prev})^2`);
  };

  const toggleSign = () => {
    setError(null);
    if (current.startsWith("-")) {
      setCurrent(current.slice(1));
    } else {
      setCurrent("-" + current);
    }
  };

  return {
    current,
    setCurrent,
    error,
    history,
    append,
    clear,
    backspace,
    evaluate: evaluateExpression,
    clearHistory,
    deleteHistoryItem,
    insertFunction,
    insertConstant,
    square,
    toggleSign,
  };
}