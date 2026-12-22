"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  Banana,
  Bean,
  Bone,
  BookOpen,
  Carrot,
  Check,
  ChevronLeft,
  ChevronRight,
  Citrus,
  Copy,
  Droplets,
  Egg,
  Fish,
  Flame,
  Leaf,
  Lightbulb,
  Maximize2,
  Milk,
  Minimize2,
  Moon,
  Nut,
  Printer,
  RefreshCw,
  Salad,
  Shell,
  Shuffle,
  Sparkles,
  Sprout,
  Sun,
  Utensils,
  Waves,
  Wheat,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  DIET_FILTERS,
  DIET_FILTER_LABELS,
  MINERALS,
  NUTRIENTS,
  STAPLE_CATEGORY_LABELS,
  VITAMINS,
  computeReducedDailyPlate,
  generateOptimizedDailyPlate,
  getFoodOriginBadge,
  getMatchingFoods,
  type DietFilter,
  type DietTag,
  type FoodIconKey,
  type FoodOption,
  type NutrientEntry,
  type ReducedPlateResult,
  type StapleCategory,
} from "@/data/nutrientAtlas";
import FocusGuidePanel from "./FocusGuidePanel";
import GardenParade from "./GardenParade";

type AtlasViewTab = "atlas" | "focus";
type DailyPlanMap = Record<string, FoodOption>;

const FOOD_ICONS: Record<FoodIconKey, LucideIcon> = {
  carrot: Carrot,
  wheat: Wheat,
  nut: Nut,
  bean: Bean,
  banana: Banana,
  leaf: Leaf,
  milk: Milk,
  citrus: Citrus,
  sun: Sun,
  sprout: Sprout,
  salad: Salad,
  bone: Bone,
  flame: Flame,
  moon: Moon,
  shell: Shell,
  droplets: Droplets,
  waves: Waves,
  egg: Egg,
};

const DIET_FILTER_ICONS: Record<DietFilter, LucideIcon> = {
  all: Utensils,
  veg: Milk,
  vegan: Sprout,
  egg: Egg,
  "non-veg": Fish,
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

const CATEGORY_ACCENTS: Record<StapleCategory, string> = {
  fruit: "#E69F52",
  vegetable: "#7EB385",
  "legume-grain": "#D9AC5B",
  "nut-seed": "#C69272",
  "dairy-fortified": "#7FA8C9",
  "egg-seafood-meat": "#D97C70",
  essential: "#B896BF",
};

function getTileColorVars(nutrient: NutrientEntry): React.CSSProperties {
  return {
    "--tile-accent": nutrient.palette.accent,
    "--tile-tint": nutrient.palette.tint,
    "--tile-border": nutrient.palette.border,
    "--tile-deep": nutrient.palette.deep,
  } as React.CSSProperties;
}

function shortFoodLabel(name: string): string {
  return name.split(" (")[0];
}

function NutrientTile({
  nutrient,
  index,
  dietFilter,
  pickedFood,
  isPulsing,
  onSelect,
}: {
  nutrient: NutrientEntry;
  index: number;
  dietFilter: DietFilter;
  pickedFood?: FoodOption;
  isPulsing: boolean;
  onSelect: (nutrient: NutrientEntry) => void;
}) {
  const matchingFoods = getMatchingFoods(nutrient, dietFilter);
  const printFoods = matchingFoods.slice(0, 3);
  const FoodIcon = FOOD_ICONS[nutrient.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.03, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(nutrient)}
        style={getTileColorVars(nutrient)}
        aria-label={`Inspect ${nutrient.name} (${nutrient.symbol}) — ${nutrient.benefitTag}${
          pickedFood ? `. Picked for today: ${pickedFood.name}` : ""
        }`}
        className={`atlas-tile group relative w-full h-full rounded-xl overflow-hidden p-4 sm:p-5 pt-5 text-left flex flex-col justify-between min-h-[168px] cursor-pointer ${
          isPulsing ? "atlas-tile-highlighted" : ""
        } ${pickedFood ? "atlas-tile-picked" : ""}`}
      >
        <span
          aria-hidden="true"
          className="atlas-tile-stripe absolute top-0 left-0 right-0 h-[3px]"
        />

        <div className="flex items-start justify-between gap-2 w-full">
          <span
            className="text-[11px] tracking-[0.14em] font-semibold tabular-nums"
            style={{ color: nutrient.palette.deep }}
          >
            {nutrient.number}
          </span>

          <span
            aria-hidden="true"
            className="atlas-tile-icon w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          >
            <FoodIcon className="w-4 h-4 stroke-[1.8]" />
          </span>
        </div>

        <div className="my-2 flex items-baseline justify-between gap-2">
          <span className="atlas-tile-symbol atlas-serif text-[3.1rem] sm:text-[3.4rem] leading-none font-semibold tracking-tight">
            {nutrient.symbol}
          </span>

          <span
            className="atlas-no-print text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-[#15110E]/70 transition-colors"
            style={{
              borderColor: nutrient.palette.border,
              color: nutrient.palette.deep,
            }}
          >
            {matchingFoods.length}
          </span>
        </div>

        <div className="mt-auto">
          <div className="atlas-serif text-[1.18rem] font-semibold leading-snug text-[#F4ECE0]">
            {nutrient.name}
          </div>
          <div className="text-[12px] text-[#CBBCA5] leading-snug mt-0.5">
            {nutrient.benefitTag}
          </div>

          {pickedFood && (
            <div
              className="mt-2.5 inline-flex items-center gap-1 max-w-full px-2 py-0.5 rounded-full border bg-[#14100C]/80 text-[10.5px] font-medium truncate"
              style={{
                borderColor: nutrient.palette.accent,
                color: nutrient.palette.deep,
              }}
              title={`${pickedFood.name} — ${pickedFood.serving}`}
            >
              <Check className="w-2.5 h-2.5 shrink-0 stroke-[2.5]" />
              <span className="truncate">{shortFoodLabel(pickedFood.name)}</span>
            </div>
          )}
        </div>

        <div className="atlas-print-only atlas-print-foods">
          {pickedFood
            ? `Today: ${shortFoodLabel(pickedFood.name)}`
            : printFoods.map((f) => shortFoodLabel(f.name)).join(" · ")}
        </div>
      </button>
    </motion.div>
  );
}

export default function NutrientAtlasClient() {
  const [activeView, setActiveView] = useState<AtlasViewTab>("atlas");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAllInModal, setShowAllInModal] = useState<boolean>(false);
  const [smartPlate, setSmartPlate] = useState<ReducedPlateResult | null>(null);
  const [dailyPlan, setDailyPlan] = useState<DailyPlanMap | null>(null);
  const [isReducedMode, setIsReducedMode] = useState<boolean>(false);
  const [planRevision, setPlanRevision] = useState<number>(0);
  const [isPulsingAll, setIsPulsingAll] = useState<boolean>(false);
  const [spinAngle, setSpinAngle] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const planSectionRef = useRef<HTMLElement | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  // Remember the last 2 spins so repeated clicks always rotate fresh foods
  const recentSpinHistoryRef = useRef<string[][]>([]);

  const selectedIndex = useMemo(
    () => (selectedId ? NUTRIENTS.findIndex((n) => n.id === selectedId) : -1),
    [selectedId]
  );

  const selectedNutrient = selectedIndex >= 0 ? NUTRIENTS[selectedIndex] : null;
  const SelectedIcon = selectedNutrient
    ? FOOD_ICONS[selectedNutrient.icon]
    : null;

  const reducedPlate = useMemo(
    () => (isReducedMode ? computeReducedDailyPlate(dietFilter) : null),
    [isReducedMode, dietFilter]
  );

  const activePlate: ReducedPlateResult | null = isReducedMode
    ? reducedPlate
    : smartPlate;

  const activePlanMap: DailyPlanMap | null = useMemo(() => {
    if (!dailyPlan) return null;
    if (isReducedMode && reducedPlate) return reducedPlate.planByNutrient;
    return dailyPlan;
  }, [dailyPlan, isReducedMode, reducedPlate]);

  const uniqueFoodsSummary = useMemo(() => {
    if (!activePlanMap) return [];
    const grouped = new Map<
      string,
      { food: FoodOption; symbols: string[]; accent: string }
    >();

    for (const nutrient of NUTRIENTS) {
      const picked = activePlanMap[nutrient.id];
      if (!picked) continue;
      const existing = grouped.get(picked.name);
      if (existing) {
        existing.symbols.push(nutrient.symbol);
      } else {
        grouped.set(picked.name, {
          food: picked,
          symbols: [nutrient.symbol],
          accent: nutrient.palette.accent,
        });
      }
    }

    return Array.from(grouped.values()).sort(
      (a, b) => b.symbols.length - a.symbols.length
    );
  }, [activePlanMap]);

  const minPossibleCount = useMemo(
    () => computeReducedDailyPlate(dietFilter).staples.length,
    [dietFilter]
  );

  const fullSpinUniqueCount = smartPlate ? smartPlate.staples.length : 0;

  const triggerGridPulse = useCallback(() => {
    setIsPulsingAll(false);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }

    window.requestAnimationFrame(() => {
      setIsPulsingAll(true);
    });

    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsingAll(false);
    }, 2700);
  }, []);

  const handlePickForMe = useCallback(() => {
    setIsReducedMode(false);
    const recentIds = recentSpinHistoryRef.current.flat();
    const next = generateOptimizedDailyPlate(dietFilter, recentIds);
    recentSpinHistoryRef.current = [
      next.staples.map((s) => s.id),
      ...recentSpinHistoryRef.current,
    ].slice(0, 2);

    setSmartPlate(next);
    setDailyPlan(next.planByNutrient);
    setPlanRevision((n) => n + 1);
    setSpinAngle((deg) => deg + 180);
    setCopied(false);
    triggerGridPulse();

    window.setTimeout(() => {
      planSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 60);
  }, [dietFilter, triggerGridPulse]);

  const handleToggleReducedMode = useCallback(() => {
    setIsReducedMode((prev) => !prev);
    setPlanRevision((n) => n + 1);
    setCopied(false);
    triggerGridPulse();
  }, [triggerGridPulse]);

  const handleRerollSingle = useCallback(
    (nutrient: NutrientEntry) => {
      const valid = getMatchingFoods(nutrient, dietFilter);
      if (valid.length === 0) return;

      setDailyPlan((prev) => {
        if (!prev) return prev;
        const current = prev[nutrient.id]?.name;
        const usedElsewhere = new Set(
          Object.entries(prev)
            .filter(([id]) => id !== nutrient.id)
            .map(([, food]) => food.name)
        );
        const freshDifferent = valid.filter(
          (f) => f.name !== current && !usedElsewhere.has(f.name)
        );
        const different = valid.filter((f) => f.name !== current);
        const pool =
          freshDifferent.length > 0
            ? freshDifferent
            : different.length > 0
              ? different
              : valid;
        const nextFood = pool[Math.floor(Math.random() * pool.length)];
        return { ...prev, [nutrient.id]: nextFood };
      });
      setCopied(false);
    },
    [dietFilter]
  );

  const handleDietChange = (nextDiet: DietFilter) => {
    setDietFilter(nextDiet);
    setShowAllInModal(false);
    setCopied(false);

    if (dailyPlan) {
      const nextOptimized = generateOptimizedDailyPlate(nextDiet);
      setSmartPlate(nextOptimized);
      setDailyPlan(nextOptimized.planByNutrient);
      setPlanRevision((n) => n + 1);
    }
  };

  const handleCopyDailyPlan = async () => {
    if (!activePlanMap) return;

    const lines: string[] =
      isReducedMode && reducedPlate
        ? [
            `The Nutrient Atlas — Minimal Non-Negotiable Plate (${DIET_FILTER_LABELS[dietFilter]})`,
            `${reducedPlate.staples.length} essential foods covering ${reducedPlate.coveredCount}/${NUTRIENTS.length} nutrients`,
            "",
            ...reducedPlate.staples.map((staple) => {
              const syms = staple.covers
                .map((id) => NUTRIENTS.find((n) => n.id === id)?.symbol)
                .filter(Boolean)
                .join(", ");
              return `- ${staple.name} (${staple.serving}) — Covers: ${syms}`;
            }),
          ]
        : [
            `The Nutrient Atlas — Today's Daily Plate (${DIET_FILTER_LABELS[dietFilter]})`,
            "",
            ...uniqueFoodsSummary.map(
              (item) =>
                `- ${item.food.name} (${item.food.serving}) — Covers: ${item.symbols.join(", ")}`
            ),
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

  const handleOpenModal = (nutrient: NutrientEntry) => {
    setShowAllInModal(false);
    setSelectedId(nutrient.id);
  };

  const handleCloseModal = useCallback(() => {
    setSelectedId(null);
    setShowAllInModal(false);
  }, []);

  const handleStepNutrient = useCallback(
    (delta: number) => {
      if (selectedIndex < 0) return;
      const nextIndex =
        (selectedIndex + delta + NUTRIENTS.length) % NUTRIENTS.length;
      setShowAllInModal(false);
      setSelectedId(NUTRIENTS[nextIndex].id);
    },
    [selectedIndex]
  );

  useEffect(() => {
    if (!selectedNutrient) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      } else if (e.key === "ArrowRight") {
        handleStepNutrient(1);
      } else if (e.key === "ArrowLeft") {
        handleStepNutrient(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNutrient, handleCloseModal, handleStepNutrient]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const modalFoods = selectedNutrient
    ? showAllInModal
      ? selectedNutrient.foods
      : getMatchingFoods(selectedNutrient, dietFilter)
    : [];

  const renderPlanRow = (nutrient: NutrientEntry, rowIdx: number) => {
    const picked = activePlanMap?.[nutrient.id];
    if (!picked) return null;
    const RowIcon = FOOD_ICONS[nutrient.icon];

    return (
      <motion.li
        key={`${nutrient.id}-${picked.name}`}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: Math.min(rowIdx * 0.018, 0.2) }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl border bg-[#26201A] hover:bg-[#2F271F] transition-colors group"
        style={{ borderColor: nutrient.palette.border }}
      >
        <button
          type="button"
          onClick={() => handleOpenModal(nutrient)}
          className="shrink-0 w-10 h-10 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-transform group-hover:scale-105"
          style={{
            backgroundColor: nutrient.palette.tint,
            borderColor: nutrient.palette.border,
            color: nutrient.palette.deep,
          }}
          title={`Open ${nutrient.name} guide`}
        >
          <span className="atlas-serif text-[1.15rem] font-bold leading-none">
            {nutrient.symbol}
          </span>
          <RowIcon className="w-2.5 h-2.5 mt-0.5 opacity-90" />
        </button>

        <button
          type="button"
          onClick={() => handleOpenModal(nutrient)}
          className="flex-1 min-w-0 text-left cursor-pointer"
        >
          <div className="text-[13px] font-medium text-[#F4ECE0] leading-snug truncate">
            {picked.name}
          </div>
          <p className="text-[11px] text-[#BFB09A] leading-snug truncate">
            {nutrient.name} &middot; {picked.serving}
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleRerollSingle(nutrient)}
          className="atlas-no-print shrink-0 p-1.5 rounded-full text-[#B3A48E] hover:text-[#F4ECE0] hover:bg-[#3A3026] transition-colors cursor-pointer"
          aria-label={`Swap food for ${nutrient.name}`}
          title={`Swap ${nutrient.name} food`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </motion.li>
    );
  };

  return (
    <div className="atlas-container max-w-6xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
      {/* Subtle Top Utility Strip */}
      <div className="atlas-no-print flex items-center justify-between gap-4 mb-8 sm:mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#CBBCA5] hover:text-[#F4ECE0] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#C9A15C]" />
          <span>Hari&apos;s Lab</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#4E4134] bg-[#241E18] text-xs text-[#E4D9C7] hover:border-[#C9A15C] hover:text-[#F4ECE0] hover:bg-[#2E261E] transition-all cursor-pointer"
          title="Print or save The Nutrient Atlas as PDF"
        >
          <Printer className="w-3.5 h-3.5 text-[#C9A15C]" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Header with subtle floating botanical food illustrations */}
      <header className="atlas-header relative text-center max-w-3xl mx-auto mb-10 sm:mb-12 py-2">
        <div
          aria-hidden="true"
          className="atlas-no-print hidden md:block pointer-events-none select-none"
        >
          <span
            className="atlas-float-a absolute -left-2 top-3 w-11 h-11 rounded-full flex items-center justify-center border border-[#633C2B] bg-[#2D1F19] text-[#E0865E]"
            style={{ animationDelay: "0s" }}
          >
            <Carrot className="w-5 h-5 stroke-[1.7]" />
          </span>
          <span
            className="atlas-float-b absolute left-10 bottom-1 w-9 h-9 rounded-full flex items-center justify-center border border-[#3C5A41] bg-[#1B261D] text-[#7EB385]"
            style={{ animationDelay: "0.8s" }}
          >
            <Leaf className="w-4 h-4 stroke-[1.7]" />
          </span>
          <span
            className="atlas-float-b absolute -right-1 top-2 w-11 h-11 rounded-full flex items-center justify-center border border-[#654626] bg-[#2D2116] text-[#E69F52]"
            style={{ animationDelay: "0.4s" }}
          >
            <Citrus className="w-5 h-5 stroke-[1.7]" />
          </span>
          <span
            className="atlas-float-a absolute right-12 bottom-2 w-9 h-9 rounded-full flex items-center justify-center border border-[#5E4B28] bg-[#2A2317] text-[#D9AC5B]"
            style={{ animationDelay: "1.1s" }}
          >
            <Wheat className="w-4 h-4 stroke-[1.7]" />
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#DFC48F] font-medium mb-3 px-3.5 py-1 rounded-full border border-[#5E4B28] bg-[#282118]">
            <Sprout className="w-3.5 h-3.5 text-[#88BA8E]" />
            <span>Hari&apos;s Lab &middot; Apothecary Field Guide</span>
          </p>

          <h1 className="atlas-serif text-5xl sm:text-6xl md:text-[4.35rem] font-medium tracking-tight leading-[1.02] text-[#F4ECE0]">
            The Nutrient Atlas
          </h1>

          {/* Earthy color swatch divider */}
          <div
            className="flex items-center justify-center gap-2.5 my-5"
            aria-hidden="true"
          >
            <span className="w-12 h-[1px] bg-[#4A3F33]" />
            <span className="w-2 h-2 rounded-full bg-[#E0865E]" />
            <span className="w-2 h-2 rounded-full bg-[#DFBA52]" />
            <span className="w-2 h-2 rounded-full bg-[#7EB385]" />
            <span className="w-2 h-2 rounded-full bg-[#7FA8C9]" />
            <span className="w-12 h-[1px] bg-[#4A3F33]" />
          </div>

          <p className="text-sm sm:text-[15px] text-[#D2C5B1] leading-relaxed max-w-xl mx-auto">
            A compact field guide to essential vitamins, minerals, and everyday
            foods.
          </p>

          {/* Compact earthy food strip on mobile */}
          <div
            aria-hidden="true"
            className="atlas-no-print flex md:hidden items-center justify-center gap-3 mt-4"
          >
            <Carrot className="w-4 h-4 text-[#E0865E] atlas-sway" />
            <Leaf
              className="w-4 h-4 text-[#7EB385] atlas-sway"
              style={{ animationDelay: "0.4s" }}
            />
            <Citrus
              className="w-4 h-4 text-[#E69F52] atlas-sway"
              style={{ animationDelay: "0.8s" }}
            />
            <Apple
              className="w-4 h-4 text-[#D97C70] atlas-sway"
              style={{ animationDelay: "1.2s" }}
            />
            <Wheat
              className="w-4 h-4 text-[#D9AC5B] atlas-sway"
              style={{ animationDelay: "1.6s" }}
            />
          </div>

          <p className="atlas-print-only mt-2 text-[11px] uppercase tracking-[0.14em] text-[#5C5349]">
            Diet View: {DIET_FILTER_LABELS[dietFilter]} &middot;{" "}
            {VITAMINS.length} Vitamins &amp; {MINERALS.length} Minerals
          </p>
        </motion.div>
      </header>

      {/* Cute Animated Botanical Garden Buddies */}
      <GardenParade />

      {/* Primary View Tabs: Periodic Atlas vs Focus & Cycle Guide */}
      <nav
        aria-label="Nutrient Atlas views"
        className="atlas-no-print flex items-center justify-center mb-7"
      >
        <div
          role="tablist"
          className="inline-flex items-center gap-1 p-1 rounded-full border border-[#44392E] bg-[#221C16] shadow-md"
        >
          {[
            {
              id: "atlas" as const,
              label: "Atlas & Daily Plate",
              icon: BookOpen,
            },
            {
              id: "focus" as const,
              label: "Focus & Cycle Guide",
              icon: Sparkles,
            },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveView(tab.id)}
                className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
                style={{
                  color: isActive ? "#1A1510" : "#D4C7B3",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="atlas-primary-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C9A15C]"
                  />
                )}
                <TabIcon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Control Bar: Earthy Diet Filter Toggles + Daily Plate Picker */}
      <section
        aria-label="Filter and daily menu controls"
        className="atlas-no-print flex flex-col lg:flex-row items-center justify-between gap-4 pb-6 mb-8 border-b border-[#3D3329]"
      >
        <div
          role="radiogroup"
          aria-label="Filter foods by diet type"
          className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border border-[#44392E] bg-[#221C16]"
        >
          {DIET_FILTERS.map((filter) => {
            const isActive = dietFilter === filter.id;
            const FilterIcon = DIET_FILTER_ICONS[filter.id];
            return (
              <button
                key={filter.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => handleDietChange(filter.id)}
                title={filter.description}
                className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-[0.01em] transition-colors cursor-pointer"
                style={{
                  color: isActive ? filter.activeText : "#D4C7B3",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-diet-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full shadow-xs"
                    style={{ backgroundColor: filter.activeBg }}
                  />
                )}
                <FilterIcon className="relative z-10 w-3.5 h-3.5 stroke-[2]" />
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {activeView === "atlas" ? (
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePickForMe}
            title="Build a compact realistic menu covering every vitamin and mineral"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A15C] hover:bg-[#DBB572] text-[#1A1510] text-xs sm:text-[13px] font-semibold tracking-[0.03em] shadow-[0_8px_24px_-8px_rgba(201,161,92,0.5)] transition-colors cursor-pointer"
          >
            <motion.span
              animate={{ rotate: spinAngle }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex"
            >
              <Shuffle className="w-3.5 h-3.5 stroke-[2.2]" />
            </motion.span>
            <span>{dailyPlan ? "Re-spin Full Day" : "Pick For Me"}</span>
          </motion.button>
        ) : (
          <span className="text-xs text-[#C2B39C] tracking-[0.02em]">
            Showing science-backed foods for{" "}
            <strong className="font-semibold text-[#F4ECE0]">
              {DIET_FILTER_LABELS[dietFilter]}
            </strong>
          </span>
        )}
      </section>

      {activeView === "focus" ? (
        <main>
          <FocusGuidePanel
            dietFilter={dietFilter}
            onInspectNutrient={handleOpenModal}
          />
        </main>
      ) : (
        <>
          {/* Today's Complete Daily Plate Card */}
          <AnimatePresence mode="wait">
            {dailyPlan && (
              <motion.section
                ref={planSectionRef}
                key={`daily-plan-${planRevision}`}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
                className="atlas-daily-plan mb-10 rounded-2xl overflow-hidden border border-[#5A4B38] bg-[#221C16] shadow-[0_20px_48px_-22px_rgba(0,0,0,0.8)] relative"
              >
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #E0865E 0%, #DFBA52 28%, #7EB385 58%, #6EBAB0 82%, #7FA8C9 100%)",
                  }}
                />

                <div className="p-5 sm:p-6">
                  {/* Plan Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-[#3F352B]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#DFC48F]">
                          <Utensils className="w-3 h-3 text-[#C9A15C]" />
                          <span>
                            {isReducedMode
                              ? "Minimal Non-Negotiable Plate"
                              : "Today's Daily Plate"}{" "}
                            &middot; {DIET_FILTER_LABELS[dietFilter]}
                          </span>
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full border border-[#446B4C] bg-[#1E2E21] text-[10px] font-semibold text-[#B7DCBC]">
                          {isReducedMode && reducedPlate
                            ? fullSpinUniqueCount > reducedPlate.staples.length
                              ? `Reduced ${fullSpinUniqueCount} → ${reducedPlate.staples.length} essentials`
                              : `Minimum ${reducedPlate.staples.length} essentials`
                            : `Only ${uniqueFoodsSummary.length} foods · ${NUTRIENTS.length}/${NUTRIENTS.length} nutrients`}
                        </span>
                      </div>

                      <h2 className="atlas-serif text-2xl sm:text-[1.95rem] font-semibold text-[#F4ECE0] leading-tight">
                        {isReducedMode && reducedPlate
                          ? `Just ${reducedPlate.staples.length} non-negotiable foods for the day`
                          : `Your optimized ${uniqueFoodsSummary.length}-food day`}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#CBBCA5] mt-0.5">
                        {isReducedMode
                          ? `The fewest practical everyday foods covering all ${NUTRIENTS.length} essential vitamins and minerals — every tile below updates to match.`
                          : `Smart multi-nutrient overlap picks just ${uniqueFoodsSummary.length} everyday foods covering all ${NUTRIENTS.length} nutrients — not 18 separate meals.`}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="atlas-no-print flex flex-wrap items-center gap-2 shrink-0">
                      {(isReducedMode ||
                        fullSpinUniqueCount > minPossibleCount) && (
                        <button
                          type="button"
                          onClick={handleToggleReducedMode}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                            isReducedMode
                              ? "border-[#5E4E3B] bg-[#2D251D] text-[#F4ECE0] hover:border-[#C9A15C]"
                              : "border-[#6FA883] bg-[#6FA883] text-[#101A13] hover:bg-[#82BA95]"
                          }`}
                        >
                          {isReducedMode ? (
                            <>
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>Expand Variety</span>
                            </>
                          ) : (
                            <>
                              <Minimize2 className="w-3.5 h-3.5" />
                              <span>Reduce to {minPossibleCount}</span>
                            </>
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyDailyPlan}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#4E4134] bg-[#2B241C] hover:border-[#C9A15C] text-xs font-medium text-[#F4ECE0] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#88BA8E]" />
                            <span className="text-[#B7DCBC]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#C9A15C]" />
                            <span>Copy List</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handlePickForMe}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9A15C] hover:bg-[#DBB572] text-[#1A1510] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 stroke-[2.2]" />
                        <span>Spin Again</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setDailyPlan(null);
                          setSmartPlate(null);
                          setIsReducedMode(false);
                          setIsPulsingAll(false);
                        }}
                        aria-label="Clear daily plate plan"
                        title="Clear plan"
                        className="p-2 rounded-full border border-[#4E4134] bg-[#2B241C] text-[#CBBCA5] hover:text-[#F4ECE0] hover:border-[#C9A15C] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {isReducedMode && reducedPlate ? (
                    <div className="space-y-5">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {reducedPlate.staples.map((staple, idx) => {
                          const badge = getFoodOriginBadge(staple.diets);
                          const originMeta = ORIGIN_BADGE_STYLES[badge.tier];
                          const OriginIcon = originMeta.icon;
                          const coveredNutrients = staple.covers
                            .map((id) => NUTRIENTS.find((n) => n.id === id))
                            .filter((n): n is NutrientEntry => Boolean(n));

                          return (
                            <motion.li
                              key={staple.id}
                              initial={{ opacity: 0, y: 10, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{
                                duration: 0.28,
                                delay: idx * 0.055,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="rounded-xl border border-[#3E5843] bg-[#1C231D] p-4 sm:p-5 flex flex-col justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2 mb-1.5">
                                  <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-[#6FA883] text-[#101A13] text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                                      {idx + 1}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#9FD0A6]">
                                      {staple.note ?? "Essential"}
                                    </span>
                                  </div>

                                  <span
                                    className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${originMeta.classes}`}
                                  >
                                    <OriginIcon className="w-2.5 h-2.5 stroke-[2]" />
                                    <span>{badge.label}</span>
                                  </span>
                                </div>

                                <h3 className="atlas-serif text-xl sm:text-[1.45rem] font-semibold text-[#F4ECE0] leading-snug">
                                  {staple.name}
                                </h3>
                                <p className="text-xs font-medium text-[#DFC48F] mt-0.5">
                                  {staple.serving}
                                </p>
                                <p className="text-xs text-[#CBBCA5] leading-relaxed mt-2">
                                  {staple.role}
                                </p>
                              </div>

                              <div className="pt-3 border-t border-[#324636]">
                                <div className="text-[10px] uppercase tracking-[0.14em] text-[#A8BAA9] mb-1.5">
                                  Covers {coveredNutrients.length} nutrients
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {coveredNutrients.map((n) => (
                                    <button
                                      key={n.id}
                                      type="button"
                                      onClick={() => handleOpenModal(n)}
                                      className="px-2 py-0.5 rounded-md border text-[11px] font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                                      style={{
                                        backgroundColor: n.palette.tint,
                                        borderColor: n.palette.border,
                                        color: n.palette.deep,
                                      }}
                                      title={`Inspect ${n.name}`}
                                    >
                                      {n.symbol}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.li>
                          );
                        })}
                      </ul>

                      <p className="text-xs text-[#CBBCA5] flex items-center gap-2 pt-1">
                        <Check className="w-3.5 h-3.5 text-[#7EB385] shrink-0" />
                        <span>
                          <strong className="text-[#F4ECE0]">
                            {reducedPlate.coveredCount}/{NUTRIENTS.length}{" "}
                            nutrients covered
                          </strong>{" "}
                          with just {reducedPlate.staples.length} everyday
                          foods. Pair dal/greens with amla or lemon so iron
                          absorbs well.
                        </span>
                      </p>
                    </div>
                  ) : (
                    <>
                      {activePlate && (
                        <div className="mb-6">
                          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                            {activePlate.staples.map((staple, idx) => {
                              const badge = getFoodOriginBadge(staple.diets);
                              const originMeta = ORIGIN_BADGE_STYLES[badge.tier];
                              const OriginIcon = originMeta.icon;
                              const coveredNutrients = staple.covers
                                .map((id) =>
                                  NUTRIENTS.find((n) => n.id === id)
                                )
                                .filter((n): n is NutrientEntry => Boolean(n));

                              return (
                                <motion.li
                                  key={staple.id}
                                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  transition={{
                                    duration: 0.25,
                                    delay: idx * 0.045,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="rounded-xl border border-[#4A3E31] bg-[#2B241D] p-4 flex flex-col justify-between gap-3"
                                >
                                  <div>
                                    <div className="flex items-start justify-between gap-2 mb-1.5">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className="w-5.5 h-5.5 rounded-full text-[#1A1510] text-[10.5px] font-bold flex items-center justify-center shrink-0 tabular-nums"
                                          style={{
                                            backgroundColor:
                                              CATEGORY_ACCENTS[staple.category],
                                          }}
                                        >
                                          {idx + 1}
                                        </span>
                                        <span
                                          className="text-[10px] uppercase tracking-[0.12em] font-semibold"
                                          style={{
                                            color:
                                              CATEGORY_ACCENTS[staple.category],
                                          }}
                                        >
                                          {
                                            STAPLE_CATEGORY_LABELS[
                                              staple.category
                                            ]
                                          }
                                        </span>
                                      </div>
                                      <span
                                        className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${originMeta.classes}`}
                                      >
                                        <OriginIcon className="w-2.5 h-2.5 stroke-[2]" />
                                        <span>{badge.label}</span>
                                      </span>
                                    </div>

                                    <h3 className="atlas-serif text-[1.32rem] font-semibold text-[#F4ECE0] leading-snug">
                                      {staple.name}
                                    </h3>
                                    <p className="text-[11.5px] font-medium text-[#DFC48F] mt-0.5">
                                      {staple.serving}
                                    </p>
                                  </div>

                                  <div className="pt-2.5 border-t border-[#40352A]">
                                    <div className="text-[10px] uppercase tracking-[0.12em] text-[#B3A48E] mb-1.5">
                                      Covers {coveredNutrients.length} nutrients
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                      {coveredNutrients.map((n) => (
                                        <button
                                          key={n.id}
                                          type="button"
                                          onClick={() => handleOpenModal(n)}
                                          className="px-1.5 py-0.5 rounded border text-[10.5px] font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                                          style={{
                                            backgroundColor: n.palette.tint,
                                            borderColor: n.palette.border,
                                            color: n.palette.deep,
                                          }}
                                          title={`Inspect ${n.name}`}
                                        >
                                          {n.symbol}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </motion.li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      <details className="group/details rounded-xl border border-[#44392E] bg-[#1C1712] px-4 py-3">
                        <summary className="cursor-pointer text-xs font-medium text-[#D4C7B3] hover:text-[#F4ECE0] list-none flex items-center justify-between gap-2 select-none">
                          <span>
                            See nutrient-by-nutrient mapping ({NUTRIENTS.length}{" "}
                            nutrients &middot; swap individual rows)
                          </span>
                          <ChevronRight className="w-4 h-4 text-[#C9A15C] transition-transform group-open/details:rotate-90" />
                        </summary>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4 pt-4 border-t border-[#382F26]">
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="w-6 h-6 rounded-full border border-[#654626] bg-[#2D2116] text-[#E69F52] flex items-center justify-center">
                                <Citrus className="w-3.5 h-3.5" />
                              </span>
                              <h3 className="atlas-serif text-xl font-semibold text-[#F4ECE0]">
                                Essential Vitamins
                              </h3>
                              <span className="text-[10px] uppercase tracking-[0.14em] text-[#B3A48E] ml-auto tabular-nums">
                                {VITAMINS.length} items
                              </span>
                            </div>
                            <ul className="space-y-2">
                              {VITAMINS.map((nutrient, idx) =>
                                renderPlanRow(nutrient, idx)
                              )}
                            </ul>
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="w-6 h-6 rounded-full border border-[#355953] bg-[#192624] text-[#6EBAB0] flex items-center justify-center">
                                <Shell className="w-3.5 h-3.5" />
                              </span>
                              <h3 className="atlas-serif text-xl font-semibold text-[#F4ECE0]">
                                Essential Minerals
                              </h3>
                              <span className="text-[10px] uppercase tracking-[0.14em] text-[#B3A48E] ml-auto tabular-nums">
                                {MINERALS.length} items
                              </span>
                            </div>
                            <ul className="space-y-2">
                              {MINERALS.map((nutrient, idx) =>
                                renderPlanRow(nutrient, idx)
                              )}
                            </ul>
                          </div>
                        </div>
                      </details>
                    </>
                  )}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Main Periodic-Table Style Grid */}
          <main className="space-y-12 sm:space-y-14">
            <section
              className="atlas-section"
              aria-labelledby="vitamins-heading"
            >
              <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-[#3F352B]">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full border border-[#654626] bg-[#2D2116] text-[#E69F52] flex items-center justify-center shrink-0"
                  >
                    <Citrus className="w-4 h-4 stroke-[1.8]" />
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="atlas-serif italic text-lg text-[#E69F52]">
                      I.
                    </span>
                    <h2
                      id="vitamins-heading"
                      className="atlas-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#F4ECE0]"
                    >
                      Essential Vitamins
                    </h2>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#B3A48E] tabular-nums">
                  {VITAMINS.length} entries &middot; 01–{VITAMINS.length}
                </span>
              </div>

              <div className="atlas-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
                {VITAMINS.map((nutrient, index) => (
                  <NutrientTile
                    key={nutrient.id}
                    nutrient={nutrient}
                    index={index}
                    dietFilter={dietFilter}
                    pickedFood={activePlanMap?.[nutrient.id]}
                    isPulsing={isPulsingAll}
                    onSelect={handleOpenModal}
                  />
                ))}
              </div>
            </section>

            <section
              className="atlas-section"
              aria-labelledby="minerals-heading"
            >
              <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-[#3F352B]">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full border border-[#355953] bg-[#192624] text-[#6EBAB0] flex items-center justify-center shrink-0"
                  >
                    <Shell className="w-4 h-4 stroke-[1.8]" />
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="atlas-serif italic text-lg text-[#6EBAB0]">
                      II.
                    </span>
                    <h2
                      id="minerals-heading"
                      className="atlas-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#F4ECE0]"
                    >
                      Essential Minerals
                    </h2>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#B3A48E] tabular-nums">
                  {MINERALS.length} entries &middot; {VITAMINS.length + 1}–
                  {NUTRIENTS.length}
                </span>
              </div>

              <div className="atlas-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
                {MINERALS.map((nutrient, index) => (
                  <NutrientTile
                    key={nutrient.id}
                    nutrient={nutrient}
                    index={index + VITAMINS.length}
                    dietFilter={dietFilter}
                    pickedFood={activePlanMap?.[nutrient.id]}
                    isPulsing={isPulsingAll}
                    onSelect={handleOpenModal}
                  />
                ))}
              </div>
            </section>
          </main>
        </>
      )}

      {/* Quiet Archival Footer */}
      <footer className="mt-14 pt-6 border-t border-[#3F352B] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#B3A48E] text-center sm:text-left">
        <p className="atlas-serif italic text-[14px] text-[#D4C7B3] flex items-center gap-2">
          <Sprout className="w-3.5 h-3.5 text-[#7EB385] shrink-0" />
          <span>
            &ldquo;Let food be tidy on the shelf, varied on the plate, and
            gentle in the making.&rdquo;
          </span>
        </p>
        <p>
          General everyday reference &middot; Consult a clinician for personal
          deficiencies.
        </p>
      </footer>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedNutrient && SelectedIcon && (
          <motion.div
            key="nutrient-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseModal}
            className="atlas-no-print fixed inset-0 z-50 bg-black/70 backdrop-blur-[4px] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-nutrient-title"
          >
            <motion.div
              key={selectedNutrient.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[88vh] flex flex-col rounded-2xl border bg-[#211B16] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] overflow-hidden"
              style={{ borderColor: selectedNutrient.palette.border }}
            >
              <div
                aria-hidden="true"
                className="h-1.5 w-full shrink-0"
                style={{ backgroundColor: selectedNutrient.palette.accent }}
              />

              {/* Modal Header */}
              <div
                className="p-6 sm:p-7 pb-5 border-b flex items-start gap-4 sm:gap-5 relative"
                style={{
                  backgroundColor: selectedNutrient.palette.tint,
                  borderColor: selectedNutrient.palette.border,
                }}
              >
                <div
                  className="relative shrink-0 w-18 h-18 sm:w-20 sm:h-20 rounded-xl border bg-[#17120E] flex flex-col items-center justify-center"
                  style={{ borderColor: selectedNutrient.palette.border }}
                >
                  <span
                    className="text-[10px] tracking-[0.14em] font-semibold tabular-nums"
                    style={{ color: selectedNutrient.palette.deep }}
                  >
                    {selectedNutrient.number}
                  </span>
                  <span
                    className="atlas-serif text-4xl sm:text-[2.6rem] leading-none font-semibold"
                    style={{ color: selectedNutrient.palette.deep }}
                  >
                    {selectedNutrient.symbol}
                  </span>
                  <motion.span
                    initial={{ scale: 0.5, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 18 }}
                    aria-hidden="true"
                    className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full border bg-[#17120E] flex items-center justify-center"
                    style={{
                      borderColor: selectedNutrient.palette.accent,
                      color: selectedNutrient.palette.accent,
                    }}
                  >
                    <SelectedIcon className="w-3.5 h-3.5 stroke-[1.9]" />
                  </motion.span>
                </div>

                <div className="flex-1 min-w-0 pr-8">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full border bg-[#17120E]/80 text-[10px] uppercase tracking-[0.14em] font-semibold"
                      style={{
                        borderColor: selectedNutrient.palette.border,
                        color: selectedNutrient.palette.deep,
                      }}
                    >
                      {selectedNutrient.group === "vitamin"
                        ? "Vitamin"
                        : "Mineral"}
                    </span>
                    <span className="text-[11px] text-[#CBBCA5] italic">
                      {selectedNutrient.latinOrAlt}
                    </span>
                  </div>

                  <h3
                    id="modal-nutrient-title"
                    className="atlas-serif text-3xl sm:text-[2.15rem] font-semibold leading-tight text-[#F4ECE0]"
                  >
                    {selectedNutrient.name}
                  </h3>
                  <p className="text-xs tracking-[0.04em] text-[#D4C7B3] mt-0.5">
                    {selectedNutrient.benefitTag}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close nutrient details"
                  className="absolute top-4 right-4 p-2 rounded-full text-[#CBBCA5] hover:text-[#F4ECE0] hover:bg-black/35 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="atlas-scroll overflow-y-auto p-6 sm:p-7 space-y-6">
                <div>
                  <h4
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-2"
                    style={{ color: selectedNutrient.palette.deep }}
                  >
                    Why it matters
                  </h4>
                  <p className="text-sm sm:text-[15px] text-[#E6DCCB] leading-relaxed">
                    {selectedNutrient.whyItMatters}
                  </p>
                </div>

                <div
                  className="rounded-xl border p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: selectedNutrient.palette.tint,
                    borderColor: selectedNutrient.palette.border,
                  }}
                >
                  <div
                    className="shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center bg-[#17120E]/80 border"
                    style={{
                      color: selectedNutrient.palette.accent,
                      borderColor: selectedNutrient.palette.border,
                    }}
                  >
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div>
                    <h4
                      className="text-[11px] uppercase tracking-[0.16em] font-semibold mb-1"
                      style={{ color: selectedNutrient.palette.deep }}
                    >
                      Absorption tip
                    </h4>
                    <p className="text-[13.5px] text-[#E4D9C7] leading-relaxed">
                      {selectedNutrient.absorptionTip}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h4
                      className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                      style={{ color: selectedNutrient.palette.deep }}
                    >
                      Everyday Food Sources
                    </h4>

                    <div className="flex items-center gap-2 text-[11px] text-[#BFB09A]">
                      <span>
                        {showAllInModal || dietFilter === "all"
                          ? `Showing all ${selectedNutrient.foods.length} foods`
                          : `${modalFoods.length} of ${selectedNutrient.foods.length} · ${DIET_FILTER_LABELS[dietFilter]}`}
                      </span>
                      {dietFilter !== "all" && (
                        <button
                          type="button"
                          onClick={() => setShowAllInModal((v) => !v)}
                          className="underline underline-offset-2 hover:text-[#F4ECE0] transition-colors cursor-pointer"
                          style={{
                            color: selectedNutrient.palette.deep,
                            textDecorationColor:
                              selectedNutrient.palette.accent,
                          }}
                        >
                          {showAllInModal ? "Apply filter" : "Show all"}
                        </button>
                      )}
                    </div>
                  </div>

                  <ul
                    className="divide-y divide-[#3B3228] rounded-xl border bg-[#2A231C] overflow-hidden"
                    style={{ borderColor: selectedNutrient.palette.border }}
                  >
                    {modalFoods.map((food, idx) => {
                      const badge = getFoodOriginBadge(food.diets);
                      const originMeta = ORIGIN_BADGE_STYLES[badge.tier];
                      const OriginIcon = originMeta.icon;
                      const isPickedToday =
                        activePlanMap?.[selectedNutrient.id]?.name === food.name;

                      return (
                        <motion.li
                          key={food.name}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: Math.min(idx * 0.03, 0.2),
                          }}
                          className="px-4 py-3 flex items-start justify-between gap-3 transition-colors"
                          style={{
                            backgroundColor: isPickedToday
                              ? selectedNutrient.palette.tint
                              : undefined,
                          }}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium text-[#F4ECE0]">
                                {food.name}
                              </span>
                              {isPickedToday && (
                                <span
                                  className="inline-flex items-center gap-1 text-[10px] tracking-[0.06em] uppercase px-1.5 py-0.5 rounded font-bold text-[#17120E]"
                                  style={{
                                    backgroundColor:
                                      selectedNutrient.palette.accent,
                                  }}
                                >
                                  <Check className="w-2.5 h-2.5 stroke-[2.8]" />
                                  <span>Today&apos;s Pick</span>
                                </span>
                              )}
                              {food.note && (
                                <span
                                  className="text-[10px] tracking-[0.06em] uppercase px-1.5 py-0.5 rounded font-medium bg-[#17120E]/65 border"
                                  style={{
                                    borderColor:
                                      selectedNutrient.palette.border,
                                    color: selectedNutrient.palette.deep,
                                  }}
                                >
                                  {food.note}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#C4B59E] mt-0.5">
                              {food.serving}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium tracking-[0.04em] ${originMeta.classes}`}
                          >
                            <OriginIcon className="w-2.5 h-2.5 stroke-[2]" />
                            <span>{badge.label}</span>
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Modal Footer Navigation */}
              <div
                className="px-6 py-3.5 border-t bg-[#1B1612] flex items-center justify-between gap-3 text-xs text-[#D4C7B3]"
                style={{ borderColor: selectedNutrient.palette.border }}
              >
                <button
                  type="button"
                  onClick={() => handleStepNutrient(-1)}
                  className="inline-flex items-center gap-1 hover:text-[#F4ECE0] transition-colors cursor-pointer"
                >
                  <ChevronLeft
                    className="w-4 h-4"
                    style={{ color: selectedNutrient.palette.accent }}
                  />
                  <span>
                    {
                      NUTRIENTS[
                        (selectedIndex - 1 + NUTRIENTS.length) %
                          NUTRIENTS.length
                      ].shortName
                    }
                  </span>
                </button>

                <span
                  className="text-[11px] tracking-[0.12em] uppercase tabular-nums font-semibold"
                  style={{ color: selectedNutrient.palette.deep }}
                >
                  {selectedNutrient.number} / {NUTRIENTS.length}
                </span>

                <button
                  type="button"
                  onClick={() => handleStepNutrient(1)}
                  className="inline-flex items-center gap-1 hover:text-[#F4ECE0] transition-colors cursor-pointer"
                >
                  <span>
                    {NUTRIENTS[(selectedIndex + 1) % NUTRIENTS.length].shortName}
                  </span>
                  <ChevronRight
                    className="w-4 h-4"
                    style={{ color: selectedNutrient.palette.accent }}
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="atlas-no-print mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#BFB09A] hover:text-[#F4ECE0] transition-colors"
        >
          <span>Return to Hari&apos;s Lab</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C9A15C]" />
        </Link>
      </div>
    </div>
  );
}
