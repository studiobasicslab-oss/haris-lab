"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Menu, X, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/christmas-corner", label: "Home" },
  { href: "/christmas-corner/activities", label: "Activities" },
  { href: "/christmas-corner/recipes", label: "Recipes" },
  { href: "/christmas-corner/cards", label: "Cards & Wishes" },
  { href: "/christmas-corner/gifts", label: "Gift Guide" },
  { href: "/christmas-corner/printables", label: "Printables" },
];

export default function ChristmasNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/christmas-corner") {
      return pathname === "/christmas-corner";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#F5EEDC]/95 backdrop-blur-md border-b border-[#234331]/15">
      {/* Top Studio Strip */}
      <div className="bg-[#234331] text-[#F5EEDC] px-4 sm:px-6 py-1.5 text-[11px] tracking-[0.18em] uppercase">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#F5EEDC]/85 hover:text-[#E2C275] transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Hari&apos;s Lab</span>
            </Link>
            <span className="text-[#E2C275]/50">•</span>
            <span className="text-[#E2C275] font-medium">Festive Collection</span>
          </div>

          <Link
            href="/christmas-corner/recipes"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#F5EEDC]/90 hover:text-[#E2C275] transition-colors"
          >
            <Sparkles className="w-3 h-3 text-[#E2C275]" />
            <span>The Christmas Table · 47 Recipes</span>
          </Link>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <Link href="/christmas-corner" className="group flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#8B2635] text-[#F5EEDC] flex items-center justify-center border border-[#B08938]/50 shadow-sm">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.5">
              <path d="M12 2L14.2 8.2L20.5 8.5L15.6 12.5L17.2 18.8L12 15.2L6.8 18.8L8.4 12.5L3.5 8.5L9.8 8.2L12 2Z" />
            </svg>
          </div>
          <div>
            <span className="block xmas-font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#234331] leading-none group-hover:text-[#8B2635] transition-colors">
              Christmas Corner
            </span>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-[#8B2635] mt-0.5">
              Hari&apos;s Lab · Classic Edition
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Christmas Corner Navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-full text-sm transition-all ${
                  active
                    ? "bg-[#234331] text-[#F5EEDC] font-medium shadow-sm"
                    : "text-[#234331]/85 hover:text-[#8B2635] hover:bg-[#234331]/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden p-2 rounded-lg border border-[#234331]/20 text-[#234331] hover:bg-[#234331]/5 transition"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#234331]/15 bg-[#FBF7EE] px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm transition ${
                  active
                    ? "bg-[#234331] text-[#F5EEDC] font-medium"
                    : "text-[#234331] hover:bg-[#234331]/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
