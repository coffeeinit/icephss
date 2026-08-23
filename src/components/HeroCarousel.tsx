"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface HeroSlideProps {
  title: string;
  description: string;
  date: string;
  backgroundImage: string;
  showCountdown?: boolean;
  eventDate?: Date;
}

const HeroSlide: React.FC<HeroSlideProps> = ({
  title,
  description,
  date,
  backgroundImage,
  showCountdown = false,
  eventDate,
}) => {
  const calculateTimeLeft = () => {
    if (!eventDate) return { days: 0, hours: 0, minutes: 0, seconds: 0, live: true };
    const difference = +eventDate - +new Date();
    let timeLeft: { [key: string]: number | boolean } = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, live: true };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    if (!showCountdown) return;
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    if (interval === "live") return null;
    return (
      <span key={interval} className="flex flex-col items-center p-2">
        <span className="text-4xl md:text-5xl font-bold">{timeLeft[interval as keyof typeof timeLeft]}</span>
        <span className="text-sm md:text-base uppercase">{interval}</span>
      </span>
    );
  });

  return (
    <div
      className="relative h-[600px] md:h-[700px] flex items-center justify-center text-center text-primary-foreground overflow-hidden"
      style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
      <div className="container mx-auto px-4 relative z-10">
        <span className="date text-lg md:text-xl mb-4 block opacity-90">{date}</span>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 opacity-90">
          {description}
        </p>

        {showCountdown && (
          <div className="flex justify-center items-center space-x-4 mb-12">
            {timeLeft.live ? (
              <span className="text-3xl md:text-4xl font-bold text-yellow-300">Event is Live!</span>
            ) : (
              <div className="flex space-x-4 bg-white/10 p-4 rounded-lg shadow-lg">
                {timerComponents.length ? timerComponents : <span className="text-3xl md:text-4xl font-bold">Time's Up!</span>}
              </div>
            )}
          </div>
        )}

        <div className="flex justify-center space-x-4 mt-8">
          <Button asChild size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            <Link href="/register">Register Now</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-700 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            <a href="/finalflyer.pdf" target="_blank" rel="noopener noreferrer">
              Download Event Brief
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export function HeroCarousel() {
  const eventDate = new Date("2025-02-20T09:00:00"); // February 20, 2025, 9 AM

  const slides = [
    {
      title: "ICEPHSS’25",
      description: "International Conference on Evolving Perspectives in Humanities and Social Sciences: Theory, Practice and Transformation",
      date: "20-22 February 2025",
      backgroundImage: "/placeholder.svg", // Placeholder image
      showCountdown: false,
    },
    {
      title: "ICEPHSS’25",
      description: "Countdown to the grand event:",
      date: "20-22 February 2025",
      backgroundImage: "/placeholder.svg", // Placeholder image
      showCountdown: true,
      eventDate: eventDate,
    },
    {
      title: "ICEPHSS’25",
      description: "INTERNATIONAL CONFERENCE",
      date: "20-22 February 2025",
      backgroundImage: "/placeholder.svg", // Placeholder image
      showCountdown: false,
    },
  ];

  return (
    <Carousel className="w-full">
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <HeroSlide {...slide} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 rounded-full p-2" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 rounded-full p-2" />
    </Carousel>
  );
}