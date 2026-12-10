"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Lightbulb,
  Printer,
  Plus,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import {
  addDaysIso,
  clampTo2027,
  formatReadableDate,
  getDayOfYear2027,
  getTodayLocalIso,
  getWeekForDate2027,
  parseIsoDate,
} from "@/lib/planner2027/dates";
import { MOOD_OPTIONS, SCHEDULE_HOURS } from "@/lib/planner2027/constants";

function DailyPlannerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { getDaily, updateDaily } = usePlanner2027();

  const queryDate = searchParams.get("date");
  const [localDate, setLocalDate] = useState<string>(() => clampTo2027(getTodayLocalIso()));
  const selectedDate = queryDate ? clampTo2027(queryDate) : localDate;
  const [newTodoText, setNewTodoText] = useState("");

  const navigateToDate = (iso: string) => {
    const clamped = clampTo2027(iso);
    setLocalDate(clamped);
    router.replace(`/planner-2027/daily?date=${clamped}`, { scroll: false });
  };

  const entry = getDaily(selectedDate);
  const dayOfYear = getDayOfYear2027(selectedDate);
  const weekInfo = getWeekForDate2027(selectedDate);
  const { monthIndex } = parseIsoDate(selectedDate);

  // Task completion status calculation (Mission + Top 3 Priorities + To-dos)
  const taskStats = useMemo(() => {
    let total = 0;
    let completed = 0;

    if (entry.mission.trim()) {
      total += 1;
      if (entry.missionDone) completed += 1;
    }
    for (const p of entry.priorities) {
      if (p.text.trim()) {
        total += 1;
        if (p.done) completed += 1;
      }
    }
    for (const t of entry.todos) {
      if (t.text.trim()) {
        total += 1;
        if (t.done) completed += 1;
      }
    }
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  }, [entry]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTodoText.trim();
    if (!trimmed) return;
    updateDaily(selectedDate, (prev) => ({
      ...prev,
      todos: [...prev.todos, { id: makeId("td"), text: trimmed, done: false }],
    }));
    setNewTodoText("");
  };

  const canGoPrev = selectedDate > "2027-01-01";
  const canGoNext = selectedDate < "2027-12-31";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-6">
      {/* DATE NAVIGATION BAR */}
      <section className="scrapbook-card p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="planner-font-stamp uppercase tracking-widest text-[#B85D3B]">
                Day {dayOfYear} of 365
              </span>
              <span className="text-[#244738]/30">•</span>
              <Link
                href={`/planner-2027/weekly?week=${weekInfo.weekKey}`}
                className="text-[#244738] hover:text-[#7A2838] font-medium hover:underline"
              >
                Week {weekInfo.weekNumber}
              </Link>
              <span className="text-[#244738]/30">•</span>
              <Link
                href={`/planner-2027/monthly?month=${monthIndex}`}
                className="text-[#244738] hover:text-[#7A2838] font-medium hover:underline"
              >
                Month Chapter
              </Link>
            </div>

            <h1 className="planner-font-display text-3xl sm:text-4xl font-bold text-[#244738] mt-1">
              {formatReadableDate(selectedDate)}
            </h1>
          </div>

          {/* Controls */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => canGoPrev && navigateToDate(addDaysIso(selectedDate, -1))}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Day</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6EFE0] border border-[#244738]/25 text-xs text-[#244738]">
              <CalendarDays className="w-3.5 h-3.5 text-[#B85D3B]" />
              <input
                type="date"
                min="2027-01-01"
                max="2027-12-31"
                value={selectedDate}
                onChange={(e) => e.target.value && navigateToDate(e.target.value)}
                aria-label="Pick a 2027 date"
                className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer"
              />
            </label>

            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => canGoNext && navigateToDate(addDaysIso(selectedDate, 1))}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
            >
              <span>Next Day</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7A2838] hover:bg-[#5e1d2a] text-[#FCF8EF] text-xs font-medium transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Page</span>
            </button>
          </div>
        </div>

        {/* Daily Completion Status Bar */}
        <div className="mt-4 pt-4 border-t border-[#244738]/12 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <span className="text-xs font-medium text-[#244738] shrink-0">
              Daily Task Completion:
            </span>
            <div className="w-32 sm:w-44 h-2.5 rounded-full bg-[#EBDDC4] overflow-hidden shrink-0">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#244738] to-[#CFA034] transition-all duration-300"
                style={{ width: `${taskStats.percent}%` }}
              />
            </div>
            <span className="planner-font-stamp text-xs text-[#7A2838] shrink-0 whitespace-nowrap">
              {taskStats.completed}/{taskStats.total} ({taskStats.percent}%)
            </span>
          </div>

          {/* Mood Check Compact Strip */}
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-xs font-medium text-[#5C5346] mr-1 shrink-0">Mood Check:</span>
            {MOOD_OPTIONS.map((m) => {
              const selected = entry.mood === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.label}
                  onClick={() =>
                    updateDaily(selectedDate, (prev) => ({
                      ...prev,
                      mood: prev.mood === m.id ? "" : m.id,
                    }))
                  }
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs transition cursor-pointer ${
                    selected
                      ? "bg-[#244738] text-[#FCF8EF] shadow-sm"
                      : "bg-[#F6EFE0] hover:bg-[#EBDDC4] text-[#27221C]"
                  }`}
                >
                  <span>{m.emoji}</span>
                  <span className="hidden sm:inline text-[11px]">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN DAILY SPREAD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print-grid-reset">
        {/* LEFT COLUMN: Mission, Priorities, To-dos, Schedule */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          {/* Today's Mission */}
          <section className="postage-frame rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
                Today&apos;s Mission · Most Important Task
              </span>
              {entry.missionDone && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#244738] text-[#FCF8EF] text-[10px] planner-font-stamp">
                  ACCOMPLISHED
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    missionDone: !prev.missionDone,
                  }))
                }
                aria-label="Toggle Today's Mission"
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 cursor-pointer transition ${
                  entry.missionDone
                    ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                    : "bg-white border-[#7A2838]/45"
                }`}
              >
                {entry.missionDone && <Check className="w-4 h-4" />}
              </button>
              <input
                type="text"
                value={entry.mission}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    mission: e.target.value,
                  }))
                }
                placeholder="If you only accomplish one bold thing today, what is it?"
                className={`planner-input flex-1 min-w-0 w-full px-3.5 py-2.5 rounded-xl text-base font-medium ${
                  entry.missionDone ? "line-through opacity-70" : ""
                }`}
              />
            </div>
          </section>

          {/* Top 3 Priorities */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-3">
            <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
              Top 3 Priorities
            </h2>
            <div className="space-y-2.5">
              {entry.priorities.map((prio, idx) => (
                <div key={prio.id} className="flex items-center gap-2.5">
                  <span className="planner-font-stamp text-xs w-5 text-[#B85D3B]">
                    0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDaily(selectedDate, (prev) => {
                        const next = [...prev.priorities] as typeof prev.priorities;
                        next[idx] = { ...next[idx], done: !next[idx].done };
                        return { ...prev, priorities: next };
                      })
                    }
                    aria-label={`Toggle priority ${idx + 1}`}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                      prio.done
                        ? "bg-[#B85D3B] border-[#B85D3B] text-[#FCF8EF]"
                        : "bg-white border-[#244738]/35"
                    }`}
                  >
                    {prio.done && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <input
                    type="text"
                    value={prio.text}
                    onChange={(e) =>
                      updateDaily(selectedDate, (prev) => {
                        const next = [...prev.priorities] as typeof prev.priorities;
                        next[idx] = { ...next[idx], text: e.target.value };
                        return { ...prev, priorities: next };
                      })
                    }
                    placeholder={`Priority #${idx + 1}...`}
                    className={`planner-input flex-1 min-w-0 w-full px-3 py-2 rounded-xl text-sm ${
                      prio.done ? "line-through opacity-70" : ""
                    }`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* General To-do List */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                General To-Do List
              </h2>
              <span className="text-xs text-[#5C5346]">
                {entry.todos.filter((t) => t.done).length}/{entry.todos.length} checked
              </span>
            </div>

            <ul className="space-y-2">
              {entry.todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F6EFE0]/70 border border-[#244738]/10"
                >
                  <button
                    type="button"
                    onClick={() =>
                      updateDaily(selectedDate, (prev) => ({
                        ...prev,
                        todos: prev.todos.map((t) =>
                          t.id === todo.id ? { ...t, done: !t.done } : t
                        ),
                      }))
                    }
                    aria-label={`Toggle ${todo.text}`}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                      todo.done
                        ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                        : "bg-white border-[#244738]/35"
                    }`}
                  >
                    {todo.done && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <input
                    type="text"
                    value={todo.text}
                    onChange={(e) =>
                      updateDaily(selectedDate, (prev) => ({
                        ...prev,
                        todos: prev.todos.map((t) =>
                          t.id === todo.id ? { ...t, text: e.target.value } : t
                        ),
                      }))
                    }
                    className={`flex-1 min-w-0 w-full bg-transparent text-sm focus:outline-none ${
                      todo.done ? "line-through text-[#5C5346]" : "text-[#27221C]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateDaily(selectedDate, (prev) => ({
                        ...prev,
                        todos: prev.todos.filter((t) => t.id !== todo.id),
                      }))
                    }
                    className="no-print text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddTodo} className="no-print flex gap-2 min-w-0">
              <input
                type="text"
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="Add a task to today's list..."
                className="planner-input flex-1 min-w-0 w-full px-3 py-2 rounded-xl text-sm"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>
          </section>

          {/* Hourly Schedule */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#B85D3B]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                Hourly Schedule
              </h2>
            </div>

            <div className="divide-y divide-[#244738]/10">
              {SCHEDULE_HOURS.map((hour) => (
                <div key={hour} className="flex items-center gap-3 py-1.5">
                  <span className="planner-font-stamp text-xs text-[#5C5346] w-12 shrink-0">
                    {hour}
                  </span>
                  <input
                    type="text"
                    value={entry.schedule[hour] || ""}
                    onChange={(e) =>
                      updateDaily(selectedDate, (prev) => ({
                        ...prev,
                        schedule: {
                          ...prev.schedule,
                          [hour]: e.target.value,
                        },
                      }))
                    }
                    placeholder="—"
                    className="flex-1 min-w-0 w-full bg-transparent px-2 py-1 rounded-lg text-sm text-[#27221C] focus:bg-white/80 focus:outline-none focus:ring-1 focus:ring-[#244738]/30"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Gratitude, Thought, Learnt, Little Win, Brain Dump, Future Me, Plot Twist */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          {/* I'm grateful for... (3 entries) */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#7A2838]" />
              <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
                I&apos;m Grateful For...
              </h2>
            </div>
            <div className="space-y-2.5">
              {entry.gratitude.map((val, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="planner-font-hand text-xl text-[#B85D3B] w-5">
                    {idx + 1}.
                  </span>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      updateDaily(selectedDate, (prev) => {
                        const next = [...prev.gratitude] as [string, string, string];
                        next[idx] = e.target.value;
                        return { ...prev, gratitude: next };
                      })
                    }
                    placeholder={`Gratitude #${idx + 1}...`}
                    className="planner-input flex-1 min-w-0 w-full px-3 py-2 rounded-xl text-sm"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Today's Thought */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-2">
            <label className="block">
              <span className="planner-font-display text-2xl font-bold text-[#244738] block mb-2">
                Today&apos;s Thought
              </span>
              <textarea
                rows={3}
                value={entry.thought}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    thought: e.target.value,
                  }))
                }
                placeholder="A fleeting observation, quote, or quiet feeling..."
                className="planner-input w-full p-3 rounded-xl text-sm leading-relaxed"
              />
            </label>
          </section>

          {/* One Thing I Learnt & Today's Little Win */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-4">
            <label className="block">
              <span className="flex items-center gap-2 planner-font-display text-xl font-bold text-[#244738] mb-1.5">
                <Lightbulb className="w-4 h-4 text-[#CFA034]" />
                <span>One Thing I Learnt</span>
              </span>
              <textarea
                rows={2}
                value={entry.learned}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    learned: e.target.value,
                  }))
                }
                placeholder="A new fact, recipe tweak, or personal insight..."
                className="planner-input w-full p-3 rounded-xl text-sm"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-2 planner-font-display text-xl font-bold text-[#244738] mb-1.5">
                <Sparkles className="w-4 h-4 text-[#B85D3B]" />
                <span>Today&apos;s Little Win</span>
              </span>
              <input
                type="text"
                value={entry.littleWin}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    littleWin: e.target.value,
                  }))
                }
                placeholder="Celebrate something small that went well..."
                className="planner-input w-full px-3 py-2 rounded-xl text-sm"
              />
            </label>
          </section>

          {/* The Brain Dump */}
          <section className="scrapbook-card-ruled p-5 sm:p-6 space-y-2">
            <label className="block">
              <span className="planner-font-display text-2xl font-bold text-[#244738] block mb-2">
                The Brain Dump
              </span>
              <textarea
                rows={5}
                value={entry.brainDump}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    brainDump: e.target.value,
                  }))
                }
                placeholder="Empty your mind onto paper—ideas, errands, random sparks..."
                className="planner-input w-full p-3 rounded-xl text-sm leading-relaxed"
              />
            </label>
          </section>

          {/* Note to Future Me */}
          <section className="scrapbook-card p-5 sm:p-6 space-y-2 bg-[#F9F3E1]">
            <label className="block">
              <span className="planner-font-display text-2xl font-bold text-[#244738] block mb-1.5">
                Note to Future Me
              </span>
              <textarea
                rows={3}
                value={entry.noteToFuture}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    noteToFuture: e.target.value,
                  }))
                }
                placeholder="Write a tiny postcard to the person reading this later..."
                className="planner-input w-full p-3 rounded-xl text-sm"
              />
            </label>
          </section>

          {/* Today's Plot Twist */}
          <section className="postage-frame rounded-2xl p-5 sm:p-6 space-y-2">
            <label className="block">
              <span className="flex items-center gap-2 planner-font-display text-2xl font-bold text-[#7A2838] mb-1.5">
                <Zap className="w-5 h-5 text-[#B85D3B]" />
                <span>Today&apos;s Plot Twist</span>
              </span>
              <textarea
                rows={2}
                value={entry.plotTwist}
                onChange={(e) =>
                  updateDaily(selectedDate, (prev) => ({
                    ...prev,
                    plotTwist: e.target.value,
                  }))
                }
                placeholder="Something unexpected that surprised you today..."
                className="planner-input w-full p-3 rounded-xl text-sm"
              />
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function DailyPlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-6 py-12 text-center planner-font-display text-2xl text-[#244738]">
          Unfurling daily page...
        </div>
      }
    >
      <DailyPlannerContent />
    </Suspense>
  );
}
