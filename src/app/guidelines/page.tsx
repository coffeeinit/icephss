"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 text-foreground">
            Author Guidelines
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Please follow these guidelines carefully for paper preparation and submission.
          </p>

          <div className="space-y-12">
            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Manuscript Preparation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <ul className="list-disc list-inside space-y-2">
                  <li>**Language:** All submissions must be in English.</li>
                  <li>**Length:** Full papers should not exceed 10 pages, including references and appendices. Extended abstracts should be 1-2 pages.</li>
                  <li>**Formatting:** Use the provided IEEE template for consistency. Ensure all figures, tables, and references are correctly cited.</li>
                  <li>**Anonymity:** For blind peer review, ensure your submission does not contain any author-identifying information.</li>
                  <li>**Originality:** Submissions must be original work and not simultaneously submitted to another conference or journal.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Submission Process
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <p>
                  All papers must be submitted through our secure online submission portal.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Create an account on the submission portal if you don't have one.</li>
                  <li>Select the appropriate track for your submission.</li>
                  <li>Upload your paper in PDF format.</li>
                  <li>Provide all required metadata, including author information, abstract, and keywords.</li>
                  <li>You will receive a confirmation email upon successful submission.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-md p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-semibold text-card-foreground">
                  Presentation Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <p>
                  For accepted papers, authors will be required to prepare a presentation.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Oral presentations will be 15 minutes, followed by 5 minutes for Q&A.</li>
                  <li>Poster presentations should adhere to the specified dimensions.</li>
                  <li>Further details on presentation formats will be provided upon acceptance.</li>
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