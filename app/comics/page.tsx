"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Download,
  Eye,
  Layers,
  Mail,
  PenTool,
  Search,
  Sparkles,
  Tablet,
  Printer,
  Zap,
  Lock,
} from "lucide-react";
import {
  COMICS_CATALOGUE,
  COMIC_SERIES_SHELVES,
  PRODUCTION_PIPELINE,
  ComicGenre,
  ComicIssue,
} from "@/data/comics";
import ComicCoverArt from "@/components/comics/ComicCoverArt";
import ComicPreviewModal from "@/components/comics/ComicPreviewModal";
import ComicSubscribeBox from "@/components/comics/ComicSubscribeBox";
import { labAudio } from "@/components/LabAudio";

const GENRE_FILTERS: Array<"All" | ComicGenre> = [
  "All",
  "Sci-Fi & Cosmic",
  "Tech & Satire",
  "Slice of Life",
  "Mini-Zine",
];

export default function ComicsPage() {
  const [selectedGenre, setSelectedGenre] = useState<"All" | ComicGenre>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePreview, setActivePreview] = useState<ComicIssue | null>(null);
  const [initialReaderStory, setInitialReaderStory] = useState<number | undefined>(
    undefined
  );
  const [initialReaderPage, setInitialReaderPage] = useState<number>(0);

  const openIssueReader = (
    issue: ComicIssue,
    pageIndex = 0,
    storyIndex?: number
  ) => {
    setInitialReaderStory(storyIndex);
    setInitialReaderPage(pageIndex);
    setActivePreview(issue);
  };

  const filteredIssues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMICS_CATALOGUE.filter((issue) => {
      const matchesGenre = selectedGenre === "All" || issue.genre === selectedGenre;
      const matchesQuery =
        q === "" ||
        issue.title.toLowerCase().includes(q) ||
        issue.series.toLowerCase().includes(q) ||
        issue.synopsis.toLowerCase().includes(q) ||
        issue.genre.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [selectedGenre, searchQuery]);

  const handleSelectSeriesGenre = (genre: ComicGenre) => {
    labAudio.playBlip(600);
    setSelectedGenre(genre);
    const el = document.getElementById("issues");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const featuredIssue = COMICS_CATALOGUE[0];

  return (
    <div className="min-h-screen flex flex-col">
      {/* STICKY COMIC PRESS TOP BAR */}
      <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b-[3px] border-[#141414]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              onClick={() => labAudio.playBlip(520)}
              className="comic-btn inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FACC15] text-[#141414] comic-mono text-xs font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Hari&apos;s Lab</span>
            </Link>

            <Link
              href="/digital-products"
              onClick={() => labAudio.playBlip(560)}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 border-2 border-[#141414] bg-[#FFFDF7] hover:bg-[#E0F2FE] text-[#141414] comic-mono text-xs font-bold transition"
            >
              <span>Digital Products</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Section Jump Links */}
          <nav
            aria-label="Comic page sections"
            className="flex flex-wrap items-center gap-1.5 comic-mono text-[11px] font-bold"
          >
            <a
              href="#sunday-chronicle"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FECDD3] hover:bg-[#FDE047] transition"
            >
              Book #01
            </a>
            <a
              href="#issues"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FFFDF7] hover:bg-[#FDE047] transition"
            >
              Issue Rack
            </a>
            <a
              href="#series"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FFFDF7] hover:bg-[#BAE6FD] transition"
            >
              Series
            </a>
            <a
              href="#drawing-board"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FFFDF7] hover:bg-[#FECDD3] transition"
            >
              Drawing Board
            </a>
            <a
              href="#editions"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FFFDF7] hover:bg-[#D9F99D] transition"
            >
              Editions
            </a>
            <a
              href="#subscribe"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#FACC15] text-[#141414] hover:bg-[#E11D48] hover:text-[#FFFDF7] transition"
            >
              Subscribe
            </a>
            <a
              href="#creator-desk"
              className="px-2.5 py-1 border-2 border-[#141414] bg-[#141414] text-[#FFFDF7] hover:bg-[#E11D48] transition"
            >
              Creator Desk
            </a>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
        {/* SECTION 1: COMIC MASTHEAD & FEATURED SPOTLIGHT */}
        <section aria-labelledby="comics-masthead-title">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="comic-panel bg-[#FFFDF7] overflow-hidden"
          >
            {/* Top Newspaper/Comic Masthead Strip */}
            <div className="border-b-[3px] border-[#141414] bg-[#141414] text-[#FFFDF7] px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 comic-mono text-[11px] font-bold tracking-wider uppercase">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FACC15] inline-block border border-white/40" />
                <span>STUDIO BASICS • DIGITAL COMIC PRESS</span>
              </span>
              <span className="text-[#FACC15]">CURIOSITIES &amp; HOBBIES • DIGITAL EDITION</span>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Masthead Copy */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="border-[3px] border-[#141414] bg-[#E11D48] text-[#FFFDF7] px-3 py-1 shadow-[3px_3px_0px_#141414] -rotate-2">
                    <span className="comic-title text-xs tracking-wider">NEW DIGITAL PRODUCT</span>
                  </div>
                  <span className="border-2 border-[#141414] bg-[#BAE6FD] px-3 py-1 comic-mono text-xs font-bold">
                    ALL FUTURE COMICS LIVE HERE
                  </span>
                </div>

                <h1
                  id="comics-masthead-title"
                  className="comic-title text-4xl sm:text-6xl text-[#141414] leading-[0.95]"
                >
                  Hari&apos;s Lab{" "}
                  <span className="inline-block bg-[#FACC15] px-2.5 py-0.5 border-[3px] border-[#141414] shadow-[4px_4px_0px_#141414]">
                    Comic Books
                  </span>
                </h1>

                <div className="comic-caption-box px-4 py-3.5 max-w-xl">
                  <p className="comic-typewriter text-sm leading-relaxed text-[#141414]">
                    MEANWHILE, AT THE STUDIO DESK... Welcome to the dedicated comic press of Hari&apos;s Lab. Every original graphic story, 4-panel strip, and printable zine I write will be archived and released right here.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#issues"
                    onClick={() => labAudio.playBlip(640)}
                    className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Browse Issue Rack</span>
                  </a>

                  <button
                    onClick={() => {
                      labAudio.playChime();
                      openIssueReader(featuredIssue, 0);
                    }}
                    className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFDF7] text-[#141414] comic-title text-sm tracking-wide cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#2563EB]" />
                    <span>Read The Sunday Chronicle (10 Pages)</span>
                  </button>

                  <a
                    href="#subscribe"
                    onClick={() => labAudio.playBlip(600)}
                    className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#FACC15] text-[#141414] comic-title text-sm tracking-wide"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Get Issue Alerts</span>
                  </a>
                </div>
              </div>

              {/* Right Featured Spotlight Panel */}
              <div className="lg:col-span-5">
                <div className="border-[3px] border-[#141414] bg-[#E0F2FE] p-4 sm:p-5 shadow-[6px_6px_0px_#141414] relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 bg-[#141414] text-[#FACC15] comic-mono text-[10px] font-bold uppercase">
                      NOW READING • BOOK #01
                    </span>
                    <span className="comic-title text-base text-[#E11D48] comic-sfx-tag">
                      ALL 3 LIVE!
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-3.5 items-center">
                    <div className="col-span-5">
                      <button
                        type="button"
                        onClick={() => {
                          labAudio.playChime();
                          openIssueReader(featuredIssue, 0);
                        }}
                        className="w-full text-left cursor-pointer group"
                        aria-label="Open The Sunday Chronicle reader"
                      >
                        <ComicCoverArt issue={featuredIssue} />
                      </button>
                    </div>
                    <div className="col-span-7 space-y-3">
                      <div className="comic-speech-bubble p-3">
                        <p className="comic-hand text-lg font-bold leading-tight text-[#141414]">
                          &ldquo;Stories 1, 2 &amp; 3 are inside Book #01—flip open the cover!&rdquo;
                        </p>
                      </div>
                      <div className="pt-2">
                        <h2 className="comic-title text-lg text-[#141414] leading-tight">
                          {featuredIssue.title}
                        </h2>
                        <p className="comic-mono text-[11px] text-[#3f3f46] mt-1">
                          {featuredIssue.series} • {featuredIssue.statusLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* FEATURED BOOK #01: THE SUNDAY CHRONICLE (3-STORY ANTHOLOGY) */}
        <section
          id="sunday-chronicle"
          aria-labelledby="sunday-chronicle-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4ADE80] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] mb-2">
                <BookOpen className="w-3.5 h-3.5 text-[#141414]" />
                <span className="comic-mono text-[11px] font-bold uppercase">
                  BOOK #01 • 3-STORY WEEKLY ANTHOLOGY
                </span>
              </div>
              <h2
                id="sunday-chronicle-heading"
                className="comic-title text-3xl sm:text-4xl text-[#141414]"
              >
                The Sunday Chronicle — All 3 Stories
              </h2>
              <p className="text-sm text-[#3f3f46] mt-1 max-w-2xl">
                Three stories gathered into one book. Click the Front Cover or any page below to launch the 3D comic-book reader.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                labAudio.playChime();
                openIssueReader(featuredIssue, 0, -1);
              }}
              className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open Book #01 Reader</span>
            </button>
          </div>

          {/* Front Cover + Anthology Summary Banner */}
          {featuredIssue.coverImage && (
            <div className="comic-panel bg-[#FEF9C3] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 lg:col-span-3">
                <button
                  type="button"
                  onClick={() => {
                    labAudio.playChime();
                    openIssueReader(featuredIssue, 0, -1);
                  }}
                  className="group w-full max-w-[240px] mx-auto block border-[3px] border-[#141414] shadow-[6px_6px_0px_#141414] hover:shadow-[9px_9px_0px_#E11D48] hover:-translate-y-0.5 transition-all cursor-pointer overflow-hidden bg-[#141414]"
                  aria-label="Open The Sunday Chronicle front cover"
                >
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={featuredIssue.coverImage}
                      alt={`${featuredIssue.title} official front cover`}
                      fill
                      sizes="(max-width: 768px) 60vw, 240px"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                </button>
              </div>

              <div className="md:col-span-8 lg:col-span-9 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#141414] text-[#FACC15] comic-mono text-[11px] font-bold">
                    FRONT COVER • EDITION #01
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#4ADE80] border-2 border-[#141414] comic-mono text-[11px] font-bold">
                    {featuredIssue.statusLabel}
                  </span>
                </div>
                <h3 className="comic-title text-2xl sm:text-3xl text-[#141414]">
                  {featuredIssue.title}
                </h3>
                <p className="text-sm text-[#27272a] leading-relaxed max-w-2xl">
                  {featuredIssue.synopsis}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      labAudio.playChime();
                      openIssueReader(featuredIssue, 0, -1);
                    }}
                    className="comic-btn inline-flex items-center gap-2 px-4 py-2 bg-[#141414] text-[#FACC15] comic-mono text-xs font-bold cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Flip Open From Cover →</span>
                  </button>
                  <span className="comic-mono text-xs text-[#52525b]">
                    3 Stories • 10 Pages Live Now
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* All Live Stories inside Book #01 */}
          {featuredIssue.stories &&
            featuredIssue.stories.map((story, storyIdx) =>
              story.status === "live" && story.pages.length > 0 ? (
                <div
                  key={story.id}
                  className="comic-panel bg-[#FFFDF7] p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#141414]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 bg-[#141414] text-[#FACC15] comic-mono text-[11px] font-bold">
                          {story.storyNumber}
                        </span>
                        <span className="px-2.5 py-0.5 bg-[#4ADE80] border-2 border-[#141414] comic-mono text-[11px] font-bold">
                          {story.weekLabel}
                        </span>
                      </div>
                      <h3 className="comic-title text-2xl text-[#141414]">
                        {story.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#3f3f46] max-w-md">
                      {story.summary}
                    </p>
                  </div>

                  {/* 4 Clickable Pages */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {story.pages.map((pageSrc, idx) => (
                      <button
                        key={pageSrc}
                        type="button"
                        onClick={() => {
                          labAudio.playBlip(620);
                          openIssueReader(featuredIssue, idx, storyIdx);
                        }}
                        className="group text-left border-[3px] border-[#141414] bg-[#141414] shadow-[4px_4px_0px_#141414] hover:shadow-[7px_7px_0px_#E11D48] hover:-translate-y-0.5 transition-all cursor-pointer overflow-hidden"
                      >
                        <div className="relative aspect-[3/4] w-full overflow-hidden">
                          <Image
                            src={pageSrc}
                            alt={`The Sunday Chronicle ${story.storyNumber} — Page ${idx + 1}`}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                          />
                        </div>
                        <div className="bg-[#FFFDF7] border-t-[2.5px] border-[#141414] px-3 py-2 flex items-center justify-between comic-mono text-xs font-bold text-[#141414]">
                          <span>
                            {story.pageCaptions?.[idx]?.label.split(" — ")[0] ||
                              `PAGE 0${idx + 1}`}
                          </span>
                          <span className="text-[#E11D48] group-hover:translate-x-0.5 transition-transform">
                            Read →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null
            )}

          {/* Remaining Upcoming Story Slots */}
          {featuredIssue.stories &&
            featuredIssue.stories.some((s) => s.status === "upcoming") && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featuredIssue.stories
                  .filter((s) => s.status === "upcoming")
                  .map((story) => (
                    <div
                      key={story.id}
                      className="comic-panel bg-[#FBF5E6] p-5 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#141414] text-[#FFFDF7] comic-mono text-[10px] font-bold">
                            {story.storyNumber}
                          </span>
                          <span className="px-2 py-0.5 bg-[#FEF08A] border-2 border-[#141414] comic-mono text-[10px] font-bold">
                            {story.weekLabel}
                          </span>
                        </div>
                        <h3 className="comic-title text-xl text-[#141414]">
                          {story.title}
                        </h3>
                        <p className="text-xs text-[#3f3f46] leading-relaxed">
                          {story.summary}
                        </p>
                      </div>
                      <div className="shrink-0 w-10 h-10 border-2 border-[#141414] bg-[#FFFDF7] flex items-center justify-center shadow-[2px_2px_0px_#141414]">
                        <Lock className="w-4 h-4 text-[#52525b]" />
                      </div>
                    </div>
                  ))}
              </div>
            )}
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 2: THE ISSUE RACK */}
        <section id="issues" aria-labelledby="issues-heading" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FACC15] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] mb-2">
                <Zap className="w-3.5 h-3.5 text-[#141414]" />
                <span className="comic-mono text-[11px] font-bold uppercase">
                  SECTION 01 • THE COMIC RACK
                </span>
              </div>
              <h2 id="issues-heading" className="comic-title text-3xl sm:text-4xl text-[#141414]">
                Published &amp; Upcoming Issues
              </h2>
              <p className="text-sm text-[#3f3f46] mt-1 max-w-2xl">
                Every comic book and zine in the studio queue lives here. Click any issue to inspect its 3-panel storyboard preview—and download full PDF editions as they release.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#141414] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search titles or series..."
                aria-label="Search comic issues"
                className="w-full pl-9 pr-8 py-2 bg-[#FFFDF7] border-[2.5px] border-[#141414] shadow-[3px_3px_0px_#141414] comic-mono text-xs text-[#141414] placeholder:text-[#71717a] focus:outline-none focus:bg-[#FEFCE8]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 comic-mono text-xs font-bold text-[#141414] cursor-pointer"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Genre Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {GENRE_FILTERS.map((genre) => {
              const active = selectedGenre === genre;
              const count =
                genre === "All"
                  ? COMICS_CATALOGUE.length
                  : COMICS_CATALOGUE.filter((c) => c.genre === genre).length;
              return (
                <button
                  key={genre}
                  onClick={() => {
                    labAudio.playBlip(560);
                    setSelectedGenre(genre);
                  }}
                  className={`px-3.5 py-1.5 border-[2.5px] border-[#141414] comic-mono text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                    active
                      ? "bg-[#141414] text-[#FACC15] shadow-[3px_3px_0px_#E11D48]"
                      : "bg-[#FFFDF7] text-[#141414] hover:bg-[#FEF08A] shadow-[3px_3px_0px_#141414]"
                  }`}
                >
                  <span>{genre}</span>
                  <span
                    className={`px-1.5 py-0.2 text-[10px] border border-[#141414] ${
                      active ? "bg-[#FACC15] text-[#141414]" : "bg-[#F2E8CF] text-[#141414]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Issues Grid */}
          {filteredIssues.length === 0 ? (
            <div className="comic-panel p-10 text-center bg-[#FFFDF7]">
              <p className="comic-title text-xl text-[#141414] mb-2">
                No issues matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedGenre("All");
                }}
                className="comic-btn px-4 py-2 bg-[#FACC15] text-[#141414] comic-mono text-xs font-bold cursor-pointer"
              >
                Reset Rack Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredIssues.map((issue) => (
                <article
                  key={issue.id}
                  className="comic-panel comic-panel-hover p-4 flex flex-col justify-between bg-[#FFFDF7]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        labAudio.playBlip(640);
                        openIssueReader(issue, 0);
                      }}
                      className="w-full text-left cursor-pointer group focus:outline-none"
                      aria-label={`Open ${issue.title}`}
                    >
                      <div className="transition-transform duration-150 group-hover:scale-[1.01]">
                        <ComicCoverArt issue={issue} />
                      </div>
                    </button>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 bg-[#FEF08A] border-2 border-[#141414] comic-mono text-[10px] font-bold uppercase">
                          {issue.statusLabel}
                        </span>
                        <span className="comic-mono text-[10px] font-bold text-[#52525b]">
                          {issue.issueNumber}
                        </span>
                      </div>

                      <h3 className="comic-title text-xl text-[#141414] leading-tight">
                        {issue.title}
                      </h3>
                      <p className="comic-mono text-[11px] font-bold text-[#2563EB]">
                        {issue.series} • {issue.format}
                      </p>
                      <p className="text-xs text-[#3f3f46] leading-relaxed">
                        {issue.synopsis}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t-2 border-dashed border-[#141414]/30 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        labAudio.playChime();
                        openIssueReader(issue, 0);
                      }}
                      className="comic-btn flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FACC15] hover:bg-[#FDE047] text-[#141414] comic-mono text-xs font-bold cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {issue.status === "available" ? "Read Book #01" : "Preview Strip"}
                      </span>
                    </button>

                    {issue.pdfUrl && (
                      <a
                        href={issue.pdfUrl}
                        download
                        onClick={() => labAudio.playChime()}
                        className="comic-btn inline-flex items-center justify-center gap-1 px-3 py-2 bg-[#141414] text-[#FFFDF7] comic-mono text-xs font-bold"
                        title="Download PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 3: SERIES & ANTHOLOGY SHELVES */}
        <section id="series" aria-labelledby="series-heading" className="scroll-mt-24 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#BAE6FD] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] mb-2">
              <Layers className="w-3.5 h-3.5 text-[#141414]" />
              <span className="comic-mono text-[11px] font-bold uppercase">
                SECTION 02 • SERIES &amp; SHELVES
              </span>
            </div>
            <h2 id="series-heading" className="comic-title text-3xl sm:text-4xl text-[#141414]">
              Comic Universes &amp; Genres
            </h2>
            <p className="text-sm text-[#3f3f46] mt-1 max-w-2xl">
              Organized into distinct reading shelves so long-form stories, satirical strips, and printable pocket zines stay neatly separated.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMIC_SERIES_SHELVES.map((shelf) => (
              <button
                key={shelf.id}
                type="button"
                onClick={() => handleSelectSeriesGenre(shelf.genre)}
                className="comic-panel comic-panel-hover p-5 text-left flex flex-col justify-between bg-[#FFFDF7] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-2.5 py-0.5 border-2 border-[#141414] text-[#FFFDF7] comic-mono text-[10px] font-bold uppercase"
                      style={{ backgroundColor: shelf.accentColor }}
                    >
                      {shelf.badgeText}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#141414]" />
                  </div>

                  <h3 className="comic-title text-xl text-[#141414] mb-2">
                    {shelf.name}
                  </h3>
                  <p className="text-xs text-[#3f3f46] leading-relaxed">
                    {shelf.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t-2 border-[#141414] flex items-center justify-between comic-mono text-[11px] font-bold text-[#141414]">
                  <span>{shelf.plannedIssues}</span>
                  <span className="text-[#E11D48]">Filter →</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 4: THE DRAWING BOARD (PRODUCTION PIPELINE) */}
        <section
          id="drawing-board"
          aria-labelledby="pipeline-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FECDD3] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] mb-2">
              <PenTool className="w-3.5 h-3.5 text-[#141414]" />
              <span className="comic-mono text-[11px] font-bold uppercase">
                SECTION 03 • THE DRAWING BOARD
              </span>
            </div>
            <h2 id="pipeline-heading" className="comic-title text-3xl sm:text-4xl text-[#141414]">
              From Sketchbook to Issue #01
            </h2>
            <p className="text-sm text-[#3f3f46] mt-1 max-w-2xl">
              How every new comic book moves through the studio workflow before landing on the rack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#141414] p-4 border-[3px] border-[#141414] shadow-[6px_6px_0px_#141414]">
            {PRODUCTION_PIPELINE.map((item) => (
              <div
                key={item.stepNumber}
                className="border-[2.5px] border-[#141414] p-5 bg-[#FFFDF7] flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-2.5 py-0.5 border-2 border-[#141414] comic-mono text-[11px] font-bold text-[#141414]"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.stepNumber}
                    </span>
                    <span className="comic-mono text-[11px] font-bold uppercase text-[#52525b]">
                      {item.stage}
                    </span>
                  </div>

                  <h3 className="comic-title text-xl text-[#141414] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3f3f46] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t-2 border-dashed border-[#141414]/30 comic-typewriter text-[11px] text-[#141414]">
                  STATUS: ACTIVE STUDIO STAGE
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 5: DIGITAL EDITIONS & FORMATS */}
        <section id="editions" aria-labelledby="editions-heading" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D9F99D] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#141414]" />
                <span className="comic-mono text-[11px] font-bold uppercase">
                  SECTION 04 • DIGITAL EDITIONS
                </span>
              </div>
              <h2 id="editions-heading" className="comic-title text-3xl sm:text-4xl text-[#141414]">
                Built as a Digital Product
              </h2>
              <p className="text-sm text-[#3f3f46] mt-1 max-w-2xl">
                Every comic released here joins Hari&apos;s Lab Digital Products—crafted for instant browser previews, tablet reading, and crisp home printing.
              </p>
            </div>

            <Link
              href="/digital-products"
              onClick={() => labAudio.playBlip(580)}
              className="comic-btn inline-flex items-center gap-2 px-4 py-2 bg-[#FFFDF7] text-[#141414] comic-mono text-xs font-bold shrink-0"
            >
              <span>All Digital Products</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="comic-panel p-5 bg-[#FFFDF7]">
              <div className="w-10 h-10 border-2 border-[#141414] bg-[#FACC15] flex items-center justify-center mb-3 shadow-[2px_2px_0px_#141414]">
                <BookOpen className="w-5 h-5 text-[#141414]" />
              </div>
              <h3 className="comic-title text-lg text-[#141414] mb-1.5">
                Interactive Web Strip Reader
              </h3>
              <p className="text-xs text-[#3f3f46] leading-relaxed">
                Preview multi-panel strips and storyboards directly in your browser with zero downloads required.
              </p>
            </div>

            <div className="comic-panel p-5 bg-[#FFFDF7]">
              <div className="w-10 h-10 border-2 border-[#141414] bg-[#38BDF8] flex items-center justify-center mb-3 shadow-[2px_2px_0px_#141414]">
                <Tablet className="w-5 h-5 text-[#141414]" />
              </div>
              <h3 className="comic-title text-lg text-[#141414] mb-1.5">
                Tablet &amp; Reader PDF Issues
              </h3>
              <p className="text-xs text-[#3f3f46] leading-relaxed">
                High-contrast vector lettering and sharp comic panels formatted cleanly for iPad, Kindle Scribe, and desktop screens.
              </p>
            </div>

            <div className="comic-panel p-5 bg-[#FFFDF7]">
              <div className="w-10 h-10 border-2 border-[#141414] bg-[#FB7185] flex items-center justify-center mb-3 shadow-[2px_2px_0px_#141414]">
                <Printer className="w-5 h-5 text-[#141414]" />
              </div>
              <h3 className="comic-title text-lg text-[#141414] mb-1.5">
                Printable Folded Zines
              </h3>
              <p className="text-xs text-[#3f3f46] leading-relaxed">
                Select short-form mini-comics will ship as single-sheet A4/Letter printable zines you can fold at your desk.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 6: EMAIL SUBSCRIBE / ISSUE ALERTS */}
        <section id="subscribe" aria-labelledby="subscribe-heading" className="scroll-mt-24">
          <ComicSubscribeBox />
        </section>

        {/* SECTION DIVIDER */}
        <div className="comic-gutter-rule" aria-hidden="true" />

        {/* SECTION 7: CREATOR'S DESK & DISPATCH */}
        <section id="creator-desk" aria-labelledby="creator-heading" className="scroll-mt-24">
          <div className="comic-panel bg-[#FEF08A] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="px-2.5 py-1 bg-[#141414] text-[#FFFDF7] comic-mono text-[10px] font-bold uppercase inline-block">
                SECTION 06 • CREATOR&apos;S DESK &amp; LETTERS COLUMN
              </span>
              <h2 id="creator-heading" className="comic-title text-2xl sm:text-3xl text-[#141414]">
                Written, Inked &amp; Lettered at Hari&apos;s Lab
              </h2>
              <div className="comic-speech-bubble p-4">
                <p className="comic-hand text-xl font-bold text-[#141414] leading-snug">
                  &ldquo;Got a story idea, favorite panel, or want to know when Issue #01 drops? Send a letter to the studio inbox!&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
              <a
                href="mailto:studiobasics.lab@gmail.com?subject=Hari's%20Lab%20Comics%20Letters%20Column"
                onClick={() => labAudio.playChime()}
                className="comic-btn inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide"
              >
                <Mail className="w-4 h-4" />
                <span>Send Fan Mail / Feedback</span>
              </a>
              <Link
                href="/"
                onClick={() => labAudio.playBlip(520)}
                className="comic-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFFDF7] text-[#141414] comic-mono text-xs font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Curiosities &amp; Hobbies</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* COMIC FOOTER */}
      <footer className="border-t-[3px] border-[#141414] bg-[#141414] text-[#FFFDF7] py-6 px-4 sm:px-6 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 comic-mono text-xs">
          <div>
            <span className="text-[#FACC15] font-bold uppercase tracking-wider">
              HARI&apos;S LAB COMIC PRESS
            </span>
            <span className="text-white/70 ml-2">
              • Studio Basics Digital Editions
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="hover:text-[#FACC15] transition">
              Main Lab
            </Link>
            <Link href="/digital-products" className="hover:text-[#FACC15] transition">
              Digital Products
            </Link>
            <Link href="/cooking" className="hover:text-[#FACC15] transition">
              Kitchen Lab
            </Link>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE FULL-PAGE COMIC READER & PREVIEW MODAL */}
      <ComicPreviewModal
        key={activePreview ? `${activePreview.id}-${initialReaderStory}-${initialReaderPage}` : "closed"}
        issue={activePreview}
        initialStoryIdx={initialReaderStory}
        initialPage={initialReaderPage}
        onClose={() => setActivePreview(null)}
      />
    </div>
  );
}
