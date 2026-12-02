"use client";

import React from "react";
import { Download, Printer, RotateCcw, Sparkles } from "lucide-react";
import {
  buildPersonalisedCardPdf,
  CardPaletteId,
  CustomCardConfig,
  SerifCrestId,
} from "@/lib/christmasCardPdf";

interface CustomCardGeneratorProps {
  config: CustomCardConfig;
  onChange: (next: CustomCardConfig) => void;
  onReset: () => void;
}

const CREST_OPTIONS: { id: SerifCrestId; label: string; note: string }[] = [
  { id: "north-star", label: "North Star", note: "Eight-point star & gold ring" },
  { id: "evergreen-wreath", label: "Evergreen Wreath", note: "Pine & berry crest + initial" },
  { id: "candlelight-seal", label: "Candlelight", note: "Taper candle & halo seal" },
  { id: "heraldic-monogram", label: "Serif Monogram", note: "Framed recipient initial" },
];

const PALETTE_OPTIONS: { id: CardPaletteId; label: string; swatch: string }[] = [
  { id: "red", label: "Deep Red", swatch: "#8B2635" },
  { id: "green", label: "Forest Green", swatch: "#234331" },
  { id: "cream", label: "Warm Cream", swatch: "#FBF7EE" },
];

const HEADLINE_PRESETS = [
  "Merry Christmas",
  "Season's Greetings",
  "Warmest Wishes",
  "Peace & Joy",
];

function CrestSvg({
  crest,
  monogram,
  accentColor,
  fgColor,
}: {
  crest: SerifCrestId;
  monogram: string;
  accentColor: string;
  fgColor: string;
}) {
  if (crest === "north-star") {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto">
        <circle cx="40" cy="40" r="34" fill="none" stroke={accentColor} strokeWidth="1.2" />
        <circle cx="40" cy="40" r="28" fill="none" stroke={accentColor} strokeWidth="0.6" />
        <path
          d="M40 12 L43.5 36.5 L68 40 L43.5 43.5 L40 68 L36.5 43.5 L12 40 L36.5 36.5 Z"
          fill={accentColor}
        />
        <path
          d="M24 24 L38 38 M56 24 L42 38 M24 56 L38 42 M56 56 L42 42"
          stroke={accentColor}
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  if (crest === "evergreen-wreath") {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto">
        <circle
          cx="40"
          cy="40"
          r="30"
          fill="none"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeDasharray="3 3"
        />
        <circle cx="40" cy="40" r="24" fill="none" stroke={accentColor} strokeWidth="0.8" />
        <circle cx="40" cy="69" r="3" fill="#8B2635" />
        <circle cx="34" cy="67" r="2.4" fill="#8B2635" />
        <circle cx="46" cy="67" r="2.4" fill="#8B2635" />
        <text
          x="40"
          y="46"
          textAnchor="middle"
          fill={fgColor}
          className="xmas-font-serif"
          fontSize="22"
          fontWeight="600"
        >
          {monogram}
        </text>
      </svg>
    );
  }

  if (crest === "candlelight-seal") {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto">
        <circle cx="40" cy="40" r="33" fill="none" stroke={accentColor} strokeWidth="1.2" />
        <circle cx="40" cy="40" r="28" fill="none" stroke={accentColor} strokeWidth="0.6" />
        <rect x="34" y="34" width="12" height="24" rx="1.5" fill="none" stroke={accentColor} strokeWidth="1.5" />
        <path
          d="M40 16 C45 23 43.5 30 40 30 C36.5 30 35 23 40 16 Z"
          fill={accentColor}
        />
        <line x1="28" y1="58" x2="52" y2="58" stroke={accentColor} strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto">
      <circle cx="40" cy="40" r="34" fill="none" stroke={accentColor} strokeWidth="1.2" />
      <circle cx="40" cy="40" r="29" fill="none" stroke={accentColor} strokeWidth="0.6" />
      <line x1="2" y1="40" x2="10" y2="40" stroke={accentColor} strokeWidth="1" />
      <line x1="70" y1="40" x2="78" y2="40" stroke={accentColor} strokeWidth="1" />
      <text
        x="40"
        y="48"
        textAnchor="middle"
        fill={fgColor}
        className="xmas-font-serif"
        fontSize="26"
        fontWeight="600"
      >
        {monogram}
      </text>
    </svg>
  );
}

export default function CustomCardGenerator({
  config,
  onChange,
  onReset,
}: CustomCardGeneratorProps) {
  const recipientDisplay = config.recipientName.trim() || "Dearest Friend";
  const senderDisplay = config.senderName.trim() || "With love, Hari";
  const monogramMatch = recipientDisplay.match(/[A-Za-z]/);
  const monogram = monogramMatch ? monogramMatch[0].toUpperCase() : "H";

  const paletteStyle =
    config.palette === "red"
      ? {
          bg: "bg-[#8B2635]",
          fg: "#F5EEDC",
          accent: "#E2C275",
          border: "border-[#E2C275]/60",
        }
      : config.palette === "green"
      ? {
          bg: "bg-[#234331]",
          fg: "#F5EEDC",
          accent: "#E2C275",
          border: "border-[#E2C275]/55",
        }
      : {
          bg: "bg-[#FBF7EE]",
          fg: "#234331",
          accent: "#8B2635",
          border: "border-[#B08938]/60",
        };

  const handleDownloadPdf = () => {
    const bytes = buildPersonalisedCardPdf(config);
    const copy = new Uint8Array(bytes.length);
    copy.set(bytes);
    const blob = new Blob([copy.buffer], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const safeSlug = recipientDisplay
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "") || "friend";
    const link = document.createElement("a");
    link.href = url;
    link.download = `Christmas_Card_${safeSlug}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section
      id="custom-card-generator"
      className="rounded-3xl bg-[#FBF7EE] border-2 border-[#B08938]/55 p-6 sm:p-9 shadow-lg scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#234331]/15">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#8B2635] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#B08938]" />
            <span>Interactive Custom Card Studio</span>
          </p>
          <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
            Personalise &amp; Export Your Christmas Card
          </h2>
          <p className="text-sm text-[#52594f] mt-1 max-w-2xl">
            Type your recipient&apos;s name, select a Classic Christmas serif crest and colourway, write your verse, and export a foldable A4 PDF ready to print or send.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="no-print self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/20 text-xs font-medium transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-7">
        {/* CONTROLS COLUMN */}
        <div className="no-print lg:col-span-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="card-recipient"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-1.5"
              >
                Recipient Name
              </label>
              <input
                id="card-recipient"
                type="text"
                maxLength={40}
                value={config.recipientName}
                onChange={(e) => onChange({ ...config, recipientName: e.target.value })}
                placeholder="e.g. Amma & Appa"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#234331]/20 text-sm text-[#1f241f] focus:outline-none focus:border-[#8B2635]"
              />
            </div>

            <div>
              <label
                htmlFor="card-sender"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-1.5"
              >
                Signed By
              </label>
              <input
                id="card-sender"
                type="text"
                maxLength={40}
                value={config.senderName}
                onChange={(e) => onChange({ ...config, senderName: e.target.value })}
                placeholder="e.g. With love, Hari"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#234331]/20 text-sm text-[#1f241f] focus:outline-none focus:border-[#8B2635]"
              />
            </div>
          </div>

          {/* Palette Picker */}
          <div>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-2">
              Card Colourway
            </span>
            <div className="flex flex-wrap gap-2">
              {PALETTE_OPTIONS.map((pal) => {
                const active = config.palette === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onChange({ ...config, palette: pal.id })}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                      active
                        ? "bg-[#234331] text-[#F5EEDC] border-[#234331]"
                        : "bg-white text-[#234331] border-[#234331]/20 hover:border-[#8B2635]"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: pal.swatch }}
                    />
                    <span>{pal.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Serif Crest Picker */}
          <div>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-2">
              Choose a Serif Crest
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {CREST_OPTIONS.map((crest) => {
                const active = config.crest === crest.id;
                return (
                  <button
                    key={crest.id}
                    type="button"
                    onClick={() => onChange({ ...config, crest: crest.id })}
                    className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                      active
                        ? "bg-[#234331] text-[#F5EEDC] border-[#B08938] shadow-sm"
                        : "bg-white text-[#234331] border-[#234331]/20 hover:border-[#8B2635]"
                    }`}
                  >
                    <span className="block text-xs font-semibold">{crest.label}</span>
                    <span
                      className={`block text-[10px] mt-0.5 ${
                        active ? "text-[#E2C275]" : "text-[#52594f]"
                      }`}
                    >
                      {crest.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Headline & Subline */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="card-headline"
                className="text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold"
              >
                Front Headline
              </label>
              <div className="flex flex-wrap gap-1">
                {HEADLINE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChange({ ...config, frontHeadline: preset })}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#8B2635] cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
            <input
              id="card-headline"
              type="text"
              maxLength={36}
              value={config.frontHeadline}
              onChange={(e) => onChange({ ...config, frontHeadline: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-white border border-[#234331]/20 text-sm text-[#1f241f] focus:outline-none focus:border-[#8B2635]"
            />
          </div>

          <div>
            <label
              htmlFor="card-subline"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-1.5"
            >
              Front Subline
            </label>
            <input
              id="card-subline"
              type="text"
              maxLength={60}
              value={config.frontSubline}
              onChange={(e) => onChange({ ...config, frontSubline: e.target.value })}
              className="w-full px-4 py-2 rounded-xl bg-white border border-[#234331]/20 text-sm text-[#1f241f] focus:outline-none focus:border-[#8B2635]"
            />
          </div>

          {/* Inside Message */}
          <div>
            <label
              htmlFor="card-message"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#234331] font-semibold mb-1.5"
            >
              Inside Greeting Message
            </label>
            <textarea
              id="card-message"
              rows={3}
              maxLength={280}
              value={config.insideMessage}
              onChange={(e) => onChange({ ...config, insideMessage: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#234331]/20 text-sm text-[#1f241f] focus:outline-none focus:border-[#8B2635]"
            />
            <p className="text-[11px] text-[#52594f] mt-1">
              Tip: Click &ldquo;Use in Card&rdquo; on any wish below to autofill this message.
            </p>
          </div>
        </div>

        {/* LIVE TWO-PANEL PREVIEW & EXPORT */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* FRONT COVER PREVIEW */}
            <div
              className={`rounded-2xl ${paletteStyle.bg} p-6 border-2 ${paletteStyle.border} aspect-[4/5] flex flex-col items-center justify-between text-center relative overflow-hidden shadow-md`}
              style={{ color: paletteStyle.fg }}
            >
              <div
                className={`absolute inset-3 rounded-xl border ${paletteStyle.border} pointer-events-none`}
              />

              <span
                className="relative z-10 text-[9px] uppercase tracking-[0.26em] mt-1"
                style={{ color: paletteStyle.accent }}
              >
                Personalised Edition
              </span>

              <div className="relative z-10 w-full px-2 space-y-3">
                <CrestSvg
                  crest={config.crest}
                  monogram={monogram}
                  accentColor={paletteStyle.accent}
                  fgColor={paletteStyle.fg}
                />
                <div className="w-10 h-[1px] mx-auto bg-current opacity-40" />
                <h3 className="xmas-font-serif text-3xl font-medium leading-tight">
                  {config.frontHeadline || "Merry Christmas"}
                </h3>
                <p
                  className="xmas-font-body italic text-xs leading-snug"
                  style={{ color: paletteStyle.accent }}
                >
                  {config.frontSubline || "Peace, warmth & good cheer"}
                </p>
                <div className="w-10 h-[1px] mx-auto bg-current opacity-40" />
              </div>

              <div className="relative z-10 space-y-1 mb-1">
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold">
                  For {recipientDisplay}
                </p>
                <p
                  className="text-[9px] uppercase tracking-[0.2em] opacity-80"
                  style={{ color: paletteStyle.accent }}
                >
                  Hari&apos;s Lab · Christmas Corner
                </p>
              </div>
            </div>

            {/* INSIDE SPREAD PREVIEW */}
            <div className="rounded-2xl bg-[#F5EEDC] text-[#1f241f] p-6 border border-[#B08938]/55 aspect-[4/5] flex flex-col justify-between relative overflow-hidden shadow-md">
              <div className="absolute inset-3 rounded-xl border border-[#234331]/15 pointer-events-none" />

              <div className="relative z-10">
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
                  Inside Greeting
                </span>
                <div className="h-[1px] w-full bg-[#B08938]/40 mt-2" />
              </div>

              <div className="relative z-10 my-auto py-4 space-y-4">
                <p className="xmas-font-serif text-2xl text-[#234331] font-medium">
                  Dear {recipientDisplay},
                </p>
                <p className="xmas-font-body italic text-sm text-[#1f241f]/90 leading-relaxed">
                  &ldquo;{config.insideMessage}&rdquo;
                </p>
              </div>

              <div className="relative z-10 pt-3 border-t border-[#B08938]/40">
                <p className="xmas-font-serif text-lg text-[#8B2635] font-medium">
                  {senderDisplay}
                </p>
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#52594f] mt-1">
                  Foldable A4 Landscape PDF
                </p>
              </div>
            </div>
          </div>

          {/* Export Buttons */}
          <div className="no-print rounded-2xl bg-[#234331] text-[#F5EEDC] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#B08938]/45">
            <div className="text-center sm:text-left">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2C275]">
                Ready to Export
              </p>
              <p className="xmas-font-serif text-lg">
                Foldable A4 Card for <strong>{recipientDisplay}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium border border-[#E2C275]/45 transition cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Export Personalised PDF</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] text-xs font-medium transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
