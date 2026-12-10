import type { MoodId, Planner2027State } from "./types";

export const MOOD_OPTIONS: {
  id: MoodId;
  emoji: string;
  label: string;
  tint: string;
}[] = [
  { id: "radiant", emoji: "🌞", label: "Radiant", tint: "#d99b26" },
  { id: "adventurous", emoji: "🧭", label: "Adventurous", tint: "#b85d3b" },
  { id: "calm", emoji: "🌿", label: "Calm", tint: "#4a7c59" },
  { id: "curious", emoji: "🔭", label: "Curious", tint: "#2f5d50" },
  { id: "cozy", emoji: "☕", label: "Cozy", tint: "#8c583a" },
  { id: "determined", emoji: "⛰️", label: "Determined", tint: "#7a2e3a" },
  { id: "reflective", emoji: "🌙", label: "Reflective", tint: "#5a6b5c" },
  { id: "tired", emoji: "🕯️", label: "Tired", tint: "#8a7f70" },
];

export const SCHEDULE_HOURS: string[] = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

export interface MonthSeasonTheme {
  monthIndex: number;
  chapterTitle: string;
  seasonLabel: string;
  motifEmoji: string;
  accentHex: string;
  softBgHex: string;
  badgeText: string;
  defaultTheme: string;
  defaultFocus: string;
  promptHint: string;
}

export const MONTH_SEASON_THEMES: MonthSeasonTheme[] = [
  {
    monthIndex: 0,
    chapterTitle: "Chapter I · Hearth & Compass",
    seasonLabel: "Deep Winter",
    motifEmoji: "❄️",
    accentHex: "#2F5249",
    softBgHex: "#EEF2EC",
    badgeText: "Fresh Ink & Quiet Mornings",
    defaultTheme: "Unfurling the Map",
    defaultFocus: "Build gentle morning rituals and set 2027 coordinates.",
    promptHint: "What quiet ritual made cold mornings feel warmer?",
  },
  {
    monthIndex: 1,
    chapterTitle: "Chapter II · Lanterns & Letters",
    seasonLabel: "Late Winter",
    motifEmoji: "🏮",
    accentHex: "#7A2838",
    softBgHex: "#F7ECEE",
    badgeText: "Warm Wax & Tea Leaves",
    defaultTheme: "Devotion & Craft",
    defaultFocus: "Nurture close friendships and read by lamplight.",
    promptHint: "Which conversation or book lingered in your mind this month?",
  },
  {
    monthIndex: 2,
    chapterTitle: "Chapter III · First Sprout",
    seasonLabel: "Early Spring",
    motifEmoji: "🌱",
    accentHex: "#3D6B4F",
    softBgHex: "#ECF3EA",
    badgeText: "Green Shoots & Open Windows",
    defaultTheme: "Fresh Momentum",
    defaultFocus: "Clear winter clutter and step outside more often.",
    promptHint: "Where did you notice the first sign of spring in your life?",
  },
  {
    monthIndex: 3,
    chapterTitle: "Chapter IV · April Showers & Field Notes",
    seasonLabel: "Spring Rain",
    motifEmoji: "🌦️",
    accentHex: "#5B7B6A",
    softBgHex: "#EDF3F0",
    badgeText: "Wildflowers & Sketchbooks",
    defaultTheme: "Curiosity in Bloom",
    defaultFocus: "Explore a local trail, café, or museum you have never visited.",
    promptHint: "What unexpected detour turned out to be worth taking?",
  },
  {
    monthIndex: 4,
    chapterTitle: "Chapter V · Sunlit Meadow",
    seasonLabel: "Late Spring",
    motifEmoji: "🌼",
    accentHex: "#B5832B",
    softBgHex: "#FBF5E4",
    badgeText: "Golden Pollen & Picnics",
    defaultTheme: "Lightness & Play",
    defaultFocus: "Make space for unscheduled afternoons and creative play.",
    promptHint: "What felt effortless and joyful in May?",
  },
  {
    monthIndex: 5,
    chapterTitle: "Chapter VI · Solstice Postcards",
    seasonLabel: "Early Summer",
    motifEmoji: "☀️",
    accentHex: "#C06B47",
    softBgHex: "#FAF0EA",
    badgeText: "Long Light & Daytrips",
    defaultTheme: "Mid-Year Horizon",
    defaultFocus: "Take stock at the halfway mark and plan a summer outing.",
    promptHint: "How have you grown since January's first page?",
  },
  {
    monthIndex: 6,
    chapterTitle: "Chapter VII · Coastal Atlas",
    seasonLabel: "High Summer",
    motifEmoji: "⛵",
    accentHex: "#2E5A4C",
    softBgHex: "#EBF3EE",
    badgeText: "Salt Air & Cold Brew",
    defaultTheme: "Bold Exploration",
    defaultFocus: "Say yes to spontaneous adventures and savour slow evenings.",
    promptHint: "Which summer afternoon deserves a permanent postcard?",
  },
  {
    monthIndex: 7,
    chapterTitle: "Chapter VIII · Golden Harvest",
    seasonLabel: "Late Summer",
    motifEmoji: "🌾",
    accentHex: "#B88428",
    softBgHex: "#F9F3E1",
    badgeText: "Amber Dusk & Stargazing",
    defaultTheme: "Savouring the Season",
    defaultFocus: "Harvest the fruits of earlier habits before autumn arrives.",
    promptHint: "What skill or habit finally clicked into place?",
  },
  {
    monthIndex: 8,
    chapterTitle: "Chapter IX · Autumn Notebook",
    seasonLabel: "Early Autumn",
    motifEmoji: "🍂",
    accentHex: "#A8523A",
    softBgHex: "#F9EDE7",
    badgeText: "Crisp Pages & Fountain Pens",
    defaultTheme: "Focused Study",
    defaultFocus: "Dive deep into one meaningful project or learning goal.",
    promptHint: "What new idea sparked your imagination in September?",
  },
  {
    monthIndex: 9,
    chapterTitle: "Chapter X · Terracotta Leaves",
    seasonLabel: "Mid Autumn",
    motifEmoji: "🎃",
    accentHex: "#B85D3B",
    softBgHex: "#FAEEE8",
    badgeText: "Spiced Cider & Wool Scarves",
    defaultTheme: "Cozy Courage",
    defaultFocus: "Cook warming meals and celebrate small daily rituals.",
    promptHint: "What comfort ritual kept you grounded this October?",
  },
  {
    monthIndex: 10,
    chapterTitle: "Chapter XI · Fireside Gratitude",
    seasonLabel: "Late Autumn",
    motifEmoji: "🕯️",
    accentHex: "#7A2E3A",
    softBgHex: "#F5EAEB",
    badgeText: "Candlelight & Reflection",
    defaultTheme: "Gratitude & Gathering",
    defaultFocus: "Slow down, thank people who matter, and finish strong.",
    promptHint: "Who made your year noticeably brighter?",
  },
  {
    monthIndex: 11,
    chapterTitle: "Chapter XII · Evergreen Finale",
    seasonLabel: "Winter Solstice",
    motifEmoji: "🌲",
    accentHex: "#244738",
    softBgHex: "#EBF1EC",
    badgeText: "Memory Jar & Starlight",
    defaultTheme: "Celebration & Closure",
    defaultFocus: "Open the Memory Jar, unseal your letter, and honour 2027.",
    promptHint: "If 2027 were a book chapter, what would its title be?",
  },
];

export const INSPIRATIONAL_QUOTES: { text: string; author: string }[] = [
  {
    text: "How we spend our days is, of course, how we spend our lives.",
    author: "Annie Dillard",
  },
  {
    text: "Adventure is worthwhile in itself.",
    author: "Amelia Earhart",
  },
  {
    text: "Collect moments, not things — and write down the tiny ones before they drift.",
    author: "The Explorer's Fieldbook",
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
  },
  {
    text: "You do not have to see the whole staircase, just take the first step.",
    author: "Martin Luther King Jr.",
  },
  {
    text: "A year is 365 blank postcards waiting for your ink.",
    author: "2027 Almanac",
  },
  {
    text: "Tell me, what is it you plan to do with your one wild and precious life?",
    author: "Mary Oliver",
  },
  {
    text: "Small steady steps carve canyons and cross continents.",
    author: "Trail Ledger",
  },
  {
    text: "Keep some room in your heart for the unimaginable.",
    author: "Mary Oliver",
  },
  {
    text: "Be curious, not judgmental. Every ordinary Tuesday hides a plot twist.",
    author: "Atelier Notes",
  },
];

export interface SideQuestDefinition {
  id: string;
  title: string;
  category: "Outdoor" | "Creative" | "Kindness" | "Culinary" | "Mindful" | "Curiosity";
  duration: string;
  description: string;
}

export const SIDE_QUESTS: SideQuestDefinition[] = [
  {
    id: "sq-1",
    title: "The Unplugged Golden Hour Walk",
    category: "Outdoor",
    duration: "25 mins",
    description: "Leave headphones behind, walk a street you rarely take, and spot five details you never noticed before.",
  },
  {
    id: "sq-2",
    title: "Postcard to a Friend",
    category: "Kindness",
    duration: "15 mins",
    description: "Send a handwritten note, postcard, or thoughtful voice message to someone who crossed your mind recently.",
  },
  {
    id: "sq-3",
    title: "Cook From an Unexplored Corner",
    category: "Culinary",
    duration: "45 mins",
    description: "Pick a recipe from a country or region whose cuisine you have never cooked at home before.",
  },
  {
    id: "sq-4",
    title: "Ten-Minute Sketchbook Safari",
    category: "Creative",
    duration: "10 mins",
    description: "Draw three ordinary objects on your desk in ink without erasing a single line.",
  },
  {
    id: "sq-5",
    title: "Cloud & Sky Logbook",
    category: "Mindful",
    duration: "10 mins",
    description: "Step outside or look out a window for ten quiet minutes, watch the sky, and jot down one sentence about how it felt.",
  },
  {
    id: "sq-6",
    title: "Bookshop Roulette",
    category: "Curiosity",
    duration: "30 mins",
    description: "Browse a library, bookshop, or reading list and pick a short book or essay purely by its opening paragraph.",
  },
  {
    id: "sq-7",
    title: "Sunrise or Sunset Picnic",
    category: "Outdoor",
    duration: "40 mins",
    description: "Pack a warm drink and a snack, find a bench or balcony, and watch the light change without checking notifications.",
  },
  {
    id: "sq-8",
    title: "The Drawer Reset Expedition",
    category: "Mindful",
    duration: "20 mins",
    description: "Declutter one drawer or shelf completely and donate or recycle three things you no longer need.",
  },
  {
    id: "sq-9",
    title: "Learn Five Words in a New Language",
    category: "Curiosity",
    duration: "15 mins",
    description: "Pick a language from a place on your travel list and learn five friendly everyday phrases.",
  },
  {
    id: "sq-10",
    title: "Tea & Analog Reading Hour",
    category: "Mindful",
    duration: "60 mins",
    description: "Brew your favourite tea or coffee, silence your phone in another room, and read purely for pleasure.",
  },
  {
    id: "sq-11",
    title: "Secret Compliment Mission",
    category: "Kindness",
    duration: "5 mins",
    description: "Leave a genuine, specific thank-you or compliment for a coworker, barista, neighbour, or family member.",
  },
  {
    id: "sq-12",
    title: "Museum or Gallery Hour",
    category: "Curiosity",
    duration: "60 mins",
    description: "Visit a local museum, botanical garden, or heritage building—or take a curated virtual museum tour.",
  },
  {
    id: "sq-13",
    title: "Homemade Café Drink Lab",
    category: "Culinary",
    duration: "15 mins",
    description: "Invent a signature seasonal drink (spiced chai, iced matcha tonic, rosemary lemonade) and name it.",
  },
  {
    id: "sq-14",
    title: "Gratitude Time Capsule",
    category: "Kindness",
    duration: "10 mins",
    description: "Add three tiny happy memories from the last week into your 2027 Memory Jar before they fade.",
  },
  {
    id: "sq-15",
    title: "Soundtrack Swap",
    category: "Creative",
    duration: "20 mins",
    description: "Listen to a full album from a genre or decade you rarely explore while journaling or tidying.",
  },
  {
    id: "sq-16",
    title: "Stargazing & Constellation Hunt",
    category: "Outdoor",
    duration: "20 mins",
    description: "Step out tonight, locate Orion or the brightest planet visible, and note it in Today's Thought.",
  },
  {
    id: "sq-17",
    title: "Tackle the Procrastinated 10-Min Task",
    category: "Mindful",
    duration: "10 mins",
    description: "Set a 10-minute timer and finally finish that tiny errand or email you have postponed all week.",
  },
  {
    id: "sq-18",
    title: "Photo Treasure Hunt",
    category: "Creative",
    duration: "25 mins",
    description: "Take three cozy photographs today—one warm shadow, one texture, and one tiny joy—and add one to your Photo Wall.",
  },
];

export interface AchievementDefinition {
  id: string;
  title: string;
  subtitle: string;
  criteriaText: string;
  stampCode: string;
  colorHex: string;
  check: (state: Planner2027State) => { unlocked: boolean; progress: number; target: number };
}

function countCompletedDailyTasks(state: Planner2027State): number {
  let count = 0;
  for (const entry of Object.values(state.daily)) {
    if (entry.missionDone && entry.mission.trim()) count++;
    count += entry.priorities.filter((p) => p.done && p.text.trim()).length;
    count += entry.todos.filter((t) => t.done && t.text.trim()).length;
  }
  return count;
}

function countGratitudeEntries(state: Planner2027State): number {
  let count = 0;
  for (const entry of Object.values(state.daily)) {
    count += entry.gratitude.filter((g) => g.trim().length > 0).length;
  }
  return count;
}

function hasAllThreePrioritiesCompleted(state: Planner2027State): boolean {
  return Object.values(state.daily).some(
    (entry) => entry.priorities.every((p) => p.done && p.text.trim().length > 0)
  );
}

function maxWeeklyHabitsChecked(state: Planner2027State): number {
  let best = 0;
  for (const week of Object.values(state.weekly)) {
    let checked = 0;
    for (const h of week.habits) {
      checked += h.days.filter(Boolean).length;
    }
    if (checked > best) best = checked;
  }
  return best;
}

function maxJournaledStreakOrDays(state: Planner2027State): number {
  // Count distinct daily entries that have meaningful input
  const activeDates = Object.values(state.daily)
    .filter(
      (d) =>
        d.mission.trim() ||
        d.thought.trim() ||
        d.mood ||
        d.littleWin.trim() ||
        d.gratitude.some((g) => g.trim()) ||
        d.todos.some((t) => t.done)
    )
    .map((d) => d.date)
    .sort();
  if (activeDates.length === 0) return 0;
  let best = 1;
  let current = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const prev = new Date(`${activeDates[i - 1]}T12:00:00`);
    const curr = new Date(`${activeDates[i]}T12:00:00`);
    const diff = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 1) {
      current++;
      if (current > best) best = current;
    } else if (diff > 1) {
      current = 1;
    }
  }
  return best;
}

function countCompletedReflections(state: Planner2027State): number {
  return Object.values(state.monthly).filter(
    (m) =>
      m.reflection.bestMoment.trim().length > 0 ||
      m.reflection.biggestLesson.trim().length > 0
  ).length;
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: "first-footsteps",
    title: "First Footsteps",
    subtitle: "Journey Begun",
    criteriaText: "Complete 1 daily mission, priority, or to-do",
    stampCode: "EXP-01",
    colorHex: "#2F5249",
    check: (s) => {
      const c = countCompletedDailyTasks(s);
      return { unlocked: c >= 1, progress: Math.min(c, 1), target: 1 };
    },
  },
  {
    id: "priority-navigator",
    title: "Priority Navigator",
    subtitle: "Sharp Compass",
    criteriaText: "Complete all Top 3 Priorities on a single day",
    stampCode: "NAV-02",
    colorHex: "#B85D3B",
    check: (s) => {
      const ok = hasAllThreePrioritiesCompleted(s);
      return { unlocked: ok, progress: ok ? 1 : 0, target: 1 };
    },
  },
  {
    id: "habit-trailblazer",
    title: "Habit Trailblazer",
    subtitle: "Steady Cadence",
    criteriaText: "Check off 10 habit boxes in a single week",
    stampCode: "HAB-03",
    colorHex: "#3D6B4F",
    check: (s) => {
      const m = maxWeeklyHabitsChecked(s);
      return { unlocked: m >= 10, progress: Math.min(m, 10), target: 10 };
    },
  },
  {
    id: "seven-day-lantern",
    title: "7-Day Streak",
    subtitle: "Campfire Keeper",
    criteriaText: "Journal 7 consecutive days in 2027",
    stampCode: "STR-04",
    colorHex: "#B88428",
    check: (s) => {
      const streak = maxJournaledStreakOrDays(s);
      return { unlocked: streak >= 7, progress: Math.min(streak, 7), target: 7 };
    },
  },
  {
    id: "page-turner",
    title: "Page Turner",
    subtitle: "Bookshop Stamp",
    criteriaText: "Finish 1 book in Books I've Read",
    stampCode: "LIB-05",
    colorHex: "#7A2838",
    check: (s) => {
      const done = s.adventures.books.filter((b) => b.status === "finished").length;
      return { unlocked: done >= 1, progress: Math.min(done, 1), target: 1 };
    },
  },
  {
    id: "world-wanderer",
    title: "World Wanderer",
    subtitle: "Visa Approved",
    criteriaText: "Mark 1 destination visited in Places",
    stampCode: "GEO-06",
    colorHex: "#2F5249",
    check: (s) => {
      const v = s.adventures.places.filter((p) => p.visited).length;
      return { unlocked: v >= 1, progress: Math.min(v, 1), target: 1 };
    },
  },
  {
    id: "kitchen-alchemist",
    title: "Kitchen Alchemist",
    subtitle: "Atelier Pantry",
    criteriaText: "Log 3 recipes in Recipes I've Tried",
    stampCode: "CUL-07",
    colorHex: "#B85D3B",
    check: (s) => {
      const c = s.adventures.recipes.length;
      return { unlocked: c >= 3, progress: Math.min(c, 3), target: 3 };
    },
  },
  {
    id: "skill-apprentice",
    title: "Skill Apprentice",
    subtitle: "Craft & Mastery",
    criteriaText: "Reach 50%+ progress on a new skill",
    stampCode: "ART-08",
    colorHex: "#5B7B6A",
    check: (s) => {
      const ok = s.adventures.skills.some((sk) => sk.progress >= 50);
      const best = s.adventures.skills.reduce((mx, sk) => Math.max(mx, sk.progress), 0);
      return { unlocked: ok, progress: Math.min(best, 50), target: 50 };
    },
  },
  {
    id: "twenty-seven-club",
    title: "27 Club Explorer",
    subtitle: "Bucket List Spark",
    criteriaText: "Complete 5 items in 27 Things to Do",
    stampCode: "27X-09",
    colorHex: "#B88428",
    check: (s) => {
      const done = s.adventures.things27.filter((t) => t.done).length;
      return { unlocked: done >= 5, progress: Math.min(done, 5), target: 5 };
    },
  },
  {
    id: "memory-keeper",
    title: "Memory Keeper",
    subtitle: "Glass Jar Curator",
    criteriaText: "Drop 3 notes into the Memory Jar",
    stampCode: "JAR-10",
    colorHex: "#7A2838",
    check: (s) => {
      const c = s.gamification.memoryJar.length;
      return { unlocked: c >= 3, progress: Math.min(c, 3), target: 3 };
    },
  },
  {
    id: "side-quest-hero",
    title: "Side Quest Hero",
    subtitle: "Spontaneous Spirit",
    criteriaText: "Complete 2 Random Side Quests",
    stampCode: "QST-11",
    colorHex: "#2F5249",
    check: (s) => {
      const c = s.gamification.sideQuests.completedLog.length;
      return { unlocked: c >= 2, progress: Math.min(c, 2), target: 2 };
    },
  },
  {
    id: "time-capsule-scribe",
    title: "Time Capsule Scribe",
    subtitle: "Wax & Parchment",
    criteriaText: "Seal your Letter to December Me",
    stampCode: "DEC-12",
    colorHex: "#8B2635",
    check: (s) => {
      const ok = s.gamification.decemberLetter.sealed;
      return { unlocked: ok, progress: ok ? 1 : 0, target: 1 };
    },
  },
  {
    id: "gratitude-collector",
    title: "Gratitude Collector",
    subtitle: "Sunlit Ledger",
    criteriaText: "Write 9 gratitude entries in Daily Planner",
    stampCode: "GRT-13",
    colorHex: "#B88428",
    check: (s) => {
      const c = countGratitudeEntries(s);
      return { unlocked: c >= 9, progress: Math.min(c, 9), target: 9 };
    },
  },
  {
    id: "monthly-chronicler",
    title: "Monthly Chronicler",
    subtitle: "Chapter Complete",
    criteriaText: "Complete an End-of-Month Reflection",
    stampCode: "MTH-14",
    colorHex: "#3D6B4F",
    check: (s) => {
      const c = countCompletedReflections(s);
      return { unlocked: c >= 1, progress: Math.min(c, 1), target: 1 };
    },
  },
  {
    id: "annual-goal-crusher",
    title: "North Star Reached",
    subtitle: "Goal Accomplished",
    criteriaText: "Complete 2 Annual Goals on Dashboard",
    stampCode: "GOL-15",
    colorHex: "#B85D3B",
    check: (s) => {
      const c = s.dashboard.annualGoals.filter((g) => g.done).length;
      return { unlocked: c >= 2, progress: Math.min(c, 2), target: 2 };
    },
  },
  {
    id: "scrapbook-curator",
    title: "Scrapbook Curator",
    subtitle: "Polaroid Archivist",
    criteriaText: "Pin 3 photos or moments to 2027 Photo Wall",
    stampCode: "PIC-16",
    colorHex: "#7A2838",
    check: (s) => {
      const c = s.adventures.photoWall.length;
      return { unlocked: c >= 3, progress: Math.min(c, 3), target: 3 };
    },
  },
];
