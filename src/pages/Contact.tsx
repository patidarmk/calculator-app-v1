"use client";
import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Header } from "@/components/Header";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { Calculator, Mail, Phone } from "lucide-react";

const Contact = () => {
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
              <BreadcrumbLink>Contact</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="p-6">
              <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
              <p className="text-gray-700 mb-4">Have questions about SciCalc? Reach out!</p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>support@scicalc.app</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-4">Or send us a message:</p>
              <form className="space-y-2">
                <input placeholder="Your email" className="w-full p-2 border rounded" />
                <textarea placeholder="Your message" className="w-full p-2 border rounded h-20" />
                <Button type="submit" className="w-full" disabled>
                  Send Message
                </Button>
              </form>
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

export default Contact;