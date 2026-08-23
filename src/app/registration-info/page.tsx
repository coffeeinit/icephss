"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RegistrationInfoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 text-foreground">
            Registration Information
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Find all the details regarding registration fees, categories, and important deadlines for ICEPHSS’25.
          </p>

          <div className="space-y-12">
            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Registration Categories & Fees
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-lg text-muted-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Early Bird Registration (until Nov 30, 2024)</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Academics/Researchers: $200</li>
                      <li>Students: $100</li>
                      <li>Industry Professionals: $300</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Standard Registration (Dec 1, 2024 - Jan 31, 2025)</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Academics/Researchers: $250</li>
                      <li>Students: $150</li>
                      <li>Industry Professionals: $350</li>
                    </ul>
                  </div>
                </div>
                <p className="mt-4">
                  **Note:** All fees are in USD. Registration includes access to all conference sessions, proceedings, coffee breaks, and lunches.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Important Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Early Bird Deadline:</h3>
                    <p>November 30, 2024</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Standard Registration Deadline:</h3>
                    <p>January 31, 2025</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Last Date for Payment:</h3>
                    <p>February 10, 2025</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center mt-12">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full shadow-lg transition-transform transform hover:scale-105">
                <Link href="/register">Proceed to Registration Form</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}