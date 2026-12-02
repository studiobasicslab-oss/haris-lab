"use client";

import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isChristmasDay: boolean;
  decemberDay: number;
}

function getChristmasTimeLeft(): TimeLeft {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed, 11 = December
  const day = now.getDate();

  const isChristmasDay = month === 11 && day === 25;
  const targetYear = month === 11 && day > 25 ? year + 1 : year;
  const target = new Date(targetYear, 11, 25, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const decemberDay = month === 11 ? Math.min(25, Math.max(1, day)) : 1;

  return { days, hours, minutes, seconds, isChristmasDay, decemberDay };
}

export default function ChristmasCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const initialTick = setTimeout(() => {
      setTimeLeft(getChristmasTimeLeft());
    }, 0);
    const timer = setInterval(() => {
      setTimeLeft(getChristmasTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(initialTick);
      clearInterval(timer);
    };
  }, []);

  if (!timeLeft) {
    return (
      <div className="rounded-2xl bg-[#234331] text-[#F5EEDC] p-6 sm:p-7 border border-[#B08938]/50 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#E2C275]">
              Season Countdown
            </p>
            <h2 className="xmas-font-serif text-2xl sm:text-3xl mt-1">
              Countdown to Christmas Day
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 text-center">
            {["Days", "Hours", "Mins", "Secs"].map((label) => (
              <div
                key={label}
                className="rounded-xl bg-[#183022] border border-[#B08938]/35 px-3 py-2.5 min-w-[60px]"
              >
                <span className="block xmas-font-serif text-2xl font-semibold text-[#F5EEDC]">
                  --
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-[#E2C275]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#234331] text-[#F5EEDC] p-6 sm:p-8 border border-[#B08938]/50 shadow-lg relative overflow-hidden">
      <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-[#8B2635]/25 blur-2xl pointer-events-none" />
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B2635] text-[#F5EEDC] text-[11px] uppercase tracking-[0.18em] border border-[#E2C275]/40 mb-2.5">
            <span>December Day {timeLeft.decemberDay} of 25</span>
          </div>
          <h2 className="xmas-font-serif text-2xl sm:text-3xl font-medium">
            {timeLeft.isChristmasDay
              ? "Merry Christmas — Today is December 25"
              : "Countdown to Christmas Day"}
          </h2>
          <p className="xmas-font-body text-sm text-[#F5EEDC]/80 mt-1">
            {timeLeft.isChristmasDay
              ? "May your table be warm, unhurried, and surrounded by loved ones."
              : "Every day in December holds one small ritual to savour."}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 text-center shrink-0">
          {[
            { value: timeLeft.days, label: "Days" },
            { value: timeLeft.hours, label: "Hours" },
            { value: timeLeft.minutes, label: "Mins" },
            { value: timeLeft.seconds, label: "Secs" },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-xl bg-[#183022] border border-[#B08938]/40 px-3 sm:px-4 py-2.5 min-w-[64px] sm:min-w-[76px]"
            >
              <span className="block xmas-font-serif text-2xl sm:text-3xl font-semibold text-[#F5EEDC] tabular-nums">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E2C275] mt-0.5">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
