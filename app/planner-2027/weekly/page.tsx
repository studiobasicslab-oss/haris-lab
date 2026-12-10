"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Plus,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import {
  WEEKS_2027,
  WEEKDAY_SHORT_MON_FIRST,
  clampTo2027,
  formatShortDate,
  getTodayLocalIso,
  getWeekForDate2027,
} from "@/lib/planner2027/dates";

function WeeklyPlannerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { state, getWeekly, updateWeekly } = usePlanner2027();

  const queryWeek = searchParams.get("week");
  const [localWeekKey, setLocalWeekKey] = useState<string>(() =>
    getWeekForDate2027(clampTo2027(getTodayLocalIso())).weekKey
  );
  const selectedWeekKey =
    queryWeek && WEEKS_2027.some((w) => w.weekKey === queryWeek) ? queryWeek : localWeekKey;

  const [newHabitName, setNewHabitName] = useState("");
  const [newLookForward, setNewLookForward] = useState("");

  const weekIndex = useMemo(
    () => Math.max(0, WEEKS_2027.findIndex((w) => w.weekKey === selectedWeekKey)),
    [selectedWeekKey]
  );
  const weekDef = WEEKS_2027[weekIndex] ?? WEEKS_2027[0];
  const entry = getWeekly(weekDef.weekKey);

  const navigateWeek = (weekKey: string) => {
    setLocalWeekKey(weekKey);
    router.replace(`/planner-2027/weekly?week=${weekKey}`, { scroll: false });
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newHabitName.trim();
    if (!trimmed) return;
    updateWeekly(weekDef.weekKey, (prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: makeId("hb"),
          name: trimmed,
          days: [false, false, false, false, false, false, false],
        },
      ],
    }));
    setNewHabitName("");
  };

  const handleAddLookForward = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLookForward.trim();
    if (!trimmed) return;
    updateWeekly(weekDef.weekKey, (prev) => ({
      ...prev,
      lookForwardTo: [...prev.lookForwardTo.filter((x) => x.trim() !== ""), trimmed],
    }));
    setNewLookForward("");
  };

  const habitTotals = useMemo(() => {
    const totalBoxes = entry.habits.length * 7;
    const checked = entry.habits.reduce(
      (acc, h) => acc + h.days.filter(Boolean).length,
      0
    );
    return {
      totalBoxes,
      checked,
      percent: totalBoxes > 0 ? Math.round((checked / totalBoxes) * 100) : 0,
    };
  }, [entry.habits]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-6">
      {/* WEEK HEADER & NAVIGATION */}
      <section className="scrapbook-card p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#B85D3B]">
              2027 Weekly Almanac · Week {weekDef.weekNumber} of {WEEKS_2027.length}
            </span>
            <h1 className="planner-font-display text-3xl sm:text-4xl font-bold text-[#244738] mt-1">
              {formatShortDate(weekDef.startIso)} – {formatShortDate(weekDef.endIso)}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={weekIndex <= 0}
              onClick={() => weekIndex > 0 && navigateWeek(WEEKS_2027[weekIndex - 1].weekKey)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Week</span>
            </button>

            <select
              value={weekDef.weekKey}
              onChange={(e) => navigateWeek(e.target.value)}
              aria-label="Select 2027 week"
              className="planner-input px-3 py-2 rounded-full text-xs font-medium cursor-pointer"
            >
              {WEEKS_2027.map((w) => (
                <option key={w.weekKey} value={w.weekKey}>
                  Week {w.weekNumber} · {formatShortDate(w.startIso)}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={weekIndex >= WEEKS_2027.length - 1}
              onClick={() =>
                weekIndex < WEEKS_2027.length - 1 &&
                navigateWeek(WEEKS_2027[weekIndex + 1].weekKey)
              }
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
            >
              <span>Next Week</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* MAIN QUEST + THREE WEEKLY GOALS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* This Week's Main Quest */}
        <div className="lg:col-span-5 postage-frame rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
                <Compass className="w-4 h-4" />
                <span>This Week&apos;s Main Quest</span>
              </span>
              {entry.mainQuestDone && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#244738] text-[#FCF8EF] text-[10px] planner-font-stamp">
                  COMPLETED
                </span>
              )}
            </div>
            <div className="flex items-start gap-3 mt-2">
              <button
                type="button"
                onClick={() =>
                  updateWeekly(weekDef.weekKey, (prev) => ({
                    ...prev,
                    mainQuestDone: !prev.mainQuestDone,
                  }))
                }
                aria-label="Toggle weekly main quest"
                className={`mt-1 w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 cursor-pointer transition ${
                  entry.mainQuestDone
                    ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                    : "bg-white border-[#7A2838]/45"
                }`}
              >
                {entry.mainQuestDone && <Check className="w-4 h-4" />}
              </button>
              <textarea
                rows={3}
                value={entry.mainQuest}
                onChange={(e) =>
                  updateWeekly(weekDef.weekKey, (prev) => ({
                    ...prev,
                    mainQuest: e.target.value,
                  }))
                }
                placeholder="What is the headline expedition of this week?"
                className={`planner-input flex-1 p-3 rounded-xl text-sm font-medium ${
                  entry.mainQuestDone ? "line-through opacity-70" : ""
                }`}
              />
            </div>
          </div>
        </div>

        {/* Three Weekly Goals */}
        <div className="lg:col-span-7 scrapbook-card p-6 space-y-3">
          <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
            Three Weekly Goals
          </h2>
          <div className="space-y-2.5">
            {entry.goals.map((goal, idx) => (
              <div key={goal.id} className="flex items-center gap-2.5">
                <span className="planner-font-stamp text-xs text-[#B85D3B] w-6">
                  0{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateWeekly(weekDef.weekKey, (prev) => {
                      const next = [...prev.goals] as typeof prev.goals;
                      next[idx] = { ...next[idx], done: !next[idx].done };
                      return { ...prev, goals: next };
                    })
                  }
                  aria-label={`Toggle weekly goal ${idx + 1}`}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                    goal.done
                      ? "bg-[#244738] border-[#244738] text-[#FCF8EF]"
                      : "bg-white border-[#244738]/35"
                  }`}
                >
                  {goal.done && <Check className="w-3.5 h-3.5" />}
                </button>
                <input
                  type="text"
                  value={goal.text}
                  onChange={(e) =>
                    updateWeekly(weekDef.weekKey, (prev) => {
                      const next = [...prev.goals] as typeof prev.goals;
                      next[idx] = { ...next[idx], text: e.target.value };
                      return { ...prev, goals: next };
                    })
                  }
                  placeholder={`Weekly goal #${idx + 1}...`}
                  className={`planner-input flex-1 px-3 py-2 rounded-xl text-sm ${
                    goal.done ? "line-through opacity-70" : ""
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MONDAY TO SUNDAY OVERVIEW */}
      <section className="scrapbook-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#B85D3B]">
              7-Day Panorama
            </span>
            <h2 className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738]">
              Monday to Sunday Overview
            </h2>
          </div>
          <span className="text-xs text-[#5C5346]">
            Click any 2027 day badge to open its full Daily Planner page
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {weekDef.days.map((day, idx) => {
            const dailyEntry = state.daily[day.iso];
            const hasDailyActivity = Boolean(
              dailyEntry &&
                (dailyEntry.mission.trim() ||
                  dailyEntry.todos.length > 0 ||
                  dailyEntry.thought.trim())
            );
            return (
              <div
                key={day.iso}
                className={`rounded-2xl p-3 border flex flex-col justify-between gap-2 ${
                  day.in2027
                    ? "bg-[#FCF8EF] border-[#244738]/18"
                    : "bg-[#EFE5CF]/55 border-dashed border-[#244738]/15 opacity-75"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <div>
                      <span className="block planner-font-stamp text-[10px] uppercase tracking-wider text-[#7A2838]">
                        {day.weekdayShort}
                      </span>
                      <span className="planner-font-display text-lg font-bold text-[#244738]">
                        {day.dayNumber} {day.monthShort}
                      </span>
                    </div>
                    {day.in2027 && (
                      <Link
                        href={`/planner-2027/daily?date=${day.iso}`}
                        title={`Open Daily Planner for ${day.iso}`}
                        className={`p-1.5 rounded-full border transition ${
                          hasDailyActivity
                            ? "bg-[#244738] text-[#FCF8EF] border-[#244738]"
                            : "bg-[#F6EFE0] text-[#244738] border-[#244738]/20 hover:bg-[#244738] hover:text-[#FCF8EF]"
                        }`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  {dailyEntry?.mission && (
                    <p className="text-[11px] px-2 py-1 rounded-lg bg-[#E6EDE4] text-[#244738] mb-2 truncate">
                      🎯 {dailyEntry.mission}
                    </p>
                  )}

                  <textarea
                    rows={4}
                    value={entry.dayNotes[idx] || ""}
                    onChange={(e) =>
                      updateWeekly(weekDef.weekKey, (prev) => {
                        const next = [...prev.dayNotes] as typeof prev.dayNotes;
                        next[idx] = e.target.value;
                        return { ...prev, dayNotes: next };
                      })
                    }
                    placeholder={day.in2027 ? "Plans & anchor..." : "Outside 2027"}
                    className="planner-input w-full p-2 rounded-xl text-xs leading-relaxed resize-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* WEEKLY HABIT TRACKER */}
      <section className="scrapbook-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="planner-font-stamp text-[11px] uppercase tracking-wider text-[#244738]">
              Steady Cadence · {habitTotals.checked}/{habitTotals.totalBoxes} ({habitTotals.percent}%)
            </span>
            <h2 className="planner-font-display text-2xl sm:text-3xl font-bold text-[#244738]">
              Weekly Habit Tracker
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-sm">
            <thead>
              <tr className="border-b border-[#244738]/15 text-xs planner-font-stamp text-[#5C5346]">
                <th className="text-left py-2 pr-3">Habit</th>
                {WEEKDAY_SHORT_MON_FIRST.map((d) => (
                  <th key={d} className="text-center py-2 w-11">
                    {d}
                  </th>
                ))}
                <th className="text-right py-2 pl-2 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#244738]/10">
              {entry.habits.map((habit) => (
                <tr key={habit.id}>
                  <td className="py-2.5 pr-3">
                    <input
                      type="text"
                      value={habit.name}
                      onChange={(e) =>
                        updateWeekly(weekDef.weekKey, (prev) => ({
                          ...prev,
                          habits: prev.habits.map((h) =>
                            h.id === habit.id ? { ...h, name: e.target.value } : h
                          ),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-medium text-[#27221C] focus:outline-none focus:bg-white/70 rounded px-1.5 py-1"
                    />
                  </td>
                  {habit.days.map((checked, dayIdx) => (
                    <td key={dayIdx} className="text-center py-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateWeekly(weekDef.weekKey, (prev) => ({
                            ...prev,
                            habits: prev.habits.map((h) => {
                              if (h.id !== habit.id) return h;
                              const nextDays = [...h.days] as typeof h.days;
                              nextDays[dayIdx] = !nextDays[dayIdx];
                              return { ...h, days: nextDays };
                            }),
                          }))
                        }
                        aria-label={`Toggle ${habit.name} on ${WEEKDAY_SHORT_MON_FIRST[dayIdx]}`}
                        className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center transition cursor-pointer ${
                          checked
                            ? "bg-[#244738] border-[#244738] text-[#FCF8EF] shadow-xs"
                            : "bg-[#F6EFE0] border-[#244738]/25 hover:border-[#244738]"
                        }`}
                      >
                        {checked && <Check className="w-4 h-4" />}
                      </button>
                    </td>
                  ))}
                  <td className="text-right py-2 pl-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateWeekly(weekDef.weekKey, (prev) => ({
                          ...prev,
                          habits: prev.habits.filter((h) => h.id !== habit.id),
                        }))
                      }
                      className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                      aria-label={`Delete habit ${habit.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddHabit} className="flex gap-2 max-w-md">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Add a weekly habit to track..."
            className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
          />
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-[#244738] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Habit</span>
          </button>
        </form>
      </section>

      {/* WEEKLY REFLECTION & RATING GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Things to Look Forward To */}
        <div className="scrapbook-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#CFA034]" />
            <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
              Things to Look Forward To
            </h2>
          </div>

          <ul className="space-y-2">
            {entry.lookForwardTo.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-[#B85D3B]">✦</span>
                <input
                  type="text"
                  value={item}
                  onChange={(e) =>
                    updateWeekly(weekDef.weekKey, (prev) => {
                      const next = [...prev.lookForwardTo];
                      next[idx] = e.target.value;
                      return { ...prev, lookForwardTo: next };
                    })
                  }
                  placeholder="Something bright ahead..."
                  className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
                />
                {entry.lookForwardTo.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateWeekly(weekDef.weekKey, (prev) => ({
                        ...prev,
                        lookForwardTo: prev.lookForwardTo.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-[#5C5346] hover:text-[#7A2838] p-1 cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddLookForward} className="flex gap-2">
            <input
              type="text"
              value={newLookForward}
              onChange={(e) => setNewLookForward(e.target.value)}
              placeholder="Add another bright spot..."
              className="planner-input flex-1 px-3 py-2 rounded-xl text-sm"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#CFA034] text-[#27221C] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Something I Need to Stop Postponing */}
        <div className="scrapbook-card p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#B85D3B]" />
            <h2 className="planner-font-display text-2xl font-bold text-[#244738]">
              Something I Need to Stop Postponing
            </h2>
          </div>
          <textarea
            rows={4}
            value={entry.stopPostponing}
            onChange={(e) =>
              updateWeekly(weekDef.weekKey, (prev) => ({
                ...prev,
                stopPostponing: e.target.value,
              }))
            }
            placeholder="Name the task you've been dodging and pick the tiniest first step..."
            className="planner-input w-full p-3 rounded-xl text-sm leading-relaxed"
          />
        </div>

        {/* Weekly Highlight & Could Do Better */}
        <div className="scrapbook-card p-6 space-y-4">
          <label className="block">
            <span className="planner-font-display text-2xl font-bold text-[#244738] block mb-1.5">
              Weekly Highlight
            </span>
            <textarea
              rows={3}
              value={entry.highlight}
              onChange={(e) =>
                updateWeekly(weekDef.weekKey, (prev) => ({
                  ...prev,
                  highlight: e.target.value,
                }))
              }
              placeholder="What was the best memory or proudest moment of this week?"
              className="planner-input w-full p-3 rounded-xl text-sm"
            />
          </label>

          <label className="block">
            <span className="planner-font-display text-2xl font-bold text-[#244738] block mb-1.5">
              What Could I Have Done Better?
            </span>
            <textarea
              rows={3}
              value={entry.couldDoBetter}
              onChange={(e) =>
                updateWeekly(weekDef.weekKey, (prev) => ({
                  ...prev,
                  couldDoBetter: e.target.value,
                }))
              }
              placeholder="A gentle, honest note for next week..."
              className="planner-input w-full p-3 rounded-xl text-sm"
            />
          </label>
        </div>

        {/* Weekly Rating out of 10 */}
        <div className="postage-frame rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
              Week Scoreboard
            </span>
            <h2 className="planner-font-display text-2xl font-bold text-[#244738] mt-1">
              Weekly Rating out of 10
            </h2>
            <p className="text-xs text-[#5C5346] mt-1">
              How did this week feel overall in energy, joy, and progress?
            </p>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
              const active = entry.rating === num;
              const filled = entry.rating >= num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() =>
                    updateWeekly(weekDef.weekKey, (prev) => ({
                      ...prev,
                      rating: prev.rating === num ? 0 : num,
                    }))
                  }
                  className={`py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                    active
                      ? "bg-[#7A2838] text-[#FCF8EF] border-[#7A2838] scale-105 shadow-md"
                      : filled
                        ? "bg-[#CFA034]/25 text-[#244738] border-[#CFA034]"
                        : "bg-[#FCF8EF] text-[#5C5346] border-[#244738]/20 hover:border-[#244738]"
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${filled ? "fill-current" : ""}`} />
                  <span>{num}</span>
                </button>
              );
            })}
          </div>

          <div className="text-center pt-2 border-t border-[#244738]/12">
            <span className="planner-font-hand text-3xl text-[#244738]">
              {entry.rating > 0 ? `${entry.rating} / 10` : "Tap a star to rate your week"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function WeeklyPlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-6 py-12 text-center planner-font-display text-2xl text-[#244738]">
          Opening weekly spread...
        </div>
      }
    >
      <WeeklyPlannerContent />
    </Suspense>
  );
}
