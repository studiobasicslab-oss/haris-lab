"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  CalendarDays,
  Compass,
  Download,
  Map,
  Menu,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { usePlanner2027 } from "@/lib/planner2027/storage";
import { ACHIEVEMENT_DEFINITIONS } from "@/lib/planner2027/constants";
import { CompassRoseSvg } from "./Illustrations";

const NAV_ITEMS = [
  { href: "/planner-2027", label: "Year Dashboard", icon: Compass },
  { href: "/planner-2027/daily", label: "Daily Planner", icon: Sun },
  { href: "/planner-2027/weekly", label: "Weekly Planner", icon: CalendarDays },
  { href: "/planner-2027/monthly", label: "Monthly Planner", icon: Calendar },
  { href: "/planner-2027/adventures", label: "Adventure Collection", icon: Map },
];

export default function PlannerNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { state, newlyUnlockedIds, dismissNewlyUnlocked } = usePlanner2027();

  const unlockedCount = Object.keys(state.gamification.unlockedStamps).length;
  const totalStamps = ACHIEVEMENT_DEFINITIONS.length;

  const isActive = (href: string) => {
    if (href === "/planner-2027") return pathname === "/planner-2027";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 bg-[#F6EFE0]/95 backdrop-blur-md border-b border-[#244738]/15">
        {/* Top Hari's Lab Anchor Strip */}
        <div className="bg-[#244738] text-[#FCF8EF] px-4 sm:px-6 py-1.5 text-[11px] tracking-[0.16em] uppercase">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[#FCF8EF]/85 hover:text-[#E2B64F] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Hari&apos;s Lab</span>
              </Link>
              <span className="text-[#E2B64F]/50">•</span>
              <span className="text-[#E2B64F] font-medium hidden sm:inline">
                2027 · The Life Adventure Journal
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/2027_Life_Adventure_Journal.pdf"
                download="2027_Life_Adventure_Journal.pdf"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B85D3B] hover:bg-[#7A2838] text-[#FCF8EF] text-[10px] font-medium transition"
              >
                <Download className="w-3 h-3" />
                <span>Download PDF (455p)</span>
              </a>
              <Link
                href="/planner-2027/adventures#passport"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#193227] border border-[#E2B64F]/40 text-[10px] text-[#E2B64F] hover:bg-[#7A2838] hover:text-[#FCF8EF] transition"
              >
                <Award className="w-3 h-3" />
                <span>
                  Passport: {unlockedCount}/{totalStamps} Stamps
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Planner Navigation */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <Link href="/planner-2027" className="group flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#FCF8EF] border border-[#244738]/25 shadow-sm flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <CompassRoseSvg className="w-8 h-8" />
            </div>
            <div>
              <span className="block planner-font-display text-xl sm:text-2xl font-bold text-[#244738] leading-none tracking-tight group-hover:text-[#7A2838] transition-colors">
                2027 Journal
              </span>
              <span className="block planner-font-stamp text-[10px] tracking-[0.16em] uppercase text-[#B85D3B] mt-0.5">
                Life Adventure Almanac
              </span>
            </div>
          </Link>

          {/* Desktop 5-Section Nav */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="2027 Planner Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
                    active
                      ? "bg-[#244738] text-[#FCF8EF] shadow-sm"
                      : "text-[#27221C]/80 hover:text-[#244738] hover:bg-[#EBDDC4]/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Drawer Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] text-xs font-medium"
            aria-label="Toggle planner menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>Menu</span>
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#244738]/15 bg-[#FCF8EF] px-4 py-3 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-[#244738] text-[#FCF8EF]"
                      : "text-[#27221C] hover:bg-[#EBDDC4]/60"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
        <div className="airmail-strip" />
      </header>

      {/* Newly Unlocked Achievement Stamp Toast */}
      {newlyUnlockedIds.length > 0 && (
        <div className="no-print fixed bottom-5 right-5 z-50 max-w-sm">
          <div className="postage-frame rounded-2xl p-4 shadow-xl bg-[#FCF8EF] flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#CFA034]/20 border border-[#CFA034] flex items-center justify-center shrink-0 text-[#7A2838]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="planner-font-stamp text-[10px] uppercase tracking-widest text-[#B85D3B]">
                New Passport Stamp Unlocked!
              </p>
              <p className="planner-font-display text-lg font-bold text-[#244738] leading-snug">
                {newlyUnlockedIds
                  .map((id) => ACHIEVEMENT_DEFINITIONS.find((a) => a.id === id)?.title || id)
                  .join(", ")}
              </p>
              <Link
                href="/planner-2027/adventures#passport"
                onClick={dismissNewlyUnlocked}
                className="text-xs text-[#7A2838] font-medium hover:underline inline-block mt-1"
              >
                Inspect Achievement Passport →
              </Link>
            </div>
            <button
              type="button"
              onClick={dismissNewlyUnlocked}
              className="text-[#5C5346] hover:text-[#27221C] p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
