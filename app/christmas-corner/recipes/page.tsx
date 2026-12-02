"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Download,
  Globe2,
  Search,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import {
  ALL_47_RECIPE_INDEX,
  PUBLISHED_RECIPES,
  RECIPE_CHAPTERS,
  RecipeChapterId,
  WORLD_TRADITIONS,
} from "@/data/christmas/recipes";

export default function RecipesCookbookPage() {
  const [selectedChapter, setSelectedChapter] = useState<RecipeChapterId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecipes = useMemo(() => {
    return PUBLISHED_RECIPES.filter((recipe) => {
      const matchesChapter =
        selectedChapter === "all" || recipe.chapterId === selectedChapter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        recipe.title.toLowerCase().includes(q) ||
        recipe.countryLabel.toLowerCase().includes(q) ||
        recipe.dishType.toLowerCase().includes(q) ||
        recipe.intro.toLowerCase().includes(q);
      return matchesChapter && matchesSearch;
    });
  }, [selectedChapter, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* COOKBOOK COVER MASTHEAD */}
      <section className="rounded-3xl overflow-hidden bg-[#234331] text-[#F5EEDC] border-2 border-[#B08938]/55 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#E2C275] font-semibold">
              A FESTIVE RECIPE COLLECTION
            </p>
            <h1 className="xmas-font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mt-2 text-[#F5EEDC]">
              THE CHRISTMAS TABLE
            </h1>
            <p className="xmas-font-serif italic text-xl sm:text-2xl text-[#E2C275] mt-2">
              A collection of recipes from around the world
            </p>

            <div className="inline-flex flex-wrap items-center gap-3 mt-5 text-xs uppercase tracking-[0.2em] text-[#F5EEDC]/90">
              <span className="px-3 py-1 rounded-full bg-[#8B2635] border border-[#E2C275]/40">
                47 RECIPES · 8 CHAPTERS
              </span>
              <span className="px-3 py-1 rounded-full bg-[#183022] border border-[#E2C275]/35 text-[#E2C275]">
                Complete Edition · All 47 Recipes Live
              </span>
            </div>

            <p className="xmas-font-body text-sm sm:text-base text-[#F5EEDC]/85 leading-relaxed mt-5 max-w-xl">
              Built like a real kitchen cookbook rather than a gallery of inspiration photos. Every single one of the 47 recipes includes exact metric &amp; US weights, clear numbered steps, substitutions, storage timelines, and verified food-safety temperatures.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="/christmas/The_Christmas_Table_Full_Edition.pdf"
                download="The_Christmas_Table_Full_Edition.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-sm font-medium border border-[#E2C275]/45 transition shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Complete Cookbook (47 Recipes PDF)</span>
              </a>
              <a
                href="#recipe-catalogue"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] text-sm font-semibold transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>Browse All 47 Recipes</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px]">
            <img
              src="/christmas/cookbook-cover.jpg"
              alt="The Christmas Table festive international feast"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#234331]/65 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#183022]/90 backdrop-blur-sm p-4 border border-[#E2C275]/35">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2C275]">
                Complete Digital Cookbook
              </p>
              <p className="text-xs text-[#F5EEDC]/90 mt-1">
                <strong>Final Edition Live:</strong> All 47 recipes across 8 chapters, full table of contents, cultural notes &amp; printable recipe pages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A CHRISTMAS TABLE AROUND THE WORLD */}
      <section className="mt-12 rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#234331]/12">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Chapter Prelude</span>
            </p>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
              A Christmas Table Around the World
            </h2>
          </div>
          <p className="text-xs text-[#52594f] max-w-md leading-relaxed">
            Country labels are kept honest and accurate—distinguishing regional Christmas traditions from international festive favourites shared across borders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-7">
          {WORLD_TRADITIONS.map((item) => (
            <div
              key={item.country}
              className="rounded-2xl bg-[#F5EEDC] border border-[#234331]/12 p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B2635] font-semibold">
                  {item.country}
                </p>
                <h3 className="xmas-font-serif text-2xl text-[#234331] font-medium mt-1">
                  {item.dishes}
                </h3>
                <p className="xmas-font-body text-xs sm:text-sm text-[#52594f] leading-relaxed mt-2">
                  {item.summary}
                </p>
              </div>

              {item.recipeSlug && (
                <Link
                  href={`/christmas-corner/recipes/${item.recipeSlug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#234331] hover:text-[#8B2635] transition"
                >
                  <span>Open featured recipe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-[#234331]/6 border border-[#234331]/15 p-4 sm:p-5 text-xs sm:text-sm text-[#234331] leading-relaxed">
          <strong>Future Regional Note:</strong> Later editions will thoughtfully expand with Indian Christmas dishes and traditions from Goa, Kerala, and other communities—researched and clearly attributed to each regional tradition rather than presenting a single dish as representative of all Indian Christmas cooking.
        </div>
      </section>

      <EvergreenDivider label="Complete Edition · All 47 Recipes" />

      {/* FILTERABLE 47 RECIPES */}
      <section id="recipe-catalogue">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium">
              Browse All 47 Recipes
            </h2>
            <p className="text-sm text-[#52594f] mt-1">
              Every recipe below is complete with metric &amp; US quantities, storage notes, food safety guidance, and printable pages.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#52594f] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipe or country..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FBF7EE] border border-[#234331]/20 text-sm text-[#234331] placeholder-[#52594f]/70 focus:outline-none focus:border-[#8B2635]"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-7">
          <button
            type="button"
            onClick={() => setSelectedChapter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              selectedChapter === "all"
                ? "bg-[#234331] text-[#F5EEDC]"
                : "bg-[#FBF7EE] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
            }`}
          >
            All Chapters ({PUBLISHED_RECIPES.length})
          </button>
          {RECIPE_CHAPTERS.map((chap) => {
            const count = PUBLISHED_RECIPES.filter((r) => r.chapterId === chap.id).length;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setSelectedChapter(chap.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  selectedChapter === chap.id
                    ? "bg-[#8B2635] text-[#F5EEDC]"
                    : "bg-[#FBF7EE] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                }`}
              >
                {chap.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Recipe Cards Grid */}
        {filteredRecipes.length === 0 ? (
          <div className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-10 text-center">
            <p className="xmas-font-serif text-2xl text-[#234331]">
              No recipes matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedChapter("all");
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#234331] text-[#F5EEDC] text-xs cursor-pointer"
            >
              Show All 47 Recipes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => {
              const chapter = RECIPE_CHAPTERS.find((c) => c.id === recipe.chapterId);
              return (
                <Link
                  key={recipe.slug}
                  href={`/christmas-corner/recipes/${recipe.slug}`}
                  className="group rounded-2xl overflow-hidden bg-[#FBF7EE] border border-[#234331]/15 hover:border-[#8B2635]/60 shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#234331]/90 text-[#F5EEDC] text-[10px] uppercase tracking-wider">
                      {chapter?.title}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#8B2635]/90 text-[#F5EEDC] text-[10px] uppercase tracking-wider">
                      {recipe.countryLabel}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#B08938] font-semibold">
                        {recipe.traditionType}
                      </p>
                      <h3 className="xmas-font-serif text-2xl text-[#234331] group-hover:text-[#8B2635] transition-colors font-medium mt-0.5">
                        {recipe.title}
                      </h3>
                      <p className="xmas-font-body text-xs text-[#52594f] leading-relaxed mt-2 line-clamp-3">
                        {recipe.intro}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#234331]/10 flex items-center justify-between text-xs text-[#234331]">
                      <span className="inline-flex items-center gap-1 text-[#52594f]">
                        <Clock className="w-3.5 h-3.5 text-[#8B2635]" />
                        {recipe.prepTime} + {recipe.cookTime}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold group-hover:text-[#8B2635]">
                        <span>Open Recipe</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <EvergreenDivider label="Complete 47-Recipe Cookbook Index" />

      {/* COMPLETE 8-CHAPTER / 47-RECIPE CONTENTS */}
      <section className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#234331]/15">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Table of Contents · 47 Recipes · 8 Chapters</span>
            </p>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
              Complete Cookbook Index
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#234331] text-[#F5EEDC] text-xs">
            All 47 Recipes Published
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {RECIPE_CHAPTERS.map((chap) => {
            const chapterItems = ALL_47_RECIPE_INDEX.filter(
              (item) => item.chapterId === chap.id
            );
            return (
              <div
                key={chap.id}
                className="rounded-2xl bg-[#F5EEDC] border border-[#234331]/12 p-5 sm:p-6"
              >
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#234331]/12">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B2635] font-semibold">
                      Chapter {chap.number}
                    </span>
                    <h3 className="xmas-font-serif text-2xl text-[#234331] font-medium">
                      {chap.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#52594f]">
                    {chap.totalPlanned} recipes
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2.5">
                  {chapterItems.map((entry) => (
                    <li
                      key={entry.slug}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <Link
                          href={`/christmas-corner/recipes/${entry.slug}`}
                          className="font-medium text-[#234331] hover:text-[#8B2635] underline decoration-[#B08938]/50 underline-offset-4"
                        >
                          {entry.title}
                        </Link>
                        <span className="block text-[11px] text-[#52594f]">
                          {entry.inspiration}
                        </span>
                      </div>

                      <Link
                        href={`/christmas-corner/recipes/${entry.slug}`}
                        className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#234331] text-[#F5EEDC] text-[10px] uppercase tracking-wider hover:bg-[#8B2635] transition"
                      >
                        Open
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl bg-[#234331] text-[#F5EEDC] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#E2C275] shrink-0" />
            <p className="text-sm text-[#F5EEDC]/90">
              Download all 47 complete recipes, contents page, and world table guide as a printable cookbook PDF.
            </p>
          </div>
          <a
            href="/christmas/The_Christmas_Table_Full_Edition.pdf"
            download="The_Christmas_Table_Full_Edition.pdf"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium border border-[#E2C275]/40 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Full 47-Recipe PDF</span>
          </a>
        </div>
      </section>
    </div>
  );
}
