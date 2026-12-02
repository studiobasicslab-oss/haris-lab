"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  Flame,
  ListChecks,
  Printer,
  Sparkles,
} from "lucide-react";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import MovieBingoAndTrivia from "@/components/christmas/MovieBingoAndTrivia";
import { labAudio } from "@/components/LabAudio";
import {
  ADVENT_ACTIVITIES,
  CHRISTMAS_BUCKET_LIST,
  UPCOMING_DECEMBER_ADDITIONS,
  DailyActivity,
} from "@/data/christmas/activities";

function AdventBellsMotif({ muted = false }: { muted?: boolean }) {
  const gold = muted ? "#7e7868" : "#E2C275";
  const ribbon = muted ? "#9a8f7b" : "#F5EEDC";
  return (
    <svg viewBox="0 0 64 48" className="w-11 h-9 mx-auto xmas-bell-animated" aria-hidden="true">
      {/* Ribbon Bow */}
      <path
        d="M32 10 C26 4 20 6 22 12 C24 14 29 12 32 10 Z M32 10 C38 4 44 6 42 12 C40 14 35 12 32 10 Z"
        fill={ribbon}
        opacity="0.92"
      />
      {/* Left Bell */}
      <g transform="rotate(-14 25 22)">
        <path
          d="M25 13 C20 13 17 18 16 26 L14 31 L36 31 L34 26 C33 18 30 13 25 13 Z"
          fill={gold}
        />
        <circle cx="25" cy="33" r="2.4" fill={ribbon} />
      </g>
      {/* Right Bell */}
      <g transform="rotate(14 39 22)">
        <path
          d="M39 13 C34 13 31 18 30 26 L28 31 L50 31 L48 26 C47 18 44 13 39 13 Z"
          fill={gold}
          opacity="0.9"
        />
        <circle cx="39" cy="33" r="2.4" fill={ribbon} />
      </g>
      {/* Sound sparks */}
      <path d="M9 22 L12 24 M55 22 L52 24" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function AdventTreeMotif({ muted = false }: { muted?: boolean }) {
  const treeFill = muted ? "#7e7868" : "#E2C275";
  const starFill = muted ? "#9a8f7b" : "#F5EEDC";
  const bauble = muted ? "#a39a88" : "#8B2635";
  return (
    <svg viewBox="0 0 56 54" className="w-10 h-10 mx-auto" aria-hidden="true">
      {/* Top Star */}
      <path
        d="M28 2 L29.8 6.8 L34.8 7 L30.9 10 L32.2 14.8 L28 12 L23.8 14.8 L25.1 10 L21.2 7 L26.2 6.8 Z"
        fill={starFill}
        className="xmas-tree-star"
      />
      {/* Layered Pine Tiers */}
      <path d="M28 13 L18 25 L38 25 Z" fill={treeFill} opacity="0.95" />
      <path d="M28 20 L14 34 L42 34 Z" fill={treeFill} opacity="0.9" />
      <path d="M28 27 L10 43 L46 43 Z" fill={treeFill} opacity="0.85" />
      {/* Trunk */}
      <rect x="25" y="43" width="6" height="7" rx="1" fill={starFill} opacity="0.85" />
      {/* Ornaments */}
      <circle cx="25" cy="24" r="1.8" fill={bauble} />
      <circle cx="32" cy="31" r="1.8" fill={starFill} />
      <circle cx="22" cy="37" r="2" fill={bauble} />
      <circle cx="34" cy="39" r="1.8" fill={bauble} />
    </svg>
  );
}

export default function ActivitiesPage() {
  const [todayDay] = useState<number>(() => {
    const now = new Date();
    return now.getMonth() === 11 ? Math.min(25, Math.max(1, now.getDate())) : 1;
  });
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    const now = new Date();
    return now.getMonth() === 11 ? Math.min(25, Math.max(1, now.getDate())) : 1;
  });
  const [unlockAll, setUnlockAll] = useState<boolean>(true);
  const [openedDays, setOpenedDays] = useState<number[]>([]);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [completedBucket, setCompletedBucket] = useState<string[]>([]);
  const [bucketFilter, setBucketFilter] = useState<string>("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedOpened = localStorage.getItem("haris_xmas_opened_days");
        if (savedOpened) setOpenedDays(JSON.parse(savedOpened));
        const savedDays = localStorage.getItem("haris_xmas_completed_days");
        if (savedDays) setCompletedDays(JSON.parse(savedDays));
        const savedBucket = localStorage.getItem("haris_xmas_bucket_done");
        if (savedBucket) setCompletedBucket(JSON.parse(savedBucket));
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleCardFlip = (
    day: number,
    event?: React.MouseEvent<HTMLDivElement>
  ) => {
    const isAlreadyOpen = openedDays.includes(day);
    const nextOpened = isAlreadyOpen
      ? openedDays.filter((d) => d !== day)
      : [...openedDays, day];
    setOpenedDays(nextOpened);
    setSelectedDay(day);

    if (!isAlreadyOpen) {
      labAudio.playChime();
      try {
        const rect = event?.currentTarget.getBoundingClientRect();
        const origin = rect
          ? {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            }
          : { x: 0.5, y: 0.5 };
        confetti({
          particleCount: 24,
          spread: 54,
          startVelocity: 20,
          scalar: 0.72,
          ticks: 90,
          origin,
          colors: ["#8B2635", "#234331", "#E2C275", "#F5EEDC"],
          disableForReducedMotion: true,
        });
      } catch {
        // ignore confetti errors
      }
    } else {
      labAudio.playBlip(480);
    }

    try {
      localStorage.setItem("haris_xmas_opened_days", JSON.stringify(nextOpened));
    } catch {
      // ignore storage errors
    }
  };

  const resetAllClosed = () => {
    setOpenedDays([]);
    try {
      localStorage.setItem("haris_xmas_opened_days", JSON.stringify([]));
    } catch {
      // ignore storage errors
    }
  };

  const openAllCards = () => {
    const available = ADVENT_ACTIVITIES.filter((a) => unlockAll || a.day <= todayDay).map(
      (a) => a.day
    );
    setOpenedDays(available);
    try {
      localStorage.setItem("haris_xmas_opened_days", JSON.stringify(available));
    } catch {
      // ignore storage errors
    }
  };

  const toggleDayComplete = (day: number) => {
    const next = completedDays.includes(day)
      ? completedDays.filter((item) => item !== day)
      : [...completedDays, day];
    setCompletedDays(next);
    try {
      localStorage.setItem("haris_xmas_completed_days", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleBucketItem = (id: string) => {
    const next = completedBucket.includes(id)
      ? completedBucket.filter((item) => item !== id)
      : [...completedBucket, id];
    setCompletedBucket(next);
    try {
      localStorage.setItem("haris_xmas_bucket_done", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const activeActivity: DailyActivity =
    ADVENT_ACTIVITIES.find((a) => a.day === selectedDay) || ADVENT_ACTIVITIES[0];

  const bucketCategories = [
    "All",
    "Cozy Evenings",
    "Baking & Kitchen",
    "Kindness & Giving",
    "Traditions & Outings",
  ];

  const filteredBucket =
    bucketFilter === "All"
      ? CHRISTMAS_BUCKET_LIST
      : CHRISTMAS_BUCKET_LIST.filter((item) => item.category === bucketFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Masthead */}
      <div className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 overflow-hidden shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
              Daily Traditions · Return Every Day in December
            </p>
            <h1 className="xmas-font-serif text-4xl sm:text-5xl text-[#234331] font-semibold mt-2">
              Christmas Activities &amp; Bucket List
            </h1>
            <p className="xmas-font-body text-sm sm:text-base text-[#52594f] leading-relaxed mt-3 max-w-xl">
              Twenty-five unhurried daily rituals—one for each morning from 1 December to Christmas Day—paired with our seasonal bucket list and a printable fridge calendar.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6 no-print">
              <a
                href="/christmas/Christmas_Activity_Calendar.pdf"
                download="Christmas_Activity_Calendar.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#234331] hover:bg-[#183022] text-[#F5EEDC] text-xs font-medium tracking-wide transition"
              >
                <Download className="w-4 h-4" />
                <span>Download Printable Calendar (PDF)</span>
              </a>
              <a
                href="#movie-bingo"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium transition"
              >
                <span>Movie Night Bingo</span>
              </a>
              <a
                href="#family-trivia"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25 text-xs font-medium transition"
              >
                <span>Family Trivia</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25 text-xs font-medium transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Page</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[230px]">
            <img
              src="/christmas/activities-gingerbread.jpg"
              alt="Decorating gingerbread cookies with warm mugs and festive fairy lights"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Progress & Controls Bar */}
      <div className="no-print mt-8 rounded-2xl bg-[#234331] text-[#F5EEDC] p-5 sm:p-6 border border-[#B08938]/45 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-[#E2C275]" />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#E2C275]">
                Calendar Progress
              </p>
              <p className="xmas-font-serif text-xl font-medium">
                {completedDays.length} of 25 Days Complete
              </p>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-[1px] bg-[#F5EEDC]/15" />

          <div className="flex items-center gap-2.5">
            <ListChecks className="w-5 h-5 text-[#E2C275]" />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#E2C275]">
                Bucket List
              </p>
              <p className="xmas-font-serif text-xl font-medium">
                {completedBucket.length} of {CHRISTMAS_BUCKET_LIST.length} Checked
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (!openedDays.includes(todayDay)) {
                handleCardFlip(todayDay);
              } else {
                setSelectedDay(todayDay);
              }
            }}
            className="px-3.5 py-2 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium transition cursor-pointer"
          >
            Open Today (Dec {todayDay})
          </button>
          <button
            type="button"
            onClick={openedDays.length > 0 ? resetAllClosed : openAllCards}
            className="px-3.5 py-2 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] text-xs font-medium transition cursor-pointer"
          >
            {openedDays.length > 0 ? "Close All Doors" : "Open All Doors"}
          </button>
          <button
            type="button"
            onClick={() => setUnlockAll(!unlockAll)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#183022] hover:bg-[#13261b] text-[#F5EEDC] border border-[#E2C275]/35 text-xs transition cursor-pointer"
          >
            {unlockAll ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{unlockAll ? "All 25 Openable" : "Day-by-Day Pace"}</span>
          </button>
        </div>
      </div>

      {/* Selected Day Spotlight */}
      <section className="mt-8 rounded-2xl bg-[#FBF7EE] border-2 border-[#B08938]/55 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#8B2635] text-[#F5EEDC] text-[11px] uppercase tracking-[0.18em]">
                {activeActivity.dateLabel}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#234331]/10 text-[#234331] text-xs font-medium">
                {activeActivity.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#52594f]">
                <Clock className="w-3.5 h-3.5" />
                {activeActivity.duration}
              </span>
            </div>

            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium pt-1">
              Day {activeActivity.day}: {activeActivity.title}
            </h2>
            <p className="xmas-font-body text-base text-[#1f241f]/90 leading-relaxed">
              {activeActivity.idea}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 no-print">
            <button
              type="button"
              onClick={() => toggleDayComplete(activeActivity.day)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition cursor-pointer ${
                completedDays.includes(activeActivity.day)
                  ? "bg-[#234331] text-[#F5EEDC]"
                  : "bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC]"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {completedDays.includes(activeActivity.day)
                  ? "Completed!"
                  : `Mark Day ${activeActivity.day} Done`}
              </span>
            </button>

            {activeActivity.relatedHref && (
              <Link
                href={activeActivity.relatedHref}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25 text-xs font-medium transition"
              >
                <span>{activeActivity.relatedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 25-DAY ADVENT FLIP GRID */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-[#8B2635]" />
            <span>25-Day Christmas Activity Calendar</span>
          </h2>
          <span className="text-xs text-[#52594f] hidden sm:inline">
            Click any closed door to flip it open ({openedDays.length}/25 opened)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {ADVENT_ACTIVITIES.map((item) => {
            const isLocked = !unlockAll && item.day > todayDay;
            const isOpen = openedDays.includes(item.day) && !isLocked;
            const isDone = completedDays.includes(item.day);
            const isToday = item.day === todayDay;
            const isEven = item.day % 2 === 0;
            const showTree = item.day % 2 === 1;

            return (
              <div
                key={item.day}
                className="xmas-flip-perspective h-[225px] print-break-avoid"
              >
                <div
                  onClick={(e) => {
                    if (!isLocked) handleCardFlip(item.day, e);
                  }}
                  role="button"
                  tabIndex={isLocked ? -1 : 0}
                  aria-expanded={isOpen}
                  aria-label={`December ${item.day}: ${isLocked ? "Locked until December " + item.day : isOpen ? item.title + " (open, click to close)" : "Closed Advent card, click to flip open"}`}
                  onKeyDown={(e) => {
                    if (!isLocked && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      handleCardFlip(item.day);
                    }
                  }}
                  className={`xmas-flip-inner ${!isLocked ? "is-interactive" : ""} ${
                    isOpen ? "is-flipped" : ""
                  } ${isLocked ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  {/* FRONT FACE (CLOSED ADVENT DOOR) */}
                  <div
                    className={`xmas-flip-face rounded-2xl p-4 flex flex-col justify-between border shadow-sm transition-shadow ${
                      isLocked
                        ? "bg-[#EDE2C8] text-[#52594f] border-[#234331]/15 opacity-75"
                        : isEven
                        ? "bg-[#234331] text-[#F5EEDC] border-[#B08938]/60 hover:shadow-xl"
                        : "bg-[#8B2635] text-[#F5EEDC] border-[#E2C275]/55 hover:shadow-xl"
                    }`}
                  >
                    {/* Inner hairline frame */}
                    <div
                      className={`absolute inset-2 rounded-xl border pointer-events-none ${
                        isLocked ? "border-[#234331]/15" : "border-[#E2C275]/35"
                      }`}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] ${
                          isLocked ? "text-[#52594f]" : "text-[#E2C275]"
                        }`}
                      >
                        Dec {item.day}
                      </span>

                      <div className="flex items-center gap-1">
                        {isToday && (
                          <span className="px-2 py-0.5 rounded-full bg-[#E2C275] text-[#234331] text-[9px] uppercase tracking-wider font-bold">
                            Today
                          </span>
                        )}
                        {isDone && (
                          <span className="w-5 h-5 rounded-full bg-[#F5EEDC] text-[#234331] flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 text-center my-auto space-y-1.5">
                      {showTree ? (
                        <AdventTreeMotif muted={isLocked} />
                      ) : (
                        <AdventBellsMotif muted={isLocked} />
                      )}

                      <span
                        className={`block xmas-font-serif text-4xl font-semibold tracking-tight leading-none ${
                          isLocked ? "text-[#234331]/45" : "text-[#F5EEDC]"
                        }`}
                      >
                        {String(item.day).padStart(2, "0")}
                      </span>
                      <div
                        className={`w-8 h-[1px] mx-auto ${
                          isLocked ? "bg-[#234331]/20" : "bg-[#E2C275]/60"
                        }`}
                      />
                      <span
                        className={`block text-[10px] uppercase tracking-[0.22em] ${
                          isLocked ? "text-[#52594f]" : "text-[#E2C275]"
                        }`}
                      >
                        {isLocked ? `Opens Dec ${item.day}` : "Tap to Open"}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center justify-center">
                      <Sparkles
                        className={`w-3 h-3 ${
                          isLocked ? "text-[#52594f]/40" : "text-[#E2C275]/80"
                        }`}
                      />
                    </div>
                  </div>

                  {/* BACK FACE (FLIPPED OPEN ACTIVITY) */}
                  <div
                    className={`xmas-flip-face xmas-flip-back rounded-2xl p-4 flex flex-col justify-between border-2 shadow-md ${
                      isDone
                        ? "bg-[#FBF7EE] border-[#234331]"
                        : "bg-[#FBF7EE] border-[#B08938]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B2635] font-semibold">
                          Day {String(item.day).padStart(2, "0")} · {item.category}
                        </span>
                        <span className="text-[10px] text-[#52594f]">{item.duration}</span>
                      </div>

                      <h3 className="xmas-font-serif text-lg text-[#234331] font-semibold leading-snug mt-1.5">
                        {item.title}
                      </h3>

                      <p className="xmas-font-body text-xs text-[#1f241f]/85 leading-relaxed mt-1.5 line-clamp-4">
                        {item.idea}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#234331]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDayComplete(item.day);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium transition cursor-pointer ${
                          isDone
                            ? "bg-[#234331] text-[#F5EEDC]"
                            : "bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25"
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        <span>{isDone ? "Done" : "Mark Done"}</span>
                      </button>

                      <span className="inline-flex items-center gap-1 text-[10px] text-[#8B2635] font-medium">
                        <span>{showTree ? "🌲" : "🔔"}</span>
                        <span>Flip ↺</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <EvergreenDivider label="Seasonal Bucket List" />

      {/* CHRISTMAS BUCKET LIST */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
              Version 1 Collection
            </p>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
              The Christmas Bucket List
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {bucketCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setBucketFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  bucketFilter === cat
                    ? "bg-[#234331] text-[#F5EEDC]"
                    : "bg-[#FBF7EE] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBucket.map((item) => {
            const checked = completedBucket.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleBucketItem(item.id)}
                className={`text-left rounded-2xl p-5 border transition-all flex items-start gap-4 cursor-pointer print-break-avoid ${
                  checked
                    ? "bg-[#234331]/8 border-[#234331]/40"
                    : "bg-[#FBF7EE] border-[#234331]/15 hover:border-[#8B2635]/50"
                }`}
              >
                <span
                  className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition ${
                    checked
                      ? "bg-[#234331] border-[#234331] text-[#F5EEDC]"
                      : "bg-[#F5EEDC] border-[#234331]/30"
                  }`}
                >
                  {checked && <Check className="w-4 h-4" />}
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B2635] font-semibold">
                    {item.category}
                  </span>
                  <h3
                    className={`xmas-font-serif text-xl font-medium mt-0.5 ${
                      checked ? "line-through text-[#52594f]" : "text-[#234331]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="xmas-font-body text-xs text-[#52594f] mt-1 leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <EvergreenDivider label="Movie Night Bingo & Family Trivia" />

      {/* MOVIE NIGHT BINGO & FAMILY TRIVIA */}
      <MovieBingoAndTrivia />

      {/* COMING NEXT IN DECEMBER */}
      <section className="no-print mt-14 rounded-3xl bg-[#FBF7EE] border border-[#B08938]/45 p-7 sm:p-9">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold mb-2">
          <Sparkles className="w-4 h-4 text-[#B08938]" />
          <span>Expanding Through December</span>
        </div>
        <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium">
          Coming Next: DIY Decorations &amp; Table Crafts
        </h2>
        <p className="xmas-font-body text-sm text-[#52594f] mt-1.5 max-w-2xl">
          With the 25-day flip calendar, bucket list, movie night bingo, and family trivia live, our next December craft drop adds step-by-step handmade decor:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {UPCOMING_DECEMBER_ADDITIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[#F5EEDC] border border-[#234331]/15 p-5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#B08938]/20 text-[#8B2635] text-[10px] uppercase tracking-wider font-semibold">
                {item.releaseNote}
              </span>
              <h3 className="xmas-font-serif text-xl text-[#234331] font-medium mt-2">
                {item.title}
              </h3>
              <p className="text-xs text-[#52594f] leading-relaxed mt-1.5">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
