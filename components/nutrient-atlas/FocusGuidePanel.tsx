"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bone,
  CalendarDays,
  Check,
  Copy,
  Droplets,
  Egg,
  Eye,
  Feather,
  Fish,
  Flame,
  FlaskConical,
  Heart,
  Leaf,
  Lightbulb,
  Milk,
  Moon,
  Shield,
  Shuffle,
  Sparkles,
  Sprout,
  Stethoscope,
  Sun,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  DIET_FILTER_LABELS,
  NUTRIENTS,
  getFoodOriginBadge,
  type DietFilter,
  type DietTag,
  type NutrientEntry,
} from "@/data/nutrientAtlas";
import {
  CONCERNS,
  CYCLE_CONCERNS,
  GOAL_CONCERNS,
  getMatchingConcernFoods,
  type ConcernEntry,
  type ConcernIconKey,
} from "@/data/nutrientConcerns";

const CONCERN_ICONS: Record<ConcernIconKey, LucideIcon> = {
  sparkles: Sparkles,
  feather: Feather,
  zap: Zap,
  shield: Shield,
  moon: Moon,
  bone: Bone,
  waves: Waves,
  leaf: Leaf,
  eye: Eye,
  droplets: Droplets,
  flame: Flame,
  sprout: Sprout,
  sun: Sun,
  heart: Heart,
};

const ORIGIN_BADGE_STYLES: Record<
  DietTag,
  { classes: string; icon: LucideIcon }
> = {
  vegan: {
    classes: "border-[#4A6B4F] bg-[#1E2E21] text-[#B7DCBC]",
    icon: Sprout,
  },
  veg: {
    classes: "border-[#6D5E3A] bg-[#2E291C] text-[#E6D5A9]",
    icon: Milk,
  },
  egg: {
    classes: "border-[#76542B] bg-[#302418] text-[#F1C994]",
    icon: Egg,
  },
  "non-veg": {
    classes: "border-[#75433E] bg-[#301E1D] text-[#F0B8B2]",
    icon: Fish,
  },
};

interface FocusGuidePanelProps {
  dietFilter: DietFilter;
  onInspectNutrient: (nutrient: NutrientEntry) => void;
}

export default function FocusGuidePanel({
  dietFilter,
  onInspectNutrient,
}: FocusGuidePanelProps) {
  const [activeConcernId, setActiveConcernId] = useState<string>("skin-glow");
  const [selectedByConcern, setSelectedByConcern] = useState<
    Record<string, string[]>
  >({});
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  const activeConcern: ConcernEntry = useMemo(
    () => CONCERNS.find((c) => c.id === activeConcernId) ?? CONCERNS[0],
    [activeConcernId]
  );

  const ActiveIcon = CONCERN_ICONS[activeConcern.icon];

  const matchingFoods = useMemo(
    () => getMatchingConcernFoods(activeConcern, dietFilter),
    [activeConcern, dietFilter]
  );

  const linkedNutrients = useMemo(
    () =>
      activeConcern.nutrientIds
        .map((id) => NUTRIENTS.find((n) => n.id === id))
        .filter((n): n is NutrientEntry => Boolean(n)),
    [activeConcern]
  );

  const visibleSelectedNames = useMemo(() => {
    const saved = selectedByConcern[activeConcern.id] ?? [];
    const allowed = new Set(matchingFoods.map((f) => f.name));
    return saved.filter((name) => allowed.has(name));
  }, [selectedByConcern, activeConcern.id, matchingFoods]);

  const toggleFood = (foodName: string) => {
    setCopied(false);
    setSelectedByConcern((prev) => {
      const current = prev[activeConcern.id] ?? [];
      const exists = current.includes(foodName);
      const next = exists
        ? current.filter((n) => n !== foodName)
        : [...current, foodName];
      return { ...prev, [activeConcern.id]: next };
    });
  };

  const handleSuggestQuickSet = () => {
    if (matchingFoods.length === 0) return;
    const count = Math.min(4, matchingFoods.length);
    const shuffled = [...matchingFoods].sort(() => Math.random() - 0.5);
    const pickedNames = shuffled.slice(0, count).map((f) => f.name);
    setCopied(false);
    setSelectedByConcern((prev) => ({
      ...prev,
      [activeConcern.id]: pickedNames,
    }));
  };

  const handleClearSelection = () => {
    setCopied(false);
    setSelectedByConcern((prev) => ({
      ...prev,
      [activeConcern.id]: [],
    }));
  };

  const handleCopyList = async () => {
    const itemsToCopy =
      visibleSelectedNames.length > 0
        ? matchingFoods.filter((f) => visibleSelectedNames.includes(f.name))
        : matchingFoods;

    const lines = [
      `The Nutrient Atlas — ${activeConcern.title} (${DIET_FILTER_LABELS[dietFilter]})`,
      activeConcern.subtitle,
      "",
      ...itemsToCopy.map((f) => `- ${f.name} (${f.serving}) — ${f.why}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failures silently
    }
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const renderChip = (concern: ConcernEntry) => {
    const Icon = CONCERN_ICONS[concern.icon];
    const isActive = concern.id === activeConcern.id;
    return (
      <button
        key={concern.id}
        type="button"
        onClick={() => {
          setActiveConcernId(concern.id);
          setCopied(false);
        }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs sm:text-[12.5px] font-semibold transition-all cursor-pointer"
        style={{
          backgroundColor: isActive
            ? concern.palette.accent
            : concern.palette.tint,
          borderColor: isActive ? concern.palette.accent : concern.palette.border,
          color: isActive ? "#17120E" : concern.palette.deep,
          boxShadow: isActive
            ? `0 6px 18px -8px ${concern.palette.accent}`
            : undefined,
        }}
      >
        <Icon className="w-3.5 h-3.5 shrink-0 stroke-[2]" />
        <span>{concern.shortLabel}</span>
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Selector Card */}
      <section
        aria-label="Choose a wellness focus or cycle phase"
        className="atlas-no-print rounded-2xl border border-[#44392E] bg-[#221C16] p-5 sm:p-6 space-y-5 shadow-md"
      >
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A15C]" />
            <h2 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#DFC48F]">
              Everyday Goals
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {GOAL_CONCERNS.map(renderChip)}
          </div>
        </div>

        <div className="pt-4 border-t border-[#3A3128]">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <CalendarDays className="w-3.5 h-3.5 text-[#CC8496]" />
            <h2 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#EBC0CB]">
              Menstrual Cycle Phases
            </h2>
            <span className="text-[11px] text-[#B3A48E]">
              (average ~28-day example)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CYCLE_CONCERNS.map(renderChip)}
          </div>
        </div>
      </section>

      {/* Active Concern Detail Sheet */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeConcern.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border overflow-hidden shadow-[0_22px_52px_-24px_rgba(0,0,0,0.85)] bg-[#221C16]"
          style={{ borderColor: activeConcern.palette.border }}
        >
          <div
            aria-hidden="true"
            className="h-1.5 w-full"
            style={{ backgroundColor: activeConcern.palette.accent }}
          />

          {/* Header */}
          <div
            className="p-6 sm:p-7 border-b flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5"
            style={{
              backgroundColor: activeConcern.palette.tint,
              borderColor: activeConcern.palette.border,
            }}
          >
            <div
              className="shrink-0 w-16 h-16 rounded-2xl border bg-[#17120E] flex items-center justify-center"
              style={{
                borderColor: activeConcern.palette.border,
                color: activeConcern.palette.accent,
              }}
            >
              <ActiveIcon className="w-7 h-7 stroke-[1.7]" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className="px-2.5 py-0.5 rounded-full border bg-[#17120E]/80 text-[10px] uppercase tracking-[0.14em] font-semibold"
                  style={{
                    borderColor: activeConcern.palette.border,
                    color: activeConcern.palette.deep,
                  }}
                >
                  {activeConcern.category === "cycle"
                    ? "Cycle Phase"
                    : "Focus Goal"}
                </span>
                <span className="text-xs text-[#D4C7B3]">
                  {DIET_FILTER_LABELS[dietFilter]} view
                </span>
              </div>

              <h3 className="atlas-serif text-3xl sm:text-[2.2rem] font-semibold leading-tight text-[#F4ECE0]">
                {activeConcern.title}
              </h3>
              <p className="text-sm text-[#D2C5B1] mt-0.5">
                {activeConcern.subtitle}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-7 space-y-6">
            {/* Key Linked Nutrients */}
            <div>
              <h4
                className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-2.5"
                style={{ color: activeConcern.palette.deep }}
              >
                Key Evidence-Backed Nutrients{" "}
                <span className="normal-case tracking-normal font-normal text-[#B3A48E]">
                  (click any to inspect)
                </span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {linkedNutrients.map((nutrient) => (
                  <button
                    key={nutrient.id}
                    type="button"
                    onClick={() => onInspectNutrient(nutrient)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border transition-transform hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: nutrient.palette.tint,
                      borderColor: nutrient.palette.border,
                      color: nutrient.palette.deep,
                    }}
                  >
                    <span className="atlas-serif text-base font-bold leading-none">
                      {nutrient.symbol}
                    </span>
                    <span className="text-xs font-medium">{nutrient.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Science Summary & Practical Habit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#44392E] bg-[#2B241C] p-4 flex items-start gap-3">
                <div
                  className="shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center border"
                  style={{
                    backgroundColor: activeConcern.palette.tint,
                    borderColor: activeConcern.palette.border,
                    color: activeConcern.palette.accent,
                  }}
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4
                    className="text-[11px] uppercase tracking-[0.16em] font-semibold mb-1"
                    style={{ color: activeConcern.palette.deep }}
                  >
                    What the science says
                  </h4>
                  <p className="text-[13px] text-[#E6DCCB] leading-relaxed">
                    {activeConcern.scienceSummary}
                  </p>
                </div>
              </div>

              <div
                className="rounded-xl border p-4 flex items-start gap-3"
                style={{
                  backgroundColor: activeConcern.palette.tint,
                  borderColor: activeConcern.palette.border,
                }}
              >
                <div
                  className="shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center bg-[#17120E]/80 border"
                  style={{
                    borderColor: activeConcern.palette.border,
                    color: activeConcern.palette.accent,
                  }}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4
                    className="text-[11px] uppercase tracking-[0.16em] font-semibold mb-1"
                    style={{ color: activeConcern.palette.deep }}
                  >
                    Practical pairing habit
                  </h4>
                  <p className="text-[13px] text-[#E6DCCB] leading-relaxed">
                    {activeConcern.practicalTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Foods Checklist */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
                <div>
                  <h4
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                    style={{ color: activeConcern.palette.deep }}
                  >
                    Foods to Eat &amp; Pick for Today
                  </h4>
                  <p className="text-xs text-[#C2B39C] mt-0.5">
                    Tap items to build your personal list (
                    {visibleSelectedNames.length} of {matchingFoods.length}{" "}
                    selected).
                  </p>
                </div>

                <div className="atlas-no-print flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSuggestQuickSet}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#17120E] transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: activeConcern.palette.accent }}
                  >
                    <Shuffle className="w-3 h-3 stroke-[2.2]" />
                    <span>Suggest 4</span>
                  </button>

                  {visibleSelectedNames.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearSelection}
                      className="px-3 py-1.5 rounded-full border border-[#4E4134] bg-[#2B241C] hover:border-[#C9A15C] text-xs text-[#D4C7B3] hover:text-[#F4ECE0] transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyList}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#4E4134] bg-[#2B241C] hover:border-[#C9A15C] text-xs font-medium text-[#F4ECE0] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#7EB385]" />
                        <span className="text-[#B7DCBC]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#C9A15C]" />
                        <span>
                          {visibleSelectedNames.length > 0
                            ? `Copy Selected (${visibleSelectedNames.length})`
                            : "Copy All"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {matchingFoods.map((food, idx) => {
                  const isChecked = visibleSelectedNames.includes(food.name);
                  const badge = getFoodOriginBadge(food.diets);
                  const originMeta = ORIGIN_BADGE_STYLES[badge.tier];
                  const OriginIcon = originMeta.icon;

                  return (
                    <motion.li
                      key={food.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: Math.min(idx * 0.025, 0.2),
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFood(food.name)}
                        aria-pressed={isChecked}
                        className="w-full h-full text-left rounded-xl border p-4 flex items-start gap-3 transition-all cursor-pointer hover:brightness-110"
                        style={{
                          backgroundColor: isChecked
                            ? activeConcern.palette.tint
                            : "#2B241C",
                          borderColor: isChecked
                            ? activeConcern.palette.accent
                            : "#44392E",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="shrink-0 mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors"
                          style={{
                            backgroundColor: isChecked
                              ? activeConcern.palette.accent
                              : "#17120E",
                            borderColor: isChecked
                              ? activeConcern.palette.accent
                              : "#5A4B3C",
                            color: "#17120E",
                          }}
                        >
                          {isChecked && (
                            <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                          )}
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium text-[#F4ECE0] leading-snug">
                              {food.name}
                            </span>
                            <span
                              className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${originMeta.classes}`}
                            >
                              <OriginIcon className="w-2.5 h-2.5 stroke-[2]" />
                              <span>{badge.label}</span>
                            </span>
                          </div>

                          <p
                            className="text-[11.5px] font-medium mt-0.5"
                            style={{ color: activeConcern.palette.deep }}
                          >
                            {food.serving}
                          </p>

                          <p className="text-xs text-[#CBBCA5] leading-relaxed mt-1">
                            {food.why}
                          </p>

                          <div className="flex flex-wrap gap-1 mt-2">
                            {food.nutrients.map((sym) => (
                              <span
                                key={sym}
                                className="px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-[0.04em] border bg-[#17120E]/75"
                                style={{
                                  borderColor: activeConcern.palette.border,
                                  color: activeConcern.palette.deep,
                                }}
                              >
                                {sym}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            {/* Honest Evidence Caveat */}
            <div className="rounded-xl border border-dashed border-[#4D4134] bg-[#1A1510] px-4 py-3 flex items-start gap-2.5 text-xs text-[#CBBCA5]">
              <Stethoscope className="w-4 h-4 text-[#C9A15C] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-[#F4ECE0]">
                  Evidence note:
                </strong>{" "}
                {activeConcern.evidenceNote}
              </p>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
