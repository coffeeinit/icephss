"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-foreground">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground mb-4">
            For inquiries, please reach out to us at:
          </p>
          <p className="text-2xl font-semibold text-primary">
            <a href="mailto:info@icephss.com" className="hover:underline">info@icephss.com</a>
          </p>
          <p className="text-lg text-muted-foreground mt-8">
            We look forward to hearing from you!
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}