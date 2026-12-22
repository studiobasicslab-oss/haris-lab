"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

type BuddyId = "carrot" | "onion" | "guava" | "citrus" | "almond";

const BUDDY_LINES: Record<BuddyId, string[]> = {
  carrot: ["zoom!", "beta-carotene!", "eyes love me!"],
  onion: ["stroll...", "prebiotic!", "layer by layer"],
  guava: ["hi!", "2x vit C!", "eat me raw!"],
  citrus: ["hop!", "iron helper!", "glow time!"],
  almond: ["crunch!", "vitamin E!", "soak overnight"],
};

export default function GardenParade() {
  const [lineIndex, setLineIndex] = useState<Record<BuddyId, number>>({
    carrot: 0,
    onion: 0,
    guava: 0,
    citrus: 0,
    almond: 0,
  });
  const [activeBuddy, setActiveBuddy] = useState<BuddyId | null>("guava");

  const handleTap = (id: BuddyId) => {
    setActiveBuddy(id);
    setLineIndex((prev) => ({
      ...prev,
      [id]: (prev[id] + 1) % BUDDY_LINES[id].length,
    }));
  };

  return (
    <div
      aria-label="Playful animated garden buddies"
      className="atlas-no-print max-w-2xl mx-auto mb-8 px-3 pt-2"
    >
      <div className="relative flex items-end justify-around sm:justify-center sm:gap-10 md:gap-12 pt-8 pb-3">
        {/* Subtle earthy garden path line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-4 right-4 border-b border-dashed border-[#5A4B38]/80"
        />

        {/* 1. RUNNING CARROT */}
        <motion.button
          type="button"
          onClick={() => handleTap("carrot")}
          onHoverStart={() => setActiveBuddy("carrot")}
          whileTap={{ scale: 0.9, y: -6 }}
          className="relative group focus:outline-none cursor-pointer garden-patrol"
          aria-label="Running carrot buddy"
        >
          {activeBuddy === "carrot" && (
            <span className="garden-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full border border-[#633C2B] bg-[#2D1F19] text-[#F4BCA3] text-[10px] font-medium shadow-md">
              {BUDDY_LINES.carrot[lineIndex.carrot]}
            </span>
          )}
          <svg
            width="64"
            height="68"
            viewBox="0 0 64 68"
            fill="none"
            className="overflow-visible"
          >
            {/* Dust puffs behind runner */}
            <circle
              cx="11"
              cy="60"
              r="3"
              fill="#C9A15C"
              className="garden-dust"
            />
            <circle
              cx="6"
              cy="57"
              r="2"
              fill="#E0865E"
              className="garden-dust"
              style={{ animationDelay: "0.28s" }}
            />

            <g className="garden-carrot-bob">
              {/* Leafy hair */}
              <g className="garden-leaf-sway" style={{ transformOrigin: "32px 18px" }}>
                <path
                  d="M32 18C27 10 22 8 19 11C23 15 27 18 32 18Z"
                  fill="#7EB385"
                />
                <path
                  d="M32 18C30 7 34 4 36 8C36 12 34 16 32 18Z"
                  fill="#669C6D"
                />
                <path
                  d="M32 18C37 10 43 9 45 12C41 16 36 18 32 18Z"
                  fill="#7EB385"
                />
              </g>

              {/* Back arm */}
              <g className="garden-arm-b" style={{ transformOrigin: "23px 31px" }}>
                <path
                  d="M23 31L14 36"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>

              {/* Back leg */}
              <g className="garden-leg-b" style={{ transformOrigin: "29px 47px" }}>
                <path
                  d="M29 47L23 59L27 60"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Carrot body */}
              <path
                d="M20 22C20 17 44 17 44 22L35 50C34 53 30 53 29 50L20 22Z"
                fill="#E0865E"
                stroke="#8F4324"
                strokeWidth="1.8"
              />
              {/* Subtle carrot ridges */}
              <path d="M25 26H31" stroke="#C4663F" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M35 37H39" stroke="#C4663F" strokeWidth="1.4" strokeLinecap="round" />

              {/* Happy face */}
              <circle cx="28" cy="29" r="1.9" fill="#231914" />
              <circle cx="36" cy="29" r="1.9" fill="#231914" />
              <circle cx="28.6" cy="28.4" r="0.6" fill="#FFF7EB" />
              <circle cx="36.6" cy="28.4" r="0.6" fill="#FFF7EB" />
              <ellipse cx="25" cy="32.5" rx="2.2" ry="1.2" fill="#F4A592" opacity="0.7" />
              <ellipse cx="39" cy="32.5" rx="2.2" ry="1.2" fill="#F4A592" opacity="0.7" />
              <path
                d="M29.5 33.5C31 35.5 33 35.5 34.5 33.5"
                stroke="#231914"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Front leg */}
              <g className="garden-leg-a" style={{ transformOrigin: "35px 47px" }}>
                <path
                  d="M35 47L41 58L45 57"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Front arm */}
              <g className="garden-arm-a" style={{ transformOrigin: "41px 31px" }}>
                <path
                  d="M41 31L50 26"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>
        </motion.button>

        {/* 2. WALKING ONION */}
        <motion.button
          type="button"
          onClick={() => handleTap("onion")}
          onHoverStart={() => setActiveBuddy("onion")}
          whileTap={{ scale: 0.9, y: -6 }}
          className="relative group focus:outline-none cursor-pointer"
          aria-label="Walking onion buddy"
        >
          {activeBuddy === "onion" && (
            <span className="garden-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full border border-[#613B47] bg-[#2B1D22] text-[#EBC0CB] text-[10px] font-medium shadow-md">
              {BUDDY_LINES.onion[lineIndex.onion]}
            </span>
          )}
          <svg
            width="60"
            height="68"
            viewBox="0 0 60 68"
            fill="none"
            className="overflow-visible"
          >
            <g className="garden-onion-waddle">
              {/* Green sprout tuft */}
              <g className="garden-leaf-sway" style={{ transformOrigin: "30px 18px" }}>
                <path
                  d="M30 19C28 11 25 8 23 10"
                  stroke="#82B689"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M30 19C31 9 34 7 36 10"
                  stroke="#6EA375"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>

              {/* Legs */}
              <g className="garden-leg-slow-a" style={{ transformOrigin: "25px 49px" }}>
                <path
                  d="M25 49L23 60L20 60"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <g className="garden-leg-slow-b" style={{ transformOrigin: "35px 49px" }}>
                <path
                  d="M35 49L37 60L40 60"
                  stroke="#F4ECE0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Onion bulb body */}
              <path
                d="M30 18C26 23 14 27 14 39C14 48 21 52 30 52C39 52 46 48 46 39C46 27 34 23 30 18Z"
                fill="#C792A7"
                stroke="#784B5E"
                strokeWidth="1.8"
              />
              {/* Soft papery stripes */}
              <path
                d="M24 25C19 32 19 44 23 49"
                stroke="#E5BDCC"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.65"
              />
              <path
                d="M36 25C41 32 41 44 37 49"
                stroke="#A56F85"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Arms */}
              <path
                d="M15 38L9 43"
                stroke="#F4ECE0"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M45 38L51 43"
                stroke="#F4ECE0"
                strokeWidth="2.3"
                strokeLinecap="round"
              />

              {/* Sweet sleepy eyes & smile */}
              <circle cx="25" cy="36" r="1.9" fill="#24181C" />
              <circle cx="35" cy="36" r="1.9" fill="#24181C" />
              <circle cx="25.6" cy="35.4" r="0.6" fill="#FFF7EB" />
              <circle cx="35.6" cy="35.4" r="0.6" fill="#FFF7EB" />
              <ellipse cx="21.5" cy="39.5" rx="2.3" ry="1.2" fill="#E89CB4" opacity="0.65" />
              <ellipse cx="38.5" cy="39.5" rx="2.3" ry="1.2" fill="#E89CB4" opacity="0.65" />
              <path
                d="M27.5 40.5C29 42.3 31 42.3 32.5 40.5"
                stroke="#24181C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </motion.button>

        {/* 3. GUAVA SAYING HI! */}
        <motion.button
          type="button"
          onClick={() => handleTap("guava")}
          onHoverStart={() => setActiveBuddy("guava")}
          whileTap={{ scale: 0.9, y: -6 }}
          className="relative group focus:outline-none cursor-pointer"
          aria-label="Guava buddy waving hi"
        >
          {/* Persistent cheerful speech bubble for Guava */}
          <span
            className="garden-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full border border-[#3C5A41] bg-[#1B261D] text-[#B6DBBA] text-[10.5px] font-semibold shadow-md"
          >
            {BUDDY_LINES.guava[lineIndex.guava]}
          </span>
          <svg
            width="68"
            height="68"
            viewBox="0 0 68 68"
            fill="none"
            className="overflow-visible"
          >
            {/* Stationary gentle legs */}
            <path
              d="M29 51L28 61L24 61"
              stroke="#F4ECE0"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M39 51L40 61L44 61"
              stroke="#F4ECE0"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Left arm resting */}
            <path
              d="M18 39L12 45"
              stroke="#F4ECE0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Right arm WAVING HI! */}
            <g className="garden-arm-wave">
              <path
                d="M50 37C55 32 57 25 58 21"
                stroke="#F4ECE0"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Tiny waving hand */}
              <circle cx="58" cy="20" r="2.6" fill="#F4ECE0" />
            </g>

            {/* Little stem & leaf */}
            <path
              d="M34 19V13"
              stroke="#6B4D35"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M34 15C39 10 45 10 47 13C43 17 38 17 34 15Z"
              fill="#6FA883"
            />

            {/* Plump guava body */}
            <path
              d="M34 19C24 19 16 27 16 37C16 47 24 53 34 53C44 53 52 47 52 37C52 27 44 19 34 19Z"
              fill="#8BBE8A"
              stroke="#456E49"
              strokeWidth="1.8"
            />
            {/* Warm pink blush highlight on guava */}
            <ellipse
              cx="26"
              cy="28"
              rx="6"
              ry="4"
              transform="rotate(-25 26 28)"
              fill="#BFE0B9"
              opacity="0.55"
            />

            {/* Cute happy face */}
            <circle cx="29" cy="35" r="2" fill="#1C241B" />
            <circle cx="39" cy="35" r="2" fill="#1C241B" />
            <circle cx="29.7" cy="34.3" r="0.65" fill="#FFF7EB" />
            <circle cx="39.7" cy="34.3" r="0.65" fill="#FFF7EB" />
            <ellipse cx="24.5" cy="39" rx="2.7" ry="1.4" fill="#E89A9A" opacity="0.78" />
            <ellipse cx="43.5" cy="39" rx="2.7" ry="1.4" fill="#E89A9A" opacity="0.78" />
            <path
              d="M30.5 39.8C32.5 42.3 35.5 42.3 37.5 39.8"
              stroke="#1C241B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>

        {/* 4. HOPPING CITRUS / ORANGE */}
        <motion.button
          type="button"
          onClick={() => handleTap("citrus")}
          onHoverStart={() => setActiveBuddy("citrus")}
          whileTap={{ scale: 0.9, y: -6 }}
          className="relative group focus:outline-none cursor-pointer"
          aria-label="Hopping citrus buddy"
        >
          {activeBuddy === "citrus" && (
            <span className="garden-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full border border-[#654626] bg-[#2D2116] text-[#F6CEA0] text-[10px] font-medium shadow-md">
              {BUDDY_LINES.citrus[lineIndex.citrus]}
            </span>
          )}
          <svg
            width="56"
            height="68"
            viewBox="0 0 56 68"
            fill="none"
            className="overflow-visible"
          >
            <g className="garden-hop">
              {/* Leaf */}
              <path
                d="M28 21C23 14 18 14 16 17C20 21 24 21 28 21Z"
                fill="#7EB385"
              />
              {/* Legs */}
              <path
                d="M23 51L21 60"
                stroke="#F4ECE0"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M33 51L35 60"
                stroke="#F4ECE0"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              {/* Round citrus body */}
              <circle
                cx="28"
                cy="37"
                r="15.5"
                fill="#E6A14E"
                stroke="#945B1E"
                strokeWidth="1.8"
              />
              <circle cx="23" cy="30" r="3" fill="#F7C983" opacity="0.6" />
              {/* Cheerful face */}
              <circle cx="23.5" cy="37" r="1.8" fill="#2A1B0C" />
              <circle cx="32.5" cy="37" r="1.8" fill="#2A1B0C" />
              <circle cx="24.1" cy="36.4" r="0.55" fill="#FFF7EB" />
              <circle cx="33.1" cy="36.4" r="0.55" fill="#FFF7EB" />
              <path
                d="M25.5 41.2C27 42.8 29 42.8 30.5 41.2"
                stroke="#2A1B0C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </motion.button>

        {/* 5. WADDLING ALMOND */}
        <motion.button
          type="button"
          onClick={() => handleTap("almond")}
          onHoverStart={() => setActiveBuddy("almond")}
          whileTap={{ scale: 0.9, y: -6 }}
          className="relative group focus:outline-none cursor-pointer hidden sm:block"
          aria-label="Waddling almond buddy"
        >
          {activeBuddy === "almond" && (
            <span className="garden-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full border border-[#594135] bg-[#29201B] text-[#E8C6B0] text-[10px] font-medium shadow-md">
              {BUDDY_LINES.almond[lineIndex.almond]}
            </span>
          )}
          <svg
            width="52"
            height="68"
            viewBox="0 0 52 68"
            fill="none"
            className="overflow-visible"
          >
            <g className="garden-onion-waddle" style={{ animationDelay: "0.35s" }}>
              {/* Tiny legs */}
              <g className="garden-leg-slow-b" style={{ transformOrigin: "22px 51px" }}>
                <path
                  d="M22 51L20 60"
                  stroke="#F4ECE0"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              </g>
              <g className="garden-leg-slow-a" style={{ transformOrigin: "30px 51px" }}>
                <path
                  d="M30 51L32 60"
                  stroke="#F4ECE0"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              </g>
              {/* Almond teardrop body */}
              <path
                d="M26 19C20 27 13 34 13 42C13 49 19 53 26 53C33 53 39 49 39 42C39 34 32 27 26 19Z"
                fill="#C48F68"
                stroke="#6E482D"
                strokeWidth="1.8"
              />
              {/* Almond texture lines */}
              <path d="M20 31C18 37 18 44 21 48" stroke="#E2B996" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />
              {/* Face */}
              <circle cx="22" cy="40" r="1.7" fill="#231710" />
              <circle cx="30" cy="40" r="1.7" fill="#231710" />
              <path
                d="M24 44.2C25.3 45.6 26.7 45.6 28 44.2"
                stroke="#231710"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </motion.button>
      </div>

      <p className="text-center text-[10.5px] tracking-[0.06em] text-[#9E8F79]">
        Tap any little buddy to say hi
      </p>
    </div>
  );
}
