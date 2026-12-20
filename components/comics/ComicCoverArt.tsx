"use client";

import React from "react";
import Image from "next/image";
import { Lock } from "lucide-react";
import { ComicIssue } from "@/data/comics";

interface ComicCoverArtProps {
  issue: ComicIssue;
  isLocked?: boolean;
}

/**
 * Illustrated comic-book cover card with classic corner box,
 * optional live cover image (for published stories), halftone fallback SVG,
 * starburst badge, and barcode footer.
 */
export default function ComicCoverArt({
  issue,
  isLocked = false,
}: ComicCoverArtProps) {
  const { bg, accent, burst } = issue.coverColors;

  return (
    <div
      className="relative w-full aspect-[3/4] border-[3px] border-[#141414] overflow-hidden flex flex-col justify-between select-none"
      style={{ backgroundColor: bg }}
    >
      {/* Top Comic Issue Header Strip */}
      <div className="relative z-20 flex items-stretch border-b-[3px] border-[#141414] bg-[#FFFDF7]">
        {/* Classic Corner Box */}
        <div
          className="w-16 shrink-0 border-r-[3px] border-[#141414] flex flex-col items-center justify-center py-1.5 px-1 text-center"
          style={{ backgroundColor: accent }}
        >
          <span className="comic-mono text-[9px] font-bold uppercase tracking-tighter text-[#141414] leading-none">
            HARI&apos;S LAB
          </span>
          <span className="comic-title text-lg leading-none text-[#141414] mt-0.5">
            {issue.issueNumber}
          </span>
          <span className="comic-mono text-[8px] font-bold uppercase text-[#141414]/80 mt-0.5 leading-none">
            DIGITAL
          </span>
        </div>

        {/* Masthead Title Bar */}
        <div className="flex-1 px-2.5 py-1.5 flex flex-col justify-center min-w-0">
          <span className="comic-mono text-[9px] font-bold uppercase tracking-wider text-[#52525b] leading-none truncate">
            {issue.series}
          </span>
          <span className="comic-title text-xs sm:text-sm text-[#141414] leading-tight mt-0.5 truncate">
            {issue.genre}
          </span>
        </div>
      </div>

      {/* Center Artwork Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end p-3 text-center overflow-hidden">
        {issue.coverImage ? (
          <>
            <Image
              src={issue.coverImage}
              alt={`${issue.title} cover artwork`}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-transparent pointer-events-none" />
          </>
        ) : (
          <>
            {/* Halftone Dot Texture Layer */}
            <div className="absolute inset-0 comic-dots-light opacity-55 pointer-events-none" />

            {/* Radial Action Beams */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(from 0deg at 50% 55%, rgba(255,255,255,0.45) 0deg 8deg, transparent 8deg 20deg)",
              }}
            />

            {/* Genre-Specific Crisp Vector Comic Illustration */}
            <div className="relative z-10 my-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full border-[3px] border-[#141414] bg-[#FFFDF7] shadow-[4px_4px_0px_#141414] flex items-center justify-center overflow-hidden">
              {issue.genre === "Sci-Fi & Cosmic" && (
                <svg viewBox="0 0 100 100" className="w-20 h-20" aria-hidden="true">
                  <circle cx="50" cy="50" r="24" fill="#FACC15" stroke="#141414" strokeWidth="3.5" />
                  <ellipse
                    cx="50"
                    cy="52"
                    rx="40"
                    ry="11"
                    fill="none"
                    stroke="#141414"
                    strokeWidth="3.5"
                    transform="rotate(-18 50 52)"
                  />
                  <circle cx="24" cy="24" r="4" fill="#E11D48" stroke="#141414" strokeWidth="2" />
                  <path d="M76 20 L79 27 L86 27 L80 31 L82 38 L76 34 L70 38 L72 31 L66 27 L73 27 Z" fill="#06B6D4" stroke="#141414" strokeWidth="2" />
                </svg>
              )}
              {issue.genre === "Tech & Satire" && (
                <svg viewBox="0 0 100 100" className="w-20 h-20" aria-hidden="true">
                  <rect x="18" y="24" width="64" height="44" rx="6" fill="#38BDF8" stroke="#141414" strokeWidth="3.5" />
                  <rect x="26" y="32" width="48" height="24" fill="#FFFDF7" stroke="#141414" strokeWidth="2.5" />
                  <path d="M32 45 L42 38 L50 47 L66 35" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="42" y="68" width="16" height="9" fill="#FACC15" stroke="#141414" strokeWidth="3" />
                  <line x1="30" y1="79" x2="70" y2="79" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
                </svg>
              )}
              {issue.genre === "Slice of Life" && (
                <svg viewBox="0 0 100 100" className="w-20 h-20" aria-hidden="true">
                  <path d="M24 54 C24 36, 76 36, 76 54 L76 72 L24 72 Z" fill="#FDBA74" stroke="#141414" strokeWidth="3.5" />
                  <path d="M38 42 L44 48 M50 39 L50 47 M62 42 L56 48" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
                  <path d="M36 27 C34 21, 40 18, 38 12" fill="none" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
                  <path d="M52 25 C50 19, 56 16, 54 10" fill="none" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
                  <path d="M66 27 C64 21, 70 18, 68 12" fill="none" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              {issue.genre === "Mini-Zine" && (
                <svg viewBox="0 0 100 100" className="w-20 h-20" aria-hidden="true">
                  <path
                    d="M66 22 A28 28 0 1 0 78 68 A22 22 0 1 1 66 22 Z"
                    fill="#FDE047"
                    stroke="#141414"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="72" cy="30" r="5" fill="#67E8F9" stroke="#141414" strokeWidth="2.5" />
                  <circle cx="30" cy="70" r="3.5" fill="#FB7185" stroke="#141414" strokeWidth="2" />
                </svg>
              )}
            </div>
          </>
        )}

        {/* Starburst Status Badge */}
        <div
          className="absolute top-3 right-3 z-20 px-2.5 py-1 border-2 border-[#141414] shadow-[2px_2px_0px_#141414] rotate-6 flex items-center gap-1"
          style={{
            backgroundColor: isLocked
              ? "#FACC15"
              : issue.status === "available"
                ? "#4ADE80"
                : burst,
          }}
        >
          {isLocked && <Lock className="w-2.5 h-2.5 text-[#141414]" />}
          <span className="comic-title text-[10px] tracking-wide text-[#141414] block leading-none">
            {isLocked
              ? "JAN 3 LAUNCH"
              : issue.status === "available"
                ? issue.stories
                  ? `${issue.stories.filter((s) => s.status === "live").length}/${issue.stories.length} LIVE!`
                  : "OUT NOW!"
                : "PREVIEW"}
          </span>
        </div>

        {/* Cover Title Plaque (shown for vector fallback covers; custom cover artwork already includes title) */}
        {!issue.coverImage && (
          <div className="relative z-20 bg-[#FFFDF7] border-[2.5px] border-[#141414] shadow-[4px_4px_0px_#141414] px-3 py-1.5 max-w-[95%]">
            <h4 className="comic-title text-sm sm:text-base leading-tight text-[#141414]">
              {issue.title}
            </h4>
          </div>
        )}
      </div>

      {/* Bottom Barcode & Edition Strip */}
      <div className="relative z-20 bg-[#FFFDF7] border-t-[3px] border-[#141414] px-2.5 py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-[2px] h-5" aria-hidden="true">
          {[3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2].map((w, idx) => (
            <span
              key={idx}
              className="h-full bg-[#141414] inline-block"
              style={{ width: `${w * 1.5}px` }}
            />
          ))}
        </div>
        <span className="comic-mono text-[9px] font-bold uppercase tracking-wider text-[#141414] truncate">
          {issue.pageCount}
        </span>
      </div>
    </div>
  );
}
