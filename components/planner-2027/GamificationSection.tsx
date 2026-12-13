"use client";

import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import {
  Award,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Dice5,
  Heart,
  Lock,
  Mail,
  Plus,
  Send,
  Sparkles,
  Unlock,
} from "lucide-react";
import { usePlanner2027, makeId } from "@/lib/planner2027/storage";
import {
  ACHIEVEMENT_DEFINITIONS,
  SIDE_QUESTS,
} from "@/lib/planner2027/constants";
import {
  formatShortDate,
  getDaysUntilLetterReveal,
  getTodayLocalIso,
  isDecemberLetterUnlocked,
} from "@/lib/planner2027/dates";
import type { MemoryJarNote } from "@/lib/planner2027/types";

const JAR_NOTE_COLORS: Record<MemoryJarNote["color"], { bg: string; border: string; label: string }> = {
  cream: { bg: "#FCF8EF", border: "#B8A88A", label: "Parchment" },
  sage: { bg: "#DCE6DA", border: "#7C9680", label: "Sage" },
  mustard: { bg: "#F7E7B8", border: "#CFA034", label: "Mustard" },
  terracotta: { bg: "#F5D9CD", border: "#B85D3B", label: "Terracotta" },
  burgundy: { bg: "#EED5DA", border: "#7A2838", label: "Burgundy" },
};

export default function GamificationSection() {
  const { state, updateState } = usePlanner2027();
  const [todayIso] = useState<string>(() => getTodayLocalIso());

  // Memory Jar state
  const [jarInput, setJarInput] = useState("");
  const [jarColor, setJarColor] = useState<MemoryJarNote["color"]>("mustard");
  const [selectedJarNoteId, setSelectedJarNoteId] = useState<string | null>(null);
  const [editingJarId, setEditingJarId] = useState<string | null>(null);
  const [editingJarText, setEditingJarText] = useState("");
  const [revealOpen, setRevealOpen] = useState(false);
  const [revealSlide, setRevealSlide] = useState(0);

  // Side Quest state
  const [questFilter, setQuestFilter] = useState<string>("All");

  // Optional Letter email scheduling state
  const [wantEmailDelivery, setWantEmailDelivery] = useState(false);
  const [emailScheduling, setEmailScheduling] = useState(false);
  const [emailNotice, setEmailNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [honeypot, setHoneypot] = useState("");

  // December check: Dec 2027 or later unlocks the grand December reveal ceremony
  const isDecemberRevealPeriod = todayIso >= "2027-12-01";
  const letterCanUnlock = isDecemberLetterUnlocked(todayIso);
  const daysLeftForLetter = getDaysUntilLetterReveal(todayIso);

  const unlockedCount = Object.keys(state.gamification.unlockedStamps).length;

  const currentQuest =
    SIDE_QUESTS.find((q) => q.id === state.gamification.sideQuests.currentQuestId) ||
    SIDE_QUESTS[0];

  const selectedJarNote = useMemo(
    () =>
      state.gamification.memoryJar.find((n) => n.id === selectedJarNoteId) ||
      state.gamification.memoryJar[0] ||
      null,
    [state.gamification.memoryJar, selectedJarNoteId]
  );

  const handleAddJarNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = jarInput.trim();
    if (!trimmed) return;
    const newId = makeId("mj");
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        memoryJar: [
          {
            id: newId,
            text: trimmed,
            date: todayIso,
            color: jarColor,
          },
          ...prev.gamification.memoryJar,
        ],
      },
    }));
    setJarInput("");
    setSelectedJarNoteId(newId);
  };

  const handleSaveJarEdit = (id: string) => {
    const trimmed = editingJarText.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        memoryJar: prev.gamification.memoryJar.map((n) =>
          n.id === id ? { ...n, text: trimmed } : n
        ),
      },
    }));
    setEditingJarId(null);
  };

  const handleDrawQuest = () => {
    const pool =
      questFilter === "All"
        ? SIDE_QUESTS
        : SIDE_QUESTS.filter((q) => q.category === questFilter);
    const candidates = pool.filter((q) => q.id !== currentQuest.id);
    const list = candidates.length > 0 ? candidates : pool;
    const picked = list[Math.floor(Math.random() * list.length)] || SIDE_QUESTS[0];
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        sideQuests: {
          ...prev.gamification.sideQuests,
          currentQuestId: picked.id,
        },
      },
    }));
  };

  const handleCompleteQuest = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ["#244738", "#B85D3B", "#CFA034", "#7A2838"],
        disableForReducedMotion: true,
      });
    } catch {
      // ignore confetti error
    }

    updateState((prev) => {
      const pool =
        questFilter === "All"
          ? SIDE_QUESTS
          : SIDE_QUESTS.filter((q) => q.category === questFilter);
      const candidates = pool.filter((q) => q.id !== currentQuest.id);
      const next = candidates[Math.floor(Math.random() * candidates.length)] || SIDE_QUESTS[0];

      return {
        ...prev,
        gamification: {
          ...prev.gamification,
          sideQuests: {
            currentQuestId: next.id,
            completedIds: prev.gamification.sideQuests.completedIds.includes(currentQuest.id)
              ? prev.gamification.sideQuests.completedIds
              : [...prev.gamification.sideQuests.completedIds, currentQuest.id],
            completedLog: [
              {
                id: currentQuest.id,
                title: currentQuest.title,
                completedAt: todayIso,
              },
              ...prev.gamification.sideQuests.completedLog,
            ],
          },
        },
      };
    });
  };

  const handleDownloadCalendarReminder = (deliverOnIso = "2027-12-31") => {
    const compactDate = deliverOnIso.replace(/-/g, "");
    const nextDay = (() => {
      const dt = new Date(`${deliverOnIso}T12:00:00Z`);
      dt.setUTCDate(dt.getUTCDate() + 1);
      return dt.toISOString().slice(0, 10).replace(/-/g, "");
    })();
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://haris-lab.vercel.app";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Haris Lab//2027 Adventure Journal//EN",
      "BEGIN:VEVENT",
      `UID:december-letter-2027-${Date.now()}@haris-lab`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${compactDate}`,
      `DTEND;VALUE=DATE:${nextDay}`,
      "SUMMARY:Unseal My 2027 Letter to December Me",
      `DESCRIPTION:Break the wax seal on your 2027 Life Adventure Journal time capsule: ${origin}/planner-2027/adventures#december-letter`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `unseal_2027_letter_${deliverOnIso}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSealLetter = async () => {
    const currentLetter = state.gamification.decemberLetter;
    if (!currentLetter.body.trim()) return;
    setEmailNotice(null);

    const trimmedEmail = (currentLetter.email || "").trim();
    const deliverOn = currentLetter.deliverOn || "2027-12-31";
    let scheduledOk = false;
    let providerUsed = "";

    if (wantEmailDelivery && trimmedEmail) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
        setEmailNotice({ ok: false, text: "Please enter a valid email address, or uncheck optional email delivery." });
        return;
      }

      setEmailScheduling(true);
      try {
        const res = await fetch("/api/letter-schedule", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: trimmedEmail,
            salutation: currentLetter.salutation,
            body: currentLetter.body,
            signOff: currentLetter.signOff,
            deliverOn,
            travelerName: state.dashboard.travelerName,
            website: honeypot,
          }),
        });
        const data = (await res.json()) as { ok?: boolean; message?: string; error?: string; provider?: string };
        if (res.ok && data.ok) {
          scheduledOk = true;
          providerUsed = data.provider || "";
          setEmailNotice({
            ok: true,
            text: data.message || `Email scheduled for ${trimmedEmail} on ${deliverOn}.`,
          });
        } else {
          setEmailNotice({
            ok: false,
            text:
              data.error ||
              "Could not schedule email right now, but your letter is safely sealed in this browser.",
          });
        }
      } catch {
        setEmailNotice({
          ok: false,
          text: "Network unavailable—your letter is safely sealed locally in this browser.",
        });
      } finally {
        setEmailScheduling(false);
      }
    }

    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        decemberLetter: {
          ...prev.gamification.decemberLetter,
          sealed: true,
          sealedAt: todayIso,
          opened: false,
          email: wantEmailDelivery ? trimmedEmail : "",
          deliverOn,
          emailScheduled: scheduledOk,
          emailProvider: providerUsed,
        },
      },
    }));
  };

  const handleUnsealLetter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!letterCanUnlock) return;
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ["#7A2838", "#CFA034", "#244738", "#FCF8EF"],
        disableForReducedMotion: true,
      });
    } catch {
      // ignore confetti error
    }
    updateState((prev) => ({
      ...prev,
      gamification: {
        ...prev.gamification,
        decemberLetter: {
          ...prev.gamification.decemberLetter,
          opened: true,
          openedAt: todayIso,
        },
      },
    }));
  };

  const letter = state.gamification.decemberLetter;

  return (
    <div className="space-y-8">
      {/* A. ACHIEVEMENT PASSPORT */}
      <section id="passport" className="scrapbook-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
              Gamification A · Collectible Ink Stamps
            </span>
            <h2 className="planner-font-display text-3xl sm:text-4xl font-bold text-[#244738] flex items-center gap-2.5 mt-0.5">
              <Award className="w-7 h-7 text-[#CFA034]" />
              <span>2027 Achievement Passport</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5346] mt-1">
              Stamps unlock automatically as you complete real milestones across your Daily, Weekly, Monthly, and Adventure pages.
            </p>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-[#244738] text-[#FCF8EF] text-center shrink-0">
            <span className="block planner-font-display text-2xl font-bold text-[#E2B64F]">
              {unlockedCount} / {ACHIEVEMENT_DEFINITIONS.length}
            </span>
            <span className="text-[10px] planner-font-stamp uppercase tracking-wider">
              Stamps Earned
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENT_DEFINITIONS.map((def) => {
            const evalResult = def.check(state);
            const unlockedDate = state.gamification.unlockedStamps[def.id];
            const isUnlocked = Boolean(unlockedDate) || evalResult.unlocked;
            const pct = Math.min(100, Math.round((evalResult.progress / evalResult.target) * 100));

            return (
              <div
                key={def.id}
                className={`rounded-2xl p-4 border-2 transition relative flex flex-col justify-between gap-3 ${
                  isUnlocked
                    ? "bg-[#FCF8EF] border-[#CFA034]/75 shadow-md"
                    : "bg-[#F6EFE0]/65 border-dashed border-[#244738]/20 opacity-85"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  {/* Rubber Stamp Seal */}
                  <div
                    className={`w-14 h-14 rounded-full border-[3px] flex flex-col items-center justify-center shrink-0 -rotate-6 transition-transform ${
                      isUnlocked ? "scale-100" : "grayscale opacity-50"
                    }`}
                    style={{
                      borderColor: isUnlocked ? def.colorHex : "#8A7F70",
                      color: isUnlocked ? def.colorHex : "#8A7F70",
                      backgroundColor: isUnlocked ? `${def.colorHex}12` : "transparent",
                    }}
                  >
                    <span className="planner-font-stamp text-[9px] leading-none">
                      {def.stampCode}
                    </span>
                    <span className="text-base leading-none mt-0.5">
                      {isUnlocked ? "★" : "○"}
                    </span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] planner-font-stamp uppercase ${
                      isUnlocked
                        ? "bg-[#244738] text-[#FCF8EF]"
                        : "bg-[#EBDDC4] text-[#5C5346]"
                    }`}
                  >
                    {isUnlocked ? "Stamped" : "Locked"}
                  </span>
                </div>

                <div>
                  <p className="text-[11px] planner-font-stamp text-[#B85D3B]">
                    {def.subtitle}
                  </p>
                  <h3 className="planner-font-display text-xl font-bold text-[#244738] leading-tight">
                    {def.title}
                  </h3>
                  <p className="text-xs text-[#5C5346] mt-1">{def.criteriaText}</p>
                </div>

                <div className="pt-2 border-t border-[#244738]/10">
                  <div className="flex items-center justify-between text-[10px] text-[#5C5346] mb-1">
                    <span>
                      {evalResult.progress}/{evalResult.target}
                    </span>
                    <span>
                      {unlockedDate ? `Earned ${formatShortDate(unlockedDate)}` : `${pct}%`}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EBDDC4] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${isUnlocked ? 100 : pct}%`,
                        backgroundColor: isUnlocked ? def.colorHex : "#7C9680",
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* B. MEMORY JAR & C. RANDOM SIDE QUEST */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* MEMORY JAR */}
        <div id="memory-jar" className="lg:col-span-7 scrapbook-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
                Gamification B · Keepsake Glass Jar
              </span>
              <h2 className="planner-font-display text-3xl font-bold text-[#244738] flex items-center gap-2">
                <Heart className="w-6 h-6 text-[#7A2838]" />
                <span>2027 Memory Jar</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setRevealSlide(0);
                setRevealOpen((v) => !v);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition ${
                isDecemberRevealPeriod
                  ? "bg-[#7A2838] text-[#FCF8EF] shadow-md"
                  : "bg-[#F6EFE0] border border-[#244738]/25 text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#CFA034]" />
              <span>
                {revealOpen
                  ? "Close December Review"
                  : isDecemberRevealPeriod
                    ? "Open December Reveal!"
                    : "December Reveal Mode"}
              </span>
            </button>
          </div>

          {/* December Reveal Experience */}
          {revealOpen && (
            <div className="postage-frame rounded-2xl p-5 bg-[#FBF5E4] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="planner-font-stamp text-xs uppercase tracking-wider text-[#7A2838]">
                  {isDecemberRevealPeriod
                    ? "✨ December 2027 Grand Memory Reveal"
                    : "🕰️ December Reveal Preview (Full Ceremony Unlocks Dec 2027)"}
                </span>
                <span className="text-xs font-medium text-[#244738]">
                  {state.gamification.memoryJar.length > 0
                    ? `Memory ${revealSlide + 1} of ${state.gamification.memoryJar.length}`
                    : "0 memories"}
                </span>
              </div>

              {state.gamification.memoryJar.length > 0 ? (
                <div className="space-y-4">
                  <div
                    className="p-5 rounded-xl border-2 shadow-sm"
                    style={{
                      backgroundColor:
                        JAR_NOTE_COLORS[
                          state.gamification.memoryJar[revealSlide]?.color || "cream"
                        ].bg,
                      borderColor:
                        JAR_NOTE_COLORS[
                          state.gamification.memoryJar[revealSlide]?.color || "cream"
                        ].border,
                    }}
                  >
                    <p className="planner-font-stamp text-[11px] text-[#7A2838]">
                      {formatShortDate(state.gamification.memoryJar[revealSlide].date)}
                    </p>
                    <p className="planner-font-serif-body text-base sm:text-lg text-[#27221C] mt-2 leading-relaxed">
                      &ldquo;{state.gamification.memoryJar[revealSlide].text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealSlide((s) =>
                          s <= 0 ? state.gamification.memoryJar.length - 1 : s - 1
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FCF8EF] border border-[#244738]/20 text-xs font-medium cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous Slip</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealSlide((s) =>
                          (s + 1) % state.gamification.memoryJar.length
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
                    >
                      <span>Next Slip</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#5C5346]">
                  Drop your first memory slip into the jar below to populate your December reveal!
                </p>
              )}
            </div>
          )}

          {/* Visual Glass Jar + Selected Note */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* Visual Jar */}
            <div className="sm:col-span-5 flex flex-col items-center">
              <div className="w-44 rounded-t-xl rounded-b-3xl border-2 border-[#244738]/35 bg-gradient-to-b from-white/55 to-[#DCE6DA]/35 p-3 pt-5 relative shadow-inner min-h-[210px] flex flex-col justify-end">
                {/* Jar Lid */}
                <div className="w-32 h-5 rounded-md bg-gradient-to-r from-[#8C583A] via-[#B85D3B] to-[#8C583A] border border-[#5E3823] mx-auto -mt-8 mb-3 shadow-sm" />
                <div className="flex flex-wrap-reverse gap-1.5 justify-center items-end">
                  {state.gamification.memoryJar.slice(0, 18).map((note, idx) => {
                    const palette = JAR_NOTE_COLORS[note.color];
                    const isSelected = selectedJarNote?.id === note.id;
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => setSelectedJarNoteId(note.id)}
                        title={`${note.date}: ${note.text}`}
                        style={{
                          backgroundColor: palette.bg,
                          borderColor: palette.border,
                          transform: `rotate(${((idx % 5) - 2) * 5}deg)`,
                        }}
                        className={`px-2.5 py-1.5 rounded-md border text-[10px] font-medium shadow-xs cursor-pointer transition hover:scale-110 ${
                          isSelected ? "ring-2 ring-[#244738]" : ""
                        }`}
                      >
                        ✦
                      </button>
                    );
                  })}
                  {state.gamification.memoryJar.length === 0 && (
                    <span className="text-[11px] text-[#5C5346] italic pb-8">
                      Empty jar
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs text-[#5C5346] mt-2">
                {state.gamification.memoryJar.length} keepsake{" "}
                {state.gamification.memoryJar.length === 1 ? "note" : "notes"} tucked inside
              </span>
            </div>

            {/* Selected Slip & Form */}
            <div className="sm:col-span-7 space-y-4">
              {selectedJarNote && (
                <div
                  className="rounded-2xl p-4 border-2 space-y-2"
                  style={{
                    backgroundColor: JAR_NOTE_COLORS[selectedJarNote.color].bg,
                    borderColor: JAR_NOTE_COLORS[selectedJarNote.color].border,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="planner-font-stamp text-[10px] text-[#7A2838]">
                      {formatShortDate(selectedJarNote.date)}
                    </span>
                    <div className="flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingJarId(selectedJarNote.id);
                          setEditingJarText(selectedJarNote.text);
                        }}
                        className="text-[#244738] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateState((prev) => ({
                            ...prev,
                            gamification: {
                              ...prev.gamification,
                              memoryJar: prev.gamification.memoryJar.filter(
                                (n) => n.id !== selectedJarNote.id
                              ),
                            },
                          }))
                        }
                        className="text-[#7A2838] hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  {editingJarId === selectedJarNote.id ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editingJarText}
                        onChange={(e) => setEditingJarText(e.target.value)}
                        className="planner-input flex-1 px-2.5 py-1.5 rounded-lg text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveJarEdit(selectedJarNote.id)}
                        className="px-3 py-1 rounded-lg bg-[#244738] text-[#FCF8EF] text-xs cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="planner-font-serif-body text-sm text-[#27221C] leading-relaxed">
                      {selectedJarNote.text}
                    </p>
                  )}
                </div>
              )}

              <form onSubmit={handleAddJarNote} className="space-y-2.5">
                <textarea
                  rows={2}
                  value={jarInput}
                  onChange={(e) => setJarInput(e.target.value)}
                  placeholder="Write a short happy memory, funny quote, or tiny blessing..."
                  className="planner-input w-full p-3 rounded-xl text-sm"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {(Object.keys(JAR_NOTE_COLORS) as MemoryJarNote["color"][]).map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setJarColor(col)}
                        title={JAR_NOTE_COLORS[col].label}
                        style={{
                          backgroundColor: JAR_NOTE_COLORS[col].bg,
                          borderColor: JAR_NOTE_COLORS[col].border,
                        }}
                        className={`w-6 h-6 rounded-full border-2 cursor-pointer transition ${
                          jarColor === col ? "ring-2 ring-[#244738] scale-110" : ""
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#7A2838] text-[#FCF8EF] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Fold &amp; Drop in Jar</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* RANDOM SIDE QUEST GENERATOR */}
        <div id="side-quest" className="lg:col-span-5 scrapbook-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#B85D3B]">
                Gamification C · Mini Challenges
              </span>
              <h2 className="planner-font-display text-3xl font-bold text-[#244738]">
                Random Side Quest
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["All", "Outdoor", "Creative", "Kindness", "Culinary", "Mindful", "Curiosity"].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setQuestFilter(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition ${
                      questFilter === cat
                        ? "bg-[#244738] text-[#FCF8EF]"
                        : "bg-[#F6EFE0] text-[#5C5346] hover:bg-[#EBDDC4]"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="postage-frame rounded-2xl p-5 bg-[#FBF5E4] space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="planner-font-stamp text-[#7A2838] uppercase">
                  {currentQuest.category}
                </span>
                <span className="text-[#5C5346] font-medium">⏱ {currentQuest.duration}</span>
              </div>
              <h3 className="planner-font-display text-2xl font-bold text-[#244738]">
                {currentQuest.title}
              </h3>
              <p className="text-sm text-[#5C5346] leading-relaxed">
                {currentQuest.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCompleteQuest}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#244738] hover:bg-[#193227] text-[#FCF8EF] text-xs font-medium cursor-pointer transition"
              >
                <Check className="w-4 h-4 text-[#E2B64F]" />
                <span>Complete Quest</span>
              </button>
              <button
                type="button"
                onClick={handleDrawQuest}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] text-xs font-medium hover:bg-[#EBDDC4] cursor-pointer transition"
              >
                <Dice5 className="w-4 h-4 text-[#B85D3B]" />
                <span>Draw New Quest</span>
              </button>
            </div>
          </div>

          {/* Completed Quests Log */}
          <div className="pt-4 border-t border-[#244738]/12 space-y-2">
            <p className="text-xs font-semibold text-[#244738]">
              Completed Side Quests ({state.gamification.sideQuests.completedLog.length})
            </p>
            {state.gamification.sideQuests.completedLog.length > 0 ? (
              <ul className="space-y-1.5 max-h-32 overflow-y-auto">
                {state.gamification.sideQuests.completedLog.slice(0, 6).map((log, idx) => (
                  <li
                    key={`${log.id}-${idx}`}
                    className="flex items-center justify-between text-xs bg-[#F6EFE0] px-3 py-1.5 rounded-lg"
                  >
                    <span className="font-medium text-[#27221C] truncate">{log.title}</span>
                    <span className="text-[10px] text-[#5C5346] shrink-0 ml-2">
                      {formatShortDate(log.completedAt)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#5C5346] italic">
                Accept a mini-adventure above and mark it done!
              </p>
            )}
          </div>
        </div>
      </section>

      {/* D. LETTER TO DECEMBER ME */}
      <section id="december-letter" className="scrapbook-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
              Gamification D · Time-Locked Capsule
            </span>
            <h2 className="planner-font-display text-3xl sm:text-4xl font-bold text-[#244738] flex items-center gap-2.5 mt-0.5">
              <Mail className="w-7 h-7 text-[#7A2838]" />
              <span>Letter to December Me</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5346] mt-1">
              Write a letter at the start of 2027 and seal it with wax. Once sealed, it remains locked until{" "}
              <strong>31 December 2027</strong>.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6EFE0] border border-[#7A2838]/30 text-xs font-medium text-[#7A2838] shrink-0">
            {letter.sealed && !letter.opened ? (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Locked until 31 Dec 2027</span>
              </>
            ) : letter.opened ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-[#244738]" />
                <span className="text-[#244738]">Unsealed on {formatShortDate(letter.openedAt || todayIso)}</span>
              </>
            ) : (
              <span>Draft · Ready to Seal</span>
            )}
          </div>
        </div>

        {!letter.sealed ? (
          /* Drafting State */
          <div className="postage-frame rounded-2xl p-5 sm:p-6 space-y-4 bg-[#FBF7EE]">
            <input
              type="text"
              value={letter.salutation}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  gamification: {
                    ...prev.gamification,
                    decemberLetter: {
                      ...prev.gamification.decemberLetter,
                      salutation: e.target.value,
                    },
                  },
                }))
              }
              className="planner-input w-full sm:w-80 px-3 py-2 rounded-xl planner-font-hand text-2xl text-[#7A2838]"
            />

            <textarea
              rows={7}
              value={letter.body}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  gamification: {
                    ...prev.gamification,
                    decemberLetter: {
                      ...prev.gamification.decemberLetter,
                      body: e.target.value,
                    },
                  },
                }))
              }
              placeholder="Write to the version of you standing at the end of 2027. What do you hope you felt, tried, loved, or let go of this year?"
              className="planner-input w-full p-4 rounded-xl planner-font-serif-body text-sm sm:text-base leading-relaxed"
            />

            <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/15 p-4 space-y-3">
              <label className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#244738] cursor-pointer">
                <input
                  type="checkbox"
                  checked={wantEmailDelivery}
                  onChange={(e) => {
                    setWantEmailDelivery(e.target.checked);
                    setEmailNotice(null);
                  }}
                  className="w-4 h-4 accent-[#7A2838] rounded cursor-pointer"
                />
                <Send className="w-3.5 h-3.5 text-[#B85D3B]" />
                <span>
                  Optional: Email this letter to me on a scheduled date (completely optional)
                </span>
              </label>

              {wantEmailDelivery && (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                  <label className="sm:col-span-7 block text-xs text-[#5C5346]">
                    Your Email Address
                    <input
                      type="email"
                      value={letter.email || ""}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          gamification: {
                            ...prev.gamification,
                            decemberLetter: {
                              ...prev.gamification.decemberLetter,
                              email: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="you@example.com"
                      className="planner-input w-full mt-1 px-3 py-2 rounded-xl text-sm"
                    />
                  </label>
                  <label className="sm:col-span-5 block text-xs text-[#5C5346]">
                    Scheduled Delivery Date
                    <input
                      type="date"
                      min="2027-01-01"
                      max="2027-12-31"
                      value={letter.deliverOn || "2027-12-31"}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          gamification: {
                            ...prev.gamification,
                            decemberLetter: {
                              ...prev.gamification.decemberLetter,
                              deliverOn: e.target.value || "2027-12-31",
                            },
                          },
                        }))
                      }
                      className="planner-input w-full mt-1 px-3 py-2 rounded-xl text-sm"
                    />
                  </label>
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                </div>
              )}

              {emailNotice && (
                <p
                  className={`text-xs px-3 py-2 rounded-lg ${
                    emailNotice.ok
                      ? "bg-[#E6EDE4] text-[#244738]"
                      : "bg-[#F5D9CD] text-[#7A2838]"
                  }`}
                >
                  {emailNotice.text}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <textarea
                rows={2}
                value={letter.signOff}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    gamification: {
                      ...prev.gamification,
                      decemberLetter: {
                        ...prev.gamification.decemberLetter,
                        signOff: e.target.value,
                      },
                    },
                  }))
                }
                className="planner-input w-full sm:w-72 p-2.5 rounded-xl planner-font-hand text-xl text-[#244738]"
              />

              <button
                type="button"
                disabled={!letter.body.trim() || emailScheduling}
                onClick={handleSealLetter}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full wax-seal-crimson text-[#FCF8EF] text-sm font-semibold disabled:opacity-45 disabled:pointer-events-none cursor-pointer transition hover:scale-[1.02]"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {emailScheduling ? "Sealing & Scheduling..." : "Seal with Wax Until 31 Dec 2027"}
                </span>
              </button>
            </div>
          </div>
        ) : !letter.opened ? (
          /* Sealed Envelope State (Locked until 2027-12-31) */
          <div className="rounded-2xl bg-gradient-to-br from-[#F4E8D1] to-[#EBDDC4] border-2 border-[#7A2838]/30 p-8 text-center space-y-5 relative overflow-hidden">
            <div className="w-20 h-20 rounded-full wax-seal-crimson mx-auto flex items-center justify-center text-[#FCF8EF]">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-1.5 max-w-lg mx-auto">
              <p className="planner-font-stamp text-xs uppercase tracking-[0.2em] text-[#7A2838]">
                Sealed on {formatShortDate(letter.sealedAt || todayIso)}
              </p>
              <h3 className="planner-font-display text-3xl font-bold text-[#244738]">
                Safe &amp; Sealed for 31 December 2027
              </h3>
              {!letterCanUnlock ? (
                <p className="text-sm text-[#5C5346]">
                  Your words are tucked safely inside this envelope. Come back on{" "}
                  <strong>31 December 2027</strong> ({daysLeftForLetter} days remaining) to break the wax seal.
                </p>
              ) : (
                <p className="text-sm text-[#244738] font-medium">
                  31 December 2027 has arrived! Your wax seal is ready to be broken.
                </p>
              )}
            </div>

            {emailNotice && (
              <p
                className={`text-xs px-3.5 py-2 rounded-xl max-w-lg mx-auto ${
                  emailNotice.ok
                    ? "bg-[#E6EDE4] text-[#244738]"
                    : "bg-[#F5D9CD] text-[#7A2838]"
                }`}
              >
                {emailNotice.text}
              </p>
            )}

            {letter.emailScheduled && letter.email && (
              <p className="text-xs font-medium text-[#244738]">
                ✉️ Email copy scheduled for <strong>{letter.email}</strong> on{" "}
                <strong>{formatShortDate(letter.deliverOn || "2027-12-31")}</strong>.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={!letterCanUnlock}
                onClick={handleUnsealLetter}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition ${
                  letterCanUnlock
                    ? "bg-[#244738] hover:bg-[#193227] text-[#FCF8EF] cursor-pointer shadow-lg"
                    : "bg-[#FCF8EF]/70 text-[#5C5346] border border-[#244738]/20 cursor-not-allowed"
                }`}
              >
                {letterCanUnlock ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                <span>
                  {letterCanUnlock
                    ? "Break Wax Seal & Reveal Letter"
                    : "Locked Until 31 Dec 2027"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadCalendarReminder(letter.deliverOn || "2027-12-31")}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Add 31 Dec 2027 Calendar Reminder (.ics)</span>
              </button>
            </div>
          </div>
        ) : (
          /* Unsealed Revealed Letter State (on/after 2027-12-31) */
          <div className="postage-frame rounded-2xl p-6 sm:p-8 bg-[#FCF8EF] space-y-4">
            <p className="planner-font-stamp text-xs uppercase tracking-widest text-[#7A2838]">
              Written on {formatShortDate(letter.sealedAt || "2027-01-01")} · Unsealed on{" "}
              {formatShortDate(letter.openedAt || todayIso)}
            </p>
            <p className="planner-font-hand text-3xl text-[#7A2838]">{letter.salutation}</p>
            <div className="planner-font-serif-body text-base text-[#27221C] leading-relaxed whitespace-pre-wrap">
              {letter.body}
            </div>
            <p className="planner-font-hand text-2xl text-[#244738] whitespace-pre-wrap pt-3">
              {letter.signOff}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
