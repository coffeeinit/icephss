"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpeakersSection } from "@/components/SpeakersSection";

export default function SpeakersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <SpeakersSection />
      </main>
      <Footer />
    </div>
  );
}