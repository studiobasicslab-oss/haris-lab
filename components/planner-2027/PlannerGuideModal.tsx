"use client";

import React from "react";
import { Download, HardDrive, QrCode, Smartphone, WifiOff, X } from "lucide-react";
import { usePlanner2027 } from "@/lib/planner2027/storage";

export default function PlannerGuideModal() {
  const {
    showGuideModal,
    setShowGuideModal,
    setShowQrModal,
    canInstallPrompt,
    handleInstallApp,
    exportJson,
  } = usePlanner2027();

  if (!showGuideModal) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#193227]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="App Install and Sync Guide"
    >
      <div className="scrapbook-card max-w-lg w-full p-5 sm:p-6 relative max-h-[92vh] overflow-y-auto bg-[#FCF8EF] space-y-4">
        <button
          type="button"
          onClick={() => setShowGuideModal(false)}
          className="absolute top-3 right-3 p-1.5 rounded-full text-[#5C5346] hover:bg-[#EBDDC4]/60 cursor-pointer"
          aria-label="Close guide modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div>
          <span className="planner-font-stamp text-[10px] uppercase tracking-widest text-[#B85D3B]">
            2027 Journal App &amp; Sync Guide
          </span>
          <h2 className="planner-font-display text-3xl font-bold text-[#244738] mt-0.5">
            Use It Like a Native App
          </h2>
        </div>

        {/* 1. Install as App */}
        <div className="rounded-2xl bg-[#F6EFE0] border border-[#244738]/18 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#244738]">
            <Smartphone className="w-4 h-4 text-[#B85D3B]" />
            <span>Install on Home Screen (PWA App Version)</span>
          </div>
          <ul className="text-xs text-[#5C5346] space-y-1 leading-relaxed">
            <li>
              <strong>iPhone / iPad (Safari):</strong> Tap the <strong>Share</strong> icon, then choose{" "}
              <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
            </li>
            <li>
              <strong>Android (Chrome):</strong> Tap the <strong>⋮ Menu</strong> and select{" "}
              <strong>&ldquo;Install App&rdquo;</strong> or <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
            </li>
            <li>
              <strong>Desktop (Chrome / Edge):</strong> Click the install icon in the address bar or the Install button below.
            </li>
          </ul>
          {canInstallPrompt && (
            <button
              type="button"
              onClick={handleInstallApp}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#E2B64F]" />
              <span>Install 2027 Journal App Now</span>
            </button>
          )}
        </div>

        {/* 2. Zero-Cloud Offline Save */}
        <div className="rounded-2xl bg-[#F6EFE0] border border-[#244738]/18 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#244738]">
            <WifiOff className="w-4 h-4 text-[#244738]" />
            <span>100% Private Local &amp; Offline Storage</span>
          </div>
          <p className="text-xs text-[#5C5346] leading-relaxed">
            Every task, reflection, habit, Memory Jar note, and Polaroid stays strictly inside your own device&apos;s browser storage—zero login, zero servers, and works offline once opened.
          </p>
        </div>

        {/* 3. QR Sync & JSON Backup */}
        <div className="rounded-2xl bg-[#F6EFE0] border border-[#244738]/18 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#244738]">
            <QrCode className="w-4 h-4 text-[#7A2838]" />
            <span>Transfer Data Between Devices</span>
          </div>
          <p className="text-xs text-[#5C5346] leading-relaxed">
            Use <strong>QR Sync</strong> to scan your compressed journal directly from one phone/laptop camera to another, or download a complete <strong>.json Backup</strong> file anytime.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setShowGuideModal(false);
                setShowQrModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7A2838] text-[#FCF8EF] text-xs font-medium cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Open QR Sync</span>
            </button>
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF8EF] border border-[#244738]/25 text-[#244738] text-xs font-medium cursor-pointer"
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Download JSON Backup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
