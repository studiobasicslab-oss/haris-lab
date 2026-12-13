#!/usr/bin/env node
/**
 * Generates /public/2027_Life_Adventure_Journal.pdf
 * Complete 455-page Vintage Explorer 2027 Digital Planner & Scrapbook PDF
 * with clickable internal hyperlinks, bookmarks, accurate 2027 calendars,
 * 12 seasonal monthly chapters, 53 weekly spreads, 365 daily spreads,
 * and the full Adventure Collection & Gamification studio.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const PAGE_W = 612; // US Letter width (8.5 in)
const PAGE_H = 792; // US Letter height (11 in)
const MARGIN = 34;

// Vintage Explorer Palette (0..1 RGB)
const C = {
  parchment: [0.965, 0.937, 0.878], // #F6EFE0
  cream: [0.988, 0.973, 0.937], // #FCF8EF
  creamWarm: [0.922, 0.867, 0.769], // #EBDDC4
  forest: [0.141, 0.278, 0.220], // #244738
  forestDark: [0.098, 0.196, 0.153], // #193227
  terracotta: [0.722, 0.365, 0.231], // #B85D3B
  burgundy: [0.478, 0.157, 0.220], // #7A2838
  mustard: [0.812, 0.627, 0.204], // #CFA034
  mustardSoft: [0.969, 0.906, 0.722], // #F7E7B8
  sage: [0.486, 0.588, 0.502], // #7C9680
  sageSoft: [0.902, 0.929, 0.894], // #E6EDE4
  ink: [0.153, 0.133, 0.110], // #27221C
  muted: [0.361, 0.325, 0.275], // #5C5346
  line: [0.82, 0.78, 0.70],
  white: [1, 1, 1],
};

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS_MON = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const WEEKDAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAYS_IN_MONTH_2027 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // 2027 non-leap

const MONTH_THEMES = [
  { chapter: "Chapter I - Hearth & Compass", season: "Deep Winter", accent: C.forest, bg: [0.933, 0.949, 0.925], theme: "Unfurling the Map", prompt: "What quiet ritual made cold mornings feel warmer?" },
  { chapter: "Chapter II - Lanterns & Letters", season: "Late Winter", accent: C.burgundy, bg: [0.969, 0.925, 0.933], theme: "Devotion & Craft", prompt: "Which conversation or book lingered in your mind?" },
  { chapter: "Chapter III - First Sprout", season: "Early Spring", accent: [0.239, 0.420, 0.310], bg: [0.925, 0.953, 0.918], theme: "Fresh Momentum", prompt: "Where did you notice the first sign of spring?" },
  { chapter: "Chapter IV - April Showers", season: "Spring Rain", accent: [0.357, 0.482, 0.416], bg: [0.929, 0.953, 0.941], theme: "Curiosity in Bloom", prompt: "What unexpected detour turned out worth taking?" },
  { chapter: "Chapter V - Sunlit Meadow", season: "Late Spring", accent: C.mustard, bg: [0.984, 0.961, 0.894], theme: "Lightness & Play", prompt: "What felt effortless and joyful in May?" },
  { chapter: "Chapter VI - Solstice Postcards", season: "Early Summer", accent: C.terracotta, bg: [0.980, 0.941, 0.918], theme: "Mid-Year Horizon", prompt: "How have you grown since January's first page?" },
  { chapter: "Chapter VII - Coastal Atlas", season: "High Summer", accent: C.forest, bg: [0.922, 0.953, 0.933], theme: "Bold Exploration", prompt: "Which summer afternoon deserves a postcard?" },
  { chapter: "Chapter VIII - Golden Harvest", season: "Late Summer", accent: C.mustard, bg: [0.976, 0.953, 0.882], theme: "Savouring the Season", prompt: "What habit or skill finally clicked into place?" },
  { chapter: "Chapter IX - Autumn Notebook", season: "Early Autumn", accent: C.terracotta, bg: [0.976, 0.929, 0.906], theme: "Focused Study", prompt: "What new idea sparked your imagination?" },
  { chapter: "Chapter X - Terracotta Leaves", season: "Mid Autumn", accent: [0.722, 0.365, 0.231], bg: [0.980, 0.933, 0.910], theme: "Cozy Courage", prompt: "What comfort ritual kept you grounded?" },
  { chapter: "Chapter XI - Fireside Gratitude", season: "Late Autumn", accent: C.burgundy, bg: [0.961, 0.918, 0.922], theme: "Gratitude & Gathering", prompt: "Who made your year noticeably brighter?" },
  { chapter: "Chapter XII - Evergreen Finale", season: "Winter Solstice", accent: C.forest, bg: [0.922, 0.945, 0.925], theme: "Celebration & Closure", prompt: "If 2027 were a book chapter, what is its title?" },
];

const QUOTES = [
  '"How we spend our days is, of course, how we spend our lives." -- Annie Dillard',
  '"Adventure is worthwhile in itself." -- Amelia Earhart',
  '"Collect moments, not things -- write down the tiny ones before they drift." -- Explorer\'s Fieldbook',
  '"A year is 365 blank postcards waiting for your ink." -- 2027 Almanac',
];

const ACHIEVEMENTS = [
  { code: "EXP-01", title: "First Footsteps", desc: "Complete 1 daily mission or task", color: C.forest },
  { code: "NAV-02", title: "Priority Navigator", desc: "Complete all Top 3 Priorities in a day", color: C.terracotta },
  { code: "HAB-03", title: "Habit Trailblazer", desc: "Check 10 habit boxes in a single week", color: C.sage },
  { code: "STR-04", title: "7-Day Streak", desc: "Journal 7 consecutive days in 2027", color: C.mustard },
  { code: "LIB-05", title: "Page Turner", desc: "Finish 1 book in Books I've Read", color: C.burgundy },
  { code: "GEO-06", title: "World Wanderer", desc: "Visit a destination on your Places list", color: C.forest },
  { code: "CUL-07", title: "Kitchen Alchemist", desc: "Log 3 recipes in Recipes I've Tried", color: C.terracotta },
  { code: "ART-08", title: "Skill Apprentice", desc: "Reach 50%+ progress on a new skill", color: C.sage },
  { code: "27X-09", title: "27 Club Explorer", desc: "Complete 5 items in 27 Things to Do", color: C.mustard },
  { code: "JAR-10", title: "Memory Keeper", desc: "Drop 3 notes into the Memory Jar", color: C.burgundy },
  { code: "QST-11", title: "Side Quest Hero", desc: "Complete 2 Random Side Quests", color: C.forest },
  { code: "DEC-12", title: "Time Capsule Scribe", desc: "Seal your Letter to December Me", color: C.burgundy },
  { code: "GRT-13", title: "Gratitude Collector", desc: "Write 9 gratitude entries", color: C.mustard },
  { code: "MTH-14", title: "Monthly Chronicler", desc: "Finish an End-of-Month Reflection", color: C.sage },
  { code: "GOL-15", title: "North Star Reached", desc: "Complete 2 Annual Goals", color: C.terracotta },
  { code: "PIC-16", title: "Scrapbook Curator", desc: "Pin 3 photos to 2027 Photo Wall", color: C.burgundy },
];

const SIDE_QUESTS = [
  "Unplugged Golden Hour Walk (25m): Walk a new street without headphones and spot 5 details.",
  "Postcard to a Friend (15m): Send a handwritten note or thoughtful message to someone you miss.",
  "Cook From an Unexplored Corner (45m): Make a recipe from a cuisine you have never cooked.",
  "Ten-Minute Sketchbook Safari (10m): Draw 3 objects on your desk in ink without erasing.",
  "Cloud & Sky Logbook (10m): Step outside, watch the sky, and jot one sentence on how it felt.",
  "Bookshop Roulette (30m): Pick a short book or essay purely by its opening paragraph.",
  "Sunrise or Sunset Picnic (40m): Watch the light change with a warm drink and no phone checks.",
  "The Drawer Reset Expedition (20m): Declutter one drawer and donate 3 unused items.",
  "Learn 5 Words in a New Language (15m): Learn 5 friendly phrases from a travel-list place.",
  "Tea & Analog Reading Hour (60m): Leave your phone in another room and read for pleasure.",
  "Secret Compliment Mission (5m): Give a specific thank-you to a coworker, barista, or friend.",
  "Museum or Gallery Hour (60m): Visit a local museum, garden, or heritage building.",
  "Homemade Cafe Drink Lab (15m): Invent and name a signature seasonal drink at home.",
  "Gratitude Time Capsule (10m): Add 3 tiny happy memories from this week to your Memory Jar.",
  "Soundtrack Swap (20m): Listen to a full album from a genre or decade you rarely explore.",
  "Stargazing & Constellation Hunt (20m): Step out tonight and locate Orion or a bright planet.",
  "Tackle the Procrastinated 10-Min Task (10m): Finish one tiny errand you dodged all week.",
  "Photo Treasure Hunt (25m): Photograph one warm shadow, one texture, and one tiny joy.",
];

// --- Date helpers (pure local-noon arithmetic, 2027 non-leap) ---
function pad2(n) {
  return n < 10 ? `0${n}` : `${n}`;
}
function pad3(n) {
  return n < 10 ? `00${n}` : n < 100 ? `0${n}` : `${n}`;
}
function fmtIso(y, m, d) {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`;
}
function parseIso(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
}
function addDays(iso, delta) {
  const { y, m, d } = parseIso(iso);
  const dt = new Date(y, m, d, 12, 0, 0, 0);
  dt.setDate(dt.getDate() + delta);
  return fmtIso(dt.getFullYear(), dt.getMonth(), dt.getDate());
}
function mondayFirstWeekday(iso) {
  const { y, m, d } = parseIso(iso);
  const dt = new Date(y, m, d, 12, 0, 0, 0);
  return (dt.getDay() + 6) % 7; // 0=Mon..6=Sun
}
function getWeeks2027() {
  const weeks = [];
  let cur = "2026-12-28";
  let num = 1;
  while (cur <= "2027-12-31") {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const iso = addDays(cur, i);
      const { y, m, d } = parseIso(iso);
      days.push({ iso, y, m, d, in2027: y === 2027, wdShort: WEEKDAYS_SHORT[i] });
    }
    weeks.push({ num, startIso: cur, endIso: days[6].iso, days });
    cur = addDays(cur, 7);
    num++;
  }
  return weeks;
}
function getAllDays2027() {
  const days = [];
  let doy = 1;
  for (let m = 0; m < 12; m++) {
    const dim = DAYS_IN_MONTH_2027[m];
    for (let d = 1; d <= dim; d++) {
      const iso = fmtIso(2027, m, d);
      days.push({
        iso,
        m,
        d,
        doy,
        weekday: WEEKDAYS_MON[mondayFirstWeekday(iso)],
      });
      doy++;
    }
  }
  return days;
}

// --- PDF Primitives ---
// Fonts:
// /F1 = Times-Roman
// /F2 = Times-Bold
// /F3 = Times-Italic
// /F4 = Helvetica
// /F5 = Helvetica-Bold
// /F6 = Courier

function esc(str) {
  const rep = {
    "\u2014": "--",
    "\u2013": "-",
    "\u2018": "'",
    "\u2019": "'",
    "\u201c": '"',
    "\u201d": '"',
    "\u2026": "...",
    "\u00b7": "|",
    "\u2022": "*",
    "\u2192": "->",
    "\u2190": "<-",
  };
  let s = String(str ?? "");
  for (const [k, v] of Object.entries(rep)) {
    s = s.split(k).join(v);
  }
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    out += code >= 32 && code <= 255 ? s[i] : " ";
  }
  return out.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function rgbStr(rgb) {
  return `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)}`;
}

/** Convert top-down coordinates (x, topY) to PDF bottom-up y */
function py(topY) {
  return PAGE_H - topY;
}

class PageBuilder {
  constructor(pageIndex) {
    this.pageIndex = pageIndex;
    this.cmds = [];
    this.links = []; // { x, topY, w, h, targetPageIndex }
  }

  addLink(x, topY, w, h, targetPageIndex) {
    if (targetPageIndex == null || targetPageIndex < 0) return;
    this.links.push({ x, topY, w, h, targetPageIndex });
  }

  rect(x, topY, w, h, { fill, stroke, lw = 0.75, dash } = {}) {
    const y = PAGE_H - topY - h;
    this.cmds.push("q");
    if (dash) this.cmds.push(`[${dash.join(" ")}] 0 d`);
    this.cmds.push(`${lw.toFixed(2)} w`);
    if (fill) this.cmds.push(`${rgbStr(fill)} rg`);
    if (stroke) this.cmds.push(`${rgbStr(stroke)} RG`);
    this.cmds.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
    if (fill && stroke) this.cmds.push("B");
    else if (fill) this.cmds.push("f");
    else this.cmds.push("S");
    this.cmds.push("Q");
  }

  roundRect(x, topY, w, h, r, { fill, stroke, lw = 0.8, dash } = {}) {
    const y = PAGE_H - topY - h;
    const k = 0.55228475 * r;
    this.cmds.push("q");
    if (dash) this.cmds.push(`[${dash.join(" ")}] 0 d`);
    this.cmds.push(`${lw.toFixed(2)} w`);
    if (fill) this.cmds.push(`${rgbStr(fill)} rg`);
    if (stroke) this.cmds.push(`${rgbStr(stroke)} RG`);
    this.cmds.push(
      `${(x + r).toFixed(2)} ${y.toFixed(2)} m`,
      `${(x + w - r).toFixed(2)} ${y.toFixed(2)} l`,
      `${(x + w - r + k).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + r - k).toFixed(2)} ${(x + w).toFixed(2)} ${(y + r).toFixed(2)} c`,
      `${(x + w).toFixed(2)} ${(y + h - r).toFixed(2)} l`,
      `${(x + w).toFixed(2)} ${(y + h - r + k).toFixed(2)} ${(x + w - r + k).toFixed(2)} ${(y + h).toFixed(2)} ${(x + w - r).toFixed(2)} ${(y + h).toFixed(2)} c`,
      `${(x + r).toFixed(2)} ${(y + h).toFixed(2)} l`,
      `${(x + r - k).toFixed(2)} ${(y + h).toFixed(2)} ${x.toFixed(2)} ${(y + h - r + k).toFixed(2)} ${x.toFixed(2)} ${(y + h - r).toFixed(2)} c`,
      `${x.toFixed(2)} ${(y + r).toFixed(2)} l`,
      `${x.toFixed(2)} ${(y + r - k).toFixed(2)} ${(x + r - k).toFixed(2)} ${y.toFixed(2)} ${(x + r).toFixed(2)} ${y.toFixed(2)} c`
    );
    if (fill && stroke) this.cmds.push("B");
    else if (fill) this.cmds.push("f");
    else this.cmds.push("S");
    this.cmds.push("Q");
  }

  circle(cx, topCy, r, { fill, stroke, lw = 0.8, dash } = {}) {
    const cy = py(topCy);
    const k = 0.55228475 * r;
    this.cmds.push("q");
    if (dash) this.cmds.push(`[${dash.join(" ")}] 0 d`);
    this.cmds.push(`${lw.toFixed(2)} w`);
    if (fill) this.cmds.push(`${rgbStr(fill)} rg`);
    if (stroke) this.cmds.push(`${rgbStr(stroke)} RG`);
    this.cmds.push(
      `${(cx + r).toFixed(2)} ${cy.toFixed(2)} m`,
      `${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c`,
      `${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c`,
      `${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c`,
      `${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c`
    );
    if (fill && stroke) this.cmds.push("B");
    else if (fill) this.cmds.push("f");
    else this.cmds.push("S");
    this.cmds.push("Q");
  }

  line(x1, topY1, x2, topY2, { stroke = C.line, lw = 0.6, dash } = {}) {
    this.cmds.push("q");
    if (dash) this.cmds.push(`[${dash.join(" ")}] 0 d`);
    this.cmds.push(`${lw.toFixed(2)} w`, `${rgbStr(stroke)} RG`);
    this.cmds.push(`${x1.toFixed(2)} ${py(topY1).toFixed(2)} m ${x2.toFixed(2)} ${py(topY2).toFixed(2)} l S`);
    this.cmds.push("Q");
  }

  poly(points, { fill, stroke, lw = 0.8 } = {}) {
    if (points.length < 2) return;
    this.cmds.push("q");
    this.cmds.push(`${lw.toFixed(2)} w`);
    if (fill) this.cmds.push(`${rgbStr(fill)} rg`);
    if (stroke) this.cmds.push(`${rgbStr(stroke)} RG`);
    this.cmds.push(`${points[0][0].toFixed(2)} ${py(points[0][1]).toFixed(2)} m`);
    for (let i = 1; i < points.length; i++) {
      this.cmds.push(`${points[i][0].toFixed(2)} ${py(points[i][1]).toFixed(2)} l`);
    }
    this.cmds.push("h");
    if (fill && stroke) this.cmds.push("B");
    else if (fill) this.cmds.push("f");
    else this.cmds.push("S");
    this.cmds.push("Q");
  }

  text(str, x, topY, { font = "F4", size = 10, color = C.ink, align = "left", maxWidth = 0 } = {}) {
    const safe = esc(str);
    let drawX = x;
    const estFactor = font === "F2" || font === "F5" ? 0.52 : font === "F6" ? 0.58 : 0.47;
    const estW = safe.length * size * estFactor;
    if (align === "center" && maxWidth > 0) {
      drawX = x + (maxWidth - estW) / 2;
    } else if (align === "center") {
      drawX = x - estW / 2;
    } else if (align === "right") {
      drawX = x - estW;
    }
    this.cmds.push(
      `BT /${font} ${size.toFixed(1)} Tf ${rgbStr(color)} rg 1 0 0 1 ${drawX.toFixed(2)} ${py(topY).toFixed(2)} Tm (${safe}) Tj ET`
    );
  }

  wrapText(str, x, topY, maxChars, lineHeight, opts = {}) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= maxChars) cur += " " + w;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    lines.forEach((l, i) => {
      this.text(l, x, topY + i * lineHeight, opts);
    });
    return lines.length;
  }

  checkbox(x, topY, size = 9, stroke = C.forest) {
    this.roundRect(x, topY, size, size, 2, { fill: C.white, stroke, lw: 0.75 });
  }

  ruledLines(x, topStartY, width, count, spacing = 19, color = C.line) {
    for (let i = 0; i < count; i++) {
      this.line(x, topStartY + i * spacing, x + width, topStartY + i * spacing, {
        stroke: color,
        lw: 0.5,
      });
    }
  }

  washiTape(x, topY, w = 44, h = 10, fill = [0.85, 0.72, 0.42]) {
    this.rect(x, topY, w, h, { fill, stroke: [0.65, 0.52, 0.25], lw: 0.4, dash: [2, 2] });
  }

  compassRose(cx, topCy, r = 24) {
    this.circle(cx, topCy, r, { fill: C.cream, stroke: C.forest, lw: 0.9, dash: [3, 2] });
    this.circle(cx, topCy, r * 0.8, { stroke: C.terracotta, lw: 0.6 });
    const inner = r * 0.18;
    const tip = r * 0.76;
    this.poly([[cx, topCy - tip], [cx + inner, topCy - inner], [cx, topCy], [cx - inner, topCy - inner]], { fill: C.burgundy });
    this.poly([[cx, topCy + tip], [cx + inner, topCy + inner], [cx, topCy], [cx - inner, topCy + inner]], { fill: C.forest });
    this.poly([[cx + tip, topCy], [cx + inner, topCy + inner], [cx, topCy], [cx + inner, topCy - inner]], { fill: C.mustard });
    this.poly([[cx - tip, topCy], [cx - inner, topCy + inner], [cx, topCy], [cx - inner, topCy - inner]], { fill: C.sage });
    this.circle(cx, topCy, r * 0.11, { fill: C.cream, stroke: C.forest, lw: 0.8 });
    this.text("N", cx, topCy - r - 3, { font: "F5", size: 6.5, color: C.burgundy, align: "center" });
  }

  airmailBar(x, topY, width) {
    const segW = 14;
    const count = Math.floor(width / (segW * 2));
    for (let i = 0; i < count; i++) {
      const sx = x + i * segW * 2;
      this.rect(sx, topY, segW * 0.85, 3.5, { fill: i % 2 === 0 ? C.burgundy : C.forest });
    }
  }

  parchmentBase({ showFooter = true, footerLabel = "" } = {}) {
    this.rect(0, 0, PAGE_W, PAGE_H, { fill: C.parchment });
    // Subtle outer border
    this.roundRect(18, 18, PAGE_W - 36, PAGE_H - 36, 10, {
      stroke: [0.141, 0.278, 0.220],
      lw: 0.55,
      dash: [4, 3],
    });
    if (showFooter) {
      this.line(MARGIN, PAGE_H - 34, PAGE_W - MARGIN, PAGE_H - 34, { stroke: C.line, lw: 0.5 });
      this.text("2027 - The Life Adventure Journal  |  Hari's Lab", MARGIN, PAGE_H - 23, {
        font: "F6",
        size: 7.5,
        color: C.muted,
      });
      if (footerLabel) {
        this.text(footerLabel, PAGE_W - MARGIN, PAGE_H - 23, {
          font: "F6",
          size: 7.5,
          color: C.burgundy,
          align: "right",
        });
      }
    }
  }

  navPill(x, topY, w, label, targetPageIdx, bg = C.cream, fg = C.forest) {
    this.roundRect(x, topY, w, 15, 7, { fill: bg, stroke: C.forest, lw: 0.55 });
    this.text(label, x, topY + 10.5, { font: "F5", size: 7, color: fg, align: "center", maxWidth: w });
    if (targetPageIdx != null) this.addLink(x, topY, w, 15, targetPageIdx);
  }
}

// --- Build Page Index Plan ---
const weeks2027 = getWeeks2027();
const allDays2027 = getAllDays2027();

const P = {
  cover: 0,
  dashboardMap: 1,
  dashboardGoals: 2,
  things27: 3,
  places: 4,
  books: 5,
  movies: 6,
  skillsRecipes: 7,
  proudMemories: 8,
  photoWall: 9,
  passport: 10,
  memoryJarQuests: 11,
  decemberLetter: 12,
  monthlyStart: 13, // 12 * 2 = 24 pages (13..36)
  weeklyStart: 37, // 53 pages (37..89)
  dailyStart: 90, // 365 pages (90..454)
};

const monthPageIdx = (m) => P.monthlyStart + m * 2;
const weekPageIdx = (wIdx) => P.weeklyStart + wIdx;
const dayIsoToPageIdx = {};
allDays2027.forEach((d, idx) => {
  dayIsoToPageIdx[d.iso] = P.dailyStart + idx;
});
function findWeekIdxForIso(iso) {
  const idx = weeks2027.findIndex((w) => iso >= w.startIso && iso <= w.endIso);
  return idx >= 0 ? idx : 0;
}

const totalPages = P.dailyStart + allDays2027.length; // 455
const pages = Array.from({ length: totalPages }, (_, i) => new PageBuilder(i));

// ============================================================
// PAGE 0: COVER PAGE
// ============================================================
{
  const p = pages[P.cover];
  p.rect(0, 0, PAGE_W, PAGE_H, { fill: C.parchment });
  p.roundRect(22, 22, PAGE_W - 44, PAGE_H - 44, 14, { fill: C.cream, stroke: C.forest, lw: 1.5 });
  p.roundRect(30, 30, PAGE_W - 60, PAGE_H - 60, 10, { stroke: C.burgundy, lw: 0.9, dash: [6, 4] });
  p.airmailBar(44, 40, PAGE_W - 88);
  p.airmailBar(44, PAGE_H - 44, PAGE_W - 88);

  // Top badge
  p.roundRect(186, 82, 240, 22, 11, { fill: C.forest });
  p.text("HARI'S LAB  |  VINTAGE EXPLORER ALMANAC", 186, 96.5, {
    font: "F6",
    size: 8.2,
    color: C.mustardSoft,
    align: "center",
    maxWidth: 240,
  });

  // Compass Rose Centerpiece
  p.compassRose(PAGE_W / 2, 175, 48);

  // Title
  p.text("2027", PAGE_W / 2, 278, { font: "F2", size: 54, color: C.burgundy, align: "center" });
  p.text("The Life Adventure Journal", PAGE_W / 2, 318, {
    font: "F2",
    size: 29,
    color: C.forest,
    align: "center",
  });
  p.text("A Vintage Scrapbook, Productivity Almanac & Playful Year-Long Expedition", PAGE_W / 2, 344, {
    font: "F3",
    size: 12.5,
    color: C.terracotta,
    align: "center",
  });

  // Wax Seal Divider
  p.line(120, 376, PAGE_W - 120, 376, { stroke: C.mustard, lw: 1 });
  p.circle(PAGE_W / 2, 376, 16, { fill: C.burgundy, stroke: C.mustard, lw: 1.2 });
  p.text("27", PAGE_W / 2, 380, { font: "F2", size: 11, color: C.cream, align: "center" });

  // Owner Postcard Box
  p.roundRect(96, 412, PAGE_W - 192, 130, 10, { fill: C.parchment, stroke: C.forest, lw: 0.8, dash: [4, 3] });
  p.washiTape(116, 407, 46, 10);
  p.washiTape(PAGE_W - 162, 407, 46, 10, [0.486, 0.588, 0.502]);
  p.text("THIS EXPEDITION LOGBOOK BELONGS TO", 116, 438, { font: "F6", size: 8.5, color: C.burgundy });
  p.line(116, 468, PAGE_W - 116, 468, { stroke: C.muted, lw: 0.7 });
  p.text("WORD OF THE YEAR:", 116, 496, { font: "F6", size: 8.5, color: C.forest });
  p.line(228, 496, PAGE_W - 116, 496, { stroke: C.muted, lw: 0.7 });
  p.text("HOME COORDINATES:", 116, 524, { font: "F6", size: 8.5, color: C.forest });
  p.line(232, 524, PAGE_W - 116, 524, { stroke: C.muted, lw: 0.7 });

  // Quick Jump Index Pills on Cover
  p.text("TAP ANY SECTION TO JUMP INSIDE (HYPERLINKED PDF)", PAGE_W / 2, 578, {
    font: "F6",
    size: 8,
    color: C.muted,
    align: "center",
  });
  p.navPill(76, 592, 110, "Year Dashboard", P.dashboardMap, C.forest, C.cream);
  p.navPill(194, 592, 110, "Monthly Chapters", monthPageIdx(0), C.terracotta, C.cream);
  p.navPill(312, 592, 110, "Weekly Spreads", weekPageIdx(0), C.mustard, C.ink);
  p.navPill(430, 592, 106, "Day 1 (1 Jan)", dayIsoToPageIdx["2027-01-01"], C.burgundy, C.cream);

  p.navPill(116, 616, 122, "Adventure Trackers", P.things27, C.sageSoft, C.forest);
  p.navPill(246, 616, 122, "Achievement Passport", P.passport, C.sageSoft, C.forest);
  p.navPill(376, 616, 122, "Memory Jar & Letter", P.memoryJarQuests, C.sageSoft, C.forest);

  p.text("365 Daily Pages  *  53 Weekly Spreads  *  12 Seasonal Monthly Chapters  *  9 Collection Trackers", PAGE_W / 2, 682, {
    font: "F4",
    size: 8.5,
    color: C.muted,
    align: "center",
  });
  p.text("Interactive Web Edition also available at harislab / planner-2027", PAGE_W / 2, 704, {
    font: "F3",
    size: 9,
    color: C.forest,
    align: "center",
  });
}

// ============================================================
// PAGE 1: YEAR DASHBOARD & ILLUSTRATED 12-CHAPTER EXPEDITION MAP
// ============================================================
{
  const p = pages[P.dashboardMap];
  p.parchmentBase({ footerLabel: "Year Dashboard · Expedition Map" });

  // Nav strip
  p.navPill(MARGIN, 28, 72, "Cover", P.cover);
  p.navPill(MARGIN + 78, 28, 92, "Goals & Lists", P.dashboardGoals);
  p.navPill(MARGIN + 176, 28, 102, "Adventures", P.things27);
  p.navPill(MARGIN + 284, 28, 86, "Passport", P.passport);
  p.navPill(MARGIN + 376, 28, 76, "Weeks", weekPageIdx(0));
  p.navPill(MARGIN + 458, 28, 86, "1 Jan Daily", dayIsoToPageIdx["2027-01-01"], C.burgundy, C.cream);

  p.text("2027 - Your Next Adventure", MARGIN, 74, { font: "F2", size: 26, color: C.forest });
  p.text("YEAR DASHBOARD & 12-CHAPTER EXPEDITION TRAIL", MARGIN, 91, { font: "F6", size: 8.5, color: C.terracotta });
  p.compassRose(PAGE_W - MARGIN - 26, 72, 22);

  // Welcome Note Box
  p.roundRect(MARGIN, 106, PAGE_W - 2 * MARGIN, 64, 8, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("PERSONAL WELCOME NOTE & INTENTION FOR 2027", MARGIN + 12, 122, { font: "F6", size: 7.5, color: C.burgundy });
  p.ruledLines(MARGIN + 12, 138, PAGE_W - 2 * MARGIN - 24, 2, 16);

  // Illustrated 12-Chapter Expedition Map
  const mapX = MARGIN;
  const mapY = 182;
  const mapW = PAGE_W - 2 * MARGIN;
  const mapH = 265;
  p.roundRect(mapX, mapY, mapW, mapH, 10, { fill: C.cream, stroke: C.forest, lw: 0.9 });
  p.text("ILLUSTRATED 12-CHAPTER YEAR TRAIL (CLICK ANY MONTH TO OPEN ITS CHAPTER)", mapX + 12, mapY + 18, {
    font: "F6",
    size: 7.8,
    color: C.terracotta,
  });

  // Subtle decorative hills inside map
  p.poly([[mapX + 22, mapY + 240], [mapX + 65, mapY + 180], [mapX + 112, mapY + 240]], { fill: C.sageSoft });
  p.poly([[mapX + 410, mapY + 240], [mapX + 465, mapY + 175], [mapX + 520, mapY + 240]], { fill: [0.95, 0.91, 0.80] });

  const waypoints = [];
  for (let m = 0; m < 12; m++) {
    const col = m % 4;
    const row = Math.floor(m / 4);
    const wx = mapX + 70 + (row % 2 === 0 ? col : 3 - col) * 134;
    const wy = mapY + 62 + row * 74 + (col % 2 === 0 ? 0 : 10);
    waypoints.push({ x: wx, y: wy, m });
  }

  for (let i = 0; i < waypoints.length - 1; i++) {
    p.line(waypoints[i].x, waypoints[i].y, waypoints[i + 1].x, waypoints[i + 1].y, {
      stroke: C.terracotta,
      lw: 1.8,
      dash: [5, 4],
    });
  }

  for (const wp of waypoints) {
    const mt = MONTH_THEMES[wp.m];
    p.circle(wp.x, wp.y, 17, { fill: mt.bg, stroke: mt.accent, lw: 1.5 });
    p.text(MONTH_SHORT[wp.m].toUpperCase(), wp.x, wp.y + 3, {
      font: "F5",
      size: 8.5,
      color: mt.accent,
      align: "center",
    });
    p.text(mt.theme, wp.x, wp.y + 27, { font: "F4", size: 6.5, color: C.muted, align: "center" });
    // Mini progress check circle next to each month
    p.checkbox(wp.x + 19, wp.y - 5, 7, mt.accent);
    p.addLink(wp.x - 24, wp.y - 18, 52, 46, monthPageIdx(wp.m));
  }

  // Year Progress & Days Tracker Bar
  p.roundRect(MARGIN, 460, PAGE_W - 2 * MARGIN, 66, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.75, dash: [4, 3] });
  p.text("2027 YEAR PROGRESS TRACKER  (COLOUR EACH 10% MILESTONE AS THE YEAR UNFOLDS)", MARGIN + 12, 476, {
    font: "F6",
    size: 7.8,
    color: C.burgundy,
  });
  for (let i = 0; i < 10; i++) {
    const bx = MARGIN + 14 + i * 51.6;
    p.roundRect(bx, 486, 47, 24, 4, { fill: C.parchment, stroke: C.forest, lw: 0.65 });
    p.text(`${(i + 1) * 10}%`, bx, 501, { font: "F6", size: 8, color: C.forest, align: "center", maxWidth: 47 });
  }

  // 12-Month Mini Reference Table + Quick Links
  p.roundRect(MARGIN, 538, PAGE_W - 2 * MARGIN, 206, 8, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("2027 CHAPTER INDEX & CURRENT MONTH FOCUS LOG", MARGIN + 12, 555, { font: "F6", size: 8, color: C.forest });
  for (let m = 0; m < 12; m++) {
    const col = m < 6 ? 0 : 1;
    const row = m % 6;
    const rx = MARGIN + 12 + col * 264;
    const ry = 568 + row * 28;
    const mt = MONTH_THEMES[m];
    p.roundRect(rx, ry, 58, 20, 4, { fill: mt.bg, stroke: mt.accent, lw: 0.6 });
    p.text(MONTH_SHORT[m].toUpperCase(), rx, ry + 13, {
      font: "F5",
      size: 7.5,
      color: mt.accent,
      align: "center",
      maxWidth: 58,
    });
    p.addLink(rx, ry, 58, 20, monthPageIdx(m));
    p.text(`${DAYS_IN_MONTH_2027[m]}d`, rx + 64, ry + 13, { font: "F6", size: 7, color: C.muted });
    p.line(rx + 84, ry + 16, rx + 252, ry + 16, { stroke: C.line, lw: 0.5 });
  }
}

// ============================================================
// PAGE 2: YEAR PLANNING SPREAD (Annual Goals, Things to Try, Books, Places, Quotes)
// ============================================================
{
  const p = pages[P.dashboardGoals];
  p.parchmentBase({ footerLabel: "Year Dashboard · Goals & Lists" });
  p.navPill(MARGIN, 28, 96, "Year Map", P.dashboardMap);
  p.navPill(MARGIN + 102, 28, 108, "27 in 2027", P.things27);
  p.navPill(MARGIN + 216, 28, 108, "Full Books/Places", P.places);

  p.text("2027 Annual Compass", MARGIN, 70, { font: "F2", size: 24, color: C.forest });
  p.text("GOALS, CURIOSITIES, READING QUEUE & DESTINATIONS", MARGIN, 86, { font: "F6", size: 8, color: C.terracotta });

  // Annual Goals card
  const cw = (PAGE_W - 2 * MARGIN - 14) / 2;
  p.roundRect(MARGIN, 102, cw, 250, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("2027 ANNUAL GOALS", MARGIN + 12, 120, { font: "F5", size: 10, color: C.forest });
  for (let i = 0; i < 9; i++) {
    const y = 136 + i * 23;
    p.checkbox(MARGIN + 12, y, 9, C.forest);
    p.text(`0${i + 1}`, MARGIN + 26, y + 7.5, { font: "F6", size: 7.5, color: C.terracotta });
    p.line(MARGIN + 42, y + 9, MARGIN + cw - 12, y + 9, { stroke: C.line, lw: 0.55 });
  }

  // Things to Try card
  const rx = MARGIN + cw + 14;
  p.roundRect(rx, 102, cw, 250, 8, { fill: C.cream, stroke: C.terracotta, lw: 0.8 });
  p.text("THINGS TO TRY IN 2027", rx + 12, 120, { font: "F5", size: 10, color: C.terracotta });
  for (let i = 0; i < 9; i++) {
    const y = 136 + i * 23;
    p.checkbox(rx + 12, y, 9, C.terracotta);
    p.line(rx + 26, y + 9, rx + cw - 12, y + 9, { stroke: C.line, lw: 0.55 });
  }

  // Books to Read card
  p.roundRect(MARGIN, 366, cw, 260, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8 });
  p.text("BOOKS TO READ (TOP 10)", MARGIN + 12, 384, { font: "F5", size: 10, color: C.burgundy });
  for (let i = 0; i < 10; i++) {
    const y = 400 + i * 22;
    p.checkbox(MARGIN + 12, y, 8.5, C.burgundy);
    p.line(MARGIN + 26, y + 8.5, MARGIN + cw - 12, y + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // Places to Visit card
  p.roundRect(rx, 366, cw, 260, 8, { fill: C.cream, stroke: C.sage, lw: 0.8 });
  p.text("PLACES TO VISIT (TOP 10)", rx + 12, 384, { font: "F5", size: 10, color: C.forest });
  for (let i = 0; i < 10; i++) {
    const y = 400 + i * 22;
    p.checkbox(rx + 12, y, 8.5, C.forest);
    p.line(rx + 26, y + 8.5, rx + cw - 12, y + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // Inspirational Quotes box
  p.roundRect(MARGIN, 640, PAGE_W - 2 * MARGIN, 102, 8, { fill: C.mustardSoft, stroke: C.mustard, lw: 0.8 });
  p.text("FIELD QUOTES FOR THE JOURNEY", MARGIN + 12, 657, { font: "F6", size: 8, color: C.burgundy });
  QUOTES.forEach((q, idx) => {
    p.text(q, MARGIN + 12, 675 + idx * 16, { font: "F3", size: 8.5, color: C.ink });
  });
}

// ============================================================
// ADVENTURE COLLECTION PAGES (Pages 3..12)
// ============================================================
function drawAdventureHeader(p, subtitle, title) {
  p.parchmentBase({ footerLabel: `Adventure Collection · ${title}` });
  p.navPill(MARGIN, 28, 78, "Dashboard", P.dashboardMap);
  p.navPill(MARGIN + 84, 28, 72, "27 List", P.things27);
  p.navPill(MARGIN + 162, 28, 66, "Places", P.places);
  p.navPill(MARGIN + 234, 28, 62, "Books", P.books);
  p.navPill(MARGIN + 302, 28, 70, "Movies", P.movies);
  p.navPill(MARGIN + 378, 28, 74, "Passport", P.passport);
  p.navPill(MARGIN + 458, 28, 86, "Memory Jar", P.memoryJarQuests, C.burgundy, C.cream);

  p.text(subtitle.toUpperCase(), MARGIN, 62, { font: "F6", size: 8, color: C.terracotta });
  p.text(title, MARGIN, 84, { font: "F2", size: 24, color: C.forest });
}

// Page 3: 27 Things to Do in 2027
{
  const p = pages[P.things27];
  drawAdventureHeader(p, "Adventure Tracker 1 of 9", "27 Things to Do in 2027");
  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 642, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  for (let i = 0; i < 27; i++) {
    const col = i < 14 ? 0 : 1;
    const row = i < 14 ? i : i - 14;
    const x = MARGIN + 14 + col * 265;
    const y = 118 + row * 43;
    p.text(pad2(i + 1), x, y + 9, { font: "F6", size: 8.5, color: C.terracotta });
    p.checkbox(x + 18, y, 10, C.forest);
    p.line(x + 34, y + 10, x + 248, y + 10, { stroke: C.line, lw: 0.55 });
    p.text("Date: ________", x + 34, y + 23, { font: "F4", size: 6.5, color: C.muted });
  }
}

// Page 4: Places I Want to Visit
{
  const p = pages[P.places];
  drawAdventureHeader(p, "Adventure Tracker 2 of 9", "Places I Want to Visit");
  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 642, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("VISITED", MARGIN + 12, 118, { font: "F6", size: 7.5, color: C.burgundy });
  p.text("DESTINATION", MARGIN + 56, 118, { font: "F6", size: 7.5, color: C.forest });
  p.text("REGION / COUNTRY", MARGIN + 240, 118, { font: "F6", size: 7.5, color: C.forest });
  p.text("FIELD NOTES & HIGHLIGHTS", MARGIN + 365, 118, { font: "F6", size: 7.5, color: C.forest });
  p.line(MARGIN + 10, 124, PAGE_W - MARGIN - 10, 124, { stroke: C.forest, lw: 0.7 });
  for (let i = 0; i < 16; i++) {
    const y = 136 + i * 37;
    p.checkbox(MARGIN + 22, y, 10, C.forest);
    p.line(MARGIN + 52, y + 12, MARGIN + 230, y + 12, { stroke: C.line, lw: 0.55 });
    p.line(MARGIN + 240, y + 12, MARGIN + 355, y + 12, { stroke: C.line, lw: 0.55 });
    p.line(MARGIN + 365, y + 12, PAGE_W - MARGIN - 14, y + 12, { stroke: C.line, lw: 0.55 });
  }
}

// Page 5: Books I've Read
{
  const p = pages[P.books];
  drawAdventureHeader(p, "Adventure Tracker 3 of 9", "Books I've Read in 2027");
  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 642, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8 });
  p.text("STATUS", MARGIN + 12, 118, { font: "F6", size: 7.5, color: C.burgundy });
  p.text("BOOK TITLE & AUTHOR", MARGIN + 72, 118, { font: "F6", size: 7.5, color: C.forest });
  p.text("RATING (1-5)", MARGIN + 336, 118, { font: "F6", size: 7.5, color: C.mustard });
  p.text("NOTES", MARGIN + 414, 118, { font: "F6", size: 7.5, color: C.forest });
  p.line(MARGIN + 10, 124, PAGE_W - MARGIN - 10, 124, { stroke: C.burgundy, lw: 0.7 });
  for (let i = 0; i < 16; i++) {
    const y = 136 + i * 37;
    p.checkbox(MARGIN + 14, y, 8.5, C.burgundy);
    p.text("Done", MARGIN + 26, y + 7, { font: "F4", size: 6.5, color: C.muted });
    p.line(MARGIN + 70, y + 10, MARGIN + 324, y + 10, { stroke: C.line, lw: 0.55 });
    p.line(MARGIN + 70, y + 24, MARGIN + 324, y + 24, { stroke: C.line, lw: 0.4 });
    for (let s = 0; s < 5; s++) {
      p.circle(MARGIN + 340 + s * 13, y + 7, 4.2, { stroke: C.mustard, lw: 0.7 });
    }
    p.line(MARGIN + 412, y + 10, PAGE_W - MARGIN - 12, y + 10, { stroke: C.line, lw: 0.55 });
    p.line(MARGIN + 412, y + 24, PAGE_W - MARGIN - 12, y + 24, { stroke: C.line, lw: 0.4 });
  }
}

// Page 6: Movies & Series Watched
{
  const p = pages[P.movies];
  drawAdventureHeader(p, "Adventure Tracker 4 of 9", "Movies & Series Watched");
  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 642, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("WATCHED", MARGIN + 12, 118, { font: "F6", size: 7.5, color: C.terracotta });
  p.text("TITLE (MOVIE / SERIES)", MARGIN + 72, 118, { font: "F6", size: 7.5, color: C.forest });
  p.text("RATING", MARGIN + 336, 118, { font: "F6", size: 7.5, color: C.mustard });
  p.text("THOUGHTS", MARGIN + 414, 118, { font: "F6", size: 7.5, color: C.forest });
  p.line(MARGIN + 10, 124, PAGE_W - MARGIN - 10, 124, { stroke: C.forest, lw: 0.7 });
  for (let i = 0; i < 16; i++) {
    const y = 136 + i * 37;
    p.checkbox(MARGIN + 14, y, 8.5, C.forest);
    p.text("M / S", MARGIN + 27, y + 7, { font: "F4", size: 6.5, color: C.muted });
    p.line(MARGIN + 70, y + 12, MARGIN + 324, y + 12, { stroke: C.line, lw: 0.55 });
    for (let s = 0; s < 5; s++) {
      p.circle(MARGIN + 340 + s * 13, y + 7, 4.2, { stroke: C.mustard, lw: 0.7 });
    }
    p.line(MARGIN + 412, y + 12, PAGE_W - MARGIN - 12, y + 12, { stroke: C.line, lw: 0.55 });
  }
}

// Page 7: New Skills & Recipes Tried
{
  const p = pages[P.skillsRecipes];
  drawAdventureHeader(p, "Adventure Trackers 5 & 6", "New Skills & Recipes Tried");

  // Top: New Skills
  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 300, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("NEW SKILLS I'M LEARNING (SHADE PROGRESS BAR 0% -> 100%)", MARGIN + 12, 118, {
    font: "F5",
    size: 9.5,
    color: C.forest,
  });
  for (let i = 0; i < 7; i++) {
    const y = 138 + i * 36;
    p.text(`Skill ${i + 1}:`, MARGIN + 12, y + 8, { font: "F6", size: 7.5, color: C.terracotta });
    p.line(MARGIN + 58, y + 9, MARGIN + 280, y + 9, { stroke: C.line, lw: 0.6 });
    // 10-segment progress bar
    for (let seg = 0; seg < 10; seg++) {
      p.rect(MARGIN + 292 + seg * 12, y, 10, 10, { fill: C.parchment, stroke: C.forest, lw: 0.5 });
    }
    p.text("Notes:", MARGIN + 422, y + 8, { font: "F4", size: 7, color: C.muted });
    p.line(MARGIN + 450, y + 9, PAGE_W - MARGIN - 12, y + 9, { stroke: C.line, lw: 0.5 });
  }

  // Bottom: Recipes I've Tried
  p.roundRect(MARGIN, 412, PAGE_W - 2 * MARGIN, 328, 8, { fill: C.cream, stroke: C.terracotta, lw: 0.8 });
  p.text("RECIPES I'VE TRIED IN 2027", MARGIN + 12, 432, { font: "F5", size: 9.5, color: C.terracotta });
  for (let i = 0; i < 8; i++) {
    const y = 450 + i * 35;
    p.checkbox(MARGIN + 12, y, 8.5, C.terracotta);
    p.line(MARGIN + 28, y + 9, MARGIN + 240, y + 9, { stroke: C.line, lw: 0.55 });
    p.text("Cuisine:", MARGIN + 250, y + 8, { font: "F4", size: 7, color: C.muted });
    p.line(MARGIN + 286, y + 9, MARGIN + 365, y + 9, { stroke: C.line, lw: 0.5 });
    for (let s = 0; s < 5; s++) {
      p.circle(MARGIN + 382 + s * 12, y + 5, 3.8, { stroke: C.mustard, lw: 0.65 });
    }
    p.line(MARGIN + 448, y + 9, PAGE_W - MARGIN - 12, y + 9, { stroke: C.line, lw: 0.5 });
  }
}

// Page 8: Things I'm Proud Of & Memories Worth Keeping
{
  const p = pages[P.proudMemories];
  drawAdventureHeader(p, "Adventure Trackers 7 & 8", "Proud Moments & Kept Memories");

  p.roundRect(MARGIN, 98, PAGE_W - 2 * MARGIN, 305, 8, { fill: C.mustardSoft, stroke: C.mustard, lw: 0.85 });
  p.text("THINGS I'M PROUD OF", MARGIN + 12, 118, { font: "F5", size: 10, color: C.burgundy });
  for (let i = 0; i < 6; i++) {
    const y = 136 + i * 43;
    p.text("*", MARGIN + 14, y + 8, { font: "F2", size: 12, color: C.terracotta });
    p.line(MARGIN + 28, y + 8, PAGE_W - MARGIN - 105, y + 8, { stroke: C.muted, lw: 0.55 });
    p.text("Date: ________", PAGE_W - MARGIN - 96, y + 8, { font: "F6", size: 7, color: C.muted });
    p.line(MARGIN + 28, y + 25, PAGE_W - MARGIN - 14, y + 25, { stroke: C.line, lw: 0.5 });
  }

  p.roundRect(MARGIN, 418, PAGE_W - 2 * MARGIN, 322, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8, dash: [5, 3] });
  p.text("MEMORIES WORTH KEEPING", MARGIN + 12, 438, { font: "F5", size: 10, color: C.burgundy });
  for (let i = 0; i < 6; i++) {
    const y = 456 + i * 45;
    p.roundRect(MARGIN + 12, y, PAGE_W - 2 * MARGIN - 24, 38, 5, { fill: C.parchment, stroke: C.line, lw: 0.5 });
    p.text("Date & Tag:", MARGIN + 20, y + 13, { font: "F6", size: 7, color: C.terracotta });
    p.line(MARGIN + 82, y + 13, PAGE_W - MARGIN - 22, y + 13, { stroke: C.line, lw: 0.5 });
    p.line(MARGIN + 20, y + 28, PAGE_W - MARGIN - 22, y + 28, { stroke: C.line, lw: 0.5 });
  }
}

// Page 9: 2027 Photo Wall (6 Polaroids)
{
  const p = pages[P.photoWall];
  drawAdventureHeader(p, "Adventure Tracker 9 of 9", "2027 Polaroid Photo Wall");
  const pw = 166;
  const ph = 200;
  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = MARGIN + col * (pw + 22);
    const y = 112 + row * (ph + 28);
    p.roundRect(x, y, pw, ph, 6, { fill: C.white, stroke: C.forest, lw: 0.7 });
    p.washiTape(x + pw / 2 - 22, y - 5, 44, 10);
    p.rect(x + 12, y + 14, pw - 24, 126, { fill: C.parchment, stroke: C.line, lw: 0.6 });
    p.text("Paste Photo / Sketch", x, y + 78, { font: "F3", size: 8.5, color: C.muted, align: "center", maxWidth: pw });
    p.line(x + 14, y + 162, x + pw - 14, y + 162, { stroke: C.line, lw: 0.55 });
    p.text("Date & Place:", x + 14, y + 184, { font: "F6", size: 6.8, color: C.terracotta });
    p.line(x + 76, y + 184, x + pw - 14, y + 184, { stroke: C.line, lw: 0.45 });
  }
  p.text("Tip: Print snapshots at 2.3 x 1.75 inches or draw directly inside each Polaroid frame.", PAGE_W / 2, 725, {
    font: "F3",
    size: 9,
    color: C.muted,
    align: "center",
  });
}

// Page 10: Achievement Passport (16 Stamps)
{
  const p = pages[P.passport];
  drawAdventureHeader(p, "Gamification A · Collectible Ink Stamps", "2027 Achievement Passport");
  p.text("Colour or date each passport seal as you unlock the milestone in your 2027 adventure.", MARGIN, 98, {
    font: "F3",
    size: 9,
    color: C.muted,
  });

  const bw = 128;
  const bh = 148;
  for (let i = 0; i < ACHIEVEMENTS.length; i++) {
    const a = ACHIEVEMENTS[i];
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = MARGIN + col * (bw + 10);
    const y = 112 + row * (bh + 10);
    p.roundRect(x, y, bw, bh, 8, { fill: C.cream, stroke: a.color, lw: 0.85, dash: [4, 3] });
    p.circle(x + bw / 2, y + 40, 24, { fill: C.parchment, stroke: a.color, lw: 1.4 });
    p.circle(x + bw / 2, y + 40, 19, { stroke: a.color, lw: 0.5, dash: [2, 2] });
    p.text(a.code, x + bw / 2, y + 38, { font: "F6", size: 7.5, color: a.color, align: "center" });
    p.text("*", x + bw / 2, y + 50, { font: "F2", size: 12, color: a.color, align: "center" });

    p.text(a.title, x + 6, y + 80, { font: "F2", size: 9, color: C.forest, align: "center", maxWidth: bw - 12 });
    p.wrapText(a.desc, x + 8, y + 95, 22, 10, { font: "F4", size: 7, color: C.muted });
    p.text("Earned: ________", x + 8, y + 136, { font: "F6", size: 6.5, color: C.terracotta });
  }
}

// Page 11: Memory Jar & Random Side Quests
{
  const p = pages[P.memoryJarQuests];
  drawAdventureHeader(p, "Gamification B & C · Keepsake Jar & Challenges", "Memory Jar & Side Quests");

  // Left: Illustrated Glass Memory Jar + slips
  p.roundRect(MARGIN, 100, 260, 640, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8 });
  p.text("2027 MEMORY JAR", MARGIN + 12, 120, { font: "F5", size: 10.5, color: C.burgundy });
  p.text("Jot happy moments here & review in Dec!", MARGIN + 12, 134, { font: "F3", size: 8, color: C.muted });

  // Jar graphic
  p.roundRect(MARGIN + 72, 148, 116, 14, 4, { fill: C.terracotta, stroke: C.ink, lw: 0.7 }); // lid
  p.roundRect(MARGIN + 52, 162, 156, 152, 18, { fill: C.sageSoft, stroke: C.forest, lw: 1.2 });
  const slipColors = [C.mustardSoft, C.cream, [0.96, 0.85, 0.81], [0.93, 0.84, 0.86], C.sageSoft];
  for (let s = 0; s < 9; s++) {
    const sx = MARGIN + 66 + (s % 3) * 44;
    const sy = 266 - Math.floor(s / 3) * 30;
    p.roundRect(sx, sy, 36, 20, 3, { fill: slipColors[s % slipColors.length], stroke: C.muted, lw: 0.5 });
    p.text("*", sx, sy + 14, { font: "F2", size: 10, color: C.burgundy, align: "center", maxWidth: 36 });
  }

  // Blank Memory Slips
  p.text("KEEPSAKE SLIPS TO FILL", MARGIN + 12, 334, { font: "F6", size: 7.5, color: C.forest });
  for (let i = 0; i < 8; i++) {
    const sy = 344 + i * 48;
    p.roundRect(MARGIN + 12, sy, 236, 40, 5, { fill: slipColors[i % slipColors.length], stroke: C.muted, lw: 0.5 });
    p.text("Date: ________", MARGIN + 18, sy + 13, { font: "F6", size: 6.5, color: C.burgundy });
    p.line(MARGIN + 78, sy + 14, MARGIN + 240, sy + 14, { stroke: C.muted, lw: 0.4 });
    p.line(MARGIN + 18, sy + 30, MARGIN + 240, sy + 30, { stroke: C.muted, lw: 0.4 });
  }

  // Right: Random Side Quests Deck
  const qx = MARGIN + 272;
  p.roundRect(qx, 100, PAGE_W - qx - MARGIN, 640, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("18 SIDE QUEST MINI-CHALLENGES", qx + 12, 120, { font: "F5", size: 10.5, color: C.forest });
  p.text("Pick one at random whenever a day needs a spark!", qx + 12, 134, { font: "F3", size: 8, color: C.muted });
  SIDE_QUESTS.forEach((sq, idx) => {
    const sy = 148 + idx * 32.5;
    p.checkbox(qx + 12, sy, 8.5, C.forest);
    p.wrapText(sq, qx + 26, sy + 6.5, 50, 9.2, { font: "F4", size: 7.0, color: C.ink });
    p.line(qx + 12, sy + 27, PAGE_W - MARGIN - 12, sy + 27, { stroke: C.line, lw: 0.35 });
  });
}

// Page 12: Letter to December Me
{
  const p = pages[P.decemberLetter];
  drawAdventureHeader(p, "Gamification D · Time-Locked Capsule", "Letter to December Me");
  p.roundRect(MARGIN, 102, PAGE_W - 2 * MARGIN, 638, 10, { fill: C.cream, stroke: C.burgundy, lw: 1.2, dash: [6, 4] });
  p.airmailBar(MARGIN + 14, 112, PAGE_W - 2 * MARGIN - 28);

  p.circle(PAGE_W - MARGIN - 44, 152, 22, { fill: C.burgundy, stroke: C.mustard, lw: 1.2 });
  p.text("DEC", PAGE_W - MARGIN - 44, 150, { font: "F6", size: 8, color: C.cream, align: "center" });
  p.text("31", PAGE_W - MARGIN - 44, 162, { font: "F2", size: 11, color: C.mustardSoft, align: "center" });

  p.text("Write this at the beginning of 2027. Fold, seal & open on 31 December 2027.", MARGIN + 20, 142, {
    font: "F3",
    size: 9.5,
    color: C.terracotta,
  });
  p.text("Date Written: ____________________", MARGIN + 20, 162, { font: "F6", size: 8, color: C.muted });

  p.text("Dear December Me,", MARGIN + 20, 198, { font: "F3", size: 16, color: C.burgundy });
  p.ruledLines(MARGIN + 20, 228, PAGE_W - 2 * MARGIN - 40, 21, 22);

  p.text("With hope & curiosity,", MARGIN + 20, 696, { font: "F3", size: 13, color: C.forest });
  p.line(MARGIN + 20, 722, 260, 722, { stroke: C.forest, lw: 0.7 });
  p.text("Signature (January Me)", MARGIN + 20, 733, { font: "F6", size: 7, color: C.muted });
}

// ============================================================
// 12 MONTHLY CHAPTERS (24 Pages: Pages 13..36)
// ============================================================
for (let m = 0; m < 12; m++) {
  const mt = MONTH_THEMES[m];
  const leftP = pages[monthPageIdx(m)];
  const rightP = pages[monthPageIdx(m) + 1];

  // --- Left Spread: Calendar + Theme + Focus + Goals + Important Dates ---
  leftP.parchmentBase({ footerLabel: `${MONTH_NAMES[m]} 2027 · Page 1 of 2` });
  leftP.navPill(MARGIN, 28, 74, "Dashboard", P.dashboardMap);
  leftP.navPill(MARGIN + 80, 28, 68, "Prev Mo", m > 0 ? monthPageIdx(m - 1) : P.dashboardMap);
  leftP.navPill(MARGIN + 154, 28, 68, "Next Mo", m < 11 ? monthPageIdx(m + 1) : P.decemberLetter);
  leftP.navPill(MARGIN + 228, 28, 80, "Month Pg 2", monthPageIdx(m) + 1, mt.accent, C.cream);
  const firstDayIso = fmtIso(2027, m, 1);
  leftP.navPill(MARGIN + 314, 28, 92, `1 ${MONTH_SHORT[m]} Daily`, dayIsoToPageIdx[firstDayIso]);

  // Seasonal Header Card
  leftP.roundRect(MARGIN, 52, PAGE_W - 2 * MARGIN, 86, 8, { fill: mt.bg, stroke: mt.accent, lw: 1 });
  leftP.text(`${mt.chapter.toUpperCase()}  |  ${mt.season.toUpperCase()}`, MARGIN + 14, 70, {
    font: "F6",
    size: 8,
    color: mt.accent,
  });
  leftP.text(`${MONTH_NAMES[m]} 2027`, MARGIN + 14, 96, { font: "F2", size: 26, color: C.forest });
  leftP.text(`Theme: ${mt.theme}   (or customize): ________________________`, MARGIN + 14, 114, {
    font: "F3",
    size: 9,
    color: C.ink,
  });
  leftP.text("Monthly Focus:", MARGIN + 14, 129, { font: "F5", size: 8, color: mt.accent });
  leftP.line(MARGIN + 86, 130, PAGE_W - MARGIN - 14, 130, { stroke: mt.accent, lw: 0.5 });

  // Accurate 2027 Monthly Calendar Grid (Monday-first, clickable dates!)
  const calY = 148;
  const cellW = (PAGE_W - 2 * MARGIN) / 7;
  const firstWd = mondayFirstWeekday(firstDayIso);
  const dim = DAYS_IN_MONTH_2027[m];
  const rowsNeeded = Math.ceil((firstWd + dim) / 7);
  const cellH = rowsNeeded === 6 ? 48 : 56;

  // Day headers
  WEEKDAYS_SHORT.forEach((wd, idx) => {
    const hx = MARGIN + idx * cellW;
    leftP.rect(hx, calY, cellW, 18, { fill: mt.accent });
    leftP.text(wd.toUpperCase(), hx, calY + 12, {
      font: "F6",
      size: 7.5,
      color: C.cream,
      align: "center",
      maxWidth: cellW,
    });
  });

  for (let cell = 0; cell < rowsNeeded * 7; cell++) {
    const col = cell % 7;
    const row = Math.floor(cell / 7);
    const cx = MARGIN + col * cellW;
    const cy = calY + 18 + row * cellH;
    const dayNum = cell - firstWd + 1;
    const inMonth = dayNum >= 1 && dayNum <= dim;

    leftP.rect(cx, cy, cellW, cellH, {
      fill: inMonth ? C.cream : C.parchment,
      stroke: C.line,
      lw: 0.55,
    });

    if (inMonth) {
      const iso = fmtIso(2027, m, dayNum);
      leftP.text(String(dayNum), cx + 5, cy + 13, { font: "F2", size: 10, color: mt.accent });
      leftP.addLink(cx, cy, cellW, cellH, dayIsoToPageIdx[iso]);
    }
  }

  // Bottom Split: Main Goals & Important Dates
  const bottomY = calY + 18 + rowsNeeded * cellH + 14;
  const boxH = PAGE_H - 46 - bottomY;
  const halfW = (PAGE_W - 2 * MARGIN - 12) / 2;

  leftP.roundRect(MARGIN, bottomY, halfW, boxH, 8, { fill: C.cream, stroke: mt.accent, lw: 0.8 });
  leftP.text("MAIN GOALS", MARGIN + 12, bottomY + 18, { font: "F5", size: 9.5, color: mt.accent });
  const goalRows = Math.floor((boxH - 30) / 22);
  for (let i = 0; i < goalRows; i++) {
    const gy = bottomY + 32 + i * 22;
    leftP.checkbox(MARGIN + 12, gy, 8.5, mt.accent);
    leftP.line(MARGIN + 26, gy + 8.5, MARGIN + halfW - 12, gy + 8.5, { stroke: C.line, lw: 0.5 });
  }

  const dx = MARGIN + halfW + 12;
  leftP.roundRect(dx, bottomY, halfW, boxH, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8 });
  leftP.text("IMPORTANT DATES", dx + 12, bottomY + 18, { font: "F5", size: 9.5, color: C.burgundy });
  for (let i = 0; i < goalRows; i++) {
    const gy = bottomY + 32 + i * 22;
    leftP.text("Day __:", dx + 12, gy + 8, { font: "F6", size: 7, color: C.terracotta });
    leftP.line(dx + 46, gy + 8.5, dx + halfW - 12, gy + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // --- Right Spread: Bucket List, Media to Try, Spending Tracker, Memories, End-of-Month Reflection ---
  rightP.parchmentBase({ footerLabel: `${MONTH_NAMES[m]} 2027 · Page 2 of 2` });
  rightP.navPill(MARGIN, 28, 74, "Dashboard", P.dashboardMap);
  rightP.navPill(MARGIN + 80, 28, 84, "Month Cal", monthPageIdx(m), mt.accent, C.cream);
  rightP.navPill(MARGIN + 170, 28, 78, "Next Mo", m < 11 ? monthPageIdx(m + 1) : P.decemberLetter);

  rightP.text(`${MONTH_NAMES[m]} 2027 · Trackers & Reflection`, MARGIN, 68, {
    font: "F2",
    size: 20,
    color: C.forest,
  });

  // Top Split: Monthly Bucket List & Books/Movies/Recipes
  rightP.roundRect(MARGIN, 84, halfW, 182, 8, { fill: C.cream, stroke: mt.accent, lw: 0.8 });
  rightP.text("MONTHLY BUCKET LIST", MARGIN + 12, 102, { font: "F5", size: 9, color: mt.accent });
  for (let i = 0; i < 7; i++) {
    const by = 116 + i * 21;
    rightP.checkbox(MARGIN + 12, by, 8.5, mt.accent);
    rightP.line(MARGIN + 26, by + 8.5, MARGIN + halfW - 12, by + 8.5, { stroke: C.line, lw: 0.5 });
  }

  rightP.roundRect(dx, 84, halfW, 182, 8, { fill: C.cream, stroke: C.terracotta, lw: 0.8 });
  rightP.text("BOOKS / MOVIES / RECIPES TO TRY", dx + 12, 102, { font: "F5", size: 8.5, color: C.terracotta });
  for (let i = 0; i < 7; i++) {
    const by = 116 + i * 21;
    rightP.checkbox(dx + 12, by, 8.5, C.terracotta);
    rightP.text("[B/M/R]", dx + 24, by + 7, { font: "F6", size: 6.2, color: C.muted });
    rightP.line(dx + 56, by + 8.5, dx + halfW - 12, by + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // Middle Split: Spending Tracker & Monthly Memories
  rightP.roundRect(MARGIN, 278, 310, 224, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  rightP.text("SPENDING TRACKER", MARGIN + 12, 296, { font: "F5", size: 9.5, color: C.forest });
  rightP.text("Budget: ________", MARGIN + 190, 296, { font: "F6", size: 7.5, color: C.burgundy });
  rightP.text("DATE", MARGIN + 12, 312, { font: "F6", size: 6.8, color: C.muted });
  rightP.text("ITEM & CATEGORY", MARGIN + 58, 312, { font: "F6", size: 6.8, color: C.muted });
  rightP.text("AMOUNT", MARGIN + 252, 312, { font: "F6", size: 6.8, color: C.muted });
  for (let i = 0; i < 8; i++) {
    const sy = 330 + i * 19;
    rightP.line(MARGIN + 12, sy, MARGIN + 52, sy, { stroke: C.line, lw: 0.45 });
    rightP.line(MARGIN + 58, sy, MARGIN + 244, sy, { stroke: C.line, lw: 0.45 });
    rightP.line(MARGIN + 250, sy, MARGIN + 298, sy, { stroke: C.line, lw: 0.45 });
  }
  rightP.text("TOTAL SPENT: ______________", MARGIN + 160, 492, { font: "F6", size: 7.8, color: C.burgundy });

  const mx = MARGIN + 322;
  const mw = PAGE_W - MARGIN - mx;
  rightP.roundRect(mx, 278, mw, 224, 8, { fill: C.mustardSoft, stroke: C.mustard, lw: 0.8 });
  rightP.text("MONTHLY MEMORIES", mx + 12, 296, { font: "F5", size: 9.5, color: C.burgundy });
  rightP.ruledLines(mx + 12, 322, mw - 24, 9, 19, C.muted);

  // Bottom: End-of-Month Reflection
  rightP.roundRect(MARGIN, 514, PAGE_W - 2 * MARGIN, 232, 8, { fill: mt.bg, stroke: mt.accent, lw: 0.9, dash: [5, 3] });
  rightP.text("END-OF-MONTH REFLECTION", MARGIN + 12, 534, { font: "F5", size: 10, color: mt.accent });
  rightP.text(`Prompt: ${mt.prompt}`, MARGIN + 170, 534, { font: "F3", size: 8, color: C.muted });

  const prompts = [
    "Best Moment of the Month:",
    "Biggest Lesson Learnt:",
    "What I'm Most Grateful For:",
    "Intention for Next Month:",
  ];
  prompts.forEach((lbl, idx) => {
    const ry = 556 + idx * 46;
    rightP.text(lbl, MARGIN + 12, ry, { font: "F5", size: 8, color: C.forest });
    rightP.line(MARGIN + 12, ry + 16, PAGE_W - MARGIN - 12, ry + 16, { stroke: C.muted, lw: 0.5 });
    rightP.line(MARGIN + 12, ry + 32, PAGE_W - MARGIN - 12, ry + 32, { stroke: C.line, lw: 0.45 });
  });
}

// ============================================================
// 53 WEEKLY PLANNER SPREADS (Pages 37..89)
// ============================================================
weeks2027.forEach((wk, wIdx) => {
  const p = pages[weekPageIdx(wIdx)];
  const midDay = wk.days.find((d) => d.in2027) || wk.days[0];
  p.parchmentBase({ footerLabel: `Week ${wk.num} of ${weeks2027.length} · ${wk.startIso} to ${wk.endIso}` });

  p.navPill(MARGIN, 26, 70, "Dashboard", P.dashboardMap);
  p.navPill(MARGIN + 76, 26, 62, "Prev Wk", wIdx > 0 ? weekPageIdx(wIdx - 1) : P.dashboardMap);
  p.navPill(MARGIN + 144, 26, 62, "Next Wk", wIdx < weeks2027.length - 1 ? weekPageIdx(wIdx + 1) : P.decemberLetter);
  p.navPill(MARGIN + 212, 26, 78, `${MONTH_SHORT[midDay.m]} Cal`, monthPageIdx(midDay.m));

  p.text(`WEEK ${wk.num} OF ${weeks2027.length}  |  2027 WEEKLY PLANNER`, MARGIN, 60, {
    font: "F6",
    size: 8,
    color: C.terracotta,
  });
  p.text(
    `${wk.days[0].d} ${MONTH_SHORT[wk.days[0].m]} ${wk.days[0].y} - ${wk.days[6].d} ${MONTH_SHORT[wk.days[6].m]} ${wk.days[6].y}`,
    MARGIN,
    82,
    { font: "F2", size: 22, color: C.forest }
  );

  // Top Row: Main Quest & Three Weekly Goals
  p.roundRect(MARGIN, 94, 232, 92, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.85, dash: [4, 3] });
  p.text("THIS WEEK'S MAIN QUEST", MARGIN + 10, 110, { font: "F6", size: 7.5, color: C.burgundy });
  p.checkbox(MARGIN + 10, 120, 10, C.burgundy);
  p.line(MARGIN + 26, 130, MARGIN + 220, 130, { stroke: C.line, lw: 0.55 });
  p.ruledLines(MARGIN + 10, 152, 210, 2, 18);

  const gx = MARGIN + 244;
  p.roundRect(gx, 94, PAGE_W - gx - MARGIN, 92, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("THREE WEEKLY GOALS", gx + 10, 110, { font: "F6", size: 7.5, color: C.forest });
  for (let i = 0; i < 3; i++) {
    const gy = 122 + i * 21;
    p.text(`0${i + 1}`, gx + 10, gy + 7.5, { font: "F6", size: 7.5, color: C.terracotta });
    p.checkbox(gx + 26, gy, 9, C.forest);
    p.line(gx + 40, gy + 8.5, PAGE_W - MARGIN - 10, gy + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // Monday to Sunday Overview (7 boxes across 2 neat rows: Mon-Thu, Fri-Sun + Look Forward)
  p.text("MONDAY TO SUNDAY OVERVIEW (CLICK ANY 2027 DAY TO OPEN ITS DAILY PAGE)", MARGIN, 202, {
    font: "F6",
    size: 7.5,
    color: C.forest,
  });
  const dayBoxW = (PAGE_W - 2 * MARGIN - 24) / 4;
  const dayBoxH = 112;
  wk.days.forEach((d, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const bx = MARGIN + col * (dayBoxW + 8);
    const by = 210 + row * (dayBoxH + 8);
    p.roundRect(bx, by, dayBoxW, dayBoxH, 6, {
      fill: d.in2027 ? C.cream : C.parchment,
      stroke: d.in2027 ? C.forest : C.line,
      lw: 0.7,
    });
    p.text(`${d.wdShort.toUpperCase()} · ${d.d} ${MONTH_SHORT[d.m]}`, bx + 8, by + 15, {
      font: "F5",
      size: 8,
      color: d.in2027 ? C.burgundy : C.muted,
    });
    p.ruledLines(bx + 8, by + 32, dayBoxW - 16, 4, 19);
    if (d.in2027) p.addLink(bx, by, dayBoxW, dayBoxH, dayIsoToPageIdx[d.iso]);
  });

  // 8th slot in the 4x2 grid: Things to Look Forward To
  const lfx = MARGIN + 3 * (dayBoxW + 8);
  const lfy = 210 + dayBoxH + 8;
  p.roundRect(lfx, lfy, dayBoxW, dayBoxH, 6, { fill: C.mustardSoft, stroke: C.mustard, lw: 0.75 });
  p.text("LOOK FORWARD TO", lfx + 8, lfy + 15, { font: "F5", size: 7.8, color: C.burgundy });
  p.ruledLines(lfx + 8, lfy + 32, dayBoxW - 16, 4, 19, C.muted);

  // Weekly Habit Tracker
  const hy = 454;
  p.roundRect(MARGIN, hy, PAGE_W - 2 * MARGIN, 134, 8, { fill: C.cream, stroke: C.forest, lw: 0.8 });
  p.text("WEEKLY HABIT TRACKER", MARGIN + 10, hy + 16, { font: "F5", size: 9, color: C.forest });
  WEEKDAYS_SHORT.forEach((wd, i) => {
    p.text(wd[0], MARGIN + 332 + i * 28, hy + 16, { font: "F6", size: 7.5, color: C.terracotta, align: "center" });
  });
  for (let h = 0; h < 5; h++) {
    const ry = hy + 26 + h * 20;
    p.line(MARGIN + 10, ry + 12, MARGIN + 305, ry + 12, { stroke: C.line, lw: 0.5 });
    for (let d = 0; d < 7; d++) {
      p.checkbox(MARGIN + 327 + d * 28, ry + 2, 9.5, C.forest);
    }
  }

  // Bottom Reflection & Rating out of 10
  const ry = 598;
  const rw = (PAGE_W - 2 * MARGIN - 10) / 2;
  p.roundRect(MARGIN, ry, rw, 70, 8, { fill: C.cream, stroke: C.terracotta, lw: 0.75 });
  p.text("SOMETHING I NEED TO STOP POSTPONING", MARGIN + 10, ry + 15, { font: "F6", size: 7, color: C.terracotta });
  p.ruledLines(MARGIN + 10, ry + 32, rw - 20, 2, 18);

  p.roundRect(MARGIN + rw + 10, ry, rw, 70, 8, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("WEEKLY HIGHLIGHT", MARGIN + rw + 20, ry + 15, { font: "F6", size: 7.2, color: C.forest });
  p.ruledLines(MARGIN + rw + 20, ry + 32, rw - 20, 2, 18);

  p.roundRect(MARGIN, 676, 350, 68, 8, { fill: C.cream, stroke: C.sage, lw: 0.75 });
  p.text("WHAT COULD I HAVE DONE BETTER?", MARGIN + 10, 691, { font: "F6", size: 7.2, color: C.forest });
  p.ruledLines(MARGIN + 10, 708, 330, 2, 17);

  p.roundRect(MARGIN + 360, 676, PAGE_W - 2 * MARGIN - 360, 68, 8, { fill: C.cream, stroke: C.burgundy, lw: 0.8, dash: [4, 3] });
  p.text("WEEKLY RATING / 10", MARGIN + 370, 691, { font: "F6", size: 7.2, color: C.burgundy });
  for (let n = 1; n <= 10; n++) {
    const col = (n - 1) % 5;
    const row = Math.floor((n - 1) / 5);
    const nx = MARGIN + 382 + col * 30;
    const ny = 708 + row * 21;
    p.circle(nx, ny, 8.5, { fill: C.parchment, stroke: C.burgundy, lw: 0.65 });
    p.text(String(n), nx, ny + 2.8, { font: "F6", size: 7, color: C.ink, align: "center" });
  }
});

// ============================================================
// 365 DAILY PLANNER PAGES (Pages 90..454)
// ============================================================
const HOURS = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00",
];
const MOODS = ["Radiant", "Adventurous", "Calm", "Curious", "Cozy", "Determined", "Reflective", "Tired"];

allDays2027.forEach((day, idx) => {
  const p = pages[P.dailyStart + idx];
  const wkIdx = findWeekIdxForIso(day.iso);
  p.parchmentBase({ footerLabel: `Day ${pad3(day.doy)} of 365 · ${day.iso}` });

  // Top nav pills
  p.navPill(MARGIN, 26, 68, "Dashboard", P.dashboardMap);
  p.navPill(MARGIN + 73, 26, 66, MONTH_SHORT[day.m], monthPageIdx(day.m));
  p.navPill(MARGIN + 144, 26, 56, `Wk ${weeks2027[wkIdx].num}`, weekPageIdx(wkIdx));
  p.navPill(MARGIN + 205, 26, 64, "<- Prev", idx > 0 ? P.dailyStart + idx - 1 : monthPageIdx(day.m));
  p.navPill(MARGIN + 274, 26, 64, "Next ->", idx < allDays2027.length - 1 ? P.dailyStart + idx + 1 : P.decemberLetter);
  p.navPill(MARGIN + 343, 26, 66, "Passport", P.passport);

  // Date & Day Number
  p.text(`DAY ${pad3(day.doy)} OF 365`, MARGIN, 58, { font: "F6", size: 8, color: C.terracotta });
  p.text(`${day.weekday}, ${day.d} ${MONTH_NAMES[day.m]} 2027`, MARGIN, 80, {
    font: "F2",
    size: 22,
    color: C.forest,
  });

  // Mood Check strip
  p.roundRect(MARGIN, 90, PAGE_W - 2 * MARGIN, 24, 6, { fill: C.cream, stroke: C.forest, lw: 0.6 });
  p.text("MOOD CHECK:", MARGIN + 8, 105, { font: "F6", size: 7.2, color: C.burgundy });
  MOODS.forEach((m, mi) => {
    const mx = MARGIN + 72 + mi * 58;
    p.circle(mx, 102, 4, { stroke: C.forest, lw: 0.6 });
    p.text(m, mx + 7, 105, { font: "F4", size: 6.5, color: C.ink });
  });

  const leftW = 296;
  const rightX = MARGIN + leftW + 12;
  const rightW = PAGE_W - MARGIN - rightX;

  // --- LEFT COLUMN ---
  // Today's Mission
  p.roundRect(MARGIN, 122, leftW, 56, 7, { fill: C.cream, stroke: C.burgundy, lw: 0.85, dash: [4, 3] });
  p.text("TODAY'S MISSION (MOST IMPORTANT TASK)", MARGIN + 10, 136, { font: "F6", size: 7.2, color: C.burgundy });
  p.checkbox(MARGIN + 10, 148, 11, C.burgundy);
  p.line(MARGIN + 28, 159, MARGIN + leftW - 10, 159, { stroke: C.muted, lw: 0.55 });

  // Top 3 Priorities
  p.roundRect(MARGIN, 186, leftW, 88, 7, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("TOP 3 PRIORITIES", MARGIN + 10, 202, { font: "F5", size: 9, color: C.forest });
  for (let i = 0; i < 3; i++) {
    const py0 = 214 + i * 20;
    p.text(`0${i + 1}`, MARGIN + 10, py0 + 7, { font: "F6", size: 7.5, color: C.terracotta });
    p.checkbox(MARGIN + 26, py0, 8.5, C.terracotta);
    p.line(MARGIN + 40, py0 + 8.5, MARGIN + leftW - 10, py0 + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // General To-do List
  p.roundRect(MARGIN, 282, leftW, 148, 7, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("GENERAL TO-DO LIST", MARGIN + 10, 298, { font: "F5", size: 9, color: C.forest });
  for (let i = 0; i < 6; i++) {
    const ty = 310 + i * 20;
    p.checkbox(MARGIN + 10, ty, 8.5, C.forest);
    p.line(MARGIN + 24, ty + 8.5, MARGIN + leftW - 10, ty + 8.5, { stroke: C.line, lw: 0.5 });
  }

  // Hourly Schedule (06:00 - 22:00)
  p.roundRect(MARGIN, 438, leftW, 306, 7, { fill: C.cream, stroke: C.terracotta, lw: 0.75 });
  p.text("HOURLY SCHEDULE", MARGIN + 10, 454, { font: "F5", size: 9, color: C.terracotta });
  HOURS.forEach((hr, hi) => {
    const hy0 = 468 + hi * 16.5;
    p.text(hr, MARGIN + 10, hy0, { font: "F6", size: 7, color: C.muted });
    p.line(MARGIN + 40, hy0 + 1.5, MARGIN + leftW - 10, hy0 + 1.5, { stroke: C.line, lw: 0.4 });
  });

  // --- RIGHT COLUMN ---
  // I'm Grateful For (3 entries)
  p.roundRect(rightX, 122, rightW, 84, 7, { fill: C.cream, stroke: C.burgundy, lw: 0.75 });
  p.text("I'M GRATEFUL FOR...", rightX + 10, 138, { font: "F5", size: 9, color: C.burgundy });
  for (let i = 0; i < 3; i++) {
    const gy = 156 + i * 19;
    p.text(`${i + 1}.`, rightX + 10, gy, { font: "F3", size: 9, color: C.terracotta });
    p.line(rightX + 24, gy + 1.5, rightX + rightW - 10, gy + 1.5, { stroke: C.line, lw: 0.5 });
  }

  // Today's Thought
  p.roundRect(rightX, 214, rightW, 78, 7, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("TODAY'S THOUGHT", rightX + 10, 230, { font: "F5", size: 9, color: C.forest });
  p.ruledLines(rightX + 10, 248, rightW - 20, 3, 17);

  // One Thing I Learnt
  p.roundRect(rightX, 300, rightW, 66, 7, { fill: C.cream, stroke: C.mustard, lw: 0.75 });
  p.text("ONE THING I LEARNT", rightX + 10, 316, { font: "F5", size: 8.5, color: C.forest });
  p.ruledLines(rightX + 10, 334, rightW - 20, 2, 18);

  // Today's Little Win
  p.roundRect(rightX, 374, rightW, 56, 7, { fill: C.sageSoft, stroke: C.sage, lw: 0.75 });
  p.text("TODAY'S LITTLE WIN", rightX + 10, 390, { font: "F5", size: 8.5, color: C.forest });
  p.ruledLines(rightX + 10, 412, rightW - 20, 1, 18, C.muted);

  // The Brain Dump
  p.roundRect(rightX, 438, rightW, 138, 7, { fill: C.cream, stroke: C.forest, lw: 0.75 });
  p.text("THE BRAIN DUMP", rightX + 10, 454, { font: "F5", size: 9, color: C.forest });
  p.ruledLines(rightX + 10, 474, rightW - 20, 6, 18);

  // Note to Future Me
  p.roundRect(rightX, 584, rightW, 82, 7, { fill: C.mustardSoft, stroke: C.mustard, lw: 0.75 });
  p.text("NOTE TO FUTURE ME", rightX + 10, 600, { font: "F5", size: 8.5, color: C.burgundy });
  p.ruledLines(rightX + 10, 619, rightW - 20, 3, 17, C.muted);

  // Today's Plot Twist
  p.roundRect(rightX, 674, rightW, 70, 7, { fill: C.cream, stroke: C.burgundy, lw: 0.85, dash: [4, 3] });
  p.text("TODAY'S PLOT TWIST", rightX + 10, 690, { font: "F5", size: 8.5, color: C.burgundy });
  p.ruledLines(rightX + 10, 710, rightW - 20, 2, 18);
});

// ============================================================
// SERIALIZE PDF 1.4 WITH ZLIB STREAMS, INTERNAL LINKS & OUTLINES
// ============================================================
function assemblePdf(pageBuilders) {
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length; // 1-based obj number
  };

  // Reserve obj 1 (Catalog), obj 2 (Pages), obj 3..8 (Fonts)
  const catalogId = addObj("");
  const pagesId = addObj("");
  const f1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>");
  const f2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>");
  const f3 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>");
  const f4 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const f5 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const f6 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>");
  const fontDict = `/Font << /F1 ${f1} 0 R /F2 ${f2} 0 R /F3 ${f3} 0 R /F4 ${f4} 0 R /F5 ${f5} 0 R /F6 ${f6} 0 R >>`;

  // Pre-allocate Page object IDs so Link annotations can reference them
  const pageObjIds = pageBuilders.map(() => addObj(""));

  for (let i = 0; i < pageBuilders.length; i++) {
    const pb = pageBuilders[i];
    const rawStream = Buffer.from(pb.cmds.join("\n"), "latin1");
    const compressed = zlib.deflateSync(rawStream, { level: 6 });

    const streamObjId = addObj(
      `<< /Length ${compressed.length} /Filter /FlateDecode >>\nstream\n${compressed.toString("latin1")}\nendstream`
    );

    const annotIds = [];
    for (const lnk of pb.links) {
      const targetId = pageObjIds[lnk.targetPageIndex];
      const y1 = PAGE_H - lnk.topY - lnk.h;
      const y2 = PAGE_H - lnk.topY;
      const annotId = addObj(
        `<< /Type /Annot /Subtype /Link /Rect [${lnk.x.toFixed(1)} ${y1.toFixed(1)} ${(lnk.x + lnk.w).toFixed(1)} ${y2.toFixed(1)}] /Border [0 0 0] /Dest [${targetId} 0 R /Fit] >>`
      );
      annotIds.push(`${annotId} 0 R`);
    }

    const annotsStr = annotIds.length > 0 ? `/Annots [${annotIds.join(" ")}]` : "";
    objects[pageObjIds[i] - 1] =
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << ${fontDict} >> /Contents ${streamObjId} 0 R ${annotsStr} >>`;
  }

  objects[pagesId - 1] = `<< /Type /Pages /Count ${pageObjIds.length} /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] >>`;

  // Bookmarks / Outlines
  const outlineDefs = [
    { title: "Cover", page: P.cover },
    { title: "Year Dashboard & Expedition Map", page: P.dashboardMap },
    { title: "2027 Annual Compass & Goals", page: P.dashboardGoals },
    { title: "Adventure Collection (27 Things)", page: P.things27 },
    { title: "Achievement Passport (16 Stamps)", page: P.passport },
    { title: "Memory Jar & Side Quests", page: P.memoryJarQuests },
    { title: "Letter to December Me", page: P.decemberLetter },
    ...MONTH_NAMES.map((mn, m) => ({ title: `${mn} 2027 Chapter`, page: monthPageIdx(m) })),
    { title: "Weekly Planners (Weeks 1-53)", page: P.weeklyStart },
    { title: "Daily Planners (Jan 1 - Dec 31)", page: P.dailyStart },
  ];

  const outlinesRootId = addObj("");
  const outlineItemIds = outlineDefs.map(() => addObj(""));
  outlineDefs.forEach((od, idx) => {
    const prevStr = idx > 0 ? `/Prev ${outlineItemIds[idx - 1]} 0 R` : "";
    const nextStr = idx < outlineDefs.length - 1 ? `/Next ${outlineItemIds[idx + 1]} 0 R` : "";
    objects[outlineItemIds[idx] - 1] =
      `<< /Title (${esc(od.title)}) /Parent ${outlinesRootId} 0 R ${prevStr} ${nextStr} /Dest [${pageObjIds[od.page]} 0 R /Fit] >>`;
  });
  objects[outlinesRootId - 1] =
    `<< /Type /Outlines /First ${outlineItemIds[0]} 0 R /Last ${outlineItemIds[outlineItemIds.length - 1]} 0 R /Count ${outlineItemIds.length} >>`;

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R /Outlines ${outlinesRootId} 0 R /PageMode /UseOutlines >>`;

  // Assemble byte buffer
  const chunks = [Buffer.from("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n", "latin1")];
  const offsets = [0];
  let cursor = chunks[0].length;

  for (let i = 0; i < objects.length; i++) {
    offsets.push(cursor);
    const chunk = Buffer.from(`${i + 1} 0 obj\n${objects[i]}\nendobj\n`, "latin1");
    chunks.push(chunk);
    cursor += chunk.length;
  }

  const xrefOffset = cursor;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`];
  for (let i = 1; i <= objects.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  xrefLines.push(`trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);
  chunks.push(Buffer.from(xrefLines.join(""), "latin1"));

  return Buffer.concat(chunks);
}

const outPath = path.resolve(process.cwd(), "public/2027_Life_Adventure_Journal.pdf");
const pdfBuffer = assemblePdf(pages);
fs.writeFileSync(outPath, pdfBuffer);
console.log(`Generated ${outPath} (${pages.length} pages, ${(pdfBuffer.length / 1024).toFixed(1)} KB)`);
