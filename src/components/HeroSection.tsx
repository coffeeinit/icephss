"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  live: boolean;
};

export function HeroSection() {
  const eventDate = new Date("2025-02-20T09:00:00");

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +eventDate - +new Date();

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        live: false,
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0, live: true };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const timerComponents = (
    <div className="flex space-x-4 bg-white/10 p-4 rounded-lg shadow-lg">
      <span className="flex flex-col items-center p-2">
        <span className="text-4xl font-bold">{timeLeft.days}</span>
        <span className="text-sm uppercase">days</span>
      </span>

      <span className="flex flex-col items-center p-2">
        <span className="text-4xl font-bold">{timeLeft.hours}</span>
        <span className="text-sm uppercase">hours</span>
      </span>

      <span className="flex flex-col items-center p-2">
        <span className="text-4xl font-bold">{timeLeft.minutes}</span>
        <span className="text-sm uppercase">minutes</span>
      </span>

      <span className="flex flex-col items-center p-2">
        <span className="text-4xl font-bold">{timeLeft.seconds}</span>
        <span className="text-sm uppercase">seconds</span>
      </span>
    </div>
  );

  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20 md:py-32 text-center overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
          ICEPHSS’25
        </h1>

        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
          International Conference on Evolving Perspectives in Humanities and Social Sciences: Theory, Practice and Transformation
        </p>

        <p className="text-lg md:text-xl font-semibold mb-12">
          20-22 February 2025
        </p>

        <div className="flex justify-center items-center space-x-4 mb-12">
          {timeLeft.live ? (
            <span className="text-3xl font-bold text-yellow-300">Event is Live!</span>
          ) : (
            timerComponents
          )}
        </div>

        <Button
          asChild
          size="lg"
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
          <Link href="/icephss/tickets">Buy Tickets</Link>
        </Button>
      </div>

      <div className="absolute inset-0 bg-pattern opacity-10"></div>
    </section>
  );
}
