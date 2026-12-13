"use client";

import React from "react";
import { ArrowDownCircle, ShieldAlert, Sparkles, X } from "lucide-react";
import { usePlanner2027 } from "@/lib/planner2027/storage";
import { getPlannerSyncSummary } from "@/lib/planner2027/qrSync";

export default function PlannerIncomingSyncModal() {
  const { state, incomingSyncState, acceptIncomingSync, dismissIncomingSync } = usePlanner2027();

  if (!incomingSyncState) return null;

  const incoming = getPlannerSyncSummary(incomingSyncState);
  const current = getPlannerSyncSummary(state);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#193227]/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Incoming QR Sync Data"
    >
      <div className="postage-frame rounded-2xl max-w-md w-full p-5 sm:p-6 bg-[#FCF8EF] relative shadow-2xl space-y-4">
        <button
          type="button"
          onClick={dismissIncomingSync}
          className="absolute top-3 right-3 p-1 rounded-full text-[#5C5346] hover:bg-[#EBDDC4]/60 cursor-pointer"
          aria-label="Cancel incoming sync"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pb-3 border-b border-[#244738]/15">
          <div className="w-10 h-10 rounded-full bg-[#CFA034]/25 border border-[#CFA034] flex items-center justify-center text-[#7A2838] shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="planner-font-stamp text-[10px] uppercase tracking-widest text-[#B85D3B]">
              Cross-Device QR Transfer
            </p>
            <h2 className="planner-font-display text-2xl font-bold text-[#244738] leading-tight">
              Journal Save Detected!
            </h2>
          </div>
        </div>

        <p className="text-xs text-[#5C5346] leading-relaxed">
          You opened a QR sync link from another device. Review the incoming expedition logbook below before loading it here:
        </p>

        <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/20 p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="planner-font-display text-xl font-bold text-[#244738]">
              {incoming.travelerName}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#244738] text-[#FCF8EF] text-[10px] planner-font-stamp">
              WORD: {incoming.wordOfTheYear}
            </span>
          </div>
          <p className="text-xs text-[#5C5346]">
            {incoming.dailyCount} Daily Pages · {incoming.stampsCount} Passport Stamps ·{" "}
            {incoming.jarCount} Memory Jar Notes · {incoming.booksCount} Books
          </p>
        </div>

        {(current.dailyCount > 0 || current.stampsCount > 0) && (
          <div className="rounded-xl bg-[#F5D9CD]/65 border border-[#B85D3B]/35 p-3 text-[11px] text-[#7A2838] flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Loading this transfer will replace the current journal on this device ({current.travelerName}, {current.dailyCount} daily pages).
            </span>
          </div>
        )}

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={acceptIncomingSync}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#244738] hover:bg-[#193227] text-[#FCF8EF] text-xs font-semibold cursor-pointer transition"
          >
            <ArrowDownCircle className="w-4 h-4 text-[#E2B64F]" />
            <span>Accept &amp; Load Journal</span>
          </button>

          <button
            type="button"
            onClick={dismissIncomingSync}
            className="w-full py-2 rounded-full bg-[#F6EFE0] border border-[#244738]/20 text-xs font-medium text-[#5C5346] hover:text-[#244738] cursor-pointer transition"
          >
            Keep Current Device Journal
          </button>
        </div>
      </div>
    </div>
  );
}
