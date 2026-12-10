"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  Film,
  Heart,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  Utensils,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import {
  MONTH_NAMES,
  MONTH_SHORT_NAMES,
  WEEKDAY_SHORT_MON_FIRST,
  formatIsoDate,
  getDaysInMonth,
  getMonthCalendarGrid2027,
  getTodayLocalIso,
  getYearProgressStats,
} from "@/lib/planner2027/dates";
import { MONTH_SEASON_THEMES } from "@/lib/planner2027/constants";

function MonthlyPlannerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { state, getMonthly, updateMonthly } = usePlanner2027();

  const queryMonth = searchParams.get("month");
  const [localMonthIndex, setLocalMonthIndex] = useState<number>(
    () => getYearProgressStats(getTodayLocalIso()).activeMonthIndex
  );
  const parsedQueryMonth = queryMonth !== null ? Number(queryMonth) : Number.NaN;
  const monthIndex =
    !Number.isNaN(parsedQueryMonth) && parsedQueryMonth >= 0 && parsedQueryMonth <= 11
      ? parsedQueryMonth
      : localMonthIndex;

  // Form states
  const [newGoal, setNewGoal] = useState("");
  const [newDateDay, setNewDateDay] = useState("1");
  const [newDateTitle, setNewDateTitle] = useState("");
  const [newDateCat, setNewDateCat] = useState<"birthday" | "travel" | "milestone" | "reminder">("milestone");
  const [newBucket, setNewBucket] = useState("");
  const [newMediaTitle, setNewMediaTitle] = useState("");
  const [newMediaKind, setNewMediaKind] = useState<"book" | "movie" | "recipe">("book");
  const [newSpendDesc, setNewSpendDesc] = useState("");
  const [newSpendAmt, setNewSpendAmt] = useState("");
  const [newSpendCat, setNewSpendCat] = useState<
    "adventures" | "treats" | "books" | "home" | "essentials" | "gifts"
  >("adventures");
  const [newSpendDate, setNewSpendDate] = useState("2027-01-01");
  const [newMemory, setNewMemory] = useState("");

  const selectMonth = (idx: number) => {
    const clamped = Math.max(0, Math.min(11, idx));
    setLocalMonthIndex(clamped);
    setNewSpendDate(formatIsoDate(2027, clamped, 1));
    router.replace(`/planner-2027/monthly?month=${clamped}`, { scroll: false });
  };

  const entry = getMonthly(monthIndex);
  const season = MONTH_SEASON_THEMES[monthIndex];
  const daysInMonth = getDaysInMonth(2027, monthIndex);
  const calendarCells = useMemo(() => getMonthCalendarGrid2027(monthIndex), [monthIndex]);

  const totalSpent = useMemo(
    () => entry.spending.reduce((sum, s) => sum + (Number(s.amount) || 0), 0),
    [entry.spending]
  );

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      goals: [...prev.goals, { id: makeId("mg"), text: newGoal.trim(), done: false }],
    }));
    setNewGoal("");
  };

  const handleAddImportantDate = (e: React.FormEvent) => {
    e.preventDefault();
    const dayNum = Math.max(1, Math.min(daysInMonth, Number(newDateDay) || 1));
    if (!newDateTitle.trim()) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      importantDates: [
        ...prev.importantDates,
        { id: makeId("id"), day: dayNum, title: newDateTitle.trim(), category: newDateCat },
      ].sort((a, b) => a.day - b.day),
    }));
    setNewDateTitle("");
  };

  const handleAddBucket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBucket.trim()) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      bucketList: [...prev.bucketList, { id: makeId("mb"), text: newBucket.trim(), done: false }],
    }));
    setNewBucket("");
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaTitle.trim()) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      mediaToTry: [
        ...prev.mediaToTry,
        { id: makeId("mm"), title: newMediaTitle.trim(), kind: newMediaKind, done: false },
      ],
    }));
    setNewMediaTitle("");
  };

  const handleAddSpending = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newSpendAmt);
    if (!newSpendDesc.trim() || Number.isNaN(amt) || amt < 0) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      spending: [
        {
          id: makeId("sp"),
          date: newSpendDate,
          description: newSpendDesc.trim(),
          category: newSpendCat,
          amount: amt,
        },
        ...prev.spending,
      ],
    }));
    setNewSpendDesc("");
    setNewSpendAmt("");
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemory.trim()) return;
    updateMonthly(monthIndex, (prev) => ({
      ...prev,
      memories: [...prev.memories, newMemory.trim()],
    }));
    setNewMemory("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-6">
      {/* 12-MONTH CHAPTER PILLS */}
      <div className="no-print flex flex-wrap items-center justify-center gap-1.5">
        {MONTH_SHORT_NAMES.map((name, idx) => {
          const active = idx === monthIndex;
          const mSeason = MONTH_SEASON_THEMES[idx];
          return (
            <button
              key={name}
              type="button"
              onClick={() => selectMonth(idx)}
              style={
                active
                  ? { backgroundColor: mSeason.accentHex, borderColor: mSeason.accentHex }
                  : undefined
              }
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer inline-flex items-center gap-1 ${
                active
                  ? "text-[#FCF8EF] shadow-sm"
                  : "bg-[#FCF8EF] text-[#27221C] border-[#244738]/20 hover:bg-[#EBDDC4]/60"
              }`}
            >
              <span>{mSeason.motifEmoji}</span>
              <span>{name}</span>
            </button>
          );
        })}
      </div>

      {/* SEASONAL CHAPTER BANNER */}
      <section
        className="scrapbook-card p-6 sm:p-7 relative overflow-hidden"
        style={{ backgroundColor: season.softBgHex }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-[11px] planner-font-stamp uppercase tracking-wider text-[#FCF8EF]"
                style={{ backgroundColor: season.accentHex }}
              >
                {season.motifEmoji} {season.chapterTitle}
              </span>
              <span className="text-xs font-medium text-[#5C5346]">
                {season.seasonLabel} · {season.badgeText}
              </span>
            </div>
            <h1 className="planner-font-display text-4xl sm:text-5xl font-bold text-[#244738]">
              {MONTH_NAMES[monthIndex]} 2027
            </h1>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={monthIndex === 0}
              onClick={() => selectMonth(monthIndex - 1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Month</span>
            </button>
            <button
              type="button"
              disabled={monthIndex === 11}
              onClick={() => selectMonth(monthIndex + 1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next Month</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[#FCF8EF] text-xs font-medium cursor-pointer"
              style={{ backgroundColor: season.accentHex }}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Chapter</span>
            </button>
          </div>
        </div>

        {/* Theme of the Month & Focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 pt-5 border-t border-[#244738]/12">
          <label className="block">
            <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#7A2838]">
              Theme of the Month
            </span>
            <input
              type="text"
              value={entry.theme}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({ ...prev, theme: e.target.value }))
              }
              className="planner-input w-full mt-1 px-3.5 py-2 rounded-xl text-base font-medium"
            />
          </label>
          <label className="block">
            <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#244738]">
              Monthly Focus (Synced with Dashboard)
            </span>
            <input
              type="text"
              value={entry.focus}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({ ...prev, focus: e.target.value }))
              }
              className="planner-input w-full mt-1 px-3.5 py-2 rounded-xl text-sm"
            />
          </label>
        </div>
      </section>

      {/* MONTHLY CALENDAR (2027 ACCURATE GRID) */}
      <section className="scrapbook-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" style={{ color: season.accentHex }} />
            <h2 className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738]">
              {MONTH_NAMES[monthIndex]} 2027 Calendar
            </h2>
          </div>
          <span className="text-xs text-[#5C5346]">
            {daysInMonth} days · Click any date to jump to its Daily Planner
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
          {WEEKDAY_SHORT_MON_FIRST.map((wd) => (
            <div
              key={wd}
              className="py-1.5 planner-font-stamp text-[11px] uppercase tracking-wider text-[#5C5346]"
            >
              {wd}
            </div>
          ))}

          {calendarCells.map((cell) => {
            if (!cell.inMonth) {
              return (
                <div
                  key={cell.iso}
                  className="min-h-[68px] sm:min-h-[84px] rounded-xl bg-[#EFE5CF]/40 border border-dashed border-[#244738]/10 p-1.5 opacity-45 text-left"
                >
                  <span className="text-[11px] text-[#5C5346]">{cell.day}</span>
                </div>
              );
            }

            const dayDates = entry.importantDates.filter((d) => d.day === cell.day);
            const dailyData = state.daily[cell.iso];
            const hasJournal = Boolean(
              dailyData &&
                (dailyData.mission.trim() ||
                  dailyData.thought.trim() ||
                  dailyData.todos.length > 0)
            );

            return (
              <Link
                key={cell.iso}
                href={`/planner-2027/daily?date=${cell.iso}`}
                className="min-h-[68px] sm:min-h-[84px] rounded-xl bg-[#FCF8EF] hover:bg-[#F6EFE0] border border-[#244738]/18 hover:border-[#7A2838] p-1.5 sm:p-2 text-left transition flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <span className="planner-font-display text-base sm:text-lg font-bold text-[#244738] group-hover:text-[#7A2838]">
                    {cell.day}
                  </span>
                  {hasJournal && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#B85D3B]"
                      title="Has daily journal notes"
                    />
                  )}
                </div>

                <div className="space-y-0.5 overflow-hidden">
                  {dayDates.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-[#E6EDE4] text-[#244738] truncate font-medium"
                      title={item.title}
                    >
                      {item.title}
                    </div>
                  ))}
                  {dayDates.length > 2 && (
                    <span className="text-[9px] text-[#7A2838]">+{dayDates.length - 2} more</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* GOALS + IMPORTANT DATES + BUCKET LIST + MEDIA */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Goals */}
        <div className="scrapbook-card p-6 space-y-3">
          <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
            Main Goals
          </h2>
          <ul className="space-y-2">
            {entry.goals.map((g) => (
              <li
                key={g.id}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      goals: prev.goals.map((item) =>
                        item.id === g.id ? { ...item, done: !item.done } : item
                      ),
                    }))
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                    g.done ? "bg-[#244738] border-[#244738] text-[#FCF8EF]" : "bg-white border-[#244738]/35"
                  }`}
                >
                  {g.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <span className={`flex-1 text-sm ${g.done ? "line-through text-[#5C5346]" : ""}`}>
                  {g.text}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      goals: prev.goals.filter((item) => item.id !== g.id),
                    }))
                  }
                  className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
            {entry.goals.length === 0 && (
              <p className="text-xs text-[#5C5346] italic">No goals added for {MONTH_NAMES[monthIndex]} yet.</p>
            )}
          </ul>
          <form onSubmit={handleAddGoal} className="no-print flex gap-2">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Add a monthly goal..."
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

        {/* Important Dates */}
        <div className="scrapbook-card p-6 space-y-3">
          <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
            Important Dates
          </h2>
          <ul className="space-y-2">
            {entry.importantDates.map((d) => (
              <li
                key={d.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-0.5 rounded-lg bg-[#7A2838] text-[#FCF8EF] text-xs planner-font-stamp shrink-0">
                    {MONTH_SHORT_NAMES[monthIndex]} {d.day}
                  </span>
                  <span className="truncate font-medium">{d.title}</span>
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#E6EDE4] text-[#244738]">
                    {d.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      importantDates: prev.importantDates.filter((item) => item.id !== d.id),
                    }))
                  }
                  className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={handleAddImportantDate} className="no-print flex flex-wrap gap-2">
            <input
              type="number"
              min={1}
              max={daysInMonth}
              value={newDateDay}
              onChange={(e) => setNewDateDay(e.target.value)}
              className="planner-input w-16 px-2.5 py-2 rounded-xl text-sm"
              aria-label="Day of month"
            />
            <input
              type="text"
              value={newDateTitle}
              onChange={(e) => setNewDateTitle(e.target.value)}
              placeholder="Birthday, trip, deadline..."
              className="planner-input flex-1 min-w-[140px] px-3 py-2 rounded-xl text-sm"
            />
            <select
              value={newDateCat}
              onChange={(e) => setNewDateCat(e.target.value as typeof newDateCat)}
              className="planner-input px-2.5 py-2 rounded-xl text-xs"
            >
              <option value="milestone">Milestone</option>
              <option value="birthday">Birthday</option>
              <option value="travel">Travel</option>
              <option value="reminder">Reminder</option>
            </select>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add
            </button>
          </form>
        </div>

        {/* Monthly Bucket List */}
        <div className="scrapbook-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#CFA034]" />
            <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
              Monthly Bucket List
            </h2>
          </div>
          <ul className="space-y-2">
            {entry.bucketList.map((b) => (
              <li
                key={b.id}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      bucketList: prev.bucketList.map((item) =>
                        item.id === b.id ? { ...item, done: !item.done } : item
                      ),
                    }))
                  }
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                    b.done ? "bg-[#B85D3B] border-[#B85D3B] text-[#FCF8EF]" : "bg-white border-[#244738]/35"
                  }`}
                >
                  {b.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <span className={`flex-1 text-sm ${b.done ? "line-through text-[#5C5346]" : ""}`}>
                  {b.text}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      bucketList: prev.bucketList.filter((item) => item.id !== b.id),
                    }))
                  }
                  className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={handleAddBucket} className="no-print flex gap-2">
            <input
              type="text"
              value={newBucket}
              onChange={(e) => setNewBucket(e.target.value)}
              placeholder={`One seasonal wish for ${MONTH_NAMES[monthIndex]}...`}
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

        {/* Books / Movies / Recipes to Try */}
        <div className="scrapbook-card p-6 space-y-3">
          <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
            Books / Movies / Recipes to Try
          </h2>
          <ul className="space-y-2">
            {entry.mediaToTry.map((m) => {
              const Icon =
                m.kind === "book" ? BookOpen : m.kind === "movie" ? Film : Utensils;
              return (
                <li
                  key={m.id}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10 text-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      updateMonthly(monthIndex, (prev) => ({
                        ...prev,
                        mediaToTry: prev.mediaToTry.map((item) =>
                          item.id === m.id ? { ...item, done: !item.done } : item
                        ),
                      }))
                    }
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                      m.done ? "bg-[#244738] border-[#244738] text-[#FCF8EF]" : "bg-white border-[#244738]/35"
                    }`}
                  >
                    {m.done && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <Icon className="w-4 h-4 text-[#7A2838] shrink-0" />
                  <span className={`flex-1 ${m.done ? "line-through text-[#5C5346]" : ""}`}>
                    {m.title}
                  </span>
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#FCF8EF] border border-[#244738]/15">
                    {m.kind}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateMonthly(monthIndex, (prev) => ({
                        ...prev,
                        mediaToTry: prev.mediaToTry.filter((item) => item.id !== m.id),
                      }))
                    }
                    className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
          <form onSubmit={handleAddMedia} className="no-print flex flex-wrap gap-2">
            <select
              value={newMediaKind}
              onChange={(e) => setNewMediaKind(e.target.value as typeof newMediaKind)}
              className="planner-input px-2.5 py-2 rounded-xl text-xs"
            >
              <option value="book">Book</option>
              <option value="movie">Movie</option>
              <option value="recipe">Recipe</option>
            </select>
            <input
              type="text"
              value={newMediaTitle}
              onChange={(e) => setNewMediaTitle(e.target.value)}
              placeholder="Title to enjoy this month..."
              className="planner-input flex-1 min-w-[140px] px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Add
            </button>
          </form>
        </div>
      </section>

      {/* SPENDING TRACKER & MONTHLY MEMORIES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Spending Tracker */}
        <div className="lg:col-span-7 scrapbook-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#CFA034]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Spending Tracker
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <label className="flex items-center gap-1.5">
                <span className="text-[#5C5346]">Budget:</span>
                <input
                  type="number"
                  min={0}
                  step="1"
                  value={entry.budget || ""}
                  onChange={(e) =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      budget: Number(e.target.value) || 0,
                    }))
                  }
                  placeholder="0"
                  className="planner-input w-24 px-2 py-1 rounded-lg text-xs font-medium"
                />
              </label>
              <span className="px-3 py-1 rounded-full bg-[#244738] text-[#FCF8EF] planner-font-stamp">
                Total: {totalSpent.toFixed(2)}
              </span>
            </div>
          </div>

          {entry.budget > 0 && (
            <div className="space-y-1">
              <div className="h-2 rounded-full bg-[#EBDDC4] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    totalSpent > entry.budget ? "bg-[#7A2838]" : "bg-[#244738]"
                  }`}
                  style={{ width: `${Math.min(100, (totalSpent / entry.budget) * 100)}%` }}
                />
              </div>
              <p className="text-[11px] text-[#5C5346]">
                {totalSpent <= entry.budget
                  ? `${(entry.budget - totalSpent).toFixed(2)} remaining in monthly budget`
                  : `${(totalSpent - entry.budget).toFixed(2)} over monthly budget`}
              </p>
            </div>
          )}

          <div className="divide-y divide-[#244738]/10 max-h-60 overflow-y-auto">
            {entry.spending.map((s) => (
              <div key={s.id} className="py-2 flex items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-[#27221C] truncate">{s.description}</p>
                  <p className="text-[11px] text-[#5C5346]">
                    {s.date} · {s.category}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="planner-font-stamp text-sm text-[#7A2838]">
                    {s.amount.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateMonthly(monthIndex, (prev) => ({
                        ...prev,
                        spending: prev.spending.filter((item) => item.id !== s.id),
                      }))
                    }
                    className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {entry.spending.length === 0 && (
              <p className="text-xs text-[#5C5346] italic py-2">No expenses logged yet.</p>
            )}
          </div>

          <form onSubmit={handleAddSpending} className="no-print grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              value={newSpendDesc}
              onChange={(e) => setNewSpendDesc(e.target.value)}
              placeholder="Expense description..."
              className="planner-input sm:col-span-5 px-3 py-2 rounded-xl text-sm"
            />
            <select
              value={newSpendCat}
              onChange={(e) => setNewSpendCat(e.target.value as typeof newSpendCat)}
              className="planner-input sm:col-span-3 px-2.5 py-2 rounded-xl text-xs"
            >
              <option value="adventures">Adventures</option>
              <option value="treats">Treats &amp; Coffee</option>
              <option value="books">Books</option>
              <option value="home">Home</option>
              <option value="gifts">Gifts</option>
              <option value="essentials">Essentials</option>
            </select>
            <input
              type="number"
              min="0"
              step="0.01"
              value={newSpendAmt}
              onChange={(e) => setNewSpendAmt(e.target.value)}
              placeholder="Amount"
              className="planner-input sm:col-span-2 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Log
            </button>
          </form>
        </div>

        {/* Monthly Memories */}
        <div className="lg:col-span-5 scrapbook-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#7A2838]" />
            <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
              Monthly Memories
            </h2>
          </div>

          <ul className="space-y-2">
            {entry.memories.map((mem, idx) => (
              <li
                key={idx}
                className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-[#FBF5E4] border border-[#CFA034]/35 text-sm"
              >
                <span className="planner-font-serif-body leading-snug">{mem}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateMonthly(monthIndex, (prev) => ({
                      ...prev,
                      memories: prev.memories.filter((_, i) => i !== idx),
                    }))
                  }
                  className="no-print text-[#5C5346] hover:text-[#7A2838] p-0.5 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
            {entry.memories.length === 0 && (
              <p className="text-xs text-[#5C5346] italic">
                Jot down small snapshots and warm moments from {MONTH_NAMES[monthIndex]}.
              </p>
            )}
          </ul>

          <form onSubmit={handleAddMemory} className="no-print flex gap-2">
            <input
              type="text"
              value={newMemory}
              onChange={(e) => setNewMemory(e.target.value)}
              placeholder="Save a monthly memory..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              Save
            </button>
          </form>
        </div>
      </section>

      {/* END-OF-MONTH REFLECTION */}
      <section className="postage-frame rounded-2xl p-6 space-y-4">
        <div>
          <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
            Chapter Closing · {season.promptHint}
          </span>
          <h2 className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738] mt-1">
            End-of-Month Reflection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs font-semibold text-[#244738]">Best Moment of {MONTH_NAMES[monthIndex]}</span>
            <textarea
              rows={3}
              value={entry.reflection.bestMoment}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({
                  ...prev,
                  reflection: { ...prev.reflection, bestMoment: e.target.value },
                }))
              }
              className="planner-input w-full mt-1 p-3 rounded-xl text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#244738]">Biggest Lesson Learnt</span>
            <textarea
              rows={3}
              value={entry.reflection.biggestLesson}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({
                  ...prev,
                  reflection: { ...prev.reflection, biggestLesson: e.target.value },
                }))
              }
              className="planner-input w-full mt-1 p-3 rounded-xl text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#244738]">What I&apos;m Most Grateful For</span>
            <textarea
              rows={2}
              value={entry.reflection.gratefulFor}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({
                  ...prev,
                  reflection: { ...prev.reflection, gratefulFor: e.target.value },
                }))
              }
              className="planner-input w-full mt-1 p-3 rounded-xl text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-[#244738]">Intention for Next Month</span>
            <textarea
              rows={2}
              value={entry.reflection.nextMonthIntention}
              onChange={(e) =>
                updateMonthly(monthIndex, (prev) => ({
                  ...prev,
                  reflection: { ...prev.reflection, nextMonthIntention: e.target.value },
                }))
              }
              className="planner-input w-full mt-1 p-3 rounded-xl text-sm"
            />
          </label>
        </div>
      </section>
    </div>
  );
}

export default function MonthlyPlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-6 py-12 text-center planner-font-display text-2xl text-[#244738]">
          Loading monthly chapter...
        </div>
      }
    >
      <MonthlyPlannerContent />
    </Suspense>
  );
}
