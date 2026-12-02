import type { Metadata } from "next";
import React from "react";
import "./christmas.css";
import ChristmasNav from "@/components/christmas/ChristmasNav";
import ChristmasFooter from "@/components/christmas/ChristmasFooter";

export const metadata: Metadata = {
  title: {
    template: "%s | Christmas Corner · Hari's Lab",
    default: "Christmas Corner | Hari's Lab Festive Collection",
  },
  description:
    "Make this season a little more magical. Explore The Christmas Table international cookbook, 25-day festive activities, printable cards, gift guides, and holiday planners.",
  openGraph: {
    title: "Christmas Corner · Hari's Lab",
    description:
      "Classic Christmas editorial hub: international recipes from The Christmas Table, 25-day activity calendar, printable cards, gift guide, and planners.",
    images: ["/christmas/hero-christmas-corner.jpg"],
  },
};

export default function ChristmasCornerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="christmas-shell xmas-paper-grain flex flex-col min-h-screen">
      <ChristmasNav />
      <main className="flex-1">{children}</main>
      <ChristmasFooter />
    </div>
  );
}
