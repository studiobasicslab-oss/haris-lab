export interface LabPortal {
  id: string;
  title: string;
  category: "games-tools" | "curiosities" | "broadcasts" | "observatory" | "digital-products";
  categoryLabel: string;
  badge: string;
  destinationType: "External Hub" | "YouTube Channel" | "Pinterest Board" | "Instagram Profile" | "Goodreads Folio" | "Internal Webapp" | "Marketplace Publisher" | "Digital Edition";
  description: string;
  actionText: string;
  href: string;
  isInternal?: boolean;
  isDownload?: boolean;
  downloadFilename?: string;
  fileSize?: string;
  pageCount?: number | string;
  accentColor: string;
  iconType: "game" | "tool" | "youtube" | "pinterest" | "instagram" | "goodreads" | "cooking" | "terminal" | "observatory" | "pdf" | "comic" | "atlas";
  meta: string;
}

export const LAB_PORTALS: LabPortal[] = [
  // --- -0.4 THE NUTRIENT ATLAS (INTERACTIVE FIELD GUIDE) ---
  {
    id: "nutrient-atlas",
    title: "The Nutrient Atlas",
    category: "curiosities",
    categoryLabel: "Apothecary Field Guide",
    badge: "Interactive Atlas",
    destinationType: "Internal Webapp",
    description: "A warm parchment field guide to 11 essential vitamins and 7 minerals — complete with Indian & global everyday foods, diet toggles, absorption tips, a random food picker, and print-ready PDF sheets.",
    actionText: "Open Nutrient Atlas",
    href: "/nutrient-atlas",
    isInternal: true,
    accentColor: "#B08D57",
    iconType: "atlas",
    meta: "haris-lab/nutrient-atlas • Printable",
  },

  // --- -0.35 2027 LIFE ADVENTURE JOURNAL (PRINTABLE PDF EDITION) ---
  {
    id: "planner-2027-pdf",
    title: "2027 Adventure Journal (Printable PDF)",
    category: "digital-products",
    categoryLabel: "Digital Editions & Printables",
    badge: "455-Page Hyperlinked PDF",
    destinationType: "Digital Edition",
    description: "Download the complete 455-page printable & GoodNotes-ready 2027 Life Adventure Journal PDF: Year Map, 365 daily spreads, 53 weekly planners, 12 seasonal monthly chapters, 9 trackers, Achievement Passport, Memory Jar, Side Quests & Letter to December Me.",
    actionText: "Download Free PDF",
    href: "/2027_Life_Adventure_Journal.pdf",
    downloadFilename: "2027_Life_Adventure_Journal.pdf",
    isDownload: true,
    fileSize: "2.2 MB",
    pageCount: 455,
    accentColor: "#7A2838",
    iconType: "pdf",
    meta: "455 Pages • 2.2 MB • Hyperlinked PDF",
  },

  // --- -0.3 2027 LIFE ADVENTURE JOURNAL ---
  {
    id: "planner-2027",
    title: "2027 – The Life Adventure Journal",
    category: "digital-products",
    categoryLabel: "Interactive 2027 Planner",
    badge: "365-Day Almanac",
    destinationType: "Internal Webapp",
    description: "A vintage-explorer 2027 digital planner & scrapbook: Year Dashboard with illustrated expedition map, 365 daily spreads, weekly & monthly chapters, 9 collection trackers, Achievement Passport, Memory Jar, Random Side Quests, and a time-locked Letter to December Me.",
    actionText: "Open 2027 Journal",
    href: "/planner-2027",
    isInternal: true,
    accentColor: "#244738",
    iconType: "observatory",
    meta: "haris-lab/planner-2027 • Local Save",
  },

  // --- -0.2 CHRISTMAS CORNER (SEASONAL EDITORIAL HUB) ---
  {
    id: "christmas-corner",
    title: "Christmas Corner",
    category: "curiosities",
    categoryLabel: "Festive Collection",
    badge: "1 December Launch",
    destinationType: "Internal Webapp",
    description: "Classic Christmas editorial hub on Hari's Lab: a 25-day festive activity calendar, Christmas bucket list, printable cards & wishes, INR & international gift guide, and holiday planners.",
    actionText: "Explore Christmas Corner",
    href: "/christmas-corner",
    isInternal: true,
    accentColor: "#8B2635",
    iconType: "observatory",
    meta: "haris-lab/christmas-corner",
  },

  // --- -0.1 THE CHRISTMAS TABLE (INTERNATIONAL COOKBOOK) ---
  {
    id: "the-christmas-table",
    title: "The Christmas Table",
    category: "digital-products",
    categoryLabel: "International Cookbook",
    badge: "47 Recipes · 8 Chapters PDF",
    destinationType: "Internal Webapp",
    description: "An international Christmas cookbook across 8 chapters—complete with all 47 kitchen-tested recipes (Beef & Mushroom Wellington, Panettone, Roast Turkey, Stollen, Zimtsterne & more) plus a free downloadable PDF.",
    actionText: "Open The Christmas Table",
    href: "/christmas-corner/recipes",
    isInternal: true,
    accentColor: "#234331",
    iconType: "cooking",
    meta: "47 Recipes • 8 Chapters • Free PDF",
  },

  // --- 0. GAMIFY YOUR LIFE (DIGITAL PRODUCT - INTERNAL VERCEL APP) ---
  {
    id: "gamify-life",
    title: "Gamify Your Life",
    category: "digital-products",
    categoryLabel: "Digital Products",
    badge: "Interactive RPG PWA",
    destinationType: "Internal Webapp",
    description: "Turn your daily life into a retro 8-bit RPG adventure. Level up 7 core stats (Knowledge, Health, Focus, Creativity, Social, Discipline, Kindness), complete daily missions, redeem earned rewards, and keep cozy campfire streaks.",
    actionText: "Play Gamify Life",
    href: "/gamify-life",
    isInternal: true,
    accentColor: "#fbbf24",
    iconType: "game",
    meta: "Vercel Native • Offline PWA Save",
  },

  // --- 0.1 THE COMPLETE THANKSGIVING COOKBOOK (DIGITAL PRODUCT - E-BOOK) ---
  {
    id: "thanksgiving-cookbook",
    title: "The Complete Thanksgiving Cookbook",
    category: "digital-products",
    categoryLabel: "Holiday Digital Product",
    badge: "Free 76 MB PDF E-Book",
    destinationType: "Internal Webapp",
    description: "Your ultimate holiday culinary master guide. Features roast turkey mastery, savory stuffing, herb pan gravies, spiced pumpkin pies, festive sides, and holiday mocktails in a high-resolution printable PDF.",
    actionText: "Explore Cookbook",
    href: "/digital-products#thanksgiving-cookbook",
    isInternal: true,
    accentColor: "#f97316",
    iconType: "cooking",
    meta: "Vercel Native • Free PDF",
  },

  // --- 1. THE GAMES PORTFOLIO ---
  {
    id: "games-portal",
    title: "The Arcade Portfolio",
    category: "games-tools",
    categoryLabel: "Games & Entertainment",
    badge: "16+ Playable Games",
    destinationType: "External Hub",
    description: "Our complete interactive game parlor. Features Celestial Cartographer, Stickman Runner, Sequence Conductor, Only One Rule, Perfect Shape, and puzzle challenges.",
    actionText: "Enter Games Arcade",
    href: "https://studiobasicslab-oss.github.io/Games/",
    isInternal: false,
    accentColor: "#6366f1",
    iconType: "game",
    meta: "studiobasicslab-oss.github.io/Games",
  },

  // --- 2. LABORATORY TOOLS & UTILITIES ---
  {
    id: "tools-portal",
    title: "Laboratory Instruments & Tools",
    category: "games-tools",
    categoryLabel: "Productivity & Utilities",
    badge: "Active Toolsets",
    destinationType: "External Hub",
    description: "A dedicated repository for utility toolsets: the Space Journey Study Timer with NASA telemetry HUD, Corporate Jargon Decoder, Desktop Minion Pet, and automation formulas.",
    actionText: "Explore Tools Directory",
    href: "https://studiobasicslab-oss.github.io/Tools/",
    isInternal: false,
    accentColor: "#06b6d4",
    iconType: "tool",
    meta: "studiobasicslab-oss.github.io/Tools",
  },

  // --- 3. DIGITAL PRODUCTS: THE AUTUMN JOURNAL & PLANNER ---
  {
    id: "autumn-journal-planner",
    title: "The Autumn Seasonal Journal & Planner",
    category: "digital-products",
    categoryLabel: "Digital Editions & Printables",
    badge: "37-Page Printable Folio",
    destinationType: "Digital Edition",
    description: "A comprehensive 37-page companion and guided planner for thoughtful autumn living. Features 30-day journaling prompts, seasonal habit trackers, ritual spaces, and mindful reflection spreads.",
    actionText: "Download Free PDF",
    href: "/autumn_seasonal_journal_planner.pdf",
    downloadFilename: "Autumn_Seasonal_Journal_Planner.pdf",
    isDownload: true,
    fileSize: "3.2 MB",
    pageCount: 37,
    accentColor: "#f97316",
    iconType: "pdf",
    meta: "37 Pages • 3.2 MB • Printable PDF",
  },

  // --- 4. DIGITAL PRODUCTS: 52 WEEKENDS UNPLUGGED ---
  {
    id: "52-weekends-unplugged",
    title: "52 Weekends Unplugged",
    category: "digital-products",
    categoryLabel: "Digital Editions & Printables",
    badge: "16-Page Field Guide",
    destinationType: "Digital Edition",
    description: "A curated 16-page printable guide featuring 52 creative offline itineraries, tactile rituals, and analogue challenges to reclaim your focus and disconnect from the screen every weekend.",
    actionText: "Download Free PDF",
    href: "/52_weekends_unplugged.pdf",
    downloadFilename: "52_Weekends_Unplugged.pdf",
    isDownload: true,
    fileSize: "1.4 MB",
    pageCount: 16,
    accentColor: "#10b981",
    iconType: "pdf",
    meta: "16 Pages • 1.4 MB • Printable PDF",
  },

  // --- 5. A MINUTE OF KNOWLEDGE (YOUTUBE) ---
  {
    id: "youtube-channel",
    title: "A Minute of Knowledge",
    category: "broadcasts",
    categoryLabel: "Broadsheet Broadcasts",
    badge: "YouTube Channel",
    destinationType: "YouTube Channel",
    description: "Central archival channel of short-form educational records. Handcrafted briefings on flag histories, world maps, conversational economics, and global curiosities.",
    actionText: "Inspect YouTube Channel",
    href: "https://www.youtube.com/@AMinuteofKnowledge-c6k",
    isInternal: false,
    accentColor: "#ef4444",
    iconType: "youtube",
    meta: "youtube.com/@AMinuteofKnowledge-c6k",
  },

  // --- 5.5 COMIC BOOKS & GRAPHIC STORIES (DIGITAL PRODUCT IN CURIOSITIES) ---
  {
    id: "comic-books",
    title: "Comic Books & Graphic Stories",
    category: "curiosities",
    categoryLabel: "Comic Press & Digital Product",
    badge: "New Digital Product",
    destinationType: "Internal Webapp",
    description: "Original comic books, graphic zines, and 4-panel strips written at Hari's Lab — launching with Issue #01: The Sunday Chronicle. Browse issues, inspect previews, and subscribe for drops.",
    actionText: "Open Comic Press",
    href: "/comics",
    isInternal: true,
    accentColor: "#e11d48",
    iconType: "comic",
    meta: "haris-lab/comics • Comic Edition",
  },

  // --- 6. DIGITAL DRAWINGS (PINTEREST) ---
  {
    id: "pinterest-drawings",
    title: "The Drawing Board",
    category: "curiosities",
    categoryLabel: "Visual Arts & Sketches",
    badge: "Pinterest Board",
    destinationType: "Pinterest Board",
    description: "Curated collection of digital illustrations, aesthetic vector art, character concepts, and visual experiments straight from the studio drawing tablet.",
    actionText: "Browse Pinterest Board",
    href: "https://in.pinterest.com/studiobasicslab/hobbies/digital-drawings/",
    isInternal: false,
    accentColor: "#ec4899",
    iconType: "pinterest",
    meta: "pinterest.com/studiobasicslab",
  },

  // --- 7. VISUAL DISPATCHES (INSTAGRAM) ---
  {
    id: "instagram-feed",
    title: "Visual Dispatches",
    category: "curiosities",
    categoryLabel: "Studio Life & Behind The Scenes",
    badge: "@studiobasics.lab",
    destinationType: "Instagram Profile",
    description: "Live dispatches from the studio — works in progress, laboratory glimpses, design explorations, and spontaneous curiosities shared directly from the atelier.",
    actionText: "Follow on Instagram",
    href: "https://www.instagram.com/studiobasics.lab/",
    isInternal: false,
    accentColor: "#f43f5e",
    iconType: "instagram",
    meta: "instagram.com/studiobasics.lab",
  },

  // --- 8. THE CURATOR'S BOOKSHELF (GOODREADS) ---
  {
    id: "goodreads-shelf",
    title: "The Curator's Bookshelf",
    category: "curiosities",
    categoryLabel: "Literature & Marginalia",
    badge: "Goodreads Registry",
    destinationType: "Goodreads Folio",
    description: "A shared shelf for curious bibliophiles. Explore reading lists, trade notes, and discover stories spanning science fiction, design philosophy, and cognitive science.",
    actionText: "Inspect Goodreads Folio",
    href: "https://www.goodreads.com/user/show/158121238-hari",
    isInternal: false,
    accentColor: "#f59e0b",
    iconType: "goodreads",
    meta: "goodreads.com/hari",
  },

  // --- 9. THE KITCHEN LABORATORY (CULINARY LOGBOOK) ---
  {
    id: "kitchen-lab",
    title: "The Kitchen Laboratory",
    category: "curiosities",
    categoryLabel: "Culinary Alchemy",
    badge: "Interactive Sub-site",
    destinationType: "Internal Webapp",
    description: "A logbook of culinary experiments documenting sourdough hydration curves, spice extraction matrices, recipes, and yields tested in the studio kitchen.",
    actionText: "Inspect Culinary Logbook",
    href: "/cooking",
    isInternal: true,
    accentColor: "#10b981",
    iconType: "cooking",
    meta: "Internal Recipe Ledger",
  },

  // --- 10. VS CODE EXTENSIONS PUBLISHER ---
  {
    id: "vscode-publisher",
    title: "VS Code Extensions",
    category: "digital-products",
    categoryLabel: "Digital Products & Utilities",
    badge: "Visual Studio Marketplace",
    destinationType: "Marketplace Publisher",
    description: "Acquire bespoke code-editor themes, productivity instruments, and workflow optimizations crafted specifically for the modern digital scribe.",
    actionText: "Inspect Marketplace",
    href: "https://marketplace.visualstudio.com/publishers/studiolabs",
    isInternal: false,
    accentColor: "#3b82f6",
    iconType: "tool",
    meta: "marketplace.visualstudio.com",
  },
];

export const THOUGHT_EXPERIMENTS = [
  {
    title: "The Ship of Theseus & Digital Clones",
    category: "Identity & Consciousness",
    text: "If every line of code in an autonomous agent is continuously rewritten and refactored over generations, at what moment does it become a distinct cognitive entity?",
    quote: "Change is the only constant, yet memory preserves the ghost in the machine.",
  },
  {
    title: "The Fermi Paradox & Stellar Silence",
    category: "Astrophysics & Cosmism",
    text: "With hundreds of billions of star systems in our galaxy alone, where are all the celestial broadcasters? Are we the first, the last, or simply tuned to the wrong frequency?",
    quote: "Two possibilities exist: either we are alone in the Universe or we are not. Both are equally terrifying.",
  },
  {
    title: "The Chrono-Tree & Parallel Branches",
    category: "Quantum Physics & Time",
    text: "Every micro-decision in interactive games forks the narrative universe. Does a simulation remember the branches that were never walked?",
    quote: "A path untraveled still holds the geometry of possibility.",
  },
  {
    title: "The Library of Babel in Silicon",
    category: "Information Theory",
    text: "A digital canvas of 1000x1000 pixels with 256 colors contains every painting that ever was or ever will be painted. The challenge is not creation, but cataloguing.",
    quote: "To know everything is equivalent to knowing nothing without a curator.",
  },
  {
    title: "The Gastronomy of Time",
    category: "Culinary Alchemy",
    text: "Why does slow fermentation and time transform simple wheat and water into aromatic bread? Cooking is human civilization's oldest form of controlled alchemical physics.",
    quote: "Patience is an ingredient measured in hours, not grams.",
  },
  {
    title: "The Vexillology of Imagined Worlds",
    category: "Cartography & Symbols",
    text: "A flag is merely dyed fabric, yet it commands billions of imaginations. What would the banner of a unified interplanetary civilization look like?",
    quote: "Symbols outlast the empires that hoisted them.",
  }
];
