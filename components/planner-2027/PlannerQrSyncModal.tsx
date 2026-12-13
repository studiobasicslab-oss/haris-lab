"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  QrCode,
  Share2,
  Smartphone,
  X,
} from "lucide-react";
import { usePlanner2027 } from "@/lib/planner2027/storage";
import {
  generatePlannerQrDataUrl,
  generatePlannerSyncPayload,
  getPlannerSyncSummary,
  parsePlannerSyncPayload,
} from "@/lib/planner2027/qrSync";

export default function PlannerQrSyncModal() {
  const { state, showQrModal, setShowQrModal, restoreFromPartial, playTap } = usePlanner2027();
  const [activeTab, setActiveTab] = useState<"qr" | "link" | "paste">("qr");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pasteInput, setPasteInput] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);

  const { fullSyncUrl, qrSyncUrl, usedCompactForQr } = useMemo(() => {
    const { fullPayload, qrPayload, usedCompactForQr } = generatePlannerSyncPayload(state);
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : "https://haris-lab.vercel.app";

    return {
      fullSyncUrl: fullPayload ? `${origin}/planner-2027?sync=${fullPayload}` : "",
      qrSyncUrl: qrPayload ? `${origin}/planner-2027?sync=${qrPayload}` : "",
      usedCompactForQr,
    };
  }, [state]);

  useEffect(() => {
    if (!showQrModal || !qrSyncUrl) return;
    let active = true;
    generatePlannerQrDataUrl(qrSyncUrl)
      .then((dataUrl) => {
        if (active) {
          setQrDataUrl(dataUrl);
          setQrError(null);
        }
      })
      .catch(() => {
        if (active) {
          setQrDataUrl("");
          setQrError("Could not encode QR image. Please use Send Link or JSON Backup.");
        }
      });
    return () => {
      active = false;
    };
  }, [showQrModal, qrSyncUrl]);

  const handleClose = () => {
    setActiveTab("qr");
    setShowQrModal(false);
  };

  if (!showQrModal) return null;

  const summary = getPlannerSyncSummary(state);

  const handleCopy = async () => {
    playTap();
    if (!fullSyncUrl) return;
    try {
      await navigator.clipboard.writeText(fullSyncUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    playTap();
    if (!fullSyncUrl) return;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `2027 Adventure Journal · ${summary.travelerName}`,
          text: `Sync my 2027 Life Adventure Journal (${summary.stampsCount} stamps, ${summary.jarCount} memories):`,
          url: fullSyncUrl,
        });
      } catch {
        // user dismissed share sheet
      }
    } else {
      handleCopy();
    }
  };

  const handlePasteImport = () => {
    playTap();
    setPasteError(null);
    let payload = pasteInput.trim();
    if (!payload) {
      setPasteError("Please paste a sync link or code first.");
      return;
    }

    if (payload.includes("sync=")) {
      try {
        const url = new URL(payload);
        payload = url.searchParams.get("sync") || "";
      } catch {
        const match = payload.match(/sync=([^&#]+)/);
        if (match) payload = match[1];
      }
    }

    const parsed = parsePlannerSyncPayload(payload);
    if (!parsed) {
      setPasteError("Invalid or corrupted sync code. Please check and try again.");
      return;
    }

    const incomingSummary = getPlannerSyncSummary(parsed);
    if (
      window.confirm(
        `Load journal for "${incomingSummary.travelerName}" (${incomingSummary.dailyCount} daily pages, ${incomingSummary.stampsCount} stamps, ${incomingSummary.jarCount} Memory Jar notes)? This will replace the current journal on this device.`
      )
    ) {
      restoreFromPartial(parsed);
      setPasteInput("");
      setShowQrModal(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#193227]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Instant QR Device Sync"
    >
      <div className="scrapbook-card max-w-lg w-full p-5 sm:p-6 relative max-h-[92vh] overflow-y-auto bg-[#FCF8EF]">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-3 right-3 p-1.5 rounded-full text-[#5C5346] hover:bg-[#EBDDC4]/60 hover:text-[#244738] cursor-pointer"
          aria-label="Close QR Sync modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#244738]/15">
          <div className="w-10 h-10 rounded-full bg-[#244738] text-[#E2B64F] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="planner-font-display text-2xl font-bold text-[#244738] leading-tight">
              Instant QR Device Sync
            </h2>
            <p className="planner-font-stamp text-[10px] uppercase tracking-wider text-[#B85D3B]">
              Zero Cloud · Scan to Transfer Between Phone &amp; Desktop
            </p>
          </div>
        </div>

        {/* Explorer Status Pill */}
        <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/18 px-3.5 py-2.5 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-semibold text-[#244738]">{summary.travelerName}</span>
            <span className="text-[#5C5346]"> · Word: </span>
            <span className="planner-font-hand text-base text-[#7A2838]">{summary.wordOfTheYear}</span>
          </div>
          <div className="text-[11px] text-[#5C5346] font-medium">
            {summary.dailyCount} Days · {summary.stampsCount} Stamps · {summary.jarCount} Jar Notes
          </div>
        </div>

        {/* 3 Tabs */}
        <div className="grid grid-cols-3 gap-1.5 mb-4">
          {[
            { id: "qr", label: "1. Scan QR" },
            { id: "link", label: "2. Send Link" },
            { id: "paste", label: "3. Paste Code" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playTap();
                setActiveTab(tab.id as typeof activeTab);
              }}
              className={`py-2 px-2 rounded-xl text-xs font-medium border transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#244738] text-[#FCF8EF] border-[#244738]"
                  : "bg-[#F6EFE0] text-[#27221C] border-[#244738]/20 hover:bg-[#EBDDC4]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Scan QR */}
        {activeTab === "qr" && (
          <div className="space-y-4 text-center">
            <div className="inline-block p-3 rounded-2xl bg-[#FCF8EF] border-2 border-dashed border-[#7A2838]/40 shadow-sm">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="2027 Adventure Journal QR Sync Code"
                  width={240}
                  height={240}
                  className="mx-auto block rounded-lg"
                />
              ) : qrError ? (
                <div className="w-60 h-44 flex items-center justify-center p-4 text-xs text-[#7A2838]">
                  {qrError}
                </div>
              ) : (
                <div className="w-60 h-60 flex items-center justify-center text-xs text-[#5C5346]">
                  Generating QR Code...
                </div>
              )}
            </div>

            {usedCompactForQr && (
              <p className="text-[11px] px-3 py-1.5 rounded-lg bg-[#F7E7B8] text-[#7A2838] text-left">
                Your journal is wonderfully full! The QR code carries your Dashboard, Trackers, Passport, Memory Jar &amp; latest 14 daily pages. Use &ldquo;Send Link&rdquo; or JSON Backup to transfer every single older day too.
              </p>
            )}

            <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/15 p-3.5 text-left text-xs text-[#5C5346] space-y-1">
              <p className="font-semibold text-[#244738] flex items-center gap-1.5 mb-1">
                <Smartphone className="w-4 h-4 text-[#B85D3B]" />
                <span>How to transfer in 5 seconds:</span>
              </p>
              <p>1. Open the camera app on your other phone or tablet.</p>
              <p>2. Point it at the QR code above and tap the link banner.</p>
              <p className="font-medium text-[#7A2838]">
                → Your 2027 journal opens ready to load on that device!
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#F6EFE0] border border-[#244738]/25 text-xs font-medium text-[#244738] hover:bg-[#EBDDC4] cursor-pointer transition"
              >
                {copied ? <Check className="w-4 h-4 text-[#244738]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Link Copied!" : "Copy Sync Link"}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium hover:bg-[#193227] cursor-pointer transition"
              >
                <Share2 className="w-4 h-4 text-[#E2B64F]" />
                <span>Share Link</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Send Link */}
        {activeTab === "link" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/18 p-3.5 space-y-2">
              <p className="text-xs font-semibold text-[#244738]">Direct Cross-Device Sync URL</p>
              <p className="text-xs text-[#5C5346]">
                Send this link to yourself on WhatsApp, Telegram, Notes, or Email. Opening it on another device restores your full journal.
              </p>
              <div className="p-2.5 rounded-lg bg-white border border-[#244738]/15 font-mono text-[11px] text-[#27221C] break-all select-all max-h-28 overflow-y-auto">
                {fullSyncUrl}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#244738] text-[#FCF8EF] text-xs font-medium hover:bg-[#193227] cursor-pointer transition"
              >
                {copied ? <Check className="w-4 h-4 text-[#E2B64F]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied to Clipboard!" : "Copy Full Sync Link"}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F6EFE0] border border-[#244738]/25 text-xs font-medium text-[#244738] cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Paste Code */}
        {activeTab === "paste" && (
          <div className="space-y-3">
            <div className="rounded-xl bg-[#F6EFE0] border border-[#244738]/18 p-3.5 space-y-2">
              <p className="text-xs font-semibold text-[#244738]">
                Paste Sync Link or Code From Another Device
              </p>
              <textarea
                rows={4}
                value={pasteInput}
                onChange={(e) => setPasteInput(e.target.value)}
                placeholder="Paste https://.../planner-2027?sync=... or the raw sync code here"
                className="planner-input w-full p-2.5 rounded-xl font-mono text-xs resize-none"
              />
            </div>

            {pasteError && (
              <p className="text-xs text-[#7A2838] bg-[#F5D9CD] px-3 py-2 rounded-lg">
                {pasteError}
              </p>
            )}

            <button
              type="button"
              onClick={handlePasteImport}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#7A2838] hover:bg-[#5e1d2a] text-[#FCF8EF] text-xs font-medium cursor-pointer transition"
            >
              <Download className="w-4 h-4" />
              <span>Load Journal From Sync Code</span>
            </button>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-[#244738]/12 flex items-center justify-between text-[10px] text-[#5C5346]">
          <span>Compressed directly inside the URL · No server storage</span>
          <span>Photos uploaded locally stay on-device</span>
        </div>
      </div>
    </div>
  );
}
