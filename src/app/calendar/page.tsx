"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CalendarEvent {
  date: string;
  event: string;
  calendarLink: string;
}

const calendarEvents: CalendarEvent[] = [
  {
    date: "10.01.2025",
    event: "Abstract Submission Deadline",
    calendarLink: "https://www.google.com/calendar/render?action=TEMPLATE&text=Abstract%20Submission%20Deadline&details=Abstract%20Submission%20for%20ICEPHSS%2025&dates=20250110T090000/20250110T235900",
  },
  {
    date: "22.01.2025",
    event: "Acceptance Notification",
    calendarLink: "https://www.google.com/calendar/render?action=TEMPLATE&text=Acceptance%20Notification&details=Acceptance%20Notification%20for%20ICEPHSS%2025&dates=20250122T090000/20250122T235900",
  },
  {
    date: "25.01.2025",
    event: "Last Date of Registration",
    calendarLink: "https://www.google.com/calendar/render?action=TEMPLATE&text=Last%20Date%20of%20Registration&details=Registration%20Deadline%20for%20ICEPHSS%2025&dates=20250125T090000/20250125T235900",
  },
  {
    date: "10.02.2025",
    event: "Full Paper Submission Deadline",
    calendarLink: "https://www.google.com/calendar/render?action=TEMPLATE&text=Full%20Paper%20Submission%20Deadline&details=Full%20Paper%20Submission%20for%20ICEPHSS%2025&dates=20250210T090000/20250210T235900",
  },
  {
    date: "20-21.02.2025",
    event: "Conference Dates",
    calendarLink: "https://www.google.com/calendar/render?action=TEMPLATE&text=ICEPHSS%2025%20Conference&details=ICEPHSS%2025%20Conference%20Dates&dates=20250220T090000/20250221T235900",
  },
];

export default function CalendarPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section
          className="relative h-[300px] md:h-[400px] flex items-center justify-center text-center text-white overflow-hidden"
          style={{ backgroundImage: `url(/placeholder.svg)`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
              CALENDAR
            </h1>
          </div>
        </section>

        {/* Calendar Events Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-4xl font-bold text-center mb-8 text-foreground">
              ICEPHSS Calendar
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-12">
              Below are the important dates for the ICEPHSS’25 conference:
            </p>

            <div className="overflow-x-auto">
              <Table className="w-full border border-border rounded-lg shadow-md">
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead className="text-lg font-semibold text-muted-foreground py-4 px-6">Date</TableHead>
                    <TableHead className="text-lg font-semibold text-muted-foreground py-4 px-6">Event</TableHead>
                    <TableHead className="text-lg font-semibold text-muted-foreground py-4 px-6 text-center">Add to Calendar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {calendarEvents.map((event, index) => (
                    <TableRow key={index} className="hover:bg-accent/50 transition-colors">
                      <TableCell className="font-medium text-card-foreground py-4 px-6 text-lg">{event.date}</TableCell>
                      <TableCell className="text-card-foreground py-4 px-6 text-lg">{event.event}</TableCell>
                      <TableCell className="text-center py-4 px-6">
                        <Button asChild variant="outline" className="text-primary hover:text-primary-foreground hover:bg-primary border-primary">
                          <Link href={event.calendarLink} target="_blank" rel="noopener noreferrer">
                            Add to Calendar
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}