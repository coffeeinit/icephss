import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="footer bg-background text-foreground">
      <div className="footer_top py-16 md:py-24 bg-muted text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h4 className="text-xl md:text-2xl font-semibold mb-4 text-muted-foreground">
              20-22 February 2025
            </h4>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Conference venue and travel information
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Refer to the venue information page for location and travel details
            </p>
            {/* Removed Buy Tickets button */}
          </div>
        </div>
      </div>
      <div className="copy-right_text py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold font-mono uppercase text-center mb-4">
            ICEPHSS’25
          </h3>
          <p className="text-sm opacity-80 text-center">
            Copyright &copy; {new Date().getFullYear()} All rights reserved | Maintained for ICEPHSS’25 by{" "}
            <a href="https://blacklovertech.in" target="_blank" rel="noopener noreferrer" className="hover:underline">BLT</a>
          </p>
        </div>
      </div>
    </footer>
  );
}