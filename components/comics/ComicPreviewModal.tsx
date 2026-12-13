"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Download,
  BookOpen,
  Sparkles,
  Clock,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileImage,
  ScrollText,
  Mail,
} from "lucide-react";
import { ComicIssue, ComicStory } from "@/data/comics";
import { labAudio } from "@/components/LabAudio";

interface ComicPreviewModalProps {
  issue: ComicIssue | null;
  initialStoryIdx?: number;
  initialPage?: number;
  onClose: () => void;
}

const COMIC_FLIP_SFX = ["FWIP!", "FLIP!", "SNAP!", "WHOOSH!"];

const pageFlipVariants = {
  enter: (direction: number) => ({
    rotateY: direction >= 0 ? 58 : -58,
    scale: 0.96,
    opacity: 0,
    transformOrigin: direction >= 0 ? "left center" : "right center",
  }),
  center: {
    rotateY: 0,
    scale: 1,
    opacity: 1,
    transformOrigin: "center center",
    transition: {
      rotateY: { type: "spring" as const, stiffness: 260, damping: 24 },
      scale: { duration: 0.25 },
      opacity: { duration: 0.2 },
    },
  },
  exit: (direction: number) => ({
    rotateY: direction >= 0 ? -68 : 68,
    scale: 0.95,
    opacity: 0,
    transformOrigin: direction >= 0 ? "left center" : "right center",
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  }),
};

/**
 * Full comic-book reader modal with Front Cover, two-page open book spread,
 * single-page flip mode, 3D comic page-turn animations, SFX bursts,
 * dog-ear page corner curls, and vertical scroll mode.
 */
export default function ComicPreviewModal({
  issue,
  initialStoryIdx,
  initialPage = 0,
  onClose,
}: ComicPreviewModalProps) {
  const stories: ComicStory[] = useMemo(
    () => issue?.stories ?? [],
    [issue?.stories]
  );
  const hasCover = Boolean(issue?.coverImage);
  const firstLiveIndex = Math.max(
    0,
    stories.findIndex((s) => s.status === "live" && s.pages.length > 0)
  );

  const defaultStoryIdx =
    initialStoryIdx !== undefined
      ? initialStoryIdx
      : hasCover
        ? -1
        : firstLiveIndex;

  const [selectedStoryIdx, setSelectedStoryIdx] = useState(defaultStoryIdx);
  const [pageIdx, setPageIdx] = useState(initialPage);
  const [viewMode, setViewMode] = useState<"spread" | "single" | "scroll">(
    "spread"
  );
  const [turnDirection, setTurnDirection] = useState<number>(1);
  const [flipBurst, setFlipBurst] = useState<{ id: number; text: string } | null>(
    null
  );
  const burstTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isCoverView = hasCover && selectedStoryIdx === -1;
  const activeStory = selectedStoryIdx >= 0 ? stories[selectedStoryIdx] : undefined;
  const activePages = activeStory?.pages ?? [];
  const hasLivePages = activePages.length > 0;
  const safePageIdx = Math.min(pageIdx, Math.max(0, activePages.length - 1));
  const spreadStart = Math.floor(safePageIdx / 2) * 2;
  const stepSize = viewMode === "spread" ? 2 : 1;

  const liveStoryIndices = stories
    .map((s, idx) => (s.status === "live" && s.pages.length > 0 ? idx : -1))
    .filter((idx) => idx !== -1);

  const triggerFlipEffects = useCallback((direction: number, seed: number) => {
    setTurnDirection(direction);
    labAudio.playBlip(direction > 0 ? 640 : 500);
    const sfxText = COMIC_FLIP_SFX[Math.abs(seed) % COMIC_FLIP_SFX.length];
    const burstId = Date.now();
    setFlipBurst({ id: burstId, text: sfxText });
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    burstTimeoutRef.current = setTimeout(() => {
      setFlipBurst((current) => (current?.id === burstId ? null : current));
    }, 520);
  }, []);

  const nextLiveStoryAfterCurrent = liveStoryIndices.find(
    (idx) => idx > selectedStoryIdx
  );
  const prevLiveStoryBeforeCurrent = [...liveStoryIndices]
    .reverse()
    .find((idx) => idx < selectedStoryIdx);

  const goPrev = useCallback(() => {
    if (isCoverView) return;

    const current = viewMode === "spread" ? spreadStart : safePageIdx;
    if (current > 0) {
      const next = Math.max(0, current - stepSize);
      triggerFlipEffects(-1, next);
      setPageIdx(next);
      return;
    }

    if (prevLiveStoryBeforeCurrent !== undefined) {
      const prevPages = stories[prevLiveStoryBeforeCurrent]?.pages ?? [];
      const targetPage =
        viewMode === "spread"
          ? Math.max(0, Math.floor((prevPages.length - 1) / 2) * 2)
          : Math.max(0, prevPages.length - 1);
      triggerFlipEffects(-1, targetPage);
      setSelectedStoryIdx(prevLiveStoryBeforeCurrent);
      setPageIdx(targetPage);
      return;
    }

    if (hasCover) {
      triggerFlipEffects(-1, 0);
      setSelectedStoryIdx(-1);
      setPageIdx(0);
    }
  }, [
    isCoverView,
    viewMode,
    spreadStart,
    safePageIdx,
    stepSize,
    triggerFlipEffects,
    prevLiveStoryBeforeCurrent,
    stories,
    hasCover,
  ]);

  const goNext = useCallback(() => {
    if (isCoverView) {
      if (liveStoryIndices.length > 0) {
        triggerFlipEffects(1, 1);
        setSelectedStoryIdx(liveStoryIndices[0]);
        setPageIdx(0);
      }
      return;
    }

    const current = viewMode === "spread" ? spreadStart : safePageIdx;
    const maxStart =
      viewMode === "spread"
        ? Math.max(0, Math.floor((activePages.length - 1) / 2) * 2)
        : activePages.length - 1;

    if (current < maxStart) {
      const next = Math.min(maxStart, current + stepSize);
      triggerFlipEffects(1, next);
      setPageIdx(next);
      return;
    }

    if (nextLiveStoryAfterCurrent !== undefined) {
      triggerFlipEffects(1, 0);
      setSelectedStoryIdx(nextLiveStoryAfterCurrent);
      setPageIdx(0);
    }
  }, [
    isCoverView,
    liveStoryIndices,
    viewMode,
    spreadStart,
    safePageIdx,
    activePages.length,
    stepSize,
    triggerFlipEffects,
    nextLiveStoryAfterCurrent,
  ]);

  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!issue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (
        e.key === "ArrowRight" &&
        (isCoverView || (hasLivePages && viewMode !== "scroll"))
      ) {
        goNext();
      } else if (
        e.key === "ArrowLeft" &&
        (isCoverView || (hasLivePages && viewMode !== "scroll"))
      ) {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [issue, isCoverView, hasLivePages, viewMode, goNext, goPrev, onClose]);

  if (!issue) return null;

  const canGoPrev =
    !isCoverView &&
    ((viewMode === "spread" ? spreadStart : safePageIdx) > 0 ||
      prevLiveStoryBeforeCurrent !== undefined ||
      hasCover);

  const maxStart =
    viewMode === "spread"
      ? Math.max(0, Math.floor((activePages.length - 1) / 2) * 2)
      : Math.max(0, activePages.length - 1);

  const canGoNext = isCoverView
    ? liveStoryIndices.length > 0
    : (viewMode === "spread" ? spreadStart : safePageIdx) < maxStart ||
      nextLiveStoryAfterCurrent !== undefined;

  const handleSelectStory = (idx: number) => {
    const direction = idx > selectedStoryIdx ? 1 : -1;
    triggerFlipEffects(direction, idx + 1);
    setSelectedStoryIdx(idx);
    setPageIdx(0);
  };

  const handleJumpPage = (targetIdx: number) => {
    const current = viewMode === "spread" ? spreadStart : safePageIdx;
    const nextTarget =
      viewMode === "spread" ? Math.floor(targetIdx / 2) * 2 : targetIdx;
    if (nextTarget === current) return;
    triggerFlipEffects(nextTarget > current ? 1 : -1, nextTarget);
    setPageIdx(targetIdx);
  };

  const handleSubscribeJump = () => {
    labAudio.playBlip(620);
    onClose();
    setTimeout(() => {
      const el = document.getElementById("subscribe");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const leftPageSrc = activePages[spreadStart];
  const rightPageSrc = activePages[spreadStart + 1];
  const leftPageLabel =
    activeStory?.pageCaptions?.[spreadStart]?.label ?? `PAGE 0${spreadStart + 1}`;
  const rightPageLabel =
    activeStory?.pageCaptions?.[spreadStart + 1]?.label ??
    `PAGE 0${spreadStart + 2}`;
  const singlePageLabel =
    activeStory?.pageCaptions?.[safePageIdx]?.label ?? `PAGE 0${safePageIdx + 1}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md"
      onClick={() => {
        labAudio.playBlip(420);
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="comic-modal-title"
    >
      <div
        className="w-full max-w-6xl max-h-[94vh] overflow-y-auto comic-panel bg-[#FBF5E6] p-3.5 sm:p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b-[3px] border-[#141414]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className="px-2.5 py-0.5 border-2 border-[#141414] comic-mono text-[11px] font-bold uppercase"
                style={{ backgroundColor: issue.coverColors.accent }}
              >
                BOOK {issue.issueNumber}
              </span>
              <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#FFFDF7] comic-mono text-[11px] font-bold uppercase">
                {issue.series}
              </span>
              <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#4ADE80] comic-mono text-[11px] font-bold uppercase">
                {issue.statusLabel}
              </span>
            </div>

            <h2
              id="comic-modal-title"
              className="comic-title text-2xl sm:text-3xl text-[#141414] leading-none"
            >
              {issue.title}
            </h2>
            <p className="comic-mono text-[11px] text-[#52525b] mt-1">
              {issue.subtitle} • {issue.format}
            </p>
          </div>

          <button
            onClick={() => {
              labAudio.playBlip(420);
              onClose();
            }}
            className="comic-btn bg-[#FFFDF7] hover:bg-[#FEE2E2] p-2 text-[#141414] cursor-pointer"
            aria-label="Close comic reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STORY / COVER TABS */}
        {stories.length > 0 ? (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {hasCover && (
                  <button
                    type="button"
                    onClick={() => handleSelectStory(-1)}
                    className={`px-3 py-1.5 border-2 border-[#141414] comic-mono text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      isCoverView
                        ? "bg-[#E11D48] text-[#FFFDF7] shadow-[3px_3px_0px_#141414]"
                        : "bg-[#FFFDF7] text-[#141414] hover:bg-[#FEF08A]"
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>COVER</span>
                  </button>
                )}

                {stories.map((story, idx) => {
                  const isActive = idx === selectedStoryIdx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => handleSelectStory(idx)}
                      className={`px-3 py-1.5 border-2 border-[#141414] comic-mono text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? "bg-[#141414] text-[#FACC15] shadow-[3px_3px_0px_#E11D48]"
                          : "bg-[#FFFDF7] text-[#141414] hover:bg-[#FEF08A]"
                      }`}
                    >
                      <span>
                        {story.storyNumber}
                        {story.status === "live" ? `: ${story.title}` : ""}
                      </span>
                      <span
                        className={`px-1.5 py-0.2 text-[10px] border border-[#141414] ${
                          story.status === "live"
                            ? "bg-[#4ADE80] text-[#141414]"
                            : "bg-[#F2E8CF] text-[#52525b]"
                        }`}
                      >
                        {story.status === "live" ? "LIVE" : "SOON"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {hasLivePages && !isCoverView && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      labAudio.playBlip(560);
                      setViewMode("spread");
                    }}
                    className={`px-2.5 py-1.5 border-2 border-[#141414] comic-mono text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                      viewMode === "spread"
                        ? "bg-[#FACC15] text-[#141414] shadow-[2px_2px_0px_#141414]"
                        : "bg-[#FFFDF7] text-[#52525b]"
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                    <span>Book Spread</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      labAudio.playBlip(560);
                      setViewMode("single");
                    }}
                    className={`px-2.5 py-1.5 border-2 border-[#141414] comic-mono text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                      viewMode === "single"
                        ? "bg-[#FACC15] text-[#141414] shadow-[2px_2px_0px_#141414]"
                        : "bg-[#FFFDF7] text-[#52525b]"
                    }`}
                  >
                    <FileImage className="w-3.5 h-3.5" />
                    <span>Single Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      labAudio.playBlip(560);
                      setViewMode("scroll");
                    }}
                    className={`px-2.5 py-1.5 border-2 border-[#141414] comic-mono text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                      viewMode === "scroll"
                        ? "bg-[#FACC15] text-[#141414] shadow-[2px_2px_0px_#141414]"
                        : "bg-[#FFFDF7] text-[#52525b]"
                    }`}
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    <span>Scroll Strip</span>
                  </button>
                </div>
              )}
            </div>

            {/* COVER OR LIVE COMIC BOOK STAGE */}
            {isCoverView && issue.coverImage ? (
              <div className="space-y-4">
                <div className="comic-reading-desk border-[3px] border-[#141414] p-4 sm:p-8 relative overflow-hidden">
                  <AnimatePresence>
                    {flipBurst && (
                      <motion.div
                        key={flipBurst.id}
                        initial={{ scale: 0.4, rotate: -18, opacity: 0 }}
                        animate={{ scale: 1.08, rotate: -8, opacity: 1 }}
                        exit={{ scale: 1.25, opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="pointer-events-none absolute top-4 right-5 z-30 px-3.5 py-1.5 bg-[#FACC15] border-[3px] border-[#141414] shadow-[4px_4px_0px_#E11D48]"
                      >
                        <span className="comic-title text-lg sm:text-xl text-[#E11D48] tracking-wider">
                          {flipBurst.text}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="comic-book-stage max-w-md mx-auto">
                    <AnimatePresence mode="wait" custom={turnDirection}>
                      <motion.div
                        key="book-front-cover"
                        custom={turnDirection}
                        variants={pageFlipVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        onClick={goNext}
                        className="group comic-book-binding relative overflow-hidden cursor-pointer"
                        title="Click cover to flip open Book #01"
                      >
                        <div className="bg-[#141414] text-[#FFFDF7] px-3.5 py-1.5 flex items-center justify-between comic-mono text-[11px] font-bold">
                          <span className="text-[#FACC15]">
                            FRONT COVER • BOOK {issue.issueNumber}
                          </span>
                          <span>HARI&apos;S LAB PRESS</span>
                        </div>

                        <div className="relative bg-[#090a0f]">
                          <Image
                            src={issue.coverImage}
                            alt={`${issue.title} front cover`}
                            width={864}
                            height={1152}
                            className="w-full h-auto block"
                            priority
                          />
                          <div
                            className="absolute inset-y-0 left-0 w-5 comic-gutter-shadow-right pointer-events-none"
                            aria-hidden="true"
                          />
                          <div className="comic-corner-next z-20" aria-hidden="true" />
                        </div>

                        <div className="bg-[#FFFDF7] border-t-[3px] border-[#141414] px-3.5 py-2 flex items-center justify-between comic-mono text-xs font-bold text-[#141414]">
                          <span>{issue.statusLabel}</span>
                          <span className="text-[#E11D48] group-hover:translate-x-1 transition-transform">
                            OPEN INSIDE →
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="comic-caption-box px-4 py-2 flex-1 min-w-[240px]">
                    <p className="comic-typewriter text-xs text-[#141414]">
                      <strong>FRONT COVER:</strong> Click the cover or press{" "}
                      <strong>Open Book →</strong> to flip straight into Story 1!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={goNext}
                    className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
                  >
                    <span>Flip Open Book</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : hasLivePages && activeStory ? (
              viewMode === "scroll" ? (
                <div className="comic-reading-desk border-[3px] border-[#141414] p-3 sm:p-6 space-y-6">
                  {activePages.map((src, idx) => (
                    <div
                      key={src}
                      className="max-w-2xl mx-auto comic-book-binding p-2 sm:p-3 bg-[#FFFDF7]"
                    >
                      <div className="flex items-center justify-between px-1 pb-2 comic-mono text-[11px] font-bold text-[#141414]">
                        <span>
                          {activeStory.storyNumber} • {activeStory.title}
                        </span>
                        <span className="px-2 py-0.5 bg-[#FACC15] border border-[#141414]">
                          PAGE 0{idx + 1} / 0{activePages.length}
                        </span>
                      </div>
                      <div className="border-2 border-[#141414] overflow-hidden">
                        <Image
                          src={src}
                          alt={`${activeStory.title} — Page ${idx + 1}`}
                          width={768}
                          height={1024}
                          className="w-full h-auto block"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Dark Comic Reading Desk with 3D Page-Flip Stage */}
                  <div className="comic-reading-desk border-[3px] border-[#141414] p-3 sm:p-6 md:p-8 relative overflow-hidden">
                    <AnimatePresence>
                      {flipBurst && (
                        <motion.div
                          key={flipBurst.id}
                          initial={{ scale: 0.4, rotate: -18, opacity: 0 }}
                          animate={{ scale: 1.08, rotate: -8, opacity: 1 }}
                          exit={{ scale: 1.25, opacity: 0, y: -12 }}
                          transition={{ duration: 0.25 }}
                          className="pointer-events-none absolute top-4 right-5 z-30 px-3.5 py-1.5 bg-[#FACC15] border-[3px] border-[#141414] shadow-[4px_4px_0px_#E11D48]"
                        >
                          <span className="comic-title text-lg sm:text-xl text-[#E11D48] tracking-wider">
                            {flipBurst.text}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="comic-book-stage max-w-5xl mx-auto">
                      <AnimatePresence mode="wait" custom={turnDirection}>
                        {viewMode === "spread" ? (
                          <motion.div
                            key={`spread-${activeStory.id}-${spreadStart}`}
                            custom={turnDirection}
                            variants={pageFlipVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="comic-book-binding relative overflow-hidden"
                          >
                            <div className="bg-[#141414] text-[#FFFDF7] px-3 sm:px-4 py-1.5 flex items-center justify-between comic-mono text-[10px] sm:text-[11px] font-bold">
                              <span className="text-[#FACC15]">
                                {issue.title.toUpperCase()} • {activeStory.storyNumber}:{" "}
                                {activeStory.title.toUpperCase()}
                              </span>
                              <span>
                                PAGES {spreadStart + 1}
                                {rightPageSrc ? `–${spreadStart + 2}` : ""} OF{" "}
                                {activePages.length}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 relative bg-[#F5ECD7]">
                              <div
                                className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 z-20 comic-spine-crease pointer-events-none"
                                aria-hidden="true"
                              />

                              <div
                                className={`relative group ${
                                  canGoPrev ? "cursor-pointer" : ""
                                } border-b-[3px] md:border-b-0 md:border-r border-[#141414]/40`}
                                onClick={canGoPrev ? goPrev : undefined}
                                title={canGoPrev ? "Click left page to flip back" : undefined}
                              >
                                <div className="p-2 sm:p-3 bg-[#FFFDF7]">
                                  <div className="relative border-2 border-[#141414] overflow-hidden bg-[#090a0f]">
                                    <Image
                                      src={leftPageSrc}
                                      alt={`${activeStory.title} — Page ${spreadStart + 1}`}
                                      width={768}
                                      height={1024}
                                      className="w-full h-auto block"
                                      priority
                                    />
                                    <div
                                      className="hidden md:block absolute inset-y-0 right-0 w-8 comic-gutter-shadow-left pointer-events-none"
                                      aria-hidden="true"
                                    />
                                  </div>
                                  <div className="flex items-center justify-between pt-1.5 px-1 comic-mono text-[10px] font-bold text-[#52525b]">
                                    <span>{leftPageLabel}</span>
                                    {canGoPrev && (
                                      <span className="text-[#E11D48] opacity-0 group-hover:opacity-100 transition-opacity">
                                        ← FLIP BACK
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {canGoPrev && (
                                  <div className="comic-corner-prev z-20" aria-hidden="true" />
                                )}
                              </div>

                              <div
                                className={`relative group ${
                                  canGoNext ? "cursor-pointer" : ""
                                }`}
                                onClick={canGoNext ? goNext : undefined}
                                title={canGoNext ? "Click right page to flip forward" : undefined}
                              >
                                {rightPageSrc ? (
                                  <div className="p-2 sm:p-3 bg-[#FFFDF7] h-full flex flex-col justify-between">
                                    <div className="relative border-2 border-[#141414] overflow-hidden bg-[#090a0f]">
                                      <Image
                                        src={rightPageSrc}
                                        alt={`${activeStory.title} — Page ${spreadStart + 2}`}
                                        width={768}
                                        height={1024}
                                        className="w-full h-auto block"
                                        priority
                                      />
                                      <div
                                        className="hidden md:block absolute inset-y-0 left-0 w-8 comic-gutter-shadow-right pointer-events-none"
                                        aria-hidden="true"
                                      />
                                    </div>
                                    <div className="flex items-center justify-between pt-1.5 px-1 comic-mono text-[10px] font-bold text-[#52525b]">
                                      {canGoNext ? (
                                        <span className="text-[#E11D48] opacity-0 group-hover:opacity-100 transition-opacity">
                                          {nextLiveStoryAfterCurrent !== undefined &&
                                          spreadStart + 2 >= activePages.length
                                            ? "NEXT STORY →"
                                            : "TURN PAGE →"}
                                        </span>
                                      ) : (
                                        <span>END OF STORY</span>
                                      )}
                                      <span>{rightPageLabel}</span>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="h-full min-h-[300px] p-6 bg-[#FBF5E6] flex flex-col items-center justify-center text-center">
                                    <span className="comic-title text-xl text-[#141414]">
                                      End of {activeStory.storyNumber}
                                    </span>
                                  </div>
                                )}

                                {canGoNext && (
                                  <div className="comic-corner-next z-20" aria-hidden="true" />
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`single-${activeStory.id}-${safePageIdx}`}
                            custom={turnDirection}
                            variants={pageFlipVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="max-w-xl mx-auto comic-book-binding relative overflow-hidden"
                          >
                            <div className="bg-[#141414] text-[#FFFDF7] px-3.5 py-1.5 flex items-center justify-between comic-mono text-[11px] font-bold">
                              <span className="text-[#FACC15]">
                                {activeStory.storyNumber} • {activeStory.title}
                              </span>
                              <span>
                                {singlePageLabel}
                              </span>
                            </div>

                            <div className="p-2 sm:p-3 bg-[#FFFDF7] relative">
                              <div className="relative border-2 border-[#141414] overflow-hidden bg-[#090a0f]">
                                <Image
                                  src={activePages[safePageIdx]}
                                  alt={`${activeStory.title} — Page ${safePageIdx + 1}`}
                                  width={768}
                                  height={1024}
                                  className="w-full h-auto block"
                                  priority
                                />
                                <div
                                  className="absolute inset-y-0 left-0 w-6 comic-gutter-shadow-right pointer-events-none"
                                  aria-hidden="true"
                                />

                                {canGoPrev && (
                                  <button
                                    type="button"
                                    onClick={goPrev}
                                    aria-label="Previous comic page"
                                    className="group absolute inset-y-0 left-0 w-1/3 cursor-pointer focus:outline-none"
                                  >
                                    <div className="comic-corner-prev" aria-hidden="true" />
                                  </button>
                                )}
                                {canGoNext && (
                                  <button
                                    type="button"
                                    onClick={goNext}
                                    aria-label="Next comic page"
                                    className="group absolute inset-y-0 right-0 w-1/3 cursor-pointer focus:outline-none"
                                  >
                                    <div className="comic-corner-next" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Story Caption & Page Flip Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={!canGoPrev}
                      onClick={goPrev}
                      className="comic-btn inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFDF7] disabled:opacity-40 text-[#141414] comic-mono text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev Page</span>
                    </button>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {activePages.map((_, idx) => {
                        const isActivePage =
                          viewMode === "spread"
                            ? idx === spreadStart || idx === spreadStart + 1
                            : idx === safePageIdx;
                        const shortLabel = activeStory.pageCaptions?.[idx]?.label
                          ? activeStory.pageCaptions[idx].label.split(" ")[1] ||
                            `${idx + 1}`
                          : `${idx + 1}`;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleJumpPage(idx)}
                            className={`px-3 py-1.5 border-2 border-[#141414] comic-mono text-xs font-bold cursor-pointer transition ${
                              isActivePage
                                ? "bg-[#E11D48] text-[#FFFDF7] shadow-[2px_2px_0px_#141414]"
                                : "bg-[#FFFDF7] text-[#141414] hover:bg-[#FEF08A]"
                            }`}
                          >
                            Pg {shortLabel}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={!canGoNext}
                      onClick={goNext}
                      className="comic-btn inline-flex items-center gap-1.5 px-4 py-2 bg-[#FACC15] disabled:opacity-40 text-[#141414] comic-mono text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>
                        {nextLiveStoryAfterCurrent !== undefined &&
                        (viewMode === "spread"
                          ? spreadStart + 2 >= activePages.length
                          : safePageIdx >= activePages.length - 1)
                          ? "Next Story"
                          : "Flip Page"}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Story Brief / Page Script Caption Strip */}
                  <div className="comic-caption-box px-4 py-2.5 space-y-1">
                    <p className="comic-typewriter text-xs text-[#141414] leading-relaxed">
                      <strong>
                        {activeStory.storyNumber} ({activeStory.title}):
                      </strong>{" "}
                      {activeStory.pageCaptions
                        ? viewMode === "spread"
                          ? [
                              activeStory.pageCaptions[spreadStart]?.text,
                              activeStory.pageCaptions[spreadStart + 1]?.text,
                            ]
                              .filter(Boolean)
                              .join("  •  ")
                          : activeStory.pageCaptions[safePageIdx]?.text ||
                            activeStory.summary
                        : activeStory.summary}{" "}
                      —{" "}
                      <span className="font-bold">
                        Tip: Click page corners or use ← / → keys to flip pages!
                      </span>
                    </p>
                  </div>
                </div>
              )
            ) : (
              /* UPCOMING STORY PLACEHOLDER */
              <div className="border-[3px] border-[#141414] bg-[#FFFDF7] p-8 text-center space-y-4">
                <span className="inline-block px-3 py-1 bg-[#FACC15] border-2 border-[#141414] comic-mono text-xs font-bold">
                  {activeStory?.weekLabel}
                </span>
                <h3 className="comic-title text-2xl text-[#141414]">
                  {activeStory?.title} Is On the Drawing Board
                </h3>
                <p className="text-sm text-[#3f3f46] max-w-md mx-auto">
                  {activeStory?.summary}
                </p>
                <button
                  type="button"
                  onClick={handleSubscribeJump}
                  className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Notify Me When This Story Drops</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* FALLBACK: 3-PANEL STORYBOARD PREVIEW FOR UPCOMING ISSUES */
          <>
            <div className="comic-caption-box px-4 py-3 my-5">
              <p className="comic-typewriter text-xs sm:text-sm leading-relaxed text-[#141414]">
                <strong>STORY BRIEF:</strong> {issue.synopsis}
              </p>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="comic-title text-sm tracking-wider text-[#141414] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#E11D48]" />
                  <span>3-PANEL STORYBOARD PREVIEW</span>
                </span>
                <span className="comic-mono text-[11px] text-[#52525b]">
                  SAMPLE SCRIPT &amp; LAYOUT
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#141414] p-3 border-[3px] border-[#141414]">
                {issue.previewPanels.map((panel) => (
                  <div
                    key={panel.panelNumber}
                    className="border-[2.5px] border-[#141414] p-3.5 flex flex-col justify-between min-h-[220px] relative overflow-hidden"
                    style={{ backgroundColor: panel.bgTone }}
                  >
                    <div className="absolute inset-0 comic-dots-overlay opacity-25 pointer-events-none" />

                    <div className="relative z-10 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 bg-[#141414] text-[#FFFDF7] comic-mono text-[10px] font-bold">
                          PANEL 0{panel.panelNumber}
                        </span>
                        {panel.sfx && (
                          <span className="comic-title text-sm text-[#E11D48] comic-sfx-tag">
                            {panel.sfx}
                          </span>
                        )}
                      </div>

                      {panel.caption && (
                        <div className="bg-[#FDE047] border-2 border-[#141414] px-2.5 py-1.5 shadow-[2px_2px_0px_#141414]">
                          <p className="comic-typewriter text-[11px] font-bold leading-snug text-[#141414]">
                            {panel.caption}
                          </p>
                        </div>
                      )}

                      {panel.dialogue && (
                        <div className="comic-speech-bubble px-3 py-2 mt-2">
                          {panel.speaker && (
                            <span className="comic-mono text-[10px] font-bold uppercase text-[#2563EB] block mb-0.5">
                              {panel.speaker}:
                            </span>
                          )}
                          <p className="comic-hand text-base sm:text-lg leading-tight font-bold text-[#141414]">
                            &ldquo;{panel.dialogue}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="relative z-10 mt-4 pt-2 border-t border-dashed border-[#141414]/40">
                      <p className="comic-mono text-[10px] text-[#141414]/80 leading-snug">
                        [ART NOTE: {panel.sceneNote}]
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Footer Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-5 border-t-[3px] border-[#141414]">
          <div className="flex items-center gap-2 text-xs comic-mono text-[#52525b]">
            <Clock className="w-4 h-4 text-[#141414]" />
            <span>
              {issue.releaseWindow} • {issue.pageCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {issue.pdfUrl ? (
              <a
                href={issue.pdfUrl}
                download
                onClick={() => labAudio.playChime()}
                className="comic-btn inline-flex items-center gap-2 px-4 py-2 bg-[#FACC15] text-[#141414] comic-title text-sm tracking-wide cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Full PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleSubscribeJump}
                className="comic-btn inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FFFDF7] hover:bg-[#FEF08A] comic-mono text-xs font-bold text-[#141414] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>Get Story 3 Alerts</span>
              </button>
            )}

            <button
              onClick={() => {
                labAudio.playBlip(520);
                onClose();
              }}
              className="comic-btn px-4 py-2 bg-[#141414] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
            >
              Close Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
