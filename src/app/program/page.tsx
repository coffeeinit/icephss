"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProgramPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 text-foreground">
            Conference Program
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Here you will find the detailed schedule of events, sessions, and speakers for ICEPHSS’25.
          </p>

          <div className="space-y-12">
            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Day 1: February 20, 2025
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <ul className="list-disc list-inside space-y-2">
                  <li>**09:00 AM - 10:00 AM:** Registration & Welcome Coffee</li>
                  <li>**10:00 AM - 11:00 AM:** Opening Ceremony & Keynote Address 1</li>
                  <li>**11:00 AM - 12:30 PM:** Parallel Session 1 (Paper Presentations)</li>
                  <li>**12:30 PM - 01:30 PM:** Lunch Break</li>
                  <li>**01:30 PM - 03:00 PM:** Parallel Session 2 (Paper Presentations)</li>
                  <li>**03:00 PM - 03:30 PM:** Coffee Break</li>
                  <li>**03:30 PM - 05:00 PM:** Panel Discussion: "Future of Humanities in the Digital Age"</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Day 2: February 21, 2025
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <ul className="list-disc list-inside space-y-2">
                  <li>**09:00 AM - 10:00 AM:** Keynote Address 2</li>
                  <li>**10:00 AM - 11:30 AM:** Parallel Session 3 (Paper Presentations)</li>
                  <li>**11:30 AM - 12:00 PM:** Coffee Break</li>
                  <li>**12:00 PM - 01:30 PM:** Parallel Session 4 (Paper Presentations)</li>
                  <li>**01:30 PM - 02:30 PM:** Lunch Break</li>
                  <li>**02:30 PM - 04:00 PM:** Workshop: "Research Methodologies in Social Sciences"</li>
                  <li>**04:00 PM - 05:00 PM:** Poster Session & Networking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Day 3: February 22, 2025
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <ul className="list-disc list-inside space-y-2">
                  <li>**09:00 AM - 10:00 AM:** Keynote Address 3</li>
                  <li>**10:00 AM - 11:30 AM:** Parallel Session 5 (Paper Presentations)</li>
                  <li>**11:30 AM - 12:00 PM:** Coffee Break</li>
                  <li>**12:00 PM - 01:00 PM:** Awards Ceremony & Closing Remarks</li>
                  <li>**01:00 PM - 02:00 PM:** Farewell Lunch</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}