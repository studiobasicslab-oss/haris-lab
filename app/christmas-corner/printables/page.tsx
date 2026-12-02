"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Sparkles,
} from "lucide-react";
import EvergreenDivider from "@/components/christmas/EvergreenDivider";
import { PRINTABLES_CATALOGUE, PrintableItem } from "@/data/christmas/cardsAndGifts";

function PrintableAutoDownloader({
  onTriggered,
}: {
  onTriggered: (info: { item: PrintableItem; source: string }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const downloadParam = searchParams.get("download")?.toLowerCase();
    const refParam = searchParams.get("ref")?.toLowerCase();

    if (!downloadParam) return;

    const matchedItem =
      PRINTABLES_CATALOGUE.find(
        (item) =>
          item.id === downloadParam ||
          (downloadParam === "cookbook" && item.id === "christmas-table-v1") ||
          (downloadParam === "planner" && item.id === "christmas-planner")
      ) || PRINTABLES_CATALOGUE[0];

    const source = refParam === "pinterest" ? "Pinterest" : "Direct Link";
    onTriggered({ item: matchedItem, source });

    const timer = setTimeout(() => {
      const link = document.createElement("a");
      link.href = matchedItem.pdfHref;
      link.setAttribute("download", matchedItem.filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 450);

    return () => clearTimeout(timer);
  }, [searchParams, onTriggered]);

  return null;
}

export default function PrintablesPage() {
  const [autoInfo, setAutoInfo] = useState<{
    item: PrintableItem;
    source: string;
  } | null>(null);

  const handleTriggered = useCallback(
    (info: { item: PrintableItem; source: string }) => {
      setAutoInfo(info);
    },
    []
  );

  const featuredCookbook = PRINTABLES_CATALOGUE.find((p) => p.featured);
  const planners = PRINTABLES_CATALOGUE.filter((p) => !p.featured);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Suspense fallback={null}>
        <PrintableAutoDownloader onTriggered={handleTriggered} />
      </Suspense>

      {/* Pinterest / Direct Download Banner */}
      {autoInfo && (
        <div className="mb-8 rounded-2xl bg-[#234331] text-[#F5EEDC] p-5 sm:p-6 border-2 border-[#E2C275] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3.5">
            <CheckCircle2 className="w-6 h-6 text-[#E2C275] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-widest text-[#E2C275]">
                Welcome from {autoInfo.source}
              </p>
              <p className="xmas-font-serif text-xl sm:text-2xl">
                Downloading: {autoInfo.item.title}
              </p>
            </div>
          </div>
          <a
            href={autoInfo.item.pdfHref}
            download={autoInfo.item.filename}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B2635] text-[#F5EEDC] text-xs font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Download Again</span>
          </a>
        </div>
      )}

      {/* Masthead */}
      <section className="text-center max-w-3xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#8B2635] font-semibold">
          Digital Editions &amp; Holiday Stationery
        </p>
        <h1 className="xmas-font-serif text-4xl sm:text-5xl text-[#234331] font-semibold mt-2">
          Christmas Printables &amp; Cookbook
        </h1>
        <p className="xmas-font-body text-sm sm:text-base text-[#52594f] leading-relaxed mt-3">
          Designed for A4 printing at home or saving on your tablet—everything you need to keep menus, gifts, grocery lists, and December rituals calm and organised.
        </p>
      </section>

      {/* FEATURED DIGITAL PRODUCT: THE CHRISTMAS TABLE V1 */}
      {featuredCookbook && (
        <section className="mt-10 rounded-3xl overflow-hidden bg-[#234331] text-[#F5EEDC] border-2 border-[#B08938]/55 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#8B2635] text-[#F5EEDC] text-[10px] uppercase tracking-[0.2em] border border-[#E2C275]/40">
                <Sparkles className="w-3 h-3 text-[#E2C275]" />
                <span>{featuredCookbook.badge}</span>
              </span>
              <h2 className="xmas-font-serif text-3xl sm:text-4xl font-medium mt-3">
                {featuredCookbook.title}
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] text-[#E2C275] mt-1">
                {featuredCookbook.pages}
              </p>
              <p className="xmas-font-body text-sm sm:text-base text-[#F5EEDC]/85 leading-relaxed mt-4">
                {featuredCookbook.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#F5EEDC]/90">
                {featuredCookbook.includes.map((inc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2C275]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  href={featuredCookbook.pdfHref}
                  download={featuredCookbook.filename}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-sm font-medium border border-[#E2C275]/45 transition shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Free Cookbook PDF</span>
                </a>
                <Link
                  href="/christmas-corner/recipes"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] text-sm font-semibold transition"
                >
                  <span>Read Online</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px]">
              <img
                src="/christmas/cookbook-cover.jpg"
                alt="The Christmas Table Version 1 digital cookbook"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      <EvergreenDivider label="6 Essential Planners & Checklists" />

      {/* 6 PRINTABLE SHEETS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {planners.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-[#FBF7EE] border border-[#234331]/15 p-6 flex flex-col justify-between shadow-sm hover:border-[#8B2635]/50 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="p-2 rounded-xl bg-[#234331]/10 text-[#234331]">
                  <FileText className="w-5 h-5" />
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B2635] font-semibold">
                  {item.pages}
                </span>
              </div>

              <h3 className="xmas-font-serif text-2xl text-[#234331] font-medium">
                {item.title}
              </h3>
              <p className="xmas-font-body text-sm text-[#52594f] leading-relaxed mt-2">
                {item.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-[#234331]/85 border-t border-[#234331]/10 pt-3">
                {item.includes.map((line, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#B08938]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={item.pdfHref}
                download={item.filename}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] text-xs font-medium transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
              <a
                href={item.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/20 text-xs font-medium transition"
              >
                Preview
              </a>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
