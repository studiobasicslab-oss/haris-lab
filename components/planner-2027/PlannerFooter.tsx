"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Download, QrCode, RotateCcw, Smartphone, Upload } from "lucide-react";
import { usePlanner2027 } from "@/lib/planner2027/storage";

export default function PlannerFooter() {
  const { exportJson, importJson, resetAllData, setShowQrModal, handleInstallApp } = usePlanner2027();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importJson(file);
      setStatusMsg("Journal backup restored!");
    } catch {
      setStatusMsg("Could not read that JSON backup file.");
    }
    e.target.value = "";
  };

  const handleReset = () => {
    if (window.confirm("Reset all 2027 journal entries back to starter templates?")) {
      resetAllData();
      setStatusMsg("Reset to fresh 2027 journal.");
    }
  };

  return (
    <footer className="no-print mt-16 border-t border-[#244738]/15 bg-[#EFE5CF]/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="planner-font-display text-xl font-bold text-[#244738]">
            2027 – The Life Adventure Journal
          </p>
          <p className="text-xs text-[#5C5346] mt-1 max-w-md">
            Saved automatically in your browser&apos;s local storage—no login required. Export a backup anytime to keep a personal archive.
          </p>
          {statusMsg && (
            <p className="text-xs text-[#7A2838] font-medium mt-1.5">{statusMsg}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={() => setShowQrModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#CFA034] text-[#193227] hover:bg-[#e2b64f] transition cursor-pointer font-semibold"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Device Sync</span>
          </button>

          <button
            type="button"
            onClick={handleInstallApp}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#244738] text-[#FCF8EF] hover:bg-[#193227] transition cursor-pointer font-medium"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#E2B64F]" />
            <span>Install App</span>
          </button>

          <a
            href="/planner-2027/download"
            download="2027_Life_Adventure_Journal.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7A2838] text-[#FCF8EF] hover:bg-[#5e1d2a] transition font-medium"
          >
            <Download className="w-3.5 h-3.5 text-[#E2B64F]" />
            <span>Download Full PDF (455 Pages)</span>
          </a>

          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] hover:bg-[#244738] hover:text-[#FCF8EF] transition cursor-pointer font-medium"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import Backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImport}
          />

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#7A2838]/25 text-[#7A2838] hover:bg-[#7A2838] hover:text-[#FCF8EF] transition cursor-pointer font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Journal</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1 px-3 py-2 text-[#5C5346] hover:text-[#244738] underline underline-offset-4"
          >
            Back to Hari&apos;s Lab
          </Link>
        </div>
      </div>
    </footer>
  );
}
