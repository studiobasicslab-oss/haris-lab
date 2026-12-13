export type MoodId =
  | "radiant"
  | "calm"
  | "curious"
  | "cozy"
  | "adventurous"
  | "reflective"
  | "tired"
  | "determined";

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export interface DailyEntry {
  date: string; // YYYY-MM-DD in 2027
  mission: string;
  missionDone: boolean;
  priorities: [TodoItem, TodoItem, TodoItem];
  todos: TodoItem[];
  schedule: Record<string, string>; // e.g. "07:00": "Morning walk"
  gratitude: [string, string, string];
  thought: string;
  mood: MoodId | "";
  learned: string;
  littleWin: string;
  brainDump: string;
  noteToFuture: string;
  plotTwist: string;
}

export interface WeeklyHabit {
  id: string;
  name: string;
  days: [boolean, boolean, boolean, boolean, boolean, boolean, boolean]; // Mon..Sun
}

export interface WeeklyEntry {
  weekKey: string; // e.g. "2027-W01" (index 1..53)
  mainQuest: string;
  mainQuestDone: boolean;
  goals: [TodoItem, TodoItem, TodoItem];
  dayNotes: [string, string, string, string, string, string, string]; // Mon..Sun
  habits: WeeklyHabit[];
  lookForwardTo: string[];
  stopPostponing: string;
  highlight: string;
  couldDoBetter: string;
  rating: number; // 0..10 (0 = unrated)
}

export interface ImportantDateItem {
  id: string;
  day: number; // 1..31
  title: string;
  category: "birthday" | "travel" | "milestone" | "reminder";
}

export interface MediaTryItem {
  id: string;
  title: string;
  kind: "book" | "movie" | "recipe";
  done: boolean;
}

export interface SpendingItem {
  id: string;
  date: string;
  description: string;
  category: "adventures" | "treats" | "books" | "home" | "essentials" | "gifts";
  amount: number;
}

export interface MonthlyEntry {
  monthIndex: number; // 0..11
  theme: string;
  focus: string;
  goals: TodoItem[];
  importantDates: ImportantDateItem[];
  bucketList: TodoItem[];
  mediaToTry: MediaTryItem[];
  budget: number;
  spending: SpendingItem[];
  memories: string[];
  reflection: {
    bestMoment: string;
    biggestLesson: string;
    gratefulFor: string;
    nextMonthIntention: string;
  };
}

export interface PlaceItem {
  id: string;
  name: string;
  region: string;
  visited: boolean;
  notes: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  status: "to-read" | "reading" | "finished";
  rating: number; // 0..5
  notes: string;
}

export interface ScreenWatchItem {
  id: string;
  title: string;
  kind: "movie" | "series";
  status: "watchlist" | "watching" | "watched";
  rating: number; // 0..5
  notes: string;
}

export interface SkillItem {
  id: string;
  name: string;
  progress: number; // 0..100
  notes: string;
}

export interface RecipeTriedItem {
  id: string;
  name: string;
  cuisine: string;
  rating: number; // 0..5
  notes: string;
}

export interface ProudMomentItem {
  id: string;
  title: string;
  date: string;
  story: string;
}

export interface KeptMemoryItem {
  id: string;
  title: string;
  date: string;
  note: string;
  tag: string;
}

export interface PhotoWallItem {
  id: string;
  caption: string;
  date: string;
  imageDataUrl: string; // data URL or external URL or "" for illustrated polaroid
  tint: "terracotta" | "forest" | "mustard" | "burgundy" | "sage";
  location: string;
}

export interface MemoryJarNote {
  id: string;
  text: string;
  date: string;
  color: "cream" | "sage" | "mustard" | "terracotta" | "burgundy";
}

export interface SideQuestRecord {
  currentQuestId: string;
  completedIds: string[];
  completedLog: { id: string; title: string; completedAt: string }[];
}

export interface DecemberLetter {
  salutation: string;
  body: string;
  signOff: string;
  sealed: boolean;
  sealedAt: string | null;
  opened: boolean;
  openedAt: string | null;
  email?: string;
  deliverOn?: string;
  emailScheduled?: boolean;
  emailProvider?: string;
}

export interface DashboardSettings {
  travelerName: string;
  welcomeNote: string;
  wordOfTheYear: string;
  annualGoals: TodoItem[];
  thingsToTry: TodoItem[];
}

export interface Planner2027State {
  version: number;
  dashboard: DashboardSettings;
  daily: Record<string, DailyEntry>;
  weekly: Record<string, WeeklyEntry>;
  monthly: Record<number, MonthlyEntry>;
  adventures: {
    things27: TodoItem[];
    places: PlaceItem[];
    books: BookItem[];
    moviesSeries: ScreenWatchItem[];
    skills: SkillItem[];
    recipes: RecipeTriedItem[];
    proudOf: ProudMomentItem[];
    memories: KeptMemoryItem[];
    photoWall: PhotoWallItem[];
  };
  gamification: {
    memoryJar: MemoryJarNote[];
    sideQuests: SideQuestRecord;
    decemberLetter: DecemberLetter;
    unlockedStamps: Record<string, string>; // stampId -> ISO date unlocked
  };
}
