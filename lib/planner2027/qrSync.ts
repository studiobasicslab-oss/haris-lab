import { deflate, inflate } from "pako";
import QRCode from "qrcode";
import type { DailyEntry, MonthlyEntry, Planner2027State, WeeklyEntry } from "./types";
import { MONTH_SEASON_THEMES } from "./constants";

// QR Version 40 Error Correction L supports 2,953 bytes.
// Keep payload well below that so the full URL (including origin + ?sync=) always fits.
const MAX_QR_PAYLOAD_LEN = 2200;

function uint8ArrayToBase64Url(uint8: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < uint8.byteLength; i++) {
    binary += String.fromCharCode(uint8[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToUint8Array(base64Url: string): Uint8Array {
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function isDailyNonEmpty(d: DailyEntry): boolean {
  return Boolean(
    d.mission.trim() ||
      d.missionDone ||
      d.priorities.some((p) => p.text.trim() || p.done) ||
      d.todos.length > 0 ||
      Object.values(d.schedule).some((v) => v.trim()) ||
      d.gratitude.some((g) => g.trim()) ||
      d.thought.trim() ||
      d.mood ||
      d.learned.trim() ||
      d.littleWin.trim() ||
      d.brainDump.trim() ||
      d.noteToFuture.trim() ||
      d.plotTwist.trim()
  );
}

function isWeeklyNonEmpty(w: WeeklyEntry): boolean {
  return Boolean(
    w.mainQuest.trim() ||
      w.mainQuestDone ||
      w.goals.some((g) => g.text.trim() || g.done) ||
      w.dayNotes.some((n) => n.trim()) ||
      w.habits.some((h) => h.days.some(Boolean)) ||
      w.lookForwardTo.some((x) => x.trim()) ||
      w.stopPostponing.trim() ||
      w.highlight.trim() ||
      w.couldDoBetter.trim() ||
      w.rating > 0
  );
}

function isMonthlyModified(idx: number, m: MonthlyEntry): boolean {
  const def = MONTH_SEASON_THEMES[idx];
  const hasCustomTheme = def ? m.theme !== def.defaultTheme || m.focus !== def.defaultFocus : true;
  const hasDates =
    idx === 0
      ? m.importantDates.length !== 1 || m.importantDates[0]?.id !== "jan-1"
      : idx === 11
        ? m.importantDates.length !== 1 || m.importantDates[0]?.id !== "dec-31"
        : m.importantDates.length > 0;

  return Boolean(
    hasCustomTheme ||
      hasDates ||
      m.goals.length > 0 ||
      m.bucketList.length > 0 ||
      m.mediaToTry.length > 0 ||
      m.spending.length > 0 ||
      m.memories.length > 0 ||
      m.budget > 0 ||
      m.reflection.bestMoment.trim() ||
      m.reflection.biggestLesson.trim() ||
      m.reflection.gratefulFor.trim() ||
      m.reflection.nextMonthIntention.trim()
  );
}

function pruneStateForSync(
  state: Planner2027State,
  tier: "full" | "recent" | "essentials" | "minimal"
): Partial<Planner2027State> {
  const dailyEntries = Object.entries(state.daily)
    .filter(([, d]) => isDailyNonEmpty(d))
    .sort(([a], [b]) => a.localeCompare(b));

  const weeklyEntries = Object.entries(state.weekly)
    .filter(([, w]) => isWeeklyNonEmpty(w))
    .sort(([a], [b]) => a.localeCompare(b));

  const compactMonthly: Record<number, MonthlyEntry> = {};
  for (const [k, m] of Object.entries(state.monthly)) {
    const idx = Number(k);
    if (isMonthlyModified(idx, m)) {
      compactMonthly[idx] = m;
    }
  }

  const strippedAdventures: Planner2027State["adventures"] = {
    ...state.adventures,
    photoWall: state.adventures.photoWall.map((ph) => ({
      ...ph,
      imageDataUrl: ph.imageDataUrl.startsWith("data:") ? "" : ph.imageDataUrl,
    })),
  };

  if (tier === "full") {
    return {
      version: state.version,
      dashboard: state.dashboard,
      daily: Object.fromEntries(dailyEntries),
      weekly: Object.fromEntries(weeklyEntries),
      monthly: compactMonthly,
      adventures: strippedAdventures,
      gamification: state.gamification,
    };
  }

  if (tier === "recent") {
    return {
      version: state.version,
      dashboard: state.dashboard,
      daily: Object.fromEntries(dailyEntries.slice(-10)),
      weekly: Object.fromEntries(weeklyEntries.slice(-3)),
      monthly: compactMonthly,
      adventures: strippedAdventures,
      gamification: state.gamification,
    };
  }

  if (tier === "essentials") {
    return {
      version: state.version,
      dashboard: state.dashboard,
      daily: Object.fromEntries(dailyEntries.slice(-5)),
      gamification: {
        ...state.gamification,
        memoryJar: state.gamification.memoryJar.slice(0, 15),
        sideQuests: {
          ...state.gamification.sideQuests,
          completedLog: state.gamification.sideQuests.completedLog.slice(0, 10),
        },
      },
    };
  }

  return {
    version: state.version,
    dashboard: state.dashboard,
    gamification: {
      memoryJar: state.gamification.memoryJar.slice(0, 5),
      sideQuests: {
        currentQuestId: state.gamification.sideQuests.currentQuestId,
        completedIds: state.gamification.sideQuests.completedIds,
        completedLog: [],
      },
      decemberLetter: state.gamification.decemberLetter,
      unlockedStamps: state.gamification.unlockedStamps,
    },
  };
}

function encodePayloadObj(obj: unknown): string {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  const deflated = deflate(bytes, { level: 9 });
  return uint8ArrayToBase64Url(deflated);
}

export function generatePlannerSyncPayload(state: Planner2027State): {
  fullPayload: string;
  qrPayload: string;
  usedCompactForQr: boolean;
} {
  try {
    const fullPayload = encodePayloadObj(pruneStateForSync(state, "full"));
    if (fullPayload.length <= MAX_QR_PAYLOAD_LEN) {
      return { fullPayload, qrPayload: fullPayload, usedCompactForQr: false };
    }

    for (const tier of ["recent", "essentials", "minimal"] as const) {
      const candidate = encodePayloadObj(pruneStateForSync(state, tier));
      if (candidate.length <= MAX_QR_PAYLOAD_LEN || tier === "minimal") {
        return {
          fullPayload,
          qrPayload: candidate,
          usedCompactForQr: true,
        };
      }
    }

    return { fullPayload, qrPayload: fullPayload, usedCompactForQr: false };
  } catch (err) {
    console.error("Failed to generate planner sync payload:", err);
    return { fullPayload: "", qrPayload: "", usedCompactForQr: false };
  }
}

export function parsePlannerSyncPayload(payload: string): Partial<Planner2027State> | null {
  try {
    const cleaned = payload.trim();
    if (!cleaned) return null;
    const bytes = base64UrlToUint8Array(cleaned);
    const inflated = inflate(bytes);
    const json = new TextDecoder().decode(inflated);
    const parsed = JSON.parse(json) as Partial<Planner2027State>;
    if (!parsed || typeof parsed !== "object" || !parsed.dashboard) {
      return null;
    }
    return parsed;
  } catch (err) {
    console.error("Failed to parse planner sync payload:", err);
    return null;
  }
}

export async function generatePlannerQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    width: 280,
    margin: 1.5,
    color: {
      dark: "#244738",
      light: "#FCF8EF",
    },
    errorCorrectionLevel: "L",
  });
}

export function getPlannerSyncSummary(state: Partial<Planner2027State>) {
  const dailyCount = state.daily ? Object.keys(state.daily).length : 0;
  const stampsCount = state.gamification?.unlockedStamps
    ? Object.keys(state.gamification.unlockedStamps).length
    : 0;
  const jarCount = state.gamification?.memoryJar?.length ?? 0;
  const booksCount = state.adventures?.books?.length ?? 0;
  return {
    travelerName: state.dashboard?.travelerName || "Fellow Explorer",
    wordOfTheYear: state.dashboard?.wordOfTheYear || "Wonder",
    dailyCount,
    stampsCount,
    jarCount,
    booksCount,
  };
}
