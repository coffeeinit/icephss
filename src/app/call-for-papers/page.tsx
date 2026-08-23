"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThrustAreasSection } from "@/components/ThrustAreasSection"; // Import ThrustAreasSection

export default function CallForPapersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 text-foreground">
            Call for Papers
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            We invite scholars, researchers, and practitioners to submit their original research papers for ICEPHSS’25.
          </p>

          <div className="space-y-12">
            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Submission Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Authors are invited to submit full-length papers (maximum 10 pages) or extended abstracts (maximum 2 pages) in English. All submissions must be original, unpublished, and not under review elsewhere.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Papers should be formatted according to the IEEE template.</li>
                  <li>Submissions must be made electronically via our online submission system.</li>
                  <li>All papers will undergo a rigorous peer-review process.</li>
                  <li>Accepted papers will be published in the conference proceedings.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Abstract Submission Deadline:</h3>
                    <p>October 15, 2024</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Full Paper Submission Deadline:</h3>
                    <p>November 30, 2024</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Notification of Acceptance:</h3>
                    <p>December 30, 2024</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">Camera-Ready Submission:</h3>
                    <p>January 15, 2025</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Replaced the hardcoded Topics of Interest with ThrustAreasSection */}
            <ThrustAreasSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}