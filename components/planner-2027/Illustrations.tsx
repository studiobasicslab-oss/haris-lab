"use client";

import React from "react";
import { MONTH_SHORT_NAMES } from "@/lib/planner2027/dates";
import { MONTH_SEASON_THEMES } from "@/lib/planner2027/constants";

export function CompassRoseSvg({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="44" stroke="#244738" strokeWidth="1.75" strokeDasharray="4 3" opacity="0.65" />
      <circle cx="50" cy="50" r="36" stroke="#B85D3B" strokeWidth="1.25" opacity="0.7" />
      {/* Cardinal Points */}
      <polygon points="50,10 56,44 50,50 44,44" fill="#7A2838" />
      <polygon points="50,90 56,56 50,50 44,56" fill="#244738" opacity="0.75" />
      <polygon points="90,50 56,56 50,50 56,44" fill="#CFA034" />
      <polygon points="10,50 44,56 50,50 44,44" fill="#7C9680" />
      {/* Diagonal Rays */}
      <line x1="25" y1="25" x2="75" y2="75" stroke="#244738" strokeWidth="1" opacity="0.45" />
      <line x1="75" y1="25" x2="25" y2="75" stroke="#244738" strokeWidth="1" opacity="0.45" />
      <circle cx="50" cy="50" r="5.5" fill="#FCF8EF" stroke="#244738" strokeWidth="2" />
      <text x="50" y="9" textAnchor="middle" fontSize="8" fill="#7A2838" fontWeight="700">
        N
      </text>
    </svg>
  );
}

export function StarDoodle({ className = "w-5 h-5 text-[#CFA034]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z" />
    </svg>
  );
}

interface IllustratedYearMapProps {
  percentComplete: number; // 0..100
  activeMonthIndex: number; // 0..11
  daysCompleted: number;
  onSelectMonth?: (monthIndex: number) => void;
}

const MAP_WAYPOINTS: { x: number; y: number; labelPos: "top" | "bottom" }[] = [
  { x: 56, y: 180, labelPos: "bottom" }, // Jan
  { x: 124, y: 122, labelPos: "top" }, // Feb
  { x: 196, y: 162, labelPos: "bottom" }, // Mar
  { x: 268, y: 96, labelPos: "top" }, // Apr
  { x: 344, y: 138, labelPos: "bottom" }, // May
  { x: 422, y: 78, labelPos: "top" }, // Jun
  { x: 500, y: 128, labelPos: "bottom" }, // Jul
  { x: 576, y: 84, labelPos: "top" }, // Aug
  { x: 648, y: 146, labelPos: "bottom" }, // Sep
  { x: 722, y: 94, labelPos: "top" }, // Oct
  { x: 794, y: 148, labelPos: "bottom" }, // Nov
  { x: 866, y: 88, labelPos: "top" }, // Dec
];

export function IllustratedYearMap({
  percentComplete,
  activeMonthIndex,
  daysCompleted,
  onSelectMonth,
}: IllustratedYearMapProps) {
  const pathD = MAP_WAYPOINTS.map((pt, idx) =>
    idx === 0 ? `M ${pt.x} ${pt.y}` : `L ${pt.x} ${pt.y}`
  ).join(" ");

  // Approximate path progress length using stroke-dasharray
  const totalPathLength = 1040;
  const filledLength = Math.max(0, Math.min(totalPathLength, (percentComplete / 100) * totalPathLength));

  return (
    <div className="relative rounded-2xl bg-[#F3E9D2] border border-[#244738]/20 p-3 sm:p-5 overflow-hidden">
      {/* Decorative topographic contours */}
      <svg
        viewBox="0 0 920 240"
        className="w-full h-auto select-none"
        role="img"
        aria-label={`Illustrated 2027 expedition map showing ${daysCompleted} of 365 days completed`}
      >
        <defs>
          <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#244738" strokeOpacity="0.07" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Parchment Grid Background */}
        <rect x="0" y="0" width="920" height="240" rx="14" fill="#FBF6EA" />
        <rect x="0" y="0" width="920" height="240" rx="14" fill="url(#mapGrid)" />

        {/* Subtle Illustrated Terrain Silhouettes */}
        {/* Mountains near Jan-Feb & Oct-Dec */}
        <path d="M 20 210 L 65 145 L 105 210 Z" fill="#7C9680" opacity="0.22" />
        <path d="M 75 210 L 118 158 L 158 210 Z" fill="#244738" opacity="0.16" />
        {/* Rolling Hills in Spring/Summer */}
        <path d="M 220 220 Q 320 165 420 220 Z" fill="#CFA034" opacity="0.16" />
        <path d="M 430 220 Q 530 155 640 220 Z" fill="#7C9680" opacity="0.2" />
        {/* Pine Trees */}
        <g fill="#244738" opacity="0.22">
          <polygon points="310,68 302,88 318,88" />
          <polygon points="324,72 317,90 331,90" />
          <polygon points="605,174 597,194 613,194" />
          <polygon points="620,178 613,196 627,196" />
          <polygon points="825,180 816,202 834,202" />
        </g>

        {/* Unexplored Dashed Trail */}
        <path
          d={pathD}
          fill="none"
          stroke="#244738"
          strokeWidth="3"
          strokeOpacity="0.24"
          strokeDasharray="7 7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Completed Expedition Ink Trail */}
        <path
          d={pathD}
          fill="none"
          stroke="#B85D3B"
          strokeWidth="4"
          strokeDasharray={`${filledLength} ${totalPathLength}`}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 12 Monthly Landmarks */}
        {MAP_WAYPOINTS.map((pt, idx) => {
          const monthTheme = MONTH_SEASON_THEMES[idx];
          const monthThreshold = ((idx + 1) / 12) * 100;
          const isReached = percentComplete >= monthThreshold || (daysCompleted > 0 && idx <= activeMonthIndex);
          const isCurrent = idx === activeMonthIndex;

          return (
            <g
              key={MONTH_SHORT_NAMES[idx]}
              onClick={() => onSelectMonth?.(idx)}
              className={onSelectMonth ? "cursor-pointer group" : ""}
            >
              {/* Halo for current month */}
              {isCurrent && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="19"
                  fill="#CFA034"
                  fillOpacity="0.22"
                  stroke="#B85D3B"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="13"
                fill={isReached ? monthTheme.accentHex : "#FCF8EF"}
                stroke={isCurrent ? "#7A2838" : monthTheme.accentHex}
                strokeWidth={isCurrent ? "2.5" : "2"}
              />
              <text
                x={pt.x}
                y={pt.y + 4}
                textAnchor="middle"
                fontSize="11"
              >
                {monthTheme.motifEmoji}
              </text>
              <text
                x={pt.x}
                y={pt.labelPos === "top" ? pt.y - 20 : pt.y + 28}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#27221C"
                style={{ fontFamily: "var(--font-special-elite), monospace" }}
              >
                {MONTH_SHORT_NAMES[idx].toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Corner Map Legend */}
        <text x="18" y="25" fontSize="10" fill="#5C5346" style={{ fontFamily: "var(--font-special-elite), monospace" }}>
          EXPEDITION ROUTE · 2027 (365 DAYS)
        </text>
        <text
          x="902"
          y="25"
          textAnchor="end"
          fontSize="10"
          fill="#7A2838"
          style={{ fontFamily: "var(--font-special-elite), monospace" }}
        >
          {daysCompleted}/365 DAYS LOGGED
        </text>
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C5346] px-1">
        <span>Click any monthly landmark to open its 2027 chapter.</span>
        <span className="inline-flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-1 rounded bg-[#B85D3B] inline-block" /> Completed Trail
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-[#244738]/40 inline-block" /> Upcoming Horizons
          </span>
        </span>
      </div>
    </div>
  );
}
