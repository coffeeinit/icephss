"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-foreground">
            Latest News & Updates
          </h1>
          <p className="text-xl text-muted-foreground">
            Stay tuned for the latest announcements and news regarding ICEPHSS’25.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}