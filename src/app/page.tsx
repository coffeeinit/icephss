import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { VenueSection } from "@/components/VenueSection";
import { Footer } from "@/components/Footer";

export default function ICEPHSSPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroCarousel />
        <VenueSection />
        {/* Other sections like About, Speakers, News, Contact would go here */}
      </main>
      <Footer />
    </div>
  );
}