import React from "react";
import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";

export default function ChristmasFooter() {
  return (
    <footer className="no-print bg-[#234331] text-[#F5EEDC] border-t-2 border-[#B08938]/50 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F5EEDC]/15">
          <div className="md:col-span-5 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#E2C275]">
              Hari&apos;s Lab · Festive Collection
            </p>
            <h2 className="xmas-font-serif text-3xl font-medium text-[#F5EEDC]">
              Christmas Corner
            </h2>
            <p className="xmas-font-body text-sm text-[#F5EEDC]/80 leading-relaxed max-w-md">
              A seasonal editorial hub bringing together our 25-day activity calendar, international kitchen recipes from{" "}
              <em>The Christmas Table</em>, printable cards, thoughtful gift guides, and holiday planners.
            </p>
            <div className="pt-2">
              <a
                href="/christmas/The_Christmas_Table_Full_Edition.pdf"
                download="The_Christmas_Table_Full_Edition.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium tracking-wide border border-[#E2C275]/40 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download The Christmas Table (47 Recipes PDF)</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2C275] mb-3">
              Explore Sections
            </p>
            <ul className="space-y-2 text-sm text-[#F5EEDC]/85">
              <li>
                <Link href="/christmas-corner" className="hover:text-[#E2C275] transition">
                  Christmas Corner Home
                </Link>
              </li>
              <li>
                <Link href="/christmas-corner/activities" className="hover:text-[#E2C275] transition">
                  25-Day Activities &amp; Bucket List
                </Link>
              </li>
              <li>
                <Link href="/christmas-corner/recipes" className="hover:text-[#E2C275] transition">
                  The Christmas Table Cookbook
                </Link>
              </li>
              <li>
                <Link href="/christmas-corner/cards" className="hover:text-[#E2C275] transition">
                  Cards &amp; Wishes
                </Link>
              </li>
              <li>
                <Link href="/christmas-corner/gifts" className="hover:text-[#E2C275] transition">
                  Gift Guide (INR &amp; Global)
                </Link>
              </li>
              <li>
                <Link href="/christmas-corner/printables" className="hover:text-[#E2C275] transition">
                  Printables &amp; Planners
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E2C275] mb-3">
              Hari&apos;s Lab Connections
            </p>
            <ul className="space-y-2 text-sm text-[#F5EEDC]/85">
              <li>
                <Link href="/" className="inline-flex items-center gap-1 hover:text-[#E2C275] transition">
                  <span>Hari&apos;s Lab Main Directory</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/digital-products" className="inline-flex items-center gap-1 hover:text-[#E2C275] transition">
                  <span>Digital Editions &amp; Thanksgiving Cookbook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/cooking" className="inline-flex items-center gap-1 hover:text-[#E2C275] transition">
                  <span>The Kitchen Laboratory</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
            <p className="text-xs text-[#F5EEDC]/65 pt-3 leading-relaxed">
              Version 1 Launch · 1 December Edition. Expanded recipes, movie bingo, and new printables roll out through December.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5EEDC]/70">
          <span>Hari&apos;s Lab • Studio Basics · Christmas Corner</span>
          <span>Classic Christmas Editorial · Forest Green, Deep Red, Warm Cream &amp; Muted Gold</span>
        </div>
      </div>
    </footer>
  );
}
