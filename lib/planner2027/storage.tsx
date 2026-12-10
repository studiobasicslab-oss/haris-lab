"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  DailyEntry,
  MonthlyEntry,
  Planner2027State,
  WeeklyEntry,
} from "./types";
import {
  ACHIEVEMENT_DEFINITIONS,
  MONTH_SEASON_THEMES,
  SIDE_QUESTS,
} from "./constants";
import { getTodayLocalIso } from "./dates";

export const PLANNER_STORAGE_KEY = "haris_lab_2027_adventure_journal_v1";

export function makeId(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptyDailyEntry(date: string): DailyEntry {
  return {
    date,
    mission: "",
    missionDone: false,
    priorities: [
      { id: `${date}-p1`, text: "", done: false },
      { id: `${date}-p2`, text: "", done: false },
      { id: `${date}-p3`, text: "", done: false },
    ],
    todos: [],
    schedule: {},
    gratitude: ["", "", ""],
    thought: "",
    mood: "",
    learned: "",
    littleWin: "",
    brainDump: "",
    noteToFuture: "",
    plotTwist: "",
  };
}

export function createEmptyWeeklyEntry(weekKey: string): WeeklyEntry {
  return {
    weekKey,
    mainQuest: "",
    mainQuestDone: false,
    goals: [
      { id: `${weekKey}-g1`, text: "", done: false },
      { id: `${weekKey}-g2`, text: "", done: false },
      { id: `${weekKey}-g3`, text: "", done: false },
    ],
    dayNotes: ["", "", "", "", "", "", ""],
    habits: [
      {
        id: `${weekKey}-h1`,
        name: "Morning walk or movement",
        days: [false, false, false, false, false, false, false],
      },
      {
        id: `${weekKey}-h2`,
        name: "Read 20 pages",
        days: [false, false, false, false, false, false, false],
      },
      {
        id: `${weekKey}-h3`,
        name: "Hydrate & screen-free wind-down",
        days: [false, false, false, false, false, false, false],
      },
    ],
    lookForwardTo: ["", ""],
    stopPostponing: "",
    highlight: "",
    couldDoBetter: "",
    rating: 0,
  };
}

export function createDefaultMonthlyEntry(monthIndex: number): MonthlyEntry {
  const theme = MONTH_SEASON_THEMES[monthIndex] ?? MONTH_SEASON_THEMES[0];
  return {
    monthIndex,
    theme: theme.defaultTheme,
    focus: theme.defaultFocus,
    goals: [],
    importantDates: [],
    bucketList: [],
    mediaToTry: [],
    budget: 0,
    spending: [],
    memories: [],
    reflection: {
      bestMoment: "",
      biggestLesson: "",
      gratefulFor: "",
      nextMonthIntention: "",
    },
  };
}

export function createInitialPlannerState(): Planner2027State {
  const monthly: Record<number, MonthlyEntry> = {};
  for (let i = 0; i < 12; i++) {
    monthly[i] = createDefaultMonthlyEntry(i);
  }
  monthly[0].importantDates = [
    { id: "jan-1", day: 1, title: "Day 1 of 2027 · Open the Journal", category: "milestone" },
  ];
  monthly[11].importantDates = [
    { id: "dec-31", day: 31, title: "Unseal Letter to December Me", category: "milestone" },
  ];

  return {
    version: 1,
    dashboard: {
      travelerName: "Fellow Explorer",
      welcomeNote:
        "Welcome to your 2027 expedition logbook. Capture small daily wonders, track bold quests, collect stamps, and leave postcards for your future self.",
      wordOfTheYear: "Wonder",
      annualGoals: [
        { id: "ag-1", text: "Read 12 memorable books across the seasons", done: false },
        { id: "ag-2", text: "Take 4 weekend micro-adventures somewhere new", done: false },
        { id: "ag-3", text: "Fill the Memory Jar with at least 30 tiny joys", done: false },
      ],
      thingsToTry: [
        { id: "tt-1", text: "Bake a loaf of rustic sourdough from scratch", done: false },
        { id: "tt-2", text: "Watch a meteor shower away from city lights", done: false },
        { id: "tt-3", text: "Keep an illustrated weekend travel sketchbook", done: false },
      ],
    },
    daily: {},
    weekly: {},
    monthly,
    adventures: {
      things27: [
        { id: "t27-1", text: "Watch a sunrise with a thermos of warm tea", done: false },
        { id: "t27-2", text: "Write and mail a handwritten postcard to a friend", done: false },
        { id: "t27-3", text: "Cook a full three-course meal from a new cuisine", done: false },
        { id: "t27-4", text: "Spend an entire Sunday completely offline", done: false },
        { id: "t27-5", text: "Visit a museum or botanical garden solo", done: false },
      ],
      places: [
        {
          id: "pl-1",
          name: "A misty hill station or pine forest cabin",
          region: "Weekend Escape",
          visited: false,
          notes: "Pack a paperback, wool socks, and a camera.",
        },
        {
          id: "pl-2",
          name: "Old town heritage quarter & indie bookshop",
          region: "Local Discovery",
          visited: false,
          notes: "Try a local pastry shop on a side alley.",
        },
      ],
      books: [
        {
          id: "bk-1",
          title: "The Hobbit",
          author: "J.R.R. Tolkien",
          status: "to-read",
          rating: 0,
          notes: "Classic cozy expedition read.",
        },
        {
          id: "bk-2",
          title: "Braiding Sweetgrass",
          author: "Robin Wall Kimmerer",
          status: "to-read",
          rating: 0,
          notes: "For quiet spring mornings.",
        },
      ],
      moviesSeries: [
        {
          id: "mv-1",
          title: "The Secret Life of Walter Mitty",
          kind: "movie",
          status: "watchlist",
          rating: 0,
          notes: "Pure adventure inspiration.",
        },
      ],
      skills: [
        {
          id: "sk-1",
          name: "Watercolor & Field Sketching",
          progress: 15,
          notes: "Practicing loose ink lines and warm washes.",
        },
      ],
      recipes: [
        {
          id: "rc-1",
          name: "Brown Butter Sage Gnocchi",
          cuisine: "Italian",
          rating: 5,
          notes: "Crisp edges and toasted hazelnut aroma.",
        },
      ],
      proudOf: [
        {
          id: "pr-1",
          title: "Started my 2027 Life Adventure Journal",
          date: "2027-01-01",
          story: "Committed to noticing the magic in ordinary days.",
        },
      ],
      memories: [
        {
          id: "mem-1",
          title: "First Page of a Brand-New Year",
          date: "2027-01-01",
          note: "Warm mug in hand, sketching out hopes for 2027.",
          tag: "Milestone",
        },
      ],
      photoWall: [
        {
          id: "ph-1",
          caption: "Plotting the first coordinates for 2027",
          date: "2027-01-01",
          imageDataUrl: "/vintage-map.jpg",
          tint: "mustard",
          location: "Home Desk",
        },
      ],
    },
    gamification: {
      memoryJar: [
        {
          id: "mj-1",
          text: "Opened the 2027 Adventure Journal with fresh curiosity and a quiet morning cup of tea.",
          date: "2027-01-01",
          color: "mustard",
        },
      ],
      sideQuests: {
        currentQuestId: SIDE_QUESTS[0].id,
        completedIds: [],
        completedLog: [],
      },
      decemberLetter: {
        salutation: "Dear December Me,",
        body: "",
        signOff: "With hope & curiosity,\nJanuary Me",
        sealed: false,
        sealedAt: null,
        opened: false,
        openedAt: null,
      },
      unlockedStamps: {},
    },
  };
}

function evaluateAchievements(state: Planner2027State): Planner2027State {
  const today = getTodayLocalIso();
  const nextUnlocked = { ...state.gamification.unlockedStamps };
  let changed = false;

  for (const def of ACHIEVEMENT_DEFINITIONS) {
    const res = def.check(state);
    if (res.unlocked && !nextUnlocked[def.id]) {
      nextUnlocked[def.id] = today;
      changed = true;
    }
  }

  if (!changed) return state;
  return {
    ...state,
    gamification: {
      ...state.gamification,
      unlockedStamps: nextUnlocked,
    },
  };
}

function mergeWithDefaults(raw: Partial<Planner2027State> | null): Planner2027State {
  const base = createInitialPlannerState();
  if (!raw || typeof raw !== "object") return evaluateAchievements(base);

  const mergedMonthly: Record<number, MonthlyEntry> = { ...base.monthly };
  if (raw.monthly && typeof raw.monthly === "object") {
    for (let i = 0; i < 12; i++) {
      if (raw.monthly[i]) {
        mergedMonthly[i] = {
          ...base.monthly[i],
          ...raw.monthly[i],
          reflection: {
            ...base.monthly[i].reflection,
            ...(raw.monthly[i].reflection || {}),
          },
        };
      }
    }
  }

  const merged: Planner2027State = {
    version: 1,
    dashboard: {
      ...base.dashboard,
      ...(raw.dashboard || {}),
    },
    daily: raw.daily && typeof raw.daily === "object" ? raw.daily : base.daily,
    weekly: raw.weekly && typeof raw.weekly === "object" ? raw.weekly : base.weekly,
    monthly: mergedMonthly,
    adventures: {
      ...base.adventures,
      ...(raw.adventures || {}),
    },
    gamification: {
      ...base.gamification,
      ...(raw.gamification || {}),
      sideQuests: {
        ...base.gamification.sideQuests,
        ...(raw.gamification?.sideQuests || {}),
      },
      decemberLetter: {
        ...base.gamification.decemberLetter,
        ...(raw.gamification?.decemberLetter || {}),
      },
      unlockedStamps: {
        ...base.gamification.unlockedStamps,
        ...(raw.gamification?.unlockedStamps || {}),
      },
    },
  };

  return evaluateAchievements(merged);
}

interface PlannerContextValue {
  state: Planner2027State;
  hydrated: boolean;
  newlyUnlockedIds: string[];
  dismissNewlyUnlocked: () => void;
  updateState: (updater: (prev: Planner2027State) => Planner2027State) => void;
  getDaily: (date: string) => DailyEntry;
  updateDaily: (date: string, updater: (prev: DailyEntry) => DailyEntry) => void;
  getWeekly: (weekKey: string) => WeeklyEntry;
  updateWeekly: (weekKey: string, updater: (prev: WeeklyEntry) => WeeklyEntry) => void;
  getMonthly: (monthIndex: number) => MonthlyEntry;
  updateMonthly: (monthIndex: number, updater: (prev: MonthlyEntry) => MonthlyEntry) => void;
  resetAllData: () => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<void>;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

export function Planner2027Provider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Planner2027State>(() => createInitialPlannerState());
  const [hydrated, setHydrated] = useState(false);
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(PLANNER_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<Planner2027State>;
          setState(mergeWithDefaults(parsed));
        } else {
          setState((prev) => evaluateAchievements(prev));
        }
      } catch {
        // ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const persistState = useCallback((next: Planner2027State) => {
    try {
      localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors gracefully
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: Planner2027State) => Planner2027State) => {
      setState((prev) => {
        const updated = updater(prev);
        const evaluated = evaluateAchievements(updated);

        const prevKeys = Object.keys(prev.gamification.unlockedStamps);
        const nextKeys = Object.keys(evaluated.gamification.unlockedStamps);
        const fresh = nextKeys.filter((k) => !prevKeys.includes(k));
        if (fresh.length > 0) {
          setNewlyUnlockedIds((curr) => [...curr, ...fresh]);
        }

        persistState(evaluated);
        return evaluated;
      });
    },
    [persistState]
  );

  const dismissNewlyUnlocked = useCallback(() => {
    setNewlyUnlockedIds([]);
  }, []);

  const getDaily = useCallback(
    (date: string): DailyEntry => {
      return state.daily[date] ?? createEmptyDailyEntry(date);
    },
    [state.daily]
  );

  const updateDaily = useCallback(
    (date: string, updater: (prev: DailyEntry) => DailyEntry) => {
      updateState((prev) => {
        const current = prev.daily[date] ?? createEmptyDailyEntry(date);
        return {
          ...prev,
          daily: {
            ...prev.daily,
            [date]: updater(current),
          },
        };
      });
    },
    [updateState]
  );

  const getWeekly = useCallback(
    (weekKey: string): WeeklyEntry => {
      return state.weekly[weekKey] ?? createEmptyWeeklyEntry(weekKey);
    },
    [state.weekly]
  );

  const updateWeekly = useCallback(
    (weekKey: string, updater: (prev: WeeklyEntry) => WeeklyEntry) => {
      updateState((prev) => {
        const current = prev.weekly[weekKey] ?? createEmptyWeeklyEntry(weekKey);
        return {
          ...prev,
          weekly: {
            ...prev.weekly,
            [weekKey]: updater(current),
          },
        };
      });
    },
    [updateState]
  );

  const getMonthly = useCallback(
    (monthIndex: number): MonthlyEntry => {
      return state.monthly[monthIndex] ?? createDefaultMonthlyEntry(monthIndex);
    },
    [state.monthly]
  );

  const updateMonthly = useCallback(
    (monthIndex: number, updater: (prev: MonthlyEntry) => MonthlyEntry) => {
      updateState((prev) => {
        const current = prev.monthly[monthIndex] ?? createDefaultMonthlyEntry(monthIndex);
        return {
          ...prev,
          monthly: {
            ...prev.monthly,
            [monthIndex]: updater(current),
          },
        };
      });
    },
    [updateState]
  );

  const resetAllData = useCallback(() => {
    const fresh = evaluateAchievements(createInitialPlannerState());
    setState(fresh);
    persistState(fresh);
  }, [persistState]);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `haris-lab-2027-adventure-journal-${getTodayLocalIso()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJson = useCallback(
    (file: File): Promise<void> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const parsed = JSON.parse(String(e.target?.result || "{}")) as Partial<Planner2027State>;
            const next = mergeWithDefaults(parsed);
            setState(next);
            persistState(next);
            resolve();
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = () => reject(new Error("Could not read backup file."));
        reader.readAsText(file);
      });
    },
    [persistState]
  );

  return (
    <PlannerContext.Provider
      value={{
        state,
        hydrated,
        newlyUnlockedIds,
        dismissNewlyUnlocked,
        updateState,
        getDaily,
        updateDaily,
        getWeekly,
        updateWeekly,
        getMonthly,
        updateMonthly,
        resetAllData,
        exportJson,
        importJson,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner2027() {
  const ctx = useContext(PlannerContext);
  if (!ctx) {
    throw new Error("usePlanner2027 must be used within Planner2027Provider");
  }
  return ctx;
}
