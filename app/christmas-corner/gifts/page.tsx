"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gift, Globe2, PackageOpen, Sparkles } from "lucide-react";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import {
  DIY_GIFT_BASKETS,
  GIFT_IDEAS,
  INTERNATIONAL_GIFTS,
  WRAPPING_IDEAS,
} from "@/data/christmas/cardsAndGifts";

export default function GiftGuidePage() {
  const [recipient, setRecipient] = useState<string>("all");
  const [budget, setBudget] = useState<string>("all");

  const filteredGifts = useMemo(() => {
    return GIFT_IDEAS.filter((gift) => {
      const matchRecipient = recipient === "all" || gift.recipient === recipient;
      const matchBudget = budget === "all" || gift.budgetTier === budget;
      return matchRecipient && matchBudget;
    });
  }, [recipient, budget]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Masthead */}
      <section className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 overflow-hidden shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
              By Person &amp; Budget · INR &amp; Global Picks
            </p>
            <h1 className="xmas-font-serif text-4xl sm:text-5xl text-[#234331] font-semibold mt-2">
              The Christmas Gift Guide
            </h1>
            <p className="xmas-font-body text-sm sm:text-base text-[#52594f] leading-relaxed mt-3 max-w-xl">
              Thoughtful, tactile presents organised for her, him, parents, and friends across realistic INR budgets (Under ₹500, ₹1,000, and ₹2,000), alongside international inspiration, homemade baskets, and natural wrapping ideas.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/christmas-corner/printables"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#234331] hover:bg-[#183022] text-[#F5EEDC] text-xs font-medium transition"
              >
                <span>Download Printable Gift Tracker</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px]">
            <img
              src="/christmas/gift-guide.jpg"
              alt="Christmas gifts wrapped in kraft paper and cream linen with red velvet ribbon and cedar sprigs"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FILTERABLE INR GIFT IDEAS */}
      <section className="mt-10">
        <div className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-5 sm:p-6 mb-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B2635] font-semibold block mb-2">
                Filter by Recipient
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "Everyone" },
                  { id: "her", label: "For Her" },
                  { id: "him", label: "For Him" },
                  { id: "parents", label: "For Parents" },
                  { id: "friends", label: "For Friends" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRecipient(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      recipient === opt.id
                        ? "bg-[#234331] text-[#F5EEDC]"
                        : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B2635] font-semibold block mb-2">
                Filter by Budget (INR)
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Budgets" },
                  { id: "under-500", label: "Under ₹500" },
                  { id: "under-1000", label: "Under ₹1,000" },
                  { id: "under-2000", label: "Under ₹2,000" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBudget(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                      budget === opt.id
                        ? "bg-[#8B2635] text-[#F5EEDC]"
                        : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGifts.map((gift) => (
            <div
              key={gift.id}
              className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#234331] text-[#F5EEDC] text-[10px] uppercase tracking-wider">
                    {gift.recipientLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#8B2635]/10 text-[#8B2635] text-xs font-semibold">
                    {gift.budgetLabel}
                  </span>
                </div>

                <h3 className="xmas-font-serif text-2xl text-[#234331] font-medium leading-snug">
                  {gift.title}
                </h3>
                <p className="text-xs font-medium text-[#B08938] mt-1">
                  Typical range: {gift.approxPrice}
                </p>
                <p className="xmas-font-body text-sm text-[#52594f] leading-relaxed mt-3">
                  {gift.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#234331]/10 text-xs text-[#234331]">
                <strong>Pairing tip:</strong> {gift.pairingTip}
              </div>
            </div>
          ))}
        </div>
      </section>

      <EvergreenDivider label="International Gift Inspiration" />

      {/* SEPARATE INTERNATIONAL SECTION */}
      <section className="rounded-3xl bg-[#234331] text-[#F5EEDC] p-7 sm:p-10 border border-[#B08938]/45">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E2C275] font-semibold">
          <Globe2 className="w-4 h-4" />
          <span>Global Traditions · Separate Inspiration Section</span>
        </div>
        <h2 className="xmas-font-serif text-3xl sm:text-4xl font-medium mt-1">
          International Gift Inspiration
        </h2>
        <p className="xmas-font-body text-sm text-[#F5EEDC]/80 mt-2 max-w-2xl">
          Timeless gift pairings drawn from European, Nordic, British, and Japanese winter customs—kept separate from our INR budget picks so international readers can browse directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-7">
          {INTERNATIONAL_GIFTS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#183022] border border-[#F5EEDC]/12 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#E2C275] font-semibold">
                  {item.regionStyle}
                </span>
                <span className="text-xs text-[#F5EEDC]/75">{item.budgetRange}</span>
              </div>
              <h3 className="xmas-font-serif text-2xl text-[#F5EEDC] font-medium mt-1.5">
                {item.title}
              </h3>
              <p className="xmas-font-body text-xs sm:text-sm text-[#F5EEDC]/80 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <EvergreenDivider label="DIY Baskets & Natural Wrapping" />

      {/* DIY GIFTS & WRAPPING IDEAS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
            <Gift className="w-4 h-4" />
            <span>From Your Kitchen</span>
          </div>
          <h2 className="xmas-font-serif text-3xl text-[#234331] font-medium">
            DIY Gifts &amp; Homemade Gift Baskets
          </h2>

          <div className="space-y-4">
            {DIY_GIFT_BASKETS.map((basket) => (
              <div
                key={basket.id}
                className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="xmas-font-serif text-2xl text-[#234331] font-medium">
                    {basket.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5EEDC] text-[#8B2635] text-xs font-medium border border-[#8B2635]/20">
                    {basket.prepTime}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#1f241f]/90 list-disc pl-5">
                  {basket.contents.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                <p className="text-xs text-[#52594f] mt-3 pt-3 border-t border-[#234331]/10">
                  <Sparkles className="w-3.5 h-3.5 inline text-[#B08938] mr-1" />
                  {basket.tagNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
            <PackageOpen className="w-4 h-4" />
            <span>Tactile Presentation</span>
          </div>
          <h2 className="xmas-font-serif text-3xl text-[#234331] font-medium">
            Classic Wrapping Ideas
          </h2>

          <div className="space-y-4">
            {WRAPPING_IDEAS.map((wrap) => (
              <div
                key={wrap.id}
                className="rounded-2xl bg-[#FBF7EE] border border-[#B08938]/40 p-5"
              >
                <h3 className="xmas-font-serif text-xl text-[#234331] font-medium">
                  {wrap.title}
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-[#8B2635] font-semibold mt-1">
                  Materials: {wrap.materials}
                </p>
                <p className="xmas-font-body text-xs sm:text-sm text-[#52594f] leading-relaxed mt-2">
                  {wrap.howTo}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
