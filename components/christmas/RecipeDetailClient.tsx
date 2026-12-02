"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Download,
  Globe2,
  Printer,
  ShieldCheck,
  Thermometer,
  Users,
} from "lucide-react";
import { RecipeChapter, RecipeEntry } from "@/data/christmas/recipes";

interface RecipeDetailClientProps {
  recipe: RecipeEntry;
  chapter?: RecipeChapter;
  prevRecipe?: RecipeEntry;
  nextRecipe?: RecipeEntry;
}

export default function RecipeDetailClient({
  recipe,
  chapter,
  prevRecipe,
  nextRecipe,
}: RecipeDetailClientProps) {
  const [unitSystem, setUnitSystem] = useState<"metric" | "us" | "both">("both");
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Breadcrumb & Actions */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          href="/christmas-corner/recipes"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#234331] hover:text-[#8B2635] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to The Christmas Table</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FBF7EE] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25 text-xs font-medium transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Recipe</span>
          </button>
          <a
            href="/christmas/The_Christmas_Table_Full_Edition.pdf"
            download="The_Christmas_Table_Full_Edition.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Full Cookbook PDF</span>
          </a>
        </div>
      </div>

      {/* Interior Recipe Sheet */}
      <div className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 overflow-hidden shadow-lg">
        {/* Header & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#234331]/15">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {chapter && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#234331] text-[#F5EEDC] text-[10px] uppercase tracking-[0.18em]">
                    Chapter {chapter.number} · {chapter.title}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full bg-[#8B2635]/10 text-[#8B2635] text-[10px] uppercase tracking-[0.16em] font-semibold">
                  {recipe.traditionType}
                </span>
              </div>

              <h1 className="xmas-font-serif text-4xl sm:text-5xl text-[#234331] font-semibold leading-tight">
                {recipe.title}
              </h1>

              <p className="text-sm font-medium text-[#8B2635] mt-2">
                {recipe.countryLabel} · {recipe.dishType}
              </p>

              {/* Spec Strip matching prompt interior recipe layout */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 py-3 px-4 rounded-xl bg-[#F5EEDC] border border-[#B08938]/35 text-xs sm:text-sm text-[#234331]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#8B2635]" />
                  <span>
                    <strong>Prep:</strong> {recipe.prepTime}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span>
                    <strong>Cook:</strong> {recipe.cookTime}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#8B2635]" />
                  <span>
                    <strong>Makes:</strong> {recipe.servings}
                  </span>
                </span>
              </div>

              <p className="xmas-font-body text-sm sm:text-base text-[#1f241f]/90 leading-relaxed mt-5">
                {recipe.intro}
              </p>
            </div>

            {/* From the Christmas table of... note */}
            <div className="mt-6 rounded-2xl bg-[#234331] text-[#F5EEDC] p-4 sm:p-5 border border-[#B08938]/40">
              <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E2C275] font-semibold">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Cultural Note</span>
              </p>
              <p className="xmas-font-body text-xs sm:text-sm text-[#F5EEDC]/90 leading-relaxed mt-1">
                {recipe.fromTableOf}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Verified Internal Temperature Callout (if meat/poultry) */}
        {recipe.internalTemp && (
          <div className="bg-[#8B2635] text-[#F5EEDC] px-6 sm:px-10 py-3.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <Thermometer className="w-4 h-4 text-[#E2C275] shrink-0" />
            <span>
              <strong>Verified Safe Internal Temperature:</strong> {recipe.internalTemp}
            </span>
          </div>
        )}

        {/* Ingredients + Instructions Body */}
        <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Ingredients Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#234331]/15">
              <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium">
                Ingredients
              </h2>

              <div className="no-print inline-flex rounded-full bg-[#F5EEDC] border border-[#234331]/20 p-0.5 text-[11px]">
                {[
                  { id: "both", label: "Both" },
                  { id: "metric", label: "Metric" },
                  { id: "us", label: "US" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setUnitSystem(opt.id as "metric" | "us" | "both")}
                    className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                      unitSystem === opt.id
                        ? "bg-[#234331] text-[#F5EEDC] font-medium"
                        : "text-[#234331]/80 hover:text-[#8B2635]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="space-y-2.5">
              {recipe.ingredients.map((ing, idx) => {
                const checked = checkedIngredients.includes(idx);
                const qtyText =
                  unitSystem === "metric"
                    ? ing.metric
                    : unitSystem === "us"
                    ? ing.us
                    : ing.metric === ing.us
                    ? ing.metric
                    : `${ing.metric} (${ing.us})`;

                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(idx)}
                      className="w-full text-left flex items-start gap-3 py-1.5 rounded-lg hover:bg-[#F5EEDC]/70 px-1.5 transition cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition ${
                          checked
                            ? "bg-[#234331] border-[#234331] text-[#F5EEDC]"
                            : "bg-white border-[#234331]/30"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <span
                        className={`text-sm leading-snug ${
                          checked ? "line-through text-[#52594f]" : "text-[#1f241f]"
                        }`}
                      >
                        <strong className="text-[#8B2635] font-semibold">{qtyText}</strong>{" "}
                        {ing.item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Method Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="pb-3 border-b border-[#234331]/15 flex items-baseline justify-between">
              <h2 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium">
                Method
              </h2>
              <span className="text-xs text-[#52594f]">Total time: {recipe.totalTime}</span>
            </div>

            <ol className="space-y-4">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="w-7 h-7 rounded-full bg-[#234331] text-[#F5EEDC] xmas-font-serif text-base font-semibold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="xmas-font-body text-sm sm:text-base text-[#1f241f]/90 leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Kitchen Notes: Substitutions, Storage & Food Safety */}
        <div className="bg-[#F5EEDC] border-t border-[#234331]/15 p-7 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="print-break-avoid">
            <h3 className="xmas-font-serif text-xl text-[#234331] font-semibold mb-2">
              Substitutions
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#52594f] leading-relaxed list-disc pl-4">
              {recipe.substitutions.map((sub, i) => (
                <li key={i}>{sub}</li>
              ))}
            </ul>
          </div>

          <div className="print-break-avoid">
            <h3 className="xmas-font-serif text-xl text-[#234331] font-semibold mb-2">
              Storage Notes
            </h3>
            <p className="text-xs sm:text-sm text-[#52594f] leading-relaxed">
              {recipe.storage}
            </p>
          </div>

          <div className="print-break-avoid">
            <h3 className="xmas-font-serif text-xl text-[#8B2635] font-semibold mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Food Safety</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#52594f] leading-relaxed">
              {recipe.foodSafety}
            </p>
          </div>
        </div>
      </div>

      {/* Prev / Next Recipe Footer Nav */}
      <div className="no-print mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {prevRecipe ? (
          <Link
            href={`/christmas-corner/recipes/${prevRecipe.slug}`}
            className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 hover:border-[#8B2635] px-5 py-3.5 flex items-center gap-3 transition"
          >
            <ArrowLeft className="w-4 h-4 text-[#8B2635]" />
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#52594f]">
                Previous Recipe
              </span>
              <span className="xmas-font-serif text-lg text-[#234331] font-medium">
                {prevRecipe.title}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextRecipe && (
          <Link
            href={`/christmas-corner/recipes/${nextRecipe.slug}`}
            className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 hover:border-[#8B2635] px-5 py-3.5 flex items-center justify-end gap-3 text-right transition"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#52594f]">
                Next Recipe
              </span>
              <span className="xmas-font-serif text-lg text-[#234331] font-medium">
                {nextRecipe.title}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#8B2635]" />
          </Link>
        )}
      </div>
    </article>
  );
}
