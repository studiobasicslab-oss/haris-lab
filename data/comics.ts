export type ComicStatus = "available" | "preview" | "in-production" | "scripting";

export type ComicGenre =
  | "Sci-Fi & Cosmic"
  | "Slice of Life"
  | "Tech & Satire"
  | "Mini-Zine";

export interface ComicPanel {
  panelNumber: number;
  caption?: string;
  speaker?: string;
  dialogue?: string;
  sfx?: string;
  sceneNote: string;
  bgTone: string;
}

export interface ComicOverlayItem {
  type: "speech" | "caption" | "sfx";
  speaker?: string;
  text: string;
  top: string;
  left: string;
  maxWidth: string;
  tail?: "bottom-left" | "bottom-right" | "none";
  rotateDeg?: number;
}

export interface ComicStory {
  id: string;
  storyNumber: string;
  weekLabel: string;
  title: string;
  status: "live" | "upcoming";
  summary: string;
  pages: string[];
  pageCaptions?: Array<{ label: string; text: string }>;
  pageOverlays?: ComicOverlayItem[][];
}

export interface ComicIssue {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  series: string;
  genre: ComicGenre;
  status: ComicStatus;
  statusLabel: string;
  releaseWindow: string;
  pageCount: string;
  format: string;
  synopsis: string;
  coverImage?: string;
  coverColors: {
    bg: string;
    accent: string;
    ink: string;
    burst: string;
  };
  /** Set pdfUrl when a finished PDF file is placed in /public/comics/ */
  pdfUrl?: string;
  stories?: ComicStory[];
  previewPanels: ComicPanel[];
}

export interface ComicSeriesShelf {
  id: string;
  name: string;
  genre: ComicGenre;
  tagline: string;
  plannedIssues: string;
  accentColor: string;
  badgeText: string;
}

export interface ProductionStageItem {
  stage: "Scripting" | "Inking & Lettering" | "Digital Release";
  stepNumber: string;
  title: string;
  detail: string;
  accent: string;
}

/**
 * Add new comic books here as you write and publish them.
 * When a finished PDF is ready in /public/comics/my-issue.pdf,
 * set `status: "available"` and `pdfUrl: "/comics/my-issue.pdf"`.
 */
export const COMICS_CATALOGUE: ComicIssue[] = [
  {
    id: "the-sunday-chronicle",
    issueNumber: "#01",
    title: "The Sunday Chronicle",
    subtitle: "Book #01 · 3-Story Anthology (10 Pages Live)",
    series: "Atelier Anthology",
    genre: "Sci-Fi & Cosmic",
    status: "available",
    statusLabel: "3 Stories • Story 3 Preview",
    releaseWindow: "Book #01 · Stories 1–3 Live",
    pageCount: "3/3 Stories (10 Pages Live)",
    format: "Digital Comic Book · 3 Stories",
    coverImage: "/comics/the-sunday-chronicle/cover.jpg",
    synopsis:
      "Book #01 of Hari's Lab Comic Press collects three stories in one volume: Clara & Barns above the Smog-Sea (Story 1), Pendelton Horology (Story 2), and The Lion-Makers (Story 3).",
    coverColors: {
      bg: "#1D3557",
      accent: "#FACC15",
      ink: "#141414",
      burst: "#EF4444",
    },
    stories: [
      {
        id: "sunday-chronicle-story-1",
        storyNumber: "STORY 01",
        weekLabel: "WEEK 1 • LIVE NOW",
        title: "Above the Smog-Sea",
        status: "live",
        summary:
          "Clara's father-built brass compass locks onto a hidden rift in the sky, leading her and pilot Barns to the floating clockwork ruins of the Sunken Cloud Archipelago—while the Iron Armada closes in behind them.",
        pages: [
          "/comics/the-sunday-chronicle/story-1/page-01.jpg",
          "/comics/the-sunday-chronicle/story-1/page-02.jpg",
          "/comics/the-sunday-chronicle/story-1/page-03.jpg",
          "/comics/the-sunday-chronicle/story-1/page-04.jpg",
        ],
      },
      {
        id: "sunday-chronicle-story-2",
        storyNumber: "STORY 02",
        weekLabel: "WEEK 2 • LIVE NOW",
        title: "Pendelton Horology",
        status: "live",
        summary:
          "On a rain-lashed night, a glowing cosmic core shatters the skylight of Pendelton Horology & Precision Repairs. As the watchmaker crafts a brass cradle to study it, mysterious agents trace the energy spike straight to his door.",
        pages: [
          "/comics/the-sunday-chronicle/story-2/page-01.jpg",
          "/comics/the-sunday-chronicle/story-2/page-02.jpg",
          "/comics/the-sunday-chronicle/story-2/page-03.jpg",
          "/comics/the-sunday-chronicle/story-2/page-04.jpg",
        ],
      },
      {
        id: "sunday-chronicle-story-3",
        storyNumber: "STORY 03",
        weekLabel: "WEEK 3 • PAGES 1 & 4 LIVE",
        title: "The Lion-Makers",
        status: "live",
        summary:
          "Three proud scholars set out to reassemble and awaken a lion's bones beneath an ancient banyan tree—while their practical companion Subuddhi warns them too late. (Pages 1 & 4 illustrated; Pages 2 & 3 pending image quota reset.)",
        pages: [
          "/comics/the-sunday-chronicle/story-3/page-01.jpg",
          "/comics/the-sunday-chronicle/story-3/page-04.jpg",
        ],
        pageCaptions: [
          {
            label: "PAGE 01 — THE BOAST & THE BONES",
            text: "Scholar 1: \"Mastery of the sacred texts is the highest power in the world.\" — Subuddhi: \"Perhaps. Still, knowing how to read a trail keeps you from walking into a ditch.\"",
          },
          {
            label: "PAGE 04 — THE AWAKENING & THE MORAL",
            text: "ROOOOOAAAR! Book learning without judgment is a sharp blade held backward. Wisdom is knowing what to build—and when to step back.",
          },
        ],
        pageOverlays: [
          // Page 1 — The Boast & The Bones
          [
            {
              type: "caption",
              text: "Beneath an ancient banyan tree, three proud scholars walked with their quiet friend Subuddhi.",
              top: "5.5%",
              left: "6.5%",
              maxWidth: "36%",
            },
            {
              type: "speech",
              speaker: "Scholar 1",
              text: "Mastery of the sacred texts is the highest power. Without learning, one is barely human.",
              top: "35.5%",
              left: "6%",
              maxWidth: "24%",
              tail: "bottom-left",
            },
            {
              type: "speech",
              speaker: "Subuddhi",
              text: "Perhaps. Still, knowing how to read a trail keeps you from walking into a ditch.",
              top: "35.5%",
              left: "30.5%",
              maxWidth: "18%",
              tail: "bottom-right",
            },
            {
              type: "speech",
              speaker: "Scholar 2",
              text: "Look there. The skeleton of a great beast.",
              top: "36%",
              left: "68.5%",
              maxWidth: "24.5%",
              tail: "bottom-left",
            },
            {
              type: "speech",
              speaker: "Scholar 1",
              text: "A fine test of our craft. Watch how effortlessly I bring order to these bones.",
              top: "67.5%",
              left: "52%",
              maxWidth: "36%",
              tail: "bottom-left",
            },
          ],
          // Page 4 — The Awakening & The Moral
          [
            {
              type: "sfx",
              text: "ROOOOOAAAR!",
              top: "8.5%",
              left: "60%",
              maxWidth: "32%",
              rotateDeg: -7,
            },
            {
              type: "caption",
              text: "From high in the banyan branches, Subuddhi watched as the awakened beast lunged.",
              top: "35.5%",
              left: "56%",
              maxWidth: "36%",
            },
            {
              type: "caption",
              text: "Book learning without judgment is a sharp blade held backward. Wisdom is knowing what to build—and when to step back.",
              top: "81.5%",
              left: "52%",
              maxWidth: "41%",
            },
          ],
        ],
      },
    ],
    previewPanels: [
      {
        panelNumber: 1,
        caption: "ABOVE THE SMOG-SEA, MAPS AREN'T DRAWN IN INK. THEY'RE BOUGHT IN FUEL, BRASS, AND LUCK.",
        sfx: "WHIRRR-CLICK",
        speaker: "CLARA",
        dialogue: "That's because the Admiralty didn't build this compass, Barns. My father did.",
        sceneNote: "Skyship cutting through golden clouds as Clara holds the glowing brass astrolabe.",
        bgTone: "#DBEAFE",
      },
      {
        panelNumber: 2,
        sfx: "CLACK-CHIME!",
        speaker: "BARNS",
        dialogue: "By the foundry... The Sunken Cloud Archipelago. It's real.",
        sceneNote: "A floating clockwork island with waterfalls and a radiant lighthouse emerges from the rift.",
        bgTone: "#FEF3C7",
      },
      {
        panelNumber: 3,
        caption: "TO BE CONTINUED IN ISSUE #2...",
        sfx: "KRA-THOOM!",
        speaker: "CLOAKED FIGURE",
        dialogue: "You're late, Clara. I wasn't sure the compass would still work.",
        sceneNote: "Massive gearwork vault doors blast open inside the lighthouse observatory.",
        bgTone: "#FCE7F3",
      },
    ],
  },
  {
    id: "synergy-overload",
    issueNumber: "#02",
    title: "Synergy Overload!",
    subtitle: "Tales from the Monday Standup",
    series: "Corporate Fables",
    genre: "Tech & Satire",
    status: "in-production",
    statusLabel: "Inking & Lettering",
    releaseWindow: "Upcoming Digital Release",
    pageCount: "16 Pages (Planned)",
    format: "4-Panel Strip Collection",
    synopsis:
      "A sharp, affectionate comic satire of slide decks, calendar invites that could have been three words, and the brave engineers surviving Q4 alignment rituals.",
    coverColors: {
      bg: "#DC2626",
      accent: "#FEF08A",
      ink: "#141414",
      burst: "#38BDF8",
    },
    previewPanels: [
      {
        panelNumber: 1,
        caption: "MONDAY, 9:01 AM — THE ALL-HANDS.",
        speaker: "PM",
        dialogue: "Let's circle back to ideate a holistic, low-friction synergy roadmap!",
        sceneNote: "A whiteboard completely covered in arrows pointing to a single question mark.",
        bgTone: "#FEE2E2",
      },
      {
        panelNumber: 2,
        speaker: "DEV",
        dialogue: "Translation: we are changing the button color on Friday.",
        sfx: "SIGH...",
        sceneNote: "Deadpan close-up over a steaming mug.",
        bgTone: "#FEF9C3",
      },
      {
        panelNumber: 3,
        caption: "MEANWHILE, IN PRODUCTION...",
        sfx: "BEEP-BOOP!",
        dialogue: "The button was already blue.",
        speaker: "SYSTEM",
        sceneNote: "Tiny terminal window glowing happily in the corner.",
        bgTone: "#E0F2FE",
      },
    ],
  },
  {
    id: "sourdough-alchemist",
    issueNumber: "#03",
    title: "The Sourdough Alchemist",
    subtitle: "Kitchen Lab Illustrated Zine",
    series: "Everyday Wonders",
    genre: "Slice of Life",
    status: "scripting",
    statusLabel: "Scripting",
    releaseWindow: "Upcoming Zine",
    pageCount: "12 Pages (Planned)",
    format: "Printable A5 Folded Zine",
    synopsis:
      "Warm, slow-paced comic vignettes about wild yeast starters, monsoon chai, spice-tin alchemy, and the small victories of cooking from scratch.",
    coverColors: {
      bg: "#0F766E",
      accent: "#FDE047",
      ink: "#141414",
      burst: "#FB923C",
    },
    previewPanels: [
      {
        panelNumber: 1,
        caption: "MORNING BAKING — 78% HYDRATION.",
        sfx: "BUBBLE... POP!",
        sceneNote: "A glass jar of sourdough starter rising beside a sunlit window.",
        bgTone: "#CCFBF1",
      },
      {
        panelNumber: 2,
        speaker: "CHEF",
        dialogue: "Flour, water, salt, and four hours of pretending I'm not peeking through the oven glass.",
        sceneNote: "Hands dusting a wooden board with flour.",
        bgTone: "#FFEDD5",
      },
      {
        panelNumber: 3,
        caption: "THE CRACKLE TELLS YOU EVERYTHING.",
        sfx: "CRACKLE!",
        sceneNote: "Golden crust cooling on a wire rack as rain streaks the window.",
        bgTone: "#FEF3C7",
      },
    ],
  },
  {
    id: "pocket-stargazer-strips",
    issueNumber: "#04",
    title: "Pocket Stargazer",
    subtitle: "Short Cosmic 4-Panel Mini-Comics",
    series: "Pocket Zines",
    genre: "Mini-Zine",
    status: "scripting",
    statusLabel: "Concept & Thumbnails",
    releaseWindow: "Mini-Series",
    pageCount: "8-Panel Strips",
    format: "Web + Printable Pocket Sheet",
    synopsis:
      "Bite-sized four-panel strips exploring thought experiments, quiet moons, library worlds, and gentle visual jokes made to be read with a cup of tea.",
    coverColors: {
      bg: "#6D28D9",
      accent: "#67E8F9",
      ink: "#141414",
      burst: "#FACC15",
    },
    previewPanels: [
      {
        panelNumber: 1,
        caption: "ORBITAL POST OFFICE — STATION 9.",
        speaker: "MOON",
        dialogue: "Any letters from Earth tonight?",
        sceneNote: "A crescent moon wearing a tiny brass postmaster visor.",
        bgTone: "#EDE9FE",
      },
      {
        panelNumber: 2,
        speaker: "COMET",
        dialogue: "Just one postcard. Says: 'Wish the sky wasn't so cloudy.'",
        sfx: "WHOOSH!",
        sceneNote: "A comet zipping past with a canvas mailbag.",
        bgTone: "#CFFAFE",
      },
      {
        panelNumber: 3,
        caption: "SOME MESSAGES TRAVEL LIGHT-YEARS JUST TO SAY HELLO.",
        sceneNote: "Quiet starfield twinkling above a rooftop silhouette.",
        bgTone: "#FEF9C3",
      },
    ],
  },
];

export const COMIC_SERIES_SHELVES: ComicSeriesShelf[] = [
  {
    id: "atelier-anthology",
    name: "Atelier Anthology",
    genre: "Sci-Fi & Cosmic",
    tagline: "Long-form illustrated adventures set in starlit laboratories and imagined worlds.",
    plannedIssues: "Flagship Graphic Series",
    accentColor: "#2563EB",
    badgeText: "MAIN LINE",
  },
  {
    id: "corporate-fables",
    name: "Corporate Fables",
    genre: "Tech & Satire",
    tagline: "Wry short comics about modern work, software rituals, and office translation.",
    plannedIssues: "4-Panel & Short Issues",
    accentColor: "#DC2626",
    badgeText: "SATIRE",
  },
  {
    id: "everyday-wonders",
    name: "Everyday Wonders",
    genre: "Slice of Life",
    tagline: "Cozy visual essays on cooking, rainy afternoons, notebooks, and slow hobbies.",
    plannedIssues: "Illustrated Zines",
    accentColor: "#0D9488",
    badgeText: "SLICE OF LIFE",
  },
  {
    id: "pocket-zines",
    name: "Pocket Zines",
    genre: "Mini-Zine",
    tagline: "Foldable single-sheet mini-comics and quick four-panel curiosities.",
    plannedIssues: "Printable Mini-Editions",
    accentColor: "#7C3AED",
    badgeText: "MINI-ZINES",
  },
];

export const PRODUCTION_PIPELINE: ProductionStageItem[] = [
  {
    stage: "Scripting",
    stepNumber: "PANEL 01",
    title: "Story & Thumbnail Grids",
    detail: "Outlining dialogue beats, pacing, and rough 6-panel page layouts in the studio sketchbook.",
    accent: "#FACC15",
  },
  {
    stage: "Inking & Lettering",
    stepNumber: "PANEL 02",
    title: "Line Art, Halftones & Balloons",
    detail: "Clean black ink lines, classic newsprint dot shading, sound-effect lettering, and panel gutters.",
    accent: "#38BDF8",
  },
  {
    stage: "Digital Release",
    stepNumber: "PANEL 03",
    title: "Web Reader & PDF Editions",
    detail: "Published right here on Hari's Lab as crisp digital comic books ready for tablets and print.",
    accent: "#FB7185",
  },
];
