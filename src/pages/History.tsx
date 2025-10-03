"use client";
import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Header } from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { HistoryItem } from "@/components/HistoryItem";
import { useCalculator } from "@/hooks/useCalculator";
import { Calculator, Trash2 } from "lucide-react";
import { showSuccess } from "@/utils/toast";

const HistoryPage = () => {
  const { history, clearHistory, deleteHistoryItem } = useCalculator();
  const navigate = useNavigate();

  const handleClearAll = () => {
    clearHistory();
    showSuccess("History cleared");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Calculator</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>History</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Calculation History</h1>
                <Button variant="destructive" onClick={handleClearAll} disabled={history.length === 0}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear All
                </Button>
              </div>
              {history.length === 0 ? (
                <p className="text-center text-gray-500">No calculations yet. Start calculating!</p>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {history.map((entry, index) => (
                    <HistoryItem
                      key={index}
                      entry={entry}
                      onDelete={deleteHistoryItem}
                    />
                  ))}
                </div>
              )}
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/" })}
                className="w-full mt-4"
              >
                <Calculator className="mr-2 h-4 w-4" />
                Back to Calculator
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <footer className="mt-auto">
        <MadeWithApplaa />
      </footer>
    </div>
  );
};

export default HistoryPage;