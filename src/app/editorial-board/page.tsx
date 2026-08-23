"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialBoardSection } from "@/components/EditorialBoardSection";

export default function EditorialBoardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <EditorialBoardSection />
      </main>
      <Footer />
    </div>
  );
}