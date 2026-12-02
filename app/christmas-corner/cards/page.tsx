"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Mail, Printer, Sparkles, Wand2 } from "lucide-react";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import CustomCardGenerator from "@/components/christmas/CustomCardGenerator";
import {
  CHRISTMAS_WISHES,
  PRINTABLE_CARDS,
  PrintableCard,
} from "@/data/christmas/cardsAndGifts";
import { CustomCardConfig } from "@/lib/christmasCardPdf";

const DEFAULT_CUSTOM_CARD: CustomCardConfig = {
  recipientName: "Amma & Appa",
  senderName: "With love, Hari",
  palette: "red",
  crest: "evergreen-wreath",
  frontHeadline: "Merry Christmas",
  frontSubline: "Peace, warmth & good cheer to your home",
  insideMessage:
    "Wishing you a slow, joyful December and a table filled with warmth, laughter, and homemade treats.",
};

export default function CardsAndWishesPage() {
  const [cardFilter, setCardFilter] = useState<"All" | "Classic" | "Minimalist" | "Illustrated">("All");
  const [wishFilter, setWishFilter] = useState<"All" | "Family" | "Friends" | "Colleagues" | "Funny">("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<PrintableCard | null>(null);
  const [customConfig, setCustomConfig] = useState<CustomCardConfig>(DEFAULT_CUSTOM_CARD);

  const handleUseWishInCard = (wishText: string) => {
    setCustomConfig((prev) => ({ ...prev, insideMessage: wishText }));
    const el = document.getElementById("custom-card-generator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const visibleCards =
    cardFilter === "All"
      ? PRINTABLE_CARDS
      : PRINTABLE_CARDS.filter((c) => c.style === cardFilter);

  const visibleWishes =
    wishFilter === "All"
      ? CHRISTMAS_WISHES
      : CHRISTMAS_WISHES.filter((w) => w.category === wishFilter);

  const handleCopyWish = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const getPaletteStyles = (palette: PrintableCard["palette"]) => {
    switch (palette) {
      case "red":
        return {
          bg: "bg-[#8B2635]",
          text: "text-[#F5EEDC]",
          accent: "text-[#E2C275]",
          border: "border-[#E2C275]/55",
        };
      case "green":
        return {
          bg: "bg-[#234331]",
          text: "text-[#F5EEDC]",
          accent: "text-[#E2C275]",
          border: "border-[#E2C275]/50",
        };
      default:
        return {
          bg: "bg-[#FBF7EE]",
          text: "text-[#234331]",
          accent: "text-[#8B2635]",
          border: "border-[#B08938]/55",
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Masthead */}
      <section className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 overflow-hidden shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
              Stationery &amp; Sentiments
            </p>
            <h1 className="xmas-font-serif text-4xl sm:text-5xl text-[#234331] font-semibold mt-2">
              Cards &amp; Wishes
            </h1>
            <p className="xmas-font-body text-sm sm:text-base text-[#52594f] leading-relaxed mt-3 max-w-xl">
              Download classic, minimalist, and illustrated printable Christmas cards—ready to print on A4 cream cardstock—alongside warm messages for family, friends, colleagues, and light-hearted notes.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6 no-print">
              <a
                href="#custom-card-generator"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#234331] hover:bg-[#183022] text-[#F5EEDC] text-xs font-medium tracking-wide transition"
              >
                <Wand2 className="w-4 h-4 text-[#E2C275]" />
                <span>Create Personalised Card PDF</span>
              </a>
              <a
                href="/christmas/Christmas_Cards_Collection.pdf"
                download="Christmas_Cards_Collection.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium tracking-wide transition"
              >
                <Download className="w-4 h-4" />
                <span>Download All 6 Printable Cards (PDF)</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/25 text-xs font-medium transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Card Sheet</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px]">
            <img
              src="/christmas/cards-wishes.jpg"
              alt="Classic Christmas stationery cards with wax seal and evergreen sprigs"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE CUSTOM CARD GENERATOR */}
      <div className="mt-10">
        <CustomCardGenerator
          config={customConfig}
          onChange={setCustomConfig}
          onReset={() => setCustomConfig(DEFAULT_CUSTOM_CARD)}
        />
      </div>

      <EvergreenDivider label="Ready-Made Printable Editions" />

      {/* PRINTABLE CARDS GALLERY */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium">
              Printable Christmas Cards
            </h2>
            <p className="text-sm text-[#52594f] mt-1">
              Six curated Classic, Minimalist, and Illustrated editions ready to download and print at home.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {(["All", "Classic", "Minimalist", "Illustrated"] as const).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setCardFilter(style)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  cardFilter === style
                    ? "bg-[#234331] text-[#F5EEDC]"
                    : "bg-[#FBF7EE] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((card) => {
            const p = getPaletteStyles(card.palette);
            return (
              <div
                key={card.id}
                className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-4 shadow-sm flex flex-col justify-between print-break-avoid"
              >
                {/* Card Front Preview */}
                <div
                  className={`rounded-xl ${p.bg} ${p.text} p-6 border ${p.border} aspect-[4/5] flex flex-col items-center justify-between text-center relative overflow-hidden`}
                >
                  <div className={`w-full h-full absolute inset-3 border ${p.border} rounded-lg pointer-events-none`} />
                  <span className={`text-[10px] uppercase tracking-[0.26em] ${p.accent} relative z-10 mt-2`}>
                    {card.style} Edition
                  </span>

                  <div className="relative z-10 px-2">
                    <div className={`w-8 h-[1px] mx-auto mb-4 bg-current opacity-40`} />
                    <h3 className="xmas-font-serif text-3xl font-medium leading-tight">
                      {card.frontHeadline}
                    </h3>
                    <p className={`xmas-font-body italic text-xs mt-2 opacity-90 ${p.accent}`}>
                      {card.frontSubline}
                    </p>
                    <div className={`w-8 h-[1px] mx-auto mt-4 bg-current opacity-40`} />
                  </div>

                  <p className="text-[10px] uppercase tracking-[0.2em] opacity-75 relative z-10 mb-1">
                    Hari&apos;s Lab · Christmas Corner
                  </p>
                </div>

                {/* Card Meta & Actions */}
                <div className="pt-4">
                  <h4 className="xmas-font-serif text-xl text-[#234331] font-medium">
                    {card.title}
                  </h4>
                  <p className="text-xs text-[#52594f] mt-1 leading-relaxed">
                    {card.tagline}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => setActivePreview(card)}
                      className="text-xs font-medium text-[#8B2635] hover:underline cursor-pointer"
                    >
                      Read Inside Greeting
                    </button>
                    <a
                      href={card.pdfHref}
                      download="Christmas_Cards_Collection.pdf"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] text-xs font-medium transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inside Greeting Modal / Drawer */}
        {activePreview && (
          <div
            className="no-print fixed inset-0 z-50 bg-[#183022]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePreview(null)}
          >
            <div
              className="max-w-md w-full rounded-3xl bg-[#FBF7EE] border-2 border-[#B08938] p-7 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
                {activePreview.style} Card · Inside Verse
              </p>
              <h3 className="xmas-font-serif text-3xl text-[#234331] font-medium mt-2">
                {activePreview.title}
              </h3>
              <p className="xmas-font-body italic text-base text-[#1f241f] leading-relaxed my-6 p-5 rounded-2xl bg-[#F5EEDC] border border-[#234331]/12">
                &ldquo;{activePreview.insideGreeting}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <a
                  href={activePreview.pdfHref}
                  download="Christmas_Cards_Collection.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#234331] text-[#F5EEDC] text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Cards PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="px-4 py-2.5 rounded-full bg-[#F5EEDC] text-[#234331] text-xs font-medium border border-[#234331]/20 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <EvergreenDivider label="Christmas Messages & Wishes" />

      {/* MESSAGES & WISHES */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium flex items-center gap-2">
              <Mail className="w-6 h-6 text-[#8B2635]" />
              <span>Ready-to-Write Wishes</span>
            </h2>
            <p className="text-sm text-[#52594f] mt-1">
              Tap copy on any message to paste into a card, text, or email.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {(["All", "Family", "Friends", "Colleagues", "Funny"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWishFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  wishFilter === cat
                    ? "bg-[#8B2635] text-[#F5EEDC]"
                    : "bg-[#FBF7EE] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleWishes.map((wish) => {
            const isCopied = copiedId === wish.id;
            return (
              <div
                key={wish.id}
                className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#234331]/10 text-[#234331] text-[10px] uppercase tracking-[0.18em] font-semibold">
                    {wish.category}
                  </span>
                  <p className="xmas-font-body text-sm sm:text-base text-[#1f241f] leading-relaxed mt-3">
                    &ldquo;{wish.text}&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => handleUseWishInCard(wish.text)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#E2C275]" />
                    <span>Use in Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyWish(wish.id, wish.text)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      isCopied
                        ? "bg-[#234331] text-[#F5EEDC]"
                        : "bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/20"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
