"use client";
import * as React from "react";
import { useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CalculatorButton } from "@/components/CalculatorButton";
import { CalculatorDisplay } from "@/components/CalculatorDisplay";
import { Header } from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { useCalculator, type CalculationEntry } from "@/hooks/useCalculator";
import { useToast } from "@/components/ui/use-toast";
import { Calculator, History, Settings } from "lucide-react";
import { showSuccess } from "@/utils/toast";

const buttons = [
  ["sin", "cos", "tan", "log"],
  ["√", "x²", "xʸ", "e"],
  ["(", ")", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["±", "0", ".", "="],
];

const functions = { sin: "sin", cos: "cos", tan: "tan", log: "log" };
const constants = { π: "π", e: "e" };

const Index = () => {
  const { current, error, append, clear, backspace, evaluate, insertFunction, insertConstant } = useCalculator();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (/[0-9]/.test(e.key)) {
        append(e.key);
      } else if (e.key === ".") {
        append(".");
      } else if (e.key === "+") {
        append("+");
      } else if (e.key === "-") {
        append("-");
      } else if (e.key === "*") {
        append("*");
      } else if (e.key === "/") {
        append("/");
      } else if (e.key === "%") {
        append("%");
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        evaluate();
      } else if (e.key === "Escape") {
        clear();
      } else if (e.key === "Backspace") {
        backspace();
      } else if (e.key === "(") {
        append("(");
      } else if (e.key === ")") {
        append(")");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [append, clear, backspace, evaluate]);

  const handleButtonClick = (label: string) => {
    if (label === "C") {
      clear();
    } else if (label === "⌫") {
      backspace();
    } else if (label === "=") {
      evaluate();
    } else if (label === "±") {
      append("-");
    } else if (functions[label as keyof typeof functions]) {
      insertFunction(functions[label as keyof typeof functions]);
    } else if (constants[label as keyof typeof constants]) {
      insertConstant(constants[label as keyof typeof constants]);
    } else if (label === "√") {
      insertFunction("sqrt");
    } else if (label === "x²") {
      setCurrent((prev) => `(${prev})^2`);
    } else if (label === "xʸ") {
      append("^");
    } else {
      append(label);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8 flex flex-col items-center">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Calculator</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="w-full max-w-md">
          <CalculatorDisplay value={error || current} />
          <div className="grid grid-cols-4 gap-1 mb-4">
            <CalculatorButton label="C" variant="destructive" onClick={() => handleButtonClick("C")} />
            <CalculatorButton label="⌫" onClick={() => handleButtonClick("⌫")} />
            <CalculatorButton label="π" onClick={() => handleButtonClick("π")} />
            <CalculatorButton label="e" onClick={() => handleButtonClick("e")} />
          </div>
          {buttons.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-4 gap-1 mb-1">
              {row.map((label) => (
                <CalculatorButton
                  key={label}
                  label={label}
                  onClick={() => handleButtonClick(label)}
                  variant={label === "=" ? "primary" : "secondary"}
                  className={label === "=" ? "col-span-2" : ""}
                />
              ))}
            </div>
          ))}
          <div className="flex space-x-2 mt-4">
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/history" })}
              className="flex-1"
            >
              <History className="mr-2 h-4 w-4" />
              View History
            </Button>
            <Button variant="outline" onClick={() => clear()} className="flex-1">
              <Settings className="mr-2 h-4 w-4" />
              Clear All
            </Button>
          </div>
        </div>
      </main>
      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default Index;