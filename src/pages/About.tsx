"use client";
import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Header } from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Calculator } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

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
              <BreadcrumbLink>About</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <h1 className="text-2xl font-bold mb-4">About SciCalc</h1>
              <p className="text-gray-700 mb-4">
                SciCalc is a modern scientific calculator built for precision and ease of use. It supports basic arithmetic, advanced trigonometric and logarithmic functions, and maintains a history of your calculations for quick reference.
              </p>
              <p className="text-gray-700 mb-6">
                Designed with responsive layouts, keyboard shortcuts, and a clean interface, it's perfect for students, engineers, and anyone needing reliable computations on the go.
              </p>
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/" })}
                className="w-full"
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

export default About;