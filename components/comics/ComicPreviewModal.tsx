"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  ArrowLeft,
  BookOpen,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ComicIssue, ComicOverlayItem, ComicStory } from "@/data/comics";
import { labAudio } from "@/components/LabAudio";

interface ComicPreviewModalProps {
  issue: ComicIssue | null;
  initialStoryIdx?: number;
  initialPage?: number;
  onClose: () => void;
}

interface SpreadSnapshot {
  left?: string;
  right?: string;
  leftLabel?: string;
  rightLabel?: string;
  leftOverlays?: ComicOverlayItem[];
  rightOverlays?: ComicOverlayItem[];
  single?: string;
  singleLabel?: string;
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

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function GlossySheet({
  src,
  alt,
  label,
  gutterSide,
  overlays,
}: {
  src?: string;
  alt: string;
  label?: string;
  gutterSide: "left" | "right";
  overlays?: ComicOverlayItem[];
}) {
  if (!src) {
    return (
      <div className="w-full h-full min-h-[240px] sm:min-h-[380px] bg-[#fafafa] flex flex-col items-center justify-center p-4 text-center">
        <span className="comic-mono text-[11px] font-bold uppercase text-[#71717a]">
          {label || "End of Story"}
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
      {label && (
        <div className="pt-1 px-0.5 flex items-center justify-between comic-mono text-[9px] sm:text-[10px] font-bold text-zinc-500">
          <span className="truncate">{label}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Curved glossy paper ridge & cast shadow that travels smoothly across
 * the page during a Kindle-style paper curl.
 */
function PaperCurlCylinder({
  foldPercent,
  progress,
  direction,
  ghostSrc,
}: {
  foldPercent: number;
  progress: number;
  direction: 1 | -1;
  ghostSrc?: string;
}) {
  const arch = Math.sin(clamp(progress, 0, 1) * Math.PI);
  const flapWidthPct = arch * 18;
  if (flapWidthPct < 0.4) return null;

  const tiltDeg = direction === 1 ? -5.5 * arch : 5.5 * arch;
  const leftPos =
    direction === 1
      ? clamp(foldPercent - flapWidthPct * 0.85, -5, 100)
      : clamp(foldPercent - flapWidthPct * 0.15, -5, 100);

  return (
    <div
      className="pointer-events-none absolute -top-3 -bottom-3 z-40"
      style={{
        left: `${leftPos}%`,
        width: `${flapWidthPct}%`,
        transform: `rotate(${tiltDeg}deg)`,
        transformOrigin: "center center",
      }}
      aria-hidden="true"
    >
      {/* Cast drop shadow onto the page beneath the curl */}
      <div
        className="absolute inset-y-2 rounded-sm"
        style={{
          left: direction === 1 ? "25%" : "-28%",
          right: direction === 1 ? "-28%" : "25%",
          background:
            direction === 1
              ? "linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0) 100%)"
              : "linear-gradient(270deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0) 100%)",
          filter: "blur(5px)",
        }}
      />

      {/* Curved glossy white Champak paper back-flap */}
      <div
        className="relative w-full h-full overflow-hidden border-x border-black/15"
        style={{
          background:
            direction === 1
              ? "linear-gradient(90deg, #d4d4d8 0%, #f4f4f5 18%, #ffffff 48%, #f4f4f5 78%, #d4d4d8 100%)"
              : "linear-gradient(270deg, #d4d4d8 0%, #f4f4f5 18%, #ffffff 48%, #f4f4f5 78%, #d4d4d8 100%)",
          boxShadow:
            direction === 1
              ? "-4px 0 12px rgba(0,0,0,0.18), 6px 0 18px rgba(0,0,0,0.22)"
              : "4px 0 12px rgba(0,0,0,0.18), -6px 0 18px rgba(0,0,0,0.22)",
        }}
      >
        {/* Subtle ink show-through on thin coated paper */}
        {ghostSrc && (
          <div className="absolute inset-0 opacity-[0.14] scale-x-[-1] overflow-hidden">
            <Image
              src={ghostSrc}
              alt=""
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
        )}
        {/* Bright cylindrical magazine highlight ridge */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent 15%, rgba(255,255,255,0.75) 48%, rgba(255,255,255,0.15) 68%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Champak-inspired glossy magazine-paper comic book reader with
 * saddle-stitched center staples, coated specular sheen, paper rustle SFX,
 * and a real Kindle-style interactive drag & curl page turn.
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
    if (!issue || stories.length === 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [issue, stories.length]);
  const [paperSound, setPaperSound] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      return localStorage.getItem("haris_lab_comic_paper_sound") !== "muted";
    } catch {
      return true;
    }
  });

  const togglePaperSound = () => {
    setPaperSound((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(
          "haris_lab_comic_paper_sound",
          next ? "on" : "muted"
        );
      } catch {
        // Ignore storage errors
      }
      if (next) {
        labAudio.playPaperFlip();
      }
      return next;
    });
  };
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
          singleLabel: `FRONT COVER • ${issue.title}`,
          right: issue.coverImage,
          rightLabel: `FRONT COVER • ${issue.title}`,
        };
      }
      const st = stories[sIdx];
      if (!st || st.pages.length === 0) return {};
      const clamped = Math.min(pIdx, st.pages.length - 1);
      const start = Math.floor(clamped / 2) * 2;
      return {
        left: st.pages[start],
        right: st.pages[start + 1],
        leftLabel:
          st.pageCaptions?.[start]?.label ??
          `${st.storyNumber} • PAGE 0${start + 1}`,
        rightLabel: st.pages[start + 1]
          ? st.pageCaptions?.[start + 1]?.label ??
            `${st.storyNumber} • PAGE 0${start + 2}`
          : undefined,
        leftOverlays: st.pageOverlays?.[start],
        rightOverlays: st.pageOverlays?.[start + 1],
        single: st.pages[clamped],
        singleLabel:
          st.pageCaptions?.[clamped]?.label ??
          `${st.storyNumber} • PAGE 0${clamped + 1}`,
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
    (curl: ActiveCurl, toProgress: 0 | 1, durationMs = 460) => {
      cancelAnimation();
      const startProgress = curl.progress;
      const startTime = performance.now();

      if (toProgress === 1 && paperSound) {
        labAudio.playPaperFlip();
      }

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = clamp(elapsed / durationMs, 0, 1);
        const eased = easeOutCubic(t);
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
    [cancelAnimation, paperSound]
  );

  const goPrev = useCallback(() => {
    if (activeCurl) return;
    const target = resolvePrevTarget();
    if (!target) return;
    const curl = buildCurl(-1, target.storyIdx, target.pageIdx, 0);
    animateCurlTo(curl, 1, 460);
  }, [activeCurl, resolvePrevTarget, buildCurl, animateCurlTo]);

  const goNext = useCallback(() => {
    if (activeCurl) return;
    const target = resolveNextTarget();
    if (!target) return;
    const curl = buildCurl(1, target.storyIdx, target.pageIdx, 0);
    animateCurlTo(curl, 1, 460);
  }, [activeCurl, resolveNextTarget, buildCurl, animateCurlTo]);

  // Real-time Kindle-style pointer drag-to-curl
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

    const p = clamp(Math.abs(dx) / (width * 0.55), 0.01, 0.96);
    drag.curl = { ...drag.curl, progress: p };
    setActiveCurl(drag.curl);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;

    if (drag.moved && drag.curl) {
      const shouldComplete = drag.curl.progress >= 0.16;
      animateCurlTo(drag.curl, shouldComplete ? 1 : 0, shouldComplete ? 340 : 220);
      drag.curl = null;
      return;
    }

    // Simple click / tap (left half = prev, right half = next)
    if (!drag.moved && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (isCoverView) {
        goNext();
      } else if (relX < 0.42) {
        goPrev();
      } else if (relX > 0.58) {
        goNext();
      } else {
        // Center tap advances forward in single-page mode
        if (viewMode === "single") goNext();
      }
    }
  };

  useEffect(() => {
    if (!issue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && (isCoverView || hasLivePages)) {
        goNext();
      } else if (e.key === "ArrowLeft" && (isCoverView || hasLivePages)) {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [issue, isCoverView, hasLivePages, viewMode, goNext, goPrev, onClose]);

  if (!issue) return null;

  const canGoPrev = resolvePrevTarget() !== null;
  const canGoNext = resolveNextTarget() !== null;
  const currentSnap = getSpreadSnapshot(selectedStoryIdx, safePageIdx);

  const renderSingleCurl = (curl: ActiveCurl) => {
    const p = curl.progress;
    const isForward = curl.direction === 1;
    const bottomSweep = clamp(p * 116, 0, 100);
    const topSweep = clamp(Math.max(0, p - 0.13) * 116, 0, 100);

    const topEdge = isForward ? 100 - topSweep : bottomSweep;
    const botEdge = isForward ? 100 - bottomSweep : topSweep;
    const foldCenter = (topEdge + botEdge) / 2;

    const topSrc = isForward ? curl.from.single : curl.to.single;
    const topOverlays = isForward
      ? curl.from.singleOverlays
      : curl.to.singleOverlays;
    const underSrc = isForward ? curl.to.single : curl.from.single;
    const underOverlays = isForward
      ? curl.to.singleOverlays
      : curl.from.singleOverlays;

    return (
      <div className="relative select-none overflow-hidden">
        <GlossySheet
          src={underSrc}
          alt="Underlying comic page"
          gutterSide="left"
          overlays={underOverlays}
        />

        <div
          className="pointer-events-none absolute inset-y-0 z-10"
          style={{
            left: `${clamp(foldCenter - 2, 0, 100)}%`,
            width: "16%",
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.08) 55%, rgba(0,0,0,0) 100%)",
          }}
        />

        <div
          className="absolute inset-0 z-20"
          style={{
            clipPath: `polygon(0% 0%, ${topEdge}% 0%, ${botEdge}% 100%, 0% 100%)`,
          }}
        >
          <GlossySheet
            src={topSrc}
            alt="Curling comic page"
            gutterSide="left"
            overlays={topOverlays}
          />
          <div
            className="pointer-events-none absolute inset-y-0"
            style={{
              left: `${clamp(foldCenter - 9, 0, 100)}%`,
              width: "10%",
              background:
                "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.07) 55%, rgba(255,255,255,0.45) 100%)",
            }}
          />
        </div>

        <PaperCurlCylinder
          foldPercent={foldCenter}
          progress={p}
          direction={curl.direction}
          ghostSrc={topSrc}
        />
      </div>
    );
  };

  const renderSpreadCurl = (curl: ActiveCurl) => {
    const p = curl.progress;
    const isForward = curl.direction === 1;
    const foldPercent = isForward ? (1 - p) * 100 : p * 100;

    const rightPhase = isForward
      ? clamp(p / 0.55, 0, 1)
      : clamp((p - 0.45) / 0.55, 0, 1);
    const leftPhase = isForward
      ? clamp((p - 0.45) / 0.55, 0, 1)
      : clamp(p / 0.55, 0, 1);

    const rBot = isForward
      ? clamp(100 - rightPhase * 112, 0, 100)
      : clamp(rightPhase * 112, 0, 100);
    const rTop = isForward
      ? clamp(100 - Math.max(0, rightPhase - 0.12) * 112, 0, 100)
      : clamp(Math.max(0, rightPhase - 0.12) * 112, 0, 100);

    const lBot = isForward
      ? clamp(100 - leftPhase * 112, 0, 100)
      : clamp(leftPhase * 112, 0, 100);
    const lTop = isForward
      ? clamp(100 - Math.max(0, leftPhase - 0.12) * 112, 0, 100)
      : clamp(Math.max(0, leftPhase - 0.12) * 112, 0, 100);

    const underLeftSrc = isForward ? curl.from.left : curl.to.left;
    const underLeftOverlays = isForward
      ? curl.from.leftOverlays
      : curl.to.leftOverlays;
    const topLeftSrc = isForward ? curl.to.left : curl.from.left;
    const topLeftOverlays = isForward
      ? curl.to.leftOverlays
      : curl.from.leftOverlays;

    const underRightSrc = isForward ? curl.to.right : curl.from.right;
    const underRightOverlays = isForward
      ? curl.to.rightOverlays
      : curl.from.rightOverlays;
    const topRightSrc = isForward ? curl.from.right : curl.to.right;
    const topRightOverlays = isForward
      ? curl.from.rightOverlays
      : curl.to.rightOverlays;

    return (
      <div className="grid grid-cols-2 relative bg-white overflow-hidden select-none">
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 sm:w-7 z-30 comic-spine-crease pointer-events-none flex flex-col items-center justify-around py-12"
          aria-hidden="true"
        >
          <span className="champak-staple" />
          <span className="champak-staple" />
        </div>

        <div className="relative border-r border-zinc-200 overflow-hidden">
          <GlossySheet
            src={underLeftSrc}
            alt="Left page base"
            gutterSide="right"
            overlays={underLeftOverlays}
          />
          <div
            className="absolute inset-0 z-10"
            style={{
              clipPath: `polygon(${lTop}% 0%, 100% 0%, 100% 100%, ${lBot}% 100%)`,
            }}
          >
            <GlossySheet
              src={topLeftSrc}
              alt="Left page overlay"
              gutterSide="right"
              overlays={topLeftOverlays}
            />
          </div>
        </div>

        <div className="relative overflow-hidden">
          <GlossySheet
            src={underRightSrc}
            alt="Right page base"
            gutterSide="left"
            overlays={underRightOverlays}
          />
          <div
            className="absolute inset-0 z-10"
            style={{
              clipPath: `polygon(0% 0%, ${rTop}% 0%, ${rBot}% 100%, 0% 100%)`,
            }}
          >
            <GlossySheet
              src={topRightSrc}
              alt="Right page overlay"
              gutterSide="left"
              overlays={topRightOverlays}
            />
          </div>
        </div>

        <PaperCurlCylinder
          foldPercent={foldPercent}
          progress={p}
          direction={curl.direction}
          ghostSrc={isForward ? curl.from.right : curl.from.left}
        />
      </div>
    );
  };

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
        {/* Minimal Back Button (only primary navigation on screen) */}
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

        {/* Quiet Paper-Flip Sound Mute Toggle */}
        <button
          type="button"
          onClick={togglePaperSound}
          aria-pressed={paperSound}
          className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-50 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white/90 border border-white/20 backdrop-blur-md transition cursor-pointer shadow-lg"
          title={paperSound ? "Mute page flip sound" : "Unmute page flip sound"}
          aria-label={paperSound ? "Mute page flip sound" : "Unmute page flip sound"}
        >
          {paperSound ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4 text-white/50" />
          )}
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
                renderSpreadCurl({
                  ...activeCurl,
                  from: {
                    ...activeCurl.from,
                    leftLabel: undefined,
                    rightLabel: undefined,
                    singleLabel: undefined,
                  },
                  to: {
                    ...activeCurl.to,
                    leftLabel: undefined,
                    rightLabel: undefined,
                    singleLabel: undefined,
                  },
                })
              ) : (
                renderSingleCurl({
                  ...activeCurl,
                  from: { ...activeCurl.from, singleLabel: undefined },
                  to: { ...activeCurl.to, singleLabel: undefined },
                })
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
      onClick={() => {
        labAudio.playBlip(420);
        onClose();
      }}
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
            onClick={() => {
              labAudio.playBlip(420);
              onClose();
            }}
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
            onClick={() => {
              labAudio.playBlip(520);
              onClose();
            }}
            className="comic-btn px-4 py-2 bg-[#141414] text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
          >
            Back to Rack
          </button>
        </div>
      </div>
    </div>
  );
}
