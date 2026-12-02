"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  Gift,
  Mail,
  Printer,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import ChristmasCountdown from "@/components/christmas/ChristmasCountdown";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import { ADVENT_ACTIVITIES } from "@/data/christmas/activities";
import { PUBLISHED_RECIPES } from "@/data/christmas/recipes";
import { PRINTABLES_CATALOGUE } from "@/data/christmas/cardsAndGifts";

const FEATURE_CARDS = [
  {
    title: "The Christmas Table",
    subtitle: "Explore festive recipes",
    description:
      "An international collection of festive recipes across 8 chapters—all 47 complete recipes from Italy, France, Germany, the UK, Australia, and North America.",
    href: "/christmas-corner/recipes",
    image: "/christmas/cookbook-cover.jpg",
    tag: "International Cookbook",
  },
  {
    title: "Cards & Wishes",
    subtitle: "Send a little Christmas cheer",
    description:
      "Classic, minimalist, and illustrated printable greeting cards paired with thoughtful messages for family, friends, and colleagues.",
    href: "/christmas-corner/cards",
    image: "/christmas/cards-wishes.jpg",
    tag: "Printable Stationery",
  },
  {
    title: "Christmas Activities",
    subtitle: "Make memories together",
    description:
      "A 25-day December activity calendar and interactive Christmas bucket list designed to give you a warm reason to return tomorrow.",
    href: "/christmas-corner/activities",
    image: "/christmas/activities-gingerbread.jpg",
    tag: "25-Day Calendar",
  },
  {
    title: "Gift Guide",
    subtitle: "Find thoughtful presents",
    description:
      "Curated gift ideas organised by recipient and budget (Under ₹500, ₹1,000, and ₹2,000), homemade baskets, wrapping inspiration, and global picks.",
    href: "/christmas-corner/gifts",
    image: "/christmas/gift-guide.jpg",
    tag: "By Person & Budget",
  },
];

export default function ChristmasCornerHomePage() {
  const [todayNumber] = useState<number>(() => {
    const now = new Date();
    return now.getMonth() === 11 ? Math.min(25, Math.max(1, now.getDate())) : 1;
  });
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("haris_xmas_completed_days");
        if (saved) {
          setCompletedDays(JSON.parse(saved));
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const todaysActivity =
    ADVENT_ACTIVITIES.find((a) => a.day === todayNumber) || ADVENT_ACTIVITIES[0];
  const isTodayDone = completedDays.includes(todaysActivity.day);

  const toggleTodayDone = () => {
    const next = isTodayDone
      ? completedDays.filter((d) => d !== todaysActivity.day)
      : [...completedDays, todaysActivity.day];
    setCompletedDays(next);
    try {
      localStorage.setItem("haris_xmas_completed_days", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const recipeOfTheWeek =
    PUBLISHED_RECIPES.find((r) => r.slug === "panettone") || PUBLISHED_RECIPES[0];

  return (
    <div className="pb-10">
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="rounded-3xl overflow-hidden bg-[#FBF7EE] border border-[#234331]/15 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8B2635] font-semibold mb-3">
                HARI&apos;S LAB PRESENTS
              </p>
              <h1 className="xmas-font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#234331] tracking-tight leading-[1.02]">
                Christmas Corner
              </h1>
              <p className="xmas-font-serif italic text-xl sm:text-2xl text-[#8B2635] mt-3">
                Make this season a little more magical.
              </p>
              <p className="xmas-font-body text-sm sm:text-base text-[#52594f] leading-relaxed mt-4 max-w-lg">
                Recipes, traditions, thoughtful gifts and festive activities for the most wonderful time of the year.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  href="#explore-season"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#234331] hover:bg-[#183022] text-[#F5EEDC] text-sm font-medium tracking-wide transition shadow-md"
                >
                  <span>Explore the season</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/christmas-corner/recipes"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#8B2635] border border-[#8B2635]/30 text-sm font-medium transition"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>The Christmas Table</span>
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-[#234331]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#52594f]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#234331]" />
                  <span>Full Festive Edition Live</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#8B2635]" />
                  <span>47 International Recipes · 8 Chapters</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B08938]" />
                  <span>Free Printable PDFs</span>
                </span>
              </div>
            </div>

            {/* Large Hero Image */}
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[470px]">
              <img
                src="/christmas/hero-christmas-corner.jpg"
                alt="Candlelit classic Christmas dining table with evergreen garlands, warm cream plates, and deep red linen"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#234331]/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#FBF7EE]/20 lg:via-transparent lg:to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBF7EE]/92 backdrop-blur-sm text-[#234331] text-xs border border-[#B08938]/40 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B2635]" />
                  <span>Classic Christmas Editorial · Warm Light &amp; Evergreen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTDOWN TO CHRISTMAS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        <ChristmasCountdown />
      </section>

      {/* TODAY'S CHRISTMAS IDEA & RECIPE OF THE WEEK */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Activity of the Day */}
          <div className="lg:col-span-6 rounded-2xl bg-[#FBF7EE] border border-[#B08938]/45 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8B2635] font-semibold">
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Today&apos;s Christmas Idea · {todaysActivity.dateLabel}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#234331]/10 text-[#234331] text-[11px] font-medium">
                  {todaysActivity.duration}
                </span>
              </div>

              <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium leading-snug">
                {todaysActivity.title}
              </h2>
              <p className="xmas-font-body text-base text-[#1f241f]/85 leading-relaxed mt-3 p-4 rounded-xl bg-[#F5EEDC] border-l-4 border-[#8B2635]">
                &ldquo;{todaysActivity.idea}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-[#234331]/10">
              <button
                type="button"
                onClick={toggleTodayDone}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                  isTodayDone
                    ? "bg-[#234331] text-[#F5EEDC]"
                    : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/25 hover:border-[#234331]"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isTodayDone ? "Completed Today" : "Mark Today Done"}</span>
              </button>

              <Link
                href="/christmas-corner/activities"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B2635] hover:underline"
              >
                <span>Open 25-Day Calendar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Recipe of the Week */}
          <div className="lg:col-span-6 rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 overflow-hidden shadow-sm flex flex-col sm:flex-row">
            <div className="sm:w-48 md:w-56 shrink-0 relative min-h-[210px]">
              <img
                src={recipeOfTheWeek.image}
                alt={recipeOfTheWeek.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#8B2635] text-[#F5EEDC] text-[10px] uppercase tracking-widest">
                Recipe of the Week
              </span>
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B08938] font-semibold">
                  {recipeOfTheWeek.countryLabel} · {recipeOfTheWeek.dishType}
                </p>
                <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium mt-1">
                  {recipeOfTheWeek.title}
                </h2>
                <p className="xmas-font-body text-sm text-[#52594f] leading-relaxed mt-2">
                  {recipeOfTheWeek.intro}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-[#234331]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#8B2635]" />
                    Prep: {recipeOfTheWeek.prepTime}
                  </span>
                  <span>•</span>
                  <span>Bake: {recipeOfTheWeek.cookTime}</span>
                  <span>•</span>
                  <span>{recipeOfTheWeek.servings}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#234331]/10 flex items-center justify-between gap-3">
                <Link
                  href={`/christmas-corner/recipes/${recipeOfTheWeek.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#234331] hover:text-[#8B2635] transition"
                >
                  <span>Cook this recipe</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/christmas-corner/recipes"
                  className="text-xs text-[#8B2635] hover:underline"
                >
                  All 47 Recipes →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EvergreenDivider label="Explore Christmas Corner" />

      {/* FOUR MAIN EDITORIAL HUB CARDS */}
      <section id="explore-season" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
            Four Ways to Celebrate
          </p>
          <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
            Everything for a Traditional December
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl overflow-hidden bg-[#FBF7EE] border border-[#234331]/15 hover:border-[#8B2635]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#234331]/90 text-[#F5EEDC] text-[10px] uppercase tracking-[0.18em] border border-[#E2C275]/40">
                  {card.tag}
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] group-hover:text-[#8B2635] transition-colors font-medium">
                    {card.title}
                  </h3>
                  <p className="text-sm font-medium text-[#8B2635] mt-0.5">
                    {card.subtitle}
                  </p>
                  <p className="xmas-font-body text-sm text-[#52594f] leading-relaxed mt-3">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#234331]/10 flex items-center justify-between text-sm font-medium text-[#234331] group-hover:text-[#8B2635]">
                  <span>Open {card.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* START YOUR CHRISTMAS PLANNING */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
        <div className="rounded-3xl bg-[#234331] text-[#F5EEDC] p-7 sm:p-10 border border-[#B08938]/50 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F5EEDC]/15">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#E2C275] font-semibold">
                Printables &amp; Digital Cookbook
              </p>
              <h2 className="xmas-font-serif text-3xl sm:text-4xl font-medium mt-1">
                Start your Christmas planning
              </h2>
              <p className="xmas-font-body text-sm sm:text-base text-[#F5EEDC]/80 mt-2 leading-relaxed">
                Download calm, print-ready planners, gift trackers, market checklists, and the complete 47-recipe edition of{" "}
                <em>The Christmas Table</em> to keep December joyful and organised.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/christmas/The_Christmas_Table_Full_Edition.pdf"
                download="The_Christmas_Table_Full_Edition.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium tracking-wide border border-[#E2C275]/45 transition"
              >
                <Download className="w-4 h-4" />
                <span>Download Full Cookbook (PDF)</span>
              </a>
              <Link
                href="/christmas-corner/printables"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] text-xs font-semibold tracking-wide transition"
              >
                <Printer className="w-4 h-4" />
                <span>All 6 Printables</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-7">
            {PRINTABLES_CATALOGUE.filter((item) => !item.featured).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#183022] border border-[#F5EEDC]/12 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E2C275]">
                    {item.pages}
                  </span>
                  <h3 className="xmas-font-serif text-xl text-[#F5EEDC] font-medium mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#F5EEDC]/75 leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                </div>
                <a
                  href={item.pdfHref}
                  download={item.filename}
                  className="inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] text-xs font-medium border border-[#E2C275]/25 transition"
                >
                  <span>Download Free PDF</span>
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Quick links strip */}
          <div className="mt-8 pt-6 border-t border-[#F5EEDC]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F5EEDC]/80">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/christmas-corner/cards" className="inline-flex items-center gap-1.5 hover:text-[#E2C275]">
                <Mail className="w-3.5 h-3.5" />
                <span>Printable Greeting Cards</span>
              </Link>
              <Link href="/christmas-corner/gifts" className="inline-flex items-center gap-1.5 hover:text-[#E2C275]">
                <Gift className="w-3.5 h-3.5" />
                <span>INR &amp; Global Gift Guide</span>
              </Link>
            </div>
            <span>Designed for quick publishing on 1 December · Expanding all month</span>
          </div>
        </div>
      </section>
    </div>
  );
}
