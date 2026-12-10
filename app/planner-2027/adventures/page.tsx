"use client";

import React from "react";
import CollectionTrackers from "@/components/planner-2027/CollectionTrackers";
import GamificationSection from "@/components/planner-2027/GamificationSection";

export default function AdventureCollectionPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="scrapbook-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#B85D3B]">
            Scrapbook &amp; Trophy Room
          </span>
          <h1 className="planner-font-display text-4xl sm:text-5xl font-bold text-[#244738] mt-1">
            The 2027 Adventure Collection
          </h1>
          <p className="planner-font-serif-body text-sm sm:text-base text-[#5C5346] mt-2 max-w-2xl">
            Collect life&apos;s best chapters—books, journeys, recipes, Polaroids, passport stamps, a keepsake Memory Jar, spontaneous Side Quests, and a sealed Letter to December Me.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <a
            href="#passport"
            className="px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] font-medium hover:bg-[#244738] hover:text-[#FCF8EF] transition"
          >
            Passport Stamps
          </a>
          <a
            href="#memory-jar"
            className="px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] font-medium hover:bg-[#7A2838] hover:text-[#FCF8EF] transition"
          >
            Memory Jar
          </a>
          <a
            href="#side-quest"
            className="px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] font-medium hover:bg-[#B85D3B] hover:text-[#FCF8EF] transition"
          >
            Side Quests
          </a>
          <a
            href="#december-letter"
            className="px-3.5 py-2 rounded-full bg-[#7A2838] text-[#FCF8EF] font-medium hover:bg-[#5e1d2a] transition"
          >
            December Letter
          </a>
        </div>
      </header>

      <CollectionTrackers />
      <GamificationSection />
    </div>
  );
}
