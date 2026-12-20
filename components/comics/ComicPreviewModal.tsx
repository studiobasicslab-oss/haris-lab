"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { X, ArrowLeft, BookOpen, Lock, Mail, Clock } from "lucide-react";
import {
  ComicIssue,
  ComicOverlayItem,
  ComicStory,
  ReleaseCountdown,
} from "@/data/comics";

interface ComicPreviewModalProps {
  issue: ComicIssue | null;
  isLocked?: boolean;
  countdown?: ReleaseCountdown | null;
  initialStoryIdx?: number;
  initialPage?: number;
  onClose: () => void;
}

interface SpreadSnapshot {
  left?: string;
  right?: string;
  leftOverlays?: ComicOverlayItem[];
  rightOverlays?: ComicOverlayItem[];
  single?: string;
  singleOverlays?: ComicOverlayItem[];
}

interface ActiveCurl {
  mode: "spread" | "single";
  direction: 1 | -1;
  progress: number; // 0 -> 1
  from: SpreadSnapshot;
  to: SpreadSnapshot;
  targetStoryIdx: number;
  targetPageIdx: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function GlossySheet({
  src,
  alt,
  gutterSide,
  overlays,
}: {
  src?: string;
  alt: string;
  gutterSide: "left" | "right";
  overlays?: ComicOverlayItem[];
}) {
  if (!src) {
    return (
      <div className="w-full h-full min-h-[240px] sm:min-h-[380px] bg-[#fafafa] flex flex-col items-center justify-center p-4 text-center">
        <span className="comic-mono text-[11px] font-bold uppercase text-[#71717a]">
          End of Story
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white p-1.5 sm:p-2.5 flex flex-col justify-between select-none">
      <div
        className="relative flex-1 border border-zinc-300 overflow-hidden bg-white"
        style={{ containerType: "inline-size" }}
      >
        <Image
          src={src}
          alt={alt}
          width={768}
          height={1024}
          draggable={false}
          className="w-full h-auto block pointer-events-none"
          priority
        />

        {/* Proportional Comic Speech Bubbles, Captions & SFX */}
        {overlays && overlays.length > 0 && (
          <div className="absolute inset-0 z-10 pointer-events-none">
            {overlays.map((item, idx) => {
              if (item.type === "sfx") {
                return (
                  <div
                    key={idx}
                    style={{
                      top: item.top,
                      left: item.left,
                      maxWidth: item.maxWidth,
                      transform: `rotate(${item.rotateDeg ?? -6}deg)`,
                      fontSize: "4.6cqw",
                      textShadow: "2px 2px 0px #141414",
                    }}
                    className="absolute comic-title text-[#FACC15] tracking-wider leading-none font-black select-none"
                  >
                    {item.text}
                  </div>
                );
              }

              if (item.type === "caption") {
                return (
                  <div
                    key={idx}
                    style={{
                      top: item.top,
                      left: item.left,
                      maxWidth: item.maxWidth,
                      fontSize: "2.05cqw",
                    }}
                    className="absolute bg-[#FEF08A]/95 text-[#141414] border-[1.5px] border-[#141414] shadow-[2px_2px_0px_#141414] px-[1.8cqw] py-[1.1cqw] leading-[1.2] font-semibold"
                  >
                    {item.text}
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  style={{
                    top: item.top,
                    left: item.left,
                    maxWidth: item.maxWidth,
                    fontSize: "1.95cqw",
                  }}
                  className="absolute bg-[#FFFDF7]/95 text-[#141414] border-[1.5px] border-[#141414] rounded-[2.2cqw] shadow-[2px_2px_0px_rgba(20,20,20,0.85)] px-[1.9cqw] py-[1.2cqw] leading-[1.18]"
                >
                  {item.speaker && (
                    <span
                      style={{ fontSize: "1.65cqw" }}
                      className="block font-extrabold uppercase tracking-wide text-[#9A3412] mb-[0.25cqw]"
                    >
                      {item.speaker}
                    </span>
                  )}
                  <span className="font-semibold">{item.text}</span>
                  {item.tail && item.tail !== "none" && (
                    <span
                      aria-hidden="true"
                      style={{
                        width: "1.8cqw",
                        height: "1.8cqw",
                        bottom: "-0.9cqw",
                        left: item.tail === "bottom-left" ? "2.4cqw" : undefined,
                        right: item.tail === "bottom-right" ? "2.4cqw" : undefined,
                      }}
                      className="absolute bg-[#FFFDF7] border-r-[1.5px] border-b-[1.5px] border-[#141414] rotate-45"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Thin glossy magazine paper sheen */}
        <div className="absolute inset-0 champak-gloss-sheen z-20" aria-hidden="true" />
        {/* Saddle-stitch staple gutter shadow */}
        <div
          className={`absolute inset-y-0 w-7 pointer-events-none z-20 ${
            gutterSide === "right"
              ? "right-0 comic-gutter-shadow-left"
              : "left-0 comic-gutter-shadow-right"
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

/**
 * Computes exact [0..100]% intersection polygons on either side of a diagonal
 * fold line passing through (xTop, 0) and (xBot, 100) for Kindle-style corner curl.
 */
function buildFoldPolygons(xTop: number, xBot: number) {
  const dx = xTop - xBot;
  const yRight = dx !== 0 ? ((xTop - 100) / dx) * 100 : 0;
  const yLeft = dx !== 0 ? (xTop / dx) * 100 : 100;

  // Left-side polygon (0,0) -> fold -> (0,100)
  const leftPts: string[] = ["0% 0%"];
  if (xTop > 100) {
    leftPts.push("100% 0%");
    leftPts.push(`100% ${clamp(yRight, 0, 100).toFixed(2)}%`);
  } else if (xTop > 0) {
    leftPts.push(`${xTop.toFixed(2)}% 0%`);
  }
  if (xBot < 0) {
    leftPts.push(`0% ${clamp(yLeft, 0, 100).toFixed(2)}%`);
  } else {
    leftPts.push(`${clamp(xBot, 0, 100).toFixed(2)}% 100%`);
    leftPts.push("0% 100%");
  }

  // Right-side polygon (peeled corner/flap to be reflected across fold)
  const rightPts: string[] = [];
  if (xTop > 100) {
    rightPts.push(`100% ${clamp(yRight, 0, 100).toFixed(2)}%`);
    rightPts.push("100% 100%");
    if (xBot < 0) {
      rightPts.push("0% 100%");
      rightPts.push(`0% ${clamp(yLeft, 0, 100).toFixed(2)}%`);
    } else {
      rightPts.push(`${clamp(xBot, 0, 100).toFixed(2)}% 100%`);
    }
  } else {
    rightPts.push(`${clamp(xTop, 0, 100).toFixed(2)}% 0%`);
    rightPts.push("100% 0%");
    rightPts.push("100% 100%");
    if (xBot < 0) {
      rightPts.push("0% 100%");
      rightPts.push(`0% ${clamp(yLeft, 0, 100).toFixed(2)}%`);
    } else {
      rightPts.push(`${clamp(xBot, 0, 100).toFixed(2)}% 100%`);
    }
  }

  return {
    leftClip: `polygon(${leftPts.join(", ")})`,
    rightClip: `polygon(${rightPts.join(", ")})`,
  };
}

/**
 * True Kindle corner-to-corner page curl on a single 3:4 comic sheet.
 * Reflects the peeled corner geometrically across the diagonal fold line
 * with cast shadows and glossy Champak paper highlights (never mirroring flat artwork).
 */
function KindleSheetCurl({
  topSrc,
  topOverlays,
  underSrc,
  underOverlays,
  progress,
  fromCorner,
  gutterSide,
}: {
  topSrc?: string;
  topOverlays?: ComicOverlayItem[];
  underSrc?: string;
  underOverlays?: ComicOverlayItem[];
  progress: number;
  fromCorner: "bottom-right" | "bottom-left";
  gutterSide: "left" | "right";
}) {
  const p = clamp(progress, 0, 1);
  const slant = 38 * Math.sin(p * Math.PI * 0.85) + 8;
  const isLeftOrigin = fromCorner === "bottom-left";

  // Forward curl sweeps bottom-right (100 -> -slant-10);
  // Left curl sweeps bottom-left (0 -> 100+slant+10).
  const xBot = isLeftOrigin
    ? p * (100 + slant + 10)
    : 100 - p * (100 + slant + 10);
  const xTop = isLeftOrigin ? xBot - slant : xBot + slant;

  // Build left & right polygons relative to the fold line (xTop, 0) -> (xBot, 100)
  // Always compute with left-side vs right-side of the line cleanly:
  const { leftClip, rightClip } = isLeftOrigin
    ? (() => {
        // Mirror x coordinates into [0..100] polygon builder, then mirror polygon X back (100 - x)
        const mxBot = 100 - xBot;
        const mxTop = 100 - xTop;
        const raw = buildFoldPolygons(mxTop, mxBot);
        const flipPoly = (poly: string) =>
          poly.replace(/(-?\d+(?:\.\d+)?)%\s+(-?\d+(?:\.\d+)?)%/g, (_, x, y) => {
            return `${(100 - parseFloat(x)).toFixed(2)}% ${y}%`;
          });
        return {
          // When peeling from left, the "kept" side is right of fold, "peeled" side is left of fold
          leftClip: flipPoly(raw.leftClip),
          rightClip: flipPoly(raw.rightClip),
        };
      })()
    : buildFoldPolygons(xTop, xBot);

  const foldAngleDeg =
    Math.atan2((xTop - xBot) * 0.75, 100) * (180 / Math.PI);

  return (
    <div className="relative w-full h-full select-none overflow-hidden bg-white">
      {/* Underlying page */}
      <GlossySheet
        src={underSrc}
        alt="Underlying comic page"
        gutterSide={gutterSide}
        overlays={underOverlays}
      />

      {/* Soft cast shadow on uncovered page along the diagonal fold */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          clipPath: rightClip,
          background: `linear-gradient(${
            isLeftOrigin ? 270 - foldAngleDeg : 90 - foldAngleDeg
          }deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.10) 14%, rgba(0,0,0,0) 34%)`,
        }}
      />

      {/* Outgoing page clipped to the unpeeled portion */}
      <div className="absolute inset-0 z-20" style={{ clipPath: leftClip }}>
        <GlossySheet
          src={topSrc}
          alt="Curling comic page"
          gutterSide={gutterSide}
          overlays={topOverlays}
        />
      </div>

      {/* Mathematically reflected curled corner flap floating above the page */}
      <div
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          filter: isLeftOrigin
            ? "drop-shadow(6px 4px 12px rgba(0, 0, 0, 0.36))"
            : "drop-shadow(-6px 4px 12px rgba(0, 0, 0, 0.36))",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            clipPath: rightClip,
            transformOrigin: `${xBot}% 100%`,
            transform: `rotate(${2 * foldAngleDeg}deg) scaleX(-1)`,
          }}
        >
          <div className="relative w-full h-full bg-[#f8f8fa]">
            <div className="opacity-[0.22] w-full h-full">
              <GlossySheet
                src={topSrc}
                alt=""
                gutterSide={gutterSide}
                overlays={topOverlays}
              />
            </div>
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(${
                  isLeftOrigin ? 270 - foldAngleDeg : 90 - foldAngleDeg
                }deg, rgba(212,212,216,0.92) 0%, rgba(255,255,255,0.96) 10%, rgba(244,244,245,0.85) 35%, rgba(255,255,255,0.8) 100%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Distraction-free comic book reader with Kindle-style corner-curl page turns
 * and glossy Champak coated magazine pages.
 */
export default function ComicPreviewModal({
  issue,
  isLocked = false,
  countdown = null,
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
  const [isNarrow, setIsNarrow] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  const viewMode: "spread" | "single" = isNarrow ? "single" : "spread";

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 639px)");
    const onChange = (e: MediaQueryListEvent) => setIsNarrow(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!issue || isLocked || stories.length === 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [issue, isLocked, stories.length]);

  const [activeCurl, setActiveCurl] = useState<ActiveCurl | null>(null);

  const rafRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    pointerId: number;
    moved: boolean;
    curl: ActiveCurl | null;
  }>({
    active: false,
    startX: 0,
    pointerId: -1,
    moved: false,
    curl: null,
  });

  const isCoverView = hasCover && selectedStoryIdx === -1;
  const activeStory =
    selectedStoryIdx >= 0 ? stories[selectedStoryIdx] : undefined;
  const activePages = activeStory?.pages ?? [];
  const hasLivePages = activePages.length > 0;
  const safePageIdx = Math.min(pageIdx, Math.max(0, activePages.length - 1));
  const spreadStart = Math.floor(safePageIdx / 2) * 2;
  const stepSize = viewMode === "spread" ? 2 : 1;

  const liveStoryIndices = useMemo(
    () =>
      stories
        .map((s, idx) => (s.status === "live" && s.pages.length > 0 ? idx : -1))
        .filter((idx) => idx !== -1),
    [stories]
  );

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelAnimation();
  }, [cancelAnimation]);

  const getSpreadSnapshot = useCallback(
    (sIdx: number, pIdx: number): SpreadSnapshot => {
      if (sIdx === -1 && issue?.coverImage) {
        return {
          single: issue.coverImage,
          right: issue.coverImage,
        };
      }
      const st = stories[sIdx];
      if (!st || st.pages.length === 0) return {};
      const clamped = Math.min(pIdx, st.pages.length - 1);
      const start = Math.floor(clamped / 2) * 2;
      return {
        left: st.pages[start],
        right: st.pages[start + 1],
        leftOverlays: st.pageOverlays?.[start],
        rightOverlays: st.pageOverlays?.[start + 1],
        single: st.pages[clamped],
        singleOverlays: st.pageOverlays?.[clamped],
      };
    },
    [issue, stories]
  );

  const nextLiveStoryAfterCurrent = liveStoryIndices.find(
    (idx) => idx > selectedStoryIdx
  );
  const prevLiveStoryBeforeCurrent = [...liveStoryIndices]
    .reverse()
    .find((idx) => idx < selectedStoryIdx);

  const resolvePrevTarget = useCallback((): {
    storyIdx: number;
    pageIdx: number;
  } | null => {
    if (isCoverView) return null;
    const current = viewMode === "spread" ? spreadStart : safePageIdx;
    if (current > 0) {
      return { storyIdx: selectedStoryIdx, pageIdx: Math.max(0, current - stepSize) };
    }
    if (prevLiveStoryBeforeCurrent !== undefined) {
      const prevPages = stories[prevLiveStoryBeforeCurrent]?.pages ?? [];
      const targetPage =
        viewMode === "spread"
          ? Math.max(0, Math.floor((prevPages.length - 1) / 2) * 2)
          : Math.max(0, prevPages.length - 1);
      return { storyIdx: prevLiveStoryBeforeCurrent, pageIdx: targetPage };
    }
    if (hasCover) {
      return { storyIdx: -1, pageIdx: 0 };
    }
    return null;
  }, [
    isCoverView,
    viewMode,
    spreadStart,
    safePageIdx,
    stepSize,
    selectedStoryIdx,
    prevLiveStoryBeforeCurrent,
    stories,
    hasCover,
  ]);

  const resolveNextTarget = useCallback((): {
    storyIdx: number;
    pageIdx: number;
  } | null => {
    if (isCoverView) {
      return liveStoryIndices.length > 0
        ? { storyIdx: liveStoryIndices[0], pageIdx: 0 }
        : null;
    }
    const current = viewMode === "spread" ? spreadStart : safePageIdx;
    const maxStart =
      viewMode === "spread"
        ? Math.max(0, Math.floor((activePages.length - 1) / 2) * 2)
        : activePages.length - 1;
    if (current < maxStart) {
      return {
        storyIdx: selectedStoryIdx,
        pageIdx: Math.min(maxStart, current + stepSize),
      };
    }
    if (nextLiveStoryAfterCurrent !== undefined) {
      return { storyIdx: nextLiveStoryAfterCurrent, pageIdx: 0 };
    }
    return null;
  }, [
    isCoverView,
    liveStoryIndices,
    viewMode,
    spreadStart,
    safePageIdx,
    activePages.length,
    stepSize,
    selectedStoryIdx,
    nextLiveStoryAfterCurrent,
  ]);

  const buildCurl = useCallback(
    (
      direction: 1 | -1,
      targetStoryIdx: number,
      targetPageIdx: number,
      initialProgress = 0
    ): ActiveCurl => {
      const mode: "spread" | "single" =
        viewMode === "single" ||
        selectedStoryIdx === -1 ||
        targetStoryIdx === -1
          ? "single"
          : "spread";

      return {
        mode,
        direction,
        progress: initialProgress,
        from: getSpreadSnapshot(selectedStoryIdx, safePageIdx),
        to: getSpreadSnapshot(targetStoryIdx, targetPageIdx),
        targetStoryIdx,
        targetPageIdx,
      };
    },
    [viewMode, selectedStoryIdx, safePageIdx, getSpreadSnapshot]
  );

  const animateCurlTo = useCallback(
    (curl: ActiveCurl, toProgress: 0 | 1, durationMs = 880) => {
      cancelAnimation();
      const startProgress = curl.progress;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = clamp(elapsed / durationMs, 0, 1);
        const eased = easeInOutCubic(t);
        const nextP = startProgress + (toProgress - startProgress) * eased;

        setActiveCurl({ ...curl, progress: nextP });

        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          setActiveCurl(null);
          if (toProgress === 1) {
            setSelectedStoryIdx(curl.targetStoryIdx);
            setPageIdx(curl.targetPageIdx);
          }
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [cancelAnimation]
  );

  const goPrev = useCallback(() => {
    if (activeCurl) return;
    const target = resolvePrevTarget();
    if (!target) return;
    const curl = buildCurl(-1, target.storyIdx, target.pageIdx, 0);
    animateCurlTo(curl, 1, 880);
  }, [activeCurl, resolvePrevTarget, buildCurl, animateCurlTo]);

  const goNext = useCallback(() => {
    if (activeCurl) return;
    const target = resolveNextTarget();
    if (!target) return;
    const curl = buildCurl(1, target.storyIdx, target.pageIdx, 0);
    animateCurlTo(curl, 1, 880);
  }, [activeCurl, resolveNextTarget, buildCurl, animateCurlTo]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeCurl) return;
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      pointerId: e.pointerId,
      moved: false,
      curl: null,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) < 8) return;
    drag.moved = true;

    const width = stageRef.current?.clientWidth || 640;
    const direction: 1 | -1 = dx < 0 ? 1 : -1;

    if (!drag.curl || drag.curl.direction !== direction) {
      const target = direction === 1 ? resolveNextTarget() : resolvePrevTarget();
      if (!target) {
        drag.curl = null;
        setActiveCurl(null);
        return;
      }
      drag.curl = buildCurl(direction, target.storyIdx, target.pageIdx, 0);
    }

    const p = clamp(Math.abs(dx) / (width * 0.55), 0.02, 0.96);
    drag.curl = { ...drag.curl, progress: p };
    setActiveCurl(drag.curl);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;

    if (drag.moved && drag.curl) {
      const shouldComplete = drag.curl.progress >= 0.16;
      animateCurlTo(drag.curl, shouldComplete ? 1 : 0, shouldComplete ? 560 : 380);
      drag.curl = null;
      return;
    }

    if (!drag.moved && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (isCoverView) {
        goNext();
      } else if (relX < 0.42) {
        goPrev();
      } else if (relX > 0.58) {
        goNext();
      } else if (viewMode === "single") {
        goNext();
      }
    }
  };

  useEffect(() => {
    if (!issue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (
        !isLocked &&
        e.key === "ArrowRight" &&
        (isCoverView || hasLivePages)
      ) {
        goNext();
      } else if (
        !isLocked &&
        e.key === "ArrowLeft" &&
        (isCoverView || hasLivePages)
      ) {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [issue, isLocked, isCoverView, hasLivePages, goNext, goPrev, onClose]);

  if (!issue) return null;

  const canGoPrev = resolvePrevTarget() !== null;
  const canGoNext = resolveNextTarget() !== null;
  const currentSnap = getSpreadSnapshot(selectedStoryIdx, safePageIdx);

  const renderSingleCurl = (curl: ActiveCurl) => {
    const isForward = curl.direction === 1;
    if (isForward) {
      return (
        <KindleSheetCurl
          topSrc={curl.from.single}
          topOverlays={curl.from.singleOverlays}
          underSrc={curl.to.single}
          underOverlays={curl.to.singleOverlays}
          progress={curl.progress}
          fromCorner="bottom-right"
          gutterSide="left"
        />
      );
    }

    // Backward curl: incoming page sweeps left-to-right across outgoing page
    return (
      <KindleSheetCurl
        topSrc={curl.to.single}
        topOverlays={curl.to.singleOverlays}
        underSrc={curl.from.single}
        underOverlays={curl.from.singleOverlays}
        progress={1 - curl.progress}
        fromCorner="bottom-left"
        gutterSide="left"
      />
    );
  };

  const renderSpreadCurl = (curl: ActiveCurl) => {
    const p = curl.progress;
    const isForward = curl.direction === 1;

    // Forward: Right half curls from bottom-right -> spine (0..0.52),
    // then Left half unfolds from spine -> left edge (0.48..1.0).
    // Backward: Left half curls from bottom-left -> spine (0..0.52),
    // then Right half unfolds from spine -> right edge (0.48..1.0).
    const p1 = clamp(p / 0.52, 0, 1);
    const p2 = clamp((p - 0.48) / 0.52, 0, 1);

    const leftProgress = isForward ? 1 - p2 : p1;
    const rightProgress = isForward ? p1 : 1 - p2;

    return (
      <div className="grid grid-cols-2 relative bg-white overflow-hidden select-none">
        {/* Center Saddle-Stitch Spine + Metallic Staples */}
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 sm:w-7 z-40 comic-spine-crease pointer-events-none flex flex-col items-center justify-around py-12"
          aria-hidden="true"
        >
          <span className="champak-staple" />
          <span className="champak-staple" />
        </div>

        {/* LEFT PAGE */}
        <div className="relative border-r border-zinc-200 overflow-hidden">
          {leftProgress <= 0 ? (
            <GlossySheet
              src={isForward ? curl.to.left : curl.from.left}
              alt="Left page"
              gutterSide="right"
              overlays={
                isForward ? curl.to.leftOverlays : curl.from.leftOverlays
              }
            />
          ) : leftProgress >= 1 ? (
            <GlossySheet
              src={isForward ? curl.from.left : curl.to.left}
              alt="Left page"
              gutterSide="right"
              overlays={
                isForward ? curl.from.leftOverlays : curl.to.leftOverlays
              }
            />
          ) : (
            <KindleSheetCurl
              topSrc={isForward ? curl.to.left : curl.from.left}
              topOverlays={
                isForward ? curl.to.leftOverlays : curl.from.leftOverlays
              }
              underSrc={isForward ? curl.from.left : curl.to.left}
              underOverlays={
                isForward ? curl.from.leftOverlays : curl.to.leftOverlays
              }
              progress={leftProgress}
              fromCorner="bottom-left"
              gutterSide="right"
            />
          )}
        </div>

        {/* RIGHT PAGE */}
        <div className="relative overflow-hidden">
          {rightProgress <= 0 ? (
            <GlossySheet
              src={isForward ? curl.from.right : curl.to.right}
              alt="Right page"
              gutterSide="left"
              overlays={
                isForward ? curl.from.rightOverlays : curl.to.rightOverlays
              }
            />
          ) : rightProgress >= 1 ? (
            <GlossySheet
              src={isForward ? curl.to.right : curl.from.right}
              alt="Right page"
              gutterSide="left"
              overlays={
                isForward ? curl.to.rightOverlays : curl.from.rightOverlays
              }
            />
          ) : (
            <KindleSheetCurl
              topSrc={isForward ? curl.from.right : curl.to.right}
              topOverlays={
                isForward ? curl.from.rightOverlays : curl.to.rightOverlays
              }
              underSrc={isForward ? curl.to.right : curl.from.right}
              underOverlays={
                isForward ? curl.to.rightOverlays : curl.from.rightOverlays
              }
              progress={rightProgress}
              fromCorner="bottom-right"
              gutterSide="left"
            />
          )}
        </div>
      </div>
    );
  };

  const handleNotifyJump = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById("subscribe");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  // Launch Teaser Modal while book is locked before its releaseDate
  if (isLocked) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="comic-locked-title"
      >
        <div
          className="w-full max-w-4xl max-h-[92vh] overflow-y-auto comic-panel bg-[#FBF5E6] p-4 sm:p-7 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b-[3px] border-[#141414]">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#FACC15] comic-mono text-[11px] font-bold uppercase inline-flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>RELEASES JANUARY 3, 2027</span>
                </span>
                <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#FFFDF7] comic-mono text-[11px] font-bold uppercase">
                  BOOK {issue.issueNumber} • {issue.pageCount}
                </span>
              </div>

              <h2
                id="comic-locked-title"
                className="comic-title text-2xl sm:text-4xl text-[#141414] leading-none"
              >
                {issue.title}
              </h2>
              <p className="comic-mono text-xs text-[#52525b] mt-1">
                Get ready for launch—full book opens for reading on January 3!
              </p>
            </div>

            <button
              onClick={onClose}
              className="comic-btn bg-[#FFFDF7] hover:bg-[#FEE2E2] p-2 text-[#141414] cursor-pointer"
              aria-label="Close launch preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-5 items-start">
            {/* Glossy Front Cover Preview */}
            {issue.coverImage && (
              <div className="md:col-span-5">
                <div className="comic-book-binding relative overflow-hidden max-w-[280px] mx-auto">
                  <GlossySheet
                    src={issue.coverImage}
                    alt={`${issue.title} front cover preview`}
                    gutterSide="left"
                  />
                  <div className="absolute top-3 left-3 z-30 px-2.5 py-1 bg-[#141414] text-[#FACC15] border-2 border-[#FACC15] comic-mono text-[10px] font-bold uppercase flex items-center gap-1 shadow-md">
                    <Lock className="w-3 h-3" />
                    <span>JAN 3 LAUNCH</span>
                  </div>
                </div>
              </div>
            )}

            {/* Launch Countdown & Story Lineup Teaser */}
            <div className={`${issue.coverImage ? "md:col-span-7" : "md:col-span-12"} space-y-4`}>
              <div className="comic-caption-box px-4 py-3">
                <p className="comic-typewriter text-xs sm:text-sm text-[#141414] leading-relaxed">
                  <strong>BE READY FOR LAUNCH:</strong> {issue.title} unlocks automatically on{" "}
                  <strong>January 3, 2027</strong>. Inside wait 3 complete stories across 12 glossy pages.
                </p>
              </div>

              {countdown && (
                <div className="border-[2.5px] border-[#141414] bg-[#141414] p-3.5 text-[#FFFDF7]">
                  <div className="flex items-center gap-1.5 comic-mono text-[10px] font-bold uppercase text-[#FACC15] mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>COUNTDOWN TO UNLOCK</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { label: "DAYS", val: countdown.days },
                      { label: "HRS", val: countdown.hours },
                      { label: "MINS", val: countdown.minutes },
                      { label: "SECS", val: countdown.seconds },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="bg-[#FFFDF7] text-[#141414] border-2 border-[#141414] py-2"
                      >
                        <span className="comic-title text-xl sm:text-2xl block leading-none">
                          {String(unit.val).padStart(2, "0")}
                        </span>
                        <span className="comic-mono text-[9px] font-bold text-[#52525b]">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {stories.length > 0 && (
                <div className="space-y-2">
                  <span className="comic-mono text-[11px] font-bold uppercase text-[#141414] block">
                    Sneak Peek — 3 Stories Inside:
                  </span>
                  {stories.map((story) => (
                    <div
                      key={story.id}
                      className="border-2 border-[#141414] bg-[#FFFDF7] px-3.5 py-2.5 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="comic-mono text-[10px] font-bold text-[#E11D48] block">
                          {story.storyNumber}
                        </span>
                        <h3 className="comic-title text-base text-[#141414]">
                          {story.title}
                        </h3>
                        <p className="text-xs text-[#3f3f46] leading-snug mt-0.5">
                          {story.summary}
                        </p>
                      </div>
                      <Lock className="w-4 h-4 text-[#52525b] shrink-0 mt-1" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-[3px] border-[#141414]">
            <button
              type="button"
              onClick={handleNotifyJump}
              className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E11D48] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Notify Me on Launch Day</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="comic-btn px-4 py-2 bg-[#141414] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Full-screen distraction-free book reading mode for live comic books
  if (stories.length > 0) {
    const isSingleStage = isCoverView || viewMode === "single";

    return (
      <div
        className="fixed inset-0 z-50 comic-reading-desk flex items-center justify-center overflow-hidden p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={issue.title}
      >
        {/* Minimal Back Button (only control on screen) */}
        <button
          type="button"
          onClick={() => {
            cancelAnimation();
            setActiveCurl(null);
            onClose();
          }}
          className="fixed top-3.5 left-3.5 sm:top-5 sm:left-5 z-50 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/60 hover:bg-black/85 text-white/95 border border-white/20 backdrop-blur-md comic-mono text-xs font-bold transition cursor-pointer shadow-lg"
          aria-label="Back to Comics"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        {/* Centered Comic Book Only */}
        <div
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          className={`comic-book-stage w-full touch-pan-y select-none cursor-grab active:cursor-grabbing ${
            isSingleStage
              ? "max-w-[min(92vw,calc(88vh*0.75))]"
              : "max-w-[min(95vw,calc(88vh*1.5))]"
          }`}
        >
          <div className="comic-book-binding relative overflow-hidden">
            {activeCurl ? (
              activeCurl.mode === "spread" ? (
                renderSpreadCurl(activeCurl)
              ) : (
                renderSingleCurl(activeCurl)
              )
            ) : isCoverView && issue.coverImage ? (
              <div className="relative group">
                <GlossySheet
                  src={issue.coverImage}
                  alt={`${issue.title} front cover`}
                  gutterSide="left"
                />
                <div className="comic-corner-next z-20" aria-hidden="true" />
              </div>
            ) : viewMode === "spread" ? (
              <div className="grid grid-cols-2 relative bg-white">
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 sm:w-7 z-30 comic-spine-crease pointer-events-none flex flex-col items-center justify-around py-12"
                  aria-hidden="true"
                >
                  <span className="champak-staple" />
                  <span className="champak-staple" />
                </div>

                <div className="relative group border-r border-zinc-200">
                  <GlossySheet
                    src={currentSnap.left}
                    alt={`${activeStory?.title || issue.title} left page`}
                    gutterSide="right"
                    overlays={currentSnap.leftOverlays}
                  />
                  {canGoPrev && (
                    <div className="comic-corner-prev z-20" aria-hidden="true" />
                  )}
                </div>

                <div className="relative group">
                  <GlossySheet
                    src={currentSnap.right}
                    alt={`${activeStory?.title || issue.title} right page`}
                    gutterSide="left"
                    overlays={currentSnap.rightOverlays}
                  />
                  {canGoNext && (
                    <div className="comic-corner-next z-20" aria-hidden="true" />
                  )}
                </div>
              </div>
            ) : (
              <div className="relative group">
                <GlossySheet
                  src={currentSnap.single}
                  alt={`${activeStory?.title || issue.title} page`}
                  gutterSide="left"
                  overlays={currentSnap.singleOverlays}
                />
                {canGoPrev && (
                  <div className="comic-corner-prev z-20" aria-hidden="true" />
                )}
                {canGoNext && (
                  <div className="comic-corner-next z-20" aria-hidden="true" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="comic-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto comic-panel bg-[#FBF5E6] p-4 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b-[3px] border-[#141414]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="px-2.5 py-0.5 border-2 border-[#141414] comic-mono text-[11px] font-bold uppercase"
                style={{ backgroundColor: issue.coverColors.accent }}
              >
                ISSUE {issue.issueNumber}
              </span>
              <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#FFFDF7] comic-mono text-[11px] font-bold uppercase">
                {issue.series}
              </span>
              <span className="px-2.5 py-0.5 border-2 border-[#141414] bg-[#E0F2FE] comic-mono text-[11px] font-bold uppercase">
                {issue.statusLabel}
              </span>
            </div>

            <h2
              id="comic-modal-title"
              className="comic-title text-2xl sm:text-4xl text-[#141414] leading-none"
            >
              {issue.title}
            </h2>
            <p className="comic-mono text-xs text-[#52525b] mt-1">
              {issue.subtitle} • {issue.format}
            </p>
          </div>

          <button
            onClick={onClose}
            className="comic-btn bg-[#FFFDF7] hover:bg-[#FEE2E2] p-2 text-[#141414] cursor-pointer"
            aria-label="Close issue preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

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

        <div className="flex items-center justify-end pt-4 border-t-[3px] border-[#141414]">
          <button
            onClick={onClose}
            className="comic-btn px-4 py-2 bg-[#141414] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
          >
            Back to Rack
          </button>
        </div>
      </div>
    </div>
  );
}
