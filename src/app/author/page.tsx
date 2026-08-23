"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AuthorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-foreground">
            Author Information
          </h1>
          <p className="text-xl text-muted-foreground">
            This page will provide resources and information specifically for authors, including submission tracking and publication details.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}