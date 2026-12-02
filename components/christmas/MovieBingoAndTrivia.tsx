"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Award,
  Check,
  Dices,
  Download,
  Eye,
  Film,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  FAMILY_TRIVIA_QUESTIONS,
  getBingoBoardSquares,
  MOVIE_PAIRINGS,
  TriviaQuestion,
} from "@/data/christmas/games";
import { labAudio } from "@/components/LabAudio";

const WIN_LINES: number[][] = [
  // Rows
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],
  // Cols
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],
  // Diagonals
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20],
];

const BINGO_LETTERS = ["B", "I", "N", "G", "O"];

export default function MovieBingoAndTrivia() {
  // --- Movie Night & Bingo State ---
  const [selectedMovieIdx, setSelectedMovieIdx] = useState<number>(0);
  const [boardNum, setBoardNum] = useState<number>(0);
  const [shuffleOffset, setShuffleOffset] = useState<number>(0);
  const [markedSquares, setMarkedSquares] = useState<number[]>([12]); // Free space centre marked
  const [celebratedBingo, setCelebratedBingo] = useState<boolean>(false);

  const squares = useMemo(
    () => getBingoBoardSquares(boardNum, shuffleOffset),
    [boardNum, shuffleOffset]
  );

  const winningLines = useMemo(() => {
    return WIN_LINES.filter((line) =>
      line.every((idx) => markedSquares.includes(idx))
    );
  }, [markedSquares]);

  const winningSquareSet = useMemo(() => {
    const s = new Set<number>();
    for (const line of winningLines) {
      for (const idx of line) s.add(idx);
    }
    return s;
  }, [winningLines]);

  const handleToggleSquare = (idx: number) => {
    if (idx === 12) return; // FREE centre stays marked
    const exists = markedSquares.includes(idx);
    const next = exists
      ? markedSquares.filter((i) => i !== idx)
      : [...markedSquares, idx];
    setMarkedSquares(next);

    const hasBingoNow = WIN_LINES.some((line) =>
      line.every((cell) => next.includes(cell))
    );

    if (hasBingoNow && !celebratedBingo) {
      setCelebratedBingo(true);
      labAudio.playChime();
      try {
        confetti({
          particleCount: 55,
          spread: 75,
          origin: { y: 0.6 },
          colors: ["#8B2635", "#234331", "#E2C275", "#F5EEDC"],
          disableForReducedMotion: true,
        });
      } catch {
        // ignore confetti error
      }
    } else if (!hasBingoNow && celebratedBingo) {
      setCelebratedBingo(false);
    } else {
      labAudio.playBlip(exists ? 460 : 640);
    }
  };

  const resetBoardMarks = () => {
    setMarkedSquares([12]);
    setCelebratedBingo(false);
    labAudio.playBlip(520);
  };

  const switchBoard = (idx: number) => {
    setBoardNum(idx);
    setMarkedSquares([12]);
    setCelebratedBingo(false);
    labAudio.playBlip(580);
  };

  const shuffleNewBoard = () => {
    setShuffleOffset((s) => s + 1);
    setMarkedSquares([12]);
    setCelebratedBingo(false);
    labAudio.playBlip(680);
  };

  const pickRandomMovie = () => {
    const next = (selectedMovieIdx + 1 + Math.floor(Math.random() * (MOVIE_PAIRINGS.length - 1))) % MOVIE_PAIRINGS.length;
    setSelectedMovieIdx(next);
    labAudio.playChime();
  };

  // --- Family Trivia State ---
  const [triviaCategory, setTriviaCategory] = useState<string>("All");
  const [triviaMode, setTriviaMode] = useState<"quiz" | "host">("quiz");
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [answersMap, setAnswersMap] = useState<Record<string, number>>({});
  const [revealedHostIds, setRevealedHostIds] = useState<string[]>([]);

  const filteredQuestions = useMemo(() => {
    if (triviaCategory === "All") return FAMILY_TRIVIA_QUESTIONS;
    return FAMILY_TRIVIA_QUESTIONS.filter((q) => q.category === triviaCategory);
  }, [triviaCategory]);

  const currentQuestion: TriviaQuestion =
    filteredQuestions[questionIndex % filteredQuestions.length] ||
    FAMILY_TRIVIA_QUESTIONS[0];

  const answeredCount = Object.keys(answersMap).length;
  const correctCount = Object.entries(answersMap).filter(([id, picked]) => {
    const q = FAMILY_TRIVIA_QUESTIONS.find((item) => item.id === id);
    return q && q.correctIndex === picked;
  }).length;

  const handleAnswerOption = (q: TriviaQuestion, optIdx: number) => {
    if (answersMap[q.id] !== undefined) return;
    setAnswersMap((prev) => ({ ...prev, [q.id]: optIdx }));
    if (optIdx === q.correctIndex) {
      labAudio.playChime();
    } else {
      labAudio.playBlip(340);
    }
  };

  const toggleHostReveal = (id: string) => {
    setRevealedHostIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const activeMovie = MOVIE_PAIRINGS[selectedMovieIdx];

  return (
    <div className="space-y-12">
      {/* ================================================= */}
      {/* SECTION 1: MOVIE NIGHT IDEAS & INTERACTIVE BINGO  */}
      {/* ================================================= */}
      <section
        id="movie-bingo"
        className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 p-6 sm:p-9 shadow-sm scroll-mt-24"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#234331]/12">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
              <Film className="w-3.5 h-3.5" />
              <span>Living Room Tradition · Movie Night</span>
            </p>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
              Christmas Movie Night &amp; Bingo
            </h2>
            <p className="xmas-font-body text-sm text-[#52594f] mt-1.5 max-w-2xl">
              Pick a holiday film with a matching snack from <em>The Christmas Table</em>, choose Player Board 1–4 on your phones (or print all 4 boards), and tap classic tropes as they happen on screen.
            </p>
          </div>

          <a
            href="/christmas/Christmas_Movie_Bingo_And_Trivia.pdf"
            download="Christmas_Movie_Bingo_And_Trivia.pdf"
            className="no-print shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] text-xs font-medium transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Printable Bingo &amp; Trivia (PDF)</span>
          </a>
        </div>

        {/* Movie Pairing Picker */}
        <div className="mt-6 rounded-2xl bg-[#234331] text-[#F5EEDC] p-5 sm:p-6 border border-[#B08938]/45">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#E2C275]">
                <span>Tonight&apos;s Feature</span>
                <span>•</span>
                <span>{activeMovie.mood}</span>
              </div>
              <h3 className="xmas-font-serif text-2xl sm:text-3xl font-medium">
                {activeMovie.title} ({activeMovie.year})
              </h3>
              <p className="text-xs sm:text-sm text-[#F5EEDC]/80 max-w-2xl">
                {activeMovie.pitch}
              </p>
              <p className="text-xs text-[#E2C275] pt-1">
                <strong>Snack Pairing:</strong>{" "}
                <Link
                  href={`/christmas-corner/recipes/${activeMovie.recipeSlug}`}
                  className="underline hover:text-[#F5EEDC]"
                >
                  {activeMovie.snackPair} →
                </Link>
              </p>
            </div>

            <div className="no-print flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={pickRandomMovie}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#8B2635] hover:bg-[#A02E3F] text-[#F5EEDC] text-xs font-medium border border-[#E2C275]/40 transition cursor-pointer"
              >
                <Dices className="w-4 h-4" />
                <span>Spin Another Movie</span>
              </button>
            </div>
          </div>

          {/* Quick Movie Chips */}
          <div className="no-print flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[#F5EEDC]/15">
            {MOVIE_PAIRINGS.map((m, i) => (
              <button
                key={m.title}
                type="button"
                onClick={() => setSelectedMovieIdx(i)}
                className={`px-3 py-1 rounded-full text-[11px] transition cursor-pointer ${
                  i === selectedMovieIdx
                    ? "bg-[#E2C275] text-[#234331] font-semibold"
                    : "bg-[#183022] text-[#F5EEDC]/80 hover:text-[#E2C275]"
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>
        </div>

        {/* Bingo Controls */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#234331] mr-1">
              Player Card:
            </span>
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => switchBoard(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                  boardNum === idx
                    ? "bg-[#8B2635] text-[#F5EEDC]"
                    : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                }`}
              >
                Board #{idx + 1}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={shuffleNewBoard}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#234331] border border-[#234331]/20 text-xs font-medium transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Shuffle Squares</span>
            </button>
            <button
              type="button"
              onClick={resetBoardMarks}
              className="px-3.5 py-1.5 rounded-full bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#8B2635] border border-[#8B2635]/25 text-xs font-medium transition cursor-pointer"
            >
              Clear Marks
            </button>
          </div>
        </div>

        {/* BINGO Banner */}
        {winningLines.length > 0 && (
          <div className="mt-5 rounded-2xl bg-[#8B2635] text-[#F5EEDC] px-5 py-3.5 flex items-center justify-between gap-3 border border-[#E2C275]">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-[#E2C275]" />
              <span className="xmas-font-serif text-xl sm:text-2xl font-medium">
                BINGO! You completed {winningLines.length} festive {winningLines.length === 1 ? "line" : "lines"}!
              </span>
            </div>
            <span className="text-xs text-[#E2C275] uppercase tracking-widest hidden sm:inline">
              Board #{boardNum + 1}
            </span>
          </div>
        )}

        {/* 5x5 BINGO GRID */}
        <div className="mt-5 overflow-x-auto">
          <div className="min-w-[540px] max-w-4xl mx-auto">
            {/* B-I-N-G-O Header Row */}
            <div className="grid grid-cols-5 gap-2 mb-2">
              {BINGO_LETTERS.map((letter) => (
                <div
                  key={letter}
                  className="py-2 rounded-xl bg-[#234331] text-[#E2C275] xmas-font-serif text-2xl font-semibold text-center border border-[#B08938]/50"
                >
                  {letter}
                </div>
              ))}
            </div>

            {/* 25 Squares */}
            <div className="grid grid-cols-5 gap-2">
              {squares.map((label, idx) => {
                const isFree = idx === 12;
                const isMarked = markedSquares.includes(idx);
                const isWinCell = winningSquareSet.has(idx);

                return (
                  <button
                    key={`${boardNum}-${shuffleOffset}-${idx}`}
                    type="button"
                    onClick={() => handleToggleSquare(idx)}
                    className={`relative rounded-xl p-2.5 min-h-[88px] sm:min-h-[98px] border text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isWinCell
                        ? "bg-[#8B2635] text-[#F5EEDC] border-[#E2C275] shadow-md scale-[1.01]"
                        : isFree
                        ? "bg-[#B08938]/20 text-[#234331] border-[#B08938]"
                        : isMarked
                        ? "bg-[#234331] text-[#F5EEDC] border-[#234331]"
                        : "bg-[#F5EEDC] hover:bg-[#EDE2C8] text-[#1f241f] border-[#234331]/18"
                    }`}
                  >
                    {isMarked && !isFree && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#E2C275] text-[#234331] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    {isFree && (
                      <Sparkles className="w-4 h-4 text-[#8B2635] mb-1" />
                    )}
                    <span className="text-[11px] sm:text-xs font-medium leading-snug">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* SECTION 2: FAMILY CHRISTMAS TRIVIA & TABLE PROMPTS */}
      {/* ================================================= */}
      <section
        id="family-trivia"
        className="rounded-3xl bg-[#FBF7EE] border border-[#234331]/15 p-6 sm:p-9 shadow-sm scroll-mt-24"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#234331]/12">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#8B2635] font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>24 Questions · Around the Table</span>
            </p>
            <h2 className="xmas-font-serif text-3xl sm:text-4xl text-[#234331] font-medium mt-1">
              Family Christmas Trivia
            </h2>
            <p className="xmas-font-body text-sm text-[#52594f] mt-1.5 max-w-2xl">
              Play solo or pass the screen around after dinner—covering world Christmas food traditions, kitchen secrets, holiday films, and festive riddles.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTriviaMode("quiz")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                triviaMode === "quiz"
                  ? "bg-[#234331] text-[#F5EEDC]"
                  : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20"
              }`}
            >
              Interactive Quiz Mode
            </button>
            <button
              type="button"
              onClick={() => setTriviaMode("host")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                triviaMode === "host"
                  ? "bg-[#8B2635] text-[#F5EEDC]"
                  : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20"
              }`}
            >
              Host Table Deck (All Cards)
            </button>
          </div>
        </div>

        {/* Category Filter & Score Strip */}
        <div className="no-print mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["All", "World Traditions", "Food & Kitchen", "Movies & Carols", "Riddles & Fun"].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setTriviaCategory(cat);
                    setQuestionIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    triviaCategory === cat
                      ? "bg-[#8B2635] text-[#F5EEDC]"
                      : "bg-[#F5EEDC] text-[#234331] border border-[#234331]/20 hover:border-[#8B2635]"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="inline-flex items-center gap-3 text-xs font-medium text-[#234331]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#234331]/10">
              <Award className="w-3.5 h-3.5 text-[#8B2635]" />
              Score: {correctCount} / {answeredCount} answered
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswersMap({})}
                className="text-[#8B2635] hover:underline cursor-pointer"
              >
                Reset Score
              </button>
            )}
          </div>
        </div>

        {/* QUIZ MODE */}
        {triviaMode === "quiz" ? (
          <div className="mt-6 rounded-2xl bg-[#F5EEDC] border border-[#B08938]/45 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 text-xs text-[#8B2635] font-semibold uppercase tracking-widest">
              <span>{currentQuestion.category}</span>
              <span>
                Question {(questionIndex % filteredQuestions.length) + 1} of{" "}
                {filteredQuestions.length}
              </span>
            </div>

            <h3 className="xmas-font-serif text-2xl sm:text-3xl text-[#234331] font-medium mt-3 leading-snug">
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              {currentQuestion.options.map((opt, idx) => {
                const picked = answersMap[currentQuestion.id];
                const isAnswered = picked !== undefined;
                const isCorrect = idx === currentQuestion.correctIndex;
                const isPicked = picked === idx;

                let btnClass =
                  "bg-[#FBF7EE] hover:bg-white text-[#234331] border-[#234331]/20";
                if (isAnswered) {
                  if (isCorrect) {
                    btnClass = "bg-[#234331] text-[#F5EEDC] border-[#234331]";
                  } else if (isPicked) {
                    btnClass = "bg-[#8B2635] text-[#F5EEDC] border-[#8B2635]";
                  } else {
                    btnClass = "bg-[#FBF7EE]/60 text-[#52594f] border-[#234331]/10";
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleAnswerOption(currentQuestion, idx)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition flex items-center justify-between gap-2 ${
                      !isAnswered ? "cursor-pointer" : "cursor-default"
                    } ${btnClass}`}
                  >
                    <span>
                      <strong className="mr-2 opacity-75">
                        {String.fromCharCode(65 + idx)}.
                      </strong>
                      {opt}
                    </span>
                    {isAnswered && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {answersMap[currentQuestion.id] !== undefined && (
              <div className="mt-5 rounded-xl bg-[#FBF7EE] border-l-4 border-[#B08938] p-4 text-sm text-[#1f241f]">
                <strong className="text-[#234331]">
                  {answersMap[currentQuestion.id] === currentQuestion.correctIndex
                    ? "Spot on! "
                    : "Good try! "}
                </strong>
                {currentQuestion.explanation}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setQuestionIndex(
                    (i) =>
                      (i - 1 + filteredQuestions.length) %
                      filteredQuestions.length
                  )
                }
                className="px-4 py-2 rounded-full bg-[#FBF7EE] hover:bg-white text-[#234331] border border-[#234331]/20 text-xs font-medium cursor-pointer"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuestionIndex((i) => (i + 1) % filteredQuestions.length)
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#234331] hover:bg-[#8B2635] text-[#F5EEDC] text-xs font-medium transition cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* HOST TABLE DECK (ALL CARDS) */
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuestions.map((q, i) => {
              const isRevealed = revealedHostIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-[#F5EEDC] border border-[#234331]/15 p-5 flex flex-col justify-between gap-3 print-break-avoid"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#8B2635] font-semibold">
                      <span>{q.category}</span>
                      <span>#{i + 1}</span>
                    </div>
                    <h3 className="xmas-font-serif text-xl text-[#234331] font-medium mt-1.5 leading-snug">
                      {q.question}
                    </h3>
                  </div>

                  <div>
                    {isRevealed ? (
                      <div className="rounded-xl bg-[#234331] text-[#F5EEDC] p-3.5 text-xs space-y-1">
                        <p className="font-semibold text-[#E2C275]">
                          Answer: {q.options[q.correctIndex]}
                        </p>
                        <p className="text-[#F5EEDC]/85">{q.explanation}</p>
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => toggleHostReveal(q.id)}
                      className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8B2635] hover:underline cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isRevealed ? "Hide Answer" : "Reveal Answer"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
