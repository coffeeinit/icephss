import React from "react";
import { MapPin } from "lucide-react";

export function VenueSection() {
  const venueName = "Venue details to be confirmed";
  const venueAddress = "Please confirm the official venue and address with the ICEPHSS’25 organizing team.";

  return (
    <section className="py-16 md:py-24 bg-muted text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-8 text-foreground">Venue</h2>
        <div className="max-w-2xl mx-auto bg-card p-8 rounded-lg shadow-lg border border-border">
          <MapPin className="mx-auto h-12 w-12 text-primary mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-card-foreground">{venueName}</h3>
          <p className="text-lg text-muted-foreground mb-6">{venueAddress}</p>
          <p className="text-md text-muted-foreground mb-8">
            Official location and travel information should be added here by the organizing team.
          </p>
        </div>
      </div>
    </section>
  );
}