"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  Compass,
  Dice5,
  Download,
  Edit3,
  Heart,
  Lock,
  MapPin,
  Plus,
  RefreshCw,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import {
  DAYS_IN_2027,
  MONTH_NAMES,
  clampTo2027,
  formatReadableDate,
  getTodayLocalIso,
  getYearProgressStats,
} from "@/lib/planner2027/dates";
import {
  ACHIEVEMENT_DEFINITIONS,
  INSPIRATIONAL_QUOTES,
  MONTH_SEASON_THEMES,
  SIDE_QUESTS,
} from "@/lib/planner2027/constants";
import { CompassRoseSvg, IllustratedYearMap, StarDoodle } from "@/components/planner-2027/Illustrations";

export default function YearDashboardPage() {
  const router = useRouter();
  const { state, updateState, getMonthly, updateMonthly } = usePlanner2027();

  const [todayIso] = useState<string>(() => getTodayLocalIso());
  const progress = useMemo(() => getYearProgressStats(todayIso), [todayIso]);

  const [editingProfile, setEditingProfile] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [newGoalText, setNewGoalText] = useState("");
  const [newTryText, setNewTryText] = useState("");
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newPlaceName, setNewPlaceName] = useState("");
  const [quickMemory, setQuickMemory] = useState("");

  const activeMonth = getMonthly(progress.activeMonthIndex);
  const activeMonthSeason = MONTH_SEASON_THEMES[progress.activeMonthIndex];

  const journaledDaysCount = useMemo(() => {
    return Object.values(state.daily).filter(
      (d) =>
        d.mission.trim() ||
        d.thought.trim() ||
        d.mood ||
        d.littleWin.trim() ||
        d.todos.some((t) => t.text.trim()) ||
        d.gratitude.some((g) => g.trim())
    ).length;
  }, [state.daily]);

  const booksToRead = state.adventures.books.filter((b) => b.status !== "finished");
  const placesToVisit = state.adventures.places.filter((p) => !p.visited);

  const unlockedStampsList = ACHIEVEMENT_DEFINITIONS.filter(
    (def) => Boolean(state.gamification.unlockedStamps[def.id])
  );

  const currentQuest =
    SIDE_QUESTS.find((q) => q.id === state.gamification.sideQuests.currentQuestId) ||
    SIDE_QUESTS[0];

  const currentQuote = INSPIRATIONAL_QUOTES[quoteIdx % INSPIRATIONAL_QUOTES.length];

  const handleDrawRandomQuest = () => {
    const others = SIDE_QUESTS.filter((q) => q.id !== currentQuest.id);
    const pick = others[Math.floor(Math.random() * others.length)] || SIDE_QUESTS[0];
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        sideQuests: {
          ...prev.gamification.sideQuests,
          currentQuestId: pick.id,
        },
      },
    }));
  };

  const handleCompleteQuest = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 38,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ["#244738", "#B85D3B", "#CFA034", "#7A2838"],
        disableForReducedMotion: true,
      });
    } catch {
      // ignore confetti failure
    }
    updateState((prev) => {
      const alreadyLogged = prev.gamification.sideQuests.completedIds.includes(currentQuest.id);
      const nextCompletedIds = alreadyLogged
        ? prev.gamification.sideQuests.completedIds
        : [...prev.gamification.sideQuests.completedIds, currentQuest.id];
      const nextLog = [
        {
          id: currentQuest.id,
          title: currentQuest.title,
          completedAt: getTodayLocalIso(),
        },
        ...prev.gamification.sideQuests.completedLog,
      ];
      const nextOthers = SIDE_QUESTS.filter((q) => q.id !== currentQuest.id);
      const nextQuest = nextOthers[Math.floor(Math.random() * nextOthers.length)] || SIDE_QUESTS[0];

      return {
        ...prev,
        gamification: {
          ...prev.gamification,
          sideQuests: {
            currentQuestId: nextQuest.id,
            completedIds: nextCompletedIds,
            completedLog: nextLog,
          },
        },
      };
    });
  };

  const handleAddAnnualGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newGoalText.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      dashboard: {
        ...prev.dashboard,
        annualGoals: [...prev.dashboard.annualGoals, { id: makeId("ag"), text: trimmed, done: false }],
      },
    }));
    setNewGoalText("");
  };

  const handleAddThingToTry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTryText.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      dashboard: {
        ...prev.dashboard,
        thingsToTry: [...prev.dashboard.thingsToTry, { id: makeId("tt"), text: trimmed, done: false }],
      },
    }));
    setNewTryText("");
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newBookTitle.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      adventures: {
        ...prev.adventures,
        books: [
          ...prev.adventures.books,
          { id: makeId("bk"), title: trimmed, author: "", status: "to-read", rating: 0, notes: "" },
        ],
      },
    }));
    setNewBookTitle("");
  };

  const handleAddPlace = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPlaceName.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      adventures: {
        ...prev.adventures,
        places: [
          ...prev.adventures.places,
          { id: makeId("pl"), name: trimmed, region: "2027 Wishlist", visited: false, notes: "" },
        ],
      },
    }));
    setNewPlaceName("");
  };

  const handleQuickMemoryDrop = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickMemory.trim();
    if (!trimmed) return;
    const colors = ["cream", "sage", "mustard", "terracotta", "burgundy"] as const;
    const color = colors[state.gamification.memoryJar.length % colors.length];
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        memoryJar: [
          {
            id: makeId("mj"),
            text: trimmed,
            date: getTodayLocalIso(),
            color,
          },
          ...prev.gamification.memoryJar,
        ],
      },
    }));
    setQuickMemory("");
  };

  const dailyDefaultDate = clampTo2027(todayIso);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* HERO POSTCARD BANNER */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        className="scrapbook-card relative overflow-hidden p-6 sm:p-9"
      >
        {/* Washi tape top corners */}
        <div className="washi-tape w-24 h-5 -rotate-6 absolute -top-2 left-6 rounded-sm opacity-80" aria-hidden="true" />
        <div className="washi-tape-sage w-24 h-5 rotate-6 absolute -top-2 right-8 rounded-sm opacity-80" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#244738] text-[#FCF8EF] text-[11px] planner-font-stamp uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-[#E2B64F]" />
                <span>Edition 2027 · Almanac &amp; Scrapbook</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6EDE4] text-[#244738] text-xs font-medium border border-[#7C9680]/40">
                <span>Word of 2027:</span>
                <strong className="planner-font-hand text-base text-[#7A2838]">
                  {state.dashboard.wordOfTheYear || "Wonder"}
                </strong>
              </span>
            </div>

            <h1 className="planner-font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#244738] tracking-tight leading-[1.03]">
              2027 – Your Next Adventure
            </h1>

            {/* Personalised Welcome Message */}
            {!editingProfile ? (
              <div className="space-y-2">
                <p className="planner-font-hand text-2xl sm:text-3xl text-[#B85D3B]">
                  Hello, {state.dashboard.travelerName || "Fellow Explorer"} ✨
                </p>
                <p className="planner-font-serif-body text-sm sm:text-base text-[#5C5346] leading-relaxed max-w-2xl">
                  {state.dashboard.welcomeNote}
                </p>
                <button
                  type="button"
                  onClick={() => setEditingProfile(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#244738] hover:text-[#7A2838] font-medium cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Personalise greeting &amp; word of the year</span>
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#F6EFE0] border border-[#244738]/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block text-xs font-medium text-[#244738]">
                    Your Explorer Name
                    <input
                      type="text"
                      value={state.dashboard.travelerName}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          dashboard: { ...prev.dashboard, travelerName: e.target.value },
                        }))
                      }
                      className="planner-input w-full mt-1 px-3 py-1.5 rounded-lg text-sm"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#244738]">
                    Word of 2027
                    <input
                      type="text"
                      value={state.dashboard.wordOfTheYear}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          dashboard: { ...prev.dashboard, wordOfTheYear: e.target.value },
                        }))
                      }
                      className="planner-input w-full mt-1 px-3 py-1.5 rounded-lg text-sm"
                    />
                  </label>
                </div>
                <label className="block text-xs font-medium text-[#244738]">
                  Welcome Note
                  <textarea
                    rows={2}
                    value={state.dashboard.welcomeNote}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        dashboard: { ...prev.dashboard, welcomeNote: e.target.value },
                      }))
                    }
                    className="planner-input w-full mt-1 px-3 py-1.5 rounded-lg text-sm"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="px-4 py-1.5 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}

            {/* Quick Links to Daily, Weekly, Monthly, Adventures */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href={`/planner-2027/daily?date=${dailyDefaultDate}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#244738] hover:bg-[#193227] text-[#FCF8EF] text-xs sm:text-sm font-medium shadow-sm transition"
              >
                <Sun className="w-4 h-4 text-[#E2B64F]" />
                <span>Open Daily Planner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/planner-2027/weekly"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#B85D3B] hover:bg-[#9f4c2e] text-[#FCF8EF] text-xs sm:text-sm font-medium shadow-sm transition"
              >
                <CalendarDays className="w-4 h-4" />
                <span>Weekly Spread</span>
              </Link>
              <Link
                href="/planner-2027/monthly"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FCF8EF] hover:bg-[#EBDDC4]/60 text-[#244738] border border-[#244738]/25 text-xs sm:text-sm font-medium transition"
              >
                <Calendar className="w-4 h-4" />
                <span>Monthly Chapters</span>
              </Link>
              <a
                href="/2027_Life_Adventure_Journal.pdf"
                download="2027_Life_Adventure_Journal.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#7A2838] hover:bg-[#5e1d2a] text-[#FCF8EF] text-xs sm:text-sm font-medium shadow-sm transition"
              >
                <Download className="w-4 h-4 text-[#E2B64F]" />
                <span>Download Complete PDF (455 Pages)</span>
              </a>
            </div>
          </div>

          {/* Right Postcard Date & Year Telemetry */}
          <div className="lg:col-span-5">
            <div className="postage-frame rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="planner-font-stamp text-[10px] uppercase tracking-[0.2em] text-[#7A2838]">
                    Today&apos;s Date
                  </span>
                  <p className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738] leading-tight mt-0.5">
                    {formatReadableDate(todayIso)}
                  </p>
                  {progress.phase === "pre-2027" && (
                    <p className="text-xs text-[#B85D3B] font-medium mt-1">
                      2027 begins in {progress.daysUntil2027} {progress.daysUntil2027 === 1 ? "day" : "days"} — prepare your compass!
                    </p>
                  )}
                  {progress.phase === "post-2027" && (
                    <p className="text-xs text-[#244738] font-medium mt-1">
                      2027 Expedition Complete — your archive awaits.
                    </p>
                  )}
                </div>
                <CompassRoseSvg className="w-14 h-14 shrink-0" />
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#244738]/12 text-center">
                <div className="rounded-xl bg-[#F6EFE0] p-2.5">
                  <span className="block planner-font-display text-2xl font-bold text-[#244738]">
                    {progress.daysCompleted}
                  </span>
                  <span className="text-[11px] text-[#5C5346]">Days Completed</span>
                </div>
                <div className="rounded-xl bg-[#F6EFE0] p-2.5">
                  <span className="block planner-font-display text-2xl font-bold text-[#B85D3B]">
                    {progress.daysRemaining}
                  </span>
                  <span className="text-[11px] text-[#5C5346]">Days Remaining</span>
                </div>
                <div className="rounded-xl bg-[#F6EFE0] p-2.5">
                  <span className="block planner-font-display text-2xl font-bold text-[#7A2838]">
                    {journaledDaysCount}
                  </span>
                  <span className="text-[11px] text-[#5C5346]">Days Journaled</span>
                </div>
              </div>

              {/* Year Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#244738]">2027 Year Progress</span>
                  <span className="planner-font-stamp text-[#7A2838]">
                    {progress.percentComplete}% ({progress.daysCompleted}/{DAYS_IN_2027})
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#EBDDC4] overflow-hidden border border-[#244738]/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#244738] via-[#7C9680] to-[#CFA034] transition-all duration-700"
                    style={{ width: `${Math.max(2, progress.percentComplete)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ILLUSTRATED YEAR-PROGRESS MAP */}
      <section className="scrapbook-card p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="planner-font-stamp text-[11px] uppercase tracking-[0.2em] text-[#B85D3B]">
              2027 Expedition Cartography
            </p>
            <h2 className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738]">
              The 12-Chapter Year Trail
            </h2>
          </div>
          <Link
            href="/planner-2027/monthly"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A2838] hover:underline"
          >
            <span>Open Monthly Chapters</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <IllustratedYearMap
          percentComplete={progress.percentComplete}
          activeMonthIndex={progress.activeMonthIndex}
          daysCompleted={progress.daysCompleted}
          onSelectMonth={(idx) => router.push(`/planner-2027/monthly?month=${idx}`)}
        />
      </section>

      {/* CURRENT MONTH FOCUS + QUOTE + RANDOM SIDE QUEST */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Current Month's Focus */}
        <div className="lg:col-span-5 scrapbook-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#B85D3B]">
                {activeMonthSeason.motifEmoji} {MONTH_NAMES[progress.activeMonthIndex]} 2027 Focus
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium text-[#FCF8EF]"
                style={{ backgroundColor: activeMonthSeason.accentHex }}
              >
                {activeMonthSeason.seasonLabel}
              </span>
            </div>
            <p className="planner-font-display text-2xl font-bold text-[#244738]">
              {activeMonth.theme || activeMonthSeason.defaultTheme}
            </p>
            <textarea
              rows={3}
              value={activeMonth.focus}
              onChange={(e) =>
                updateMonthly(progress.activeMonthIndex, (prev) => ({
                  ...prev,
                  focus: e.target.value,
                }))
              }
              placeholder="What matters most this month?"
              className="planner-input w-full mt-3 p-3 rounded-xl text-sm leading-relaxed"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-[#244738]/10 flex items-center justify-between text-xs">
            <span className="text-[#5C5346]">Synced with Monthly Planner</span>
            <Link
              href={`/planner-2027/monthly?month=${progress.activeMonthIndex}`}
              className="text-[#244738] font-medium hover:text-[#7A2838] inline-flex items-center gap-1"
            >
              <span>Open {MONTH_NAMES[progress.activeMonthIndex]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Inspirational Quote */}
        <div className="lg:col-span-3 scrapbook-card p-6 flex flex-col justify-between bg-[#FBF5E4]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#7A2838]">
                Field Quote
              </span>
              <StarDoodle className="w-5 h-5 text-[#CFA034]" />
            </div>
            <blockquote className="planner-font-serif-body italic text-base text-[#27221C] leading-relaxed">
              &ldquo;{currentQuote.text}&rdquo;
            </blockquote>
            <p className="planner-font-hand text-xl text-[#B85D3B] mt-3">
              — {currentQuote.author}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setQuoteIdx((i) => (i + 1) % INSPIRATIONAL_QUOTES.length)}
            className="mt-5 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/20 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Another Thought</span>
          </button>
        </div>

        {/* Random Side Quest Card */}
        <div className="lg:col-span-4 scrapbook-card p-6 flex flex-col justify-between border-2 border-[#CFA034]/45">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#244738]">
                Random Side Quest
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#CFA034]/20 text-[#7A2838] text-[10px] font-semibold">
                {currentQuest.category} · {currentQuest.duration}
              </span>
            </div>
            <h3 className="planner-font-display text-2xl font-bold text-[#7A2838]">
              {currentQuest.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5346] leading-relaxed mt-2">
              {currentQuest.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-5">
            <button
              type="button"
              onClick={handleCompleteQuest}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#244738] hover:bg-[#193227] text-[#FCF8EF] text-xs font-medium transition cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-[#E2B64F]" />
              <span>Quest Done! ({state.gamification.sideQuests.completedLog.length})</span>
            </button>
            <button
              type="button"
              onClick={handleDrawRandomQuest}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#EBDDC4]/60 transition cursor-pointer"
            >
              <Dice5 className="w-3.5 h-3.5 text-[#B85D3B]" />
              <span>Roll New</span>
            </button>
          </div>
        </div>
      </section>

      {/* ANNUAL GOALS + THINGS TO TRY + BOOKS + PLACES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Annual Goals */}
        <div className="scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#B85D3B]">
                North Star Objectives
              </span>
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                2027 Annual Goals
              </h2>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#E6EDE4] text-[#244738]">
              {state.dashboard.annualGoals.filter((g) => g.done).length}/
              {state.dashboard.annualGoals.length} Done
            </span>
          </div>

          <ul className="space-y-2">
            {state.dashboard.annualGoals.map((goal) => (
              <li
                key={goal.id}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        annualGoals: prev.dashboard.annualGoals.map((g) =>
                          g.id === goal.id ? { ...g, done: !g.done } : g
                        ),
                      },
                    }))
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                    goal.done
                      ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                      : "bg-white border-[#244738]/35"
                  }`}
                  aria-label={`Toggle ${goal.text}`}
                >
                  {goal.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <input
                  type="text"
                  value={goal.text}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        annualGoals: prev.dashboard.annualGoals.map((g) =>
                          g.id === goal.id ? { ...g, text: e.target.value } : g
                        ),
                      },
                    }))
                  }
                  className={`flex-1 bg-transparent text-sm focus:outline-none ${
                    goal.done ? "line-through text-[#5C5346]" : "text-[#27221C]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        annualGoals: prev.dashboard.annualGoals.filter((g) => g.id !== goal.id),
                      },
                    }))
                  }
                  className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  aria-label="Delete annual goal"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddAnnualGoal} className="flex gap-2">
            <input
              type="text"
              value={newGoalText}
              onChange={(e) => setNewGoalText(e.target.value)}
              placeholder="Add an annual goal for 2027..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Things to Try */}
        <div className="scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#7A2838]">
                Curiosity List
              </span>
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Things to Try in 2027
              </h2>
            </div>
            <Link
              href="/planner-2027/adventures"
              className="text-xs font-medium text-[#B85D3B] hover:underline"
            >
              Full 27 List →
            </Link>
          </div>

          <ul className="space-y-2">
            {state.dashboard.thingsToTry.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        thingsToTry: prev.dashboard.thingsToTry.map((t) =>
                          t.id === item.id ? { ...t, done: !t.done } : t
                        ),
                      },
                    }))
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                    item.done
                      ? "bg-[#B85D3B] border-[#B85D3B] text-[#FCF8EF]"
                      : "bg-white border-[#244738]/35"
                  }`}
                  aria-label={`Toggle ${item.text}`}
                >
                  {item.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        thingsToTry: prev.dashboard.thingsToTry.map((t) =>
                          t.id === item.id ? { ...t, text: e.target.value } : t
                        ),
                      },
                    }))
                  }
                  className={`flex-1 bg-transparent text-sm focus:outline-none ${
                    item.done ? "line-through text-[#5C5346]" : "text-[#27221C]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      dashboard: {
                        ...prev.dashboard,
                        thingsToTry: prev.dashboard.thingsToTry.filter((t) => t.id !== item.id),
                      },
                    }))
                  }
                  className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  aria-label="Delete thing to try"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddThingToTry} className="flex gap-2">
            <input
              type="text"
              value={newTryText}
              onChange={(e) => setNewTryText(e.target.value)}
              placeholder="Add something new to try..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#B85D3B] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Books to Read */}
        <div className="scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#7A2838]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Books to Read
              </h2>
            </div>
            <Link
              href="/planner-2027/adventures#books"
              className="text-xs font-medium text-[#7A2838] hover:underline"
            >
              All Books ({state.adventures.books.length}) →
            </Link>
          </div>

          <ul className="space-y-2">
            {booksToRead.slice(0, 5).map((book) => (
              <li
                key={book.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#27221C] truncate">{book.title}</p>
                  {book.author && (
                    <p className="text-xs text-[#5C5346] truncate">{book.author}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        books: prev.adventures.books.map((b) =>
                          b.id === book.id ? { ...b, status: "finished", rating: 5 } : b
                        ),
                      },
                    }))
                  }
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#FCF8EF] border border-[#244738]/20 text-[11px] font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer"
                >
                  Mark Read
                </button>
              </li>
            ))}
            {booksToRead.length === 0 && (
              <p className="text-xs text-[#5C5346] italic py-2">
                Your reading queue is clear! Add your next book below.
              </p>
            )}
          </ul>

          <form onSubmit={handleAddBook} className="flex gap-2">
            <input
              type="text"
              value={newBookTitle}
              onChange={(e) => setNewBookTitle(e.target.value)}
              placeholder="Quick-add a book title..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Places to Visit */}
        <div className="scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#244738]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Places to Visit
              </h2>
            </div>
            <Link
              href="/planner-2027/adventures#places"
              className="text-xs font-medium text-[#244738] hover:underline"
            >
              All Places ({state.adventures.places.length}) →
            </Link>
          </div>

          <ul className="space-y-2">
            {placesToVisit.slice(0, 5).map((place) => (
              <li
                key={place.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#27221C] truncate">{place.name}</p>
                  {place.region && (
                    <p className="text-xs text-[#5C5346] truncate">{place.region}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      adventures: {
                        ...prev.adventures,
                        places: prev.adventures.places.map((p) =>
                          p.id === place.id ? { ...p, visited: true } : p
                        ),
                      },
                    }))
                  }
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#FCF8EF] border border-[#244738]/20 text-[11px] font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer"
                >
                  Visited ✓
                </button>
              </li>
            ))}
            {placesToVisit.length === 0 && (
              <p className="text-xs text-[#5C5346] italic py-2">
                Every destination on your list is visited! Dream up another below.
              </p>
            )}
          </ul>

          <form onSubmit={handleAddPlace} className="flex gap-2">
            <input
              type="text"
              value={newPlaceName}
              onChange={(e) => setNewPlaceName(e.target.value)}
              placeholder="Add a café, trail, or city to visit..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>
      </section>

      {/* ACHIEVEMENT PASSPORT PREVIEW + MEMORY JAR + LETTER SHORTCUT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Achievement Section */}
        <div className="lg:col-span-6 scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#CFA034]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Achievement Passport
              </h2>
            </div>
            <Link
              href="/planner-2027/adventures#passport"
              className="text-xs font-medium text-[#7A2838] hover:underline"
            >
              View All {ACHIEVEMENT_DEFINITIONS.length} Stamps →
            </Link>
          </div>

          <p className="text-xs text-[#5C5346]">
            {unlockedStampsList.length} of {ACHIEVEMENT_DEFINITIONS.length} expedition stamps earned by completing daily tasks, habits, books, side quests, and reflections.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {ACHIEVEMENT_DEFINITIONS.slice(0, 8).map((def) => {
              const unlocked = Boolean(state.gamification.unlockedStamps[def.id]);
              return (
                <div
                  key={def.id}
                  className={`rounded-xl p-2.5 border text-center transition ${
                    unlocked
                      ? "bg-[#FCF8EF] border-[#CFA034]/60 shadow-sm"
                      : "bg-[#F6EFE0]/50 border-dashed border-[#244738]/20 opacity-60"
                  }`}
                >
                  <div
                    className="w-9 h-9 mx-auto rounded-full border-2 flex items-center justify-center text-[10px] planner-font-stamp"
                    style={{
                      borderColor: unlocked ? def.colorHex : "#948A7B",
                      color: unlocked ? def.colorHex : "#948A7B",
                    }}
                  >
                    {unlocked ? "★" : "•"}
                  </div>
                  <p className="text-[11px] font-semibold text-[#27221C] mt-1.5 leading-tight">
                    {def.title}
                  </p>
                  <p className="text-[9px] planner-font-stamp text-[#5C5346] mt-0.5">
                    {unlocked ? "STAMPED" : "LOCKED"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Memory Jar Quick Drop + Letter to December Me */}
        <div className="lg:col-span-6 space-y-6">
          <div className="scrapbook-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#7A2838]" />
                <h3 className="planner-font-display text-xl font-bold text-[#244738]">
                  2027 Memory Jar ({state.gamification.memoryJar.length} notes)
                </h3>
              </div>
              <Link
                href="/planner-2027/adventures#memory-jar"
                className="text-xs font-medium text-[#7A2838] hover:underline"
              >
                Open Jar →
              </Link>
            </div>
            <form onSubmit={handleQuickMemoryDrop} className="flex gap-2">
              <input
                type="text"
                value={quickMemory}
                onChange={(e) => setQuickMemory(e.target.value)}
                placeholder="Drop a tiny happy moment into the jar..."
                className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
              >
                Drop Note
              </button>
            </form>
          </div>

          <div className="postage-frame rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] planner-font-stamp uppercase tracking-wider text-[#7A2838]">
                {state.gamification.decemberLetter.sealed ? (
                  <Lock className="w-3.5 h-3.5" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>Time Capsule · Unlocks 31 Dec 2027</span>
              </div>
              <h3 className="planner-font-display text-xl font-bold text-[#244738]">
                Letter to December Me
              </h3>
              <p className="text-xs text-[#5C5346]">
                {state.gamification.decemberLetter.sealed
                  ? "Wax-sealed and waiting safely for New Year's Eve 2027."
                  : "Write a note to your future self and seal it until 31 December 2027."}
              </p>
            </div>
            <Link
              href="/planner-2027/adventures#december-letter"
              className="shrink-0 px-4 py-2 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium hover:bg-[#193227] transition"
            >
              {state.gamification.decemberLetter.sealed ? "View Seal" : "Write Letter"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
