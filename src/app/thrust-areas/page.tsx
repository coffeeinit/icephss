"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThrustAreasSection } from "@/components/ThrustAreasSection";

export default function ThrustAreasPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <ThrustAreasSection />
      </main>
      <Footer />
    </div>
  );
}