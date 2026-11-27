import React, { useState, useEffect } from "react";
import { LESSON_VOCAB_LIST, LessonWord, VocabLesson } from "../data/lessonVocab";
import { speakText } from "../utils/diff";
import {
  Layers,
  Link2,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  RotateCw,
  CheckCircle2,
  Clock,
  Trophy,
  ArrowLeftRight,
  List,
  ChevronDown,
  ChevronUp
} from "lucide-react";

type StudyMode = "flashcard" | "match";
type CardFrontMode = "hanzi" | "meaning";

const STORAGE_MASTERED_KEY = "hsk1_lesson_vocab_mastered";
const STORAGE_MATCH_DONE_KEY = "hsk1_lesson_match_done";
const PAIRS_PER_ROUND = 6;

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const LessonVocabSection: React.FC = () => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    LESSON_VOCAB_LIST[0].id
  );
  const [studyMode, setStudyMode] = useState<StudyMode>("flashcard");
  const [showWordList, setShowWordList] = useState(false);

  // Tiến độ thuộc từ & hoàn thành nối từ theo bài
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MASTERED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [matchDoneLessons, setMatchDoneLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MATCH_DONE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_MATCH_DONE_KEY,
        JSON.stringify(matchDoneLessons)
      );
    } catch {
      // ignore
    }
  }, [matchDoneLessons]);

  const activeLessonIndex = Math.max(
    0,
    LESSON_VOCAB_LIST.findIndex((l) => l.id === selectedLessonId)
  );
  const activeLesson: VocabLesson = LESSON_VOCAB_LIST[activeLessonIndex];

  // === FLASHCARD STATE ===
  const [deckWords, setDeckWords] = useState<LessonWord[]>(activeLesson.words);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [frontMode, setFrontMode] = useState<CardFrontMode>("hanzi");

  // === MATCH GAME STATE ===
  const [rounds, setRounds] = useState<LessonWord[][]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [leftItems, setLeftItems] = useState<LessonWord[]>([]);
  const [rightItems, setRightItems] = useState<LessonWord[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedInRound, setMatchedInRound] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{
    leftId: string;
    rightId: string;
  } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isMatchRunning, setIsMatchRunning] = useState(false);
  const [isMatchCompleted, setIsMatchCompleted] = useState(false);

  // Khởi tạo lại bộ thẻ & game nối từ khi đổi bài học
  const startMatchForLesson = (lesson: VocabLesson) => {
    const shuffledAll = shuffleArray(lesson.words);
    const chunked: LessonWord[][] = [];
    for (let i = 0; i < shuffledAll.length; i += PAIRS_PER_ROUND) {
      chunked.push(shuffledAll.slice(i, i + PAIRS_PER_ROUND));
    }
    const firstRound = chunked[0] || [];
    setRounds(chunked);
    setRoundIndex(0);
    setLeftItems(shuffleArray(firstRound));
    setRightItems(shuffleArray(firstRound));
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedInRound([]);
    setWrongPair(null);
    setMistakes(0);
    setElapsedSeconds(0);
    setIsMatchCompleted(false);
    setIsMatchRunning(true);
  };

  useEffect(() => {
    setDeckWords(activeLesson.words);
    setCardIndex(0);
    setIsFlipped(false);
    startMatchForLesson(activeLesson);
  }, [activeLesson.id]);

  // Đồng hồ cho chế độ nối từ
  useEffect(() => {
    if (studyMode !== "match" || !isMatchRunning || isMatchCompleted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [studyMode, isMatchRunning, isMatchCompleted]);

  const currentCard = deckWords[cardIndex] || deckWords[0];

  const handleShuffleDeck = () => {
    setDeckWords(shuffleArray(activeLesson.words));
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) =>
      prev === 0 ? Math.max(0, deckWords.length - 1) : prev - 1
    );
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % (deckWords.length || 1));
  };

  const toggleMasteredWord = (wordId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMasteredIds((prev) =>
      prev.includes(wordId)
        ? prev.filter((id) => id !== wordId)
        : [...prev, wordId]
    );
  };

  const lessonMasteredCount = activeLesson.words.filter((w) =>
    masteredIds.includes(w.id)
  ).length;

  // Xử lý logic Nối từ (2 cột: Chữ Hán <-> Tiếng Việt)
  const evaluateMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      // Nối đúng
      const nextMatched = [...matchedInRound, leftId];
      setMatchedInRound(nextMatched);
      setSelectedLeftId(null);
      setSelectedRightId(null);

      // Kiểm tra hết lượt hiện tại chưa
      const currentRoundWords = rounds[roundIndex] || [];
      if (nextMatched.length === currentRoundWords.length) {
        if (roundIndex < rounds.length - 1) {
          const nextRoundIdx = roundIndex + 1;
          setTimeout(() => {
            const nextWords = rounds[nextRoundIdx] || [];
            setRoundIndex(nextRoundIdx);
            setLeftItems(shuffleArray(nextWords));
            setRightItems(shuffleArray(nextWords));
            setMatchedInRound([]);
            setSelectedLeftId(null);
            setSelectedRightId(null);
          }, 450);
        } else {
          // Hoàn thành toàn bộ từ vựng trong bài
          setIsMatchCompleted(true);
          setIsMatchRunning(false);
          setMatchDoneLessons((prev) =>
            prev.includes(activeLesson.id) ? prev : [...prev, activeLesson.id]
          );
        }
      }
    } else {
      // Nối sai
      setMistakes((prev) => prev + 1);
      setWrongPair({ leftId, rightId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 450);
    }
  };

  const handleClickLeft = (word: LessonWord) => {
    if (matchedInRound.includes(word.id) || wrongPair) return;
    speakText(word.speakForm || word.hanzi);

    if (selectedLeftId === word.id) {
      setSelectedLeftId(null);
      return;
    }

    setSelectedLeftId(word.id);
    if (selectedRightId) {
      evaluateMatch(word.id, selectedRightId);
    }
  };

  const handleClickRight = (word: LessonWord) => {
    if (matchedInRound.includes(word.id) || wrongPair) return;

    if (selectedRightId === word.id) {
      setSelectedRightId(null);
      return;
    }

    setSelectedRightId(word.id);
    if (selectedLeftId) {
      evaluateMatch(selectedLeftId, word.id);
    }
  };

  const totalMatchedOverall =
    rounds
      .slice(0, roundIndex)
      .reduce((sum, round) => sum + round.length, 0) + matchedInRound.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-950/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Giáo Trình Chuẩn HSK 1 · Flashcard (có Pinyin) & Nối Từ (không Pinyin)</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Học Từ Vựng Theo Từng Bài (Bài 1 – Bài 15)
          </h2>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 bg-white border border-stone-200 rounded-xl shadow-2xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          <span className="text-xs font-semibold text-stone-700">
            Đã thuộc{" "}
            <span className="font-mono text-emerald-800 font-bold">
              {masteredIds.length}
            </span>{" "}
            từ · Nối xong{" "}
            <span className="font-mono text-emerald-800 font-bold">
              {matchDoneLessons.length}/15
            </span>{" "}
            bài
          </span>
        </div>
      </div>

      {/* Bộ chọn 15 bài */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Chọn bài học từ vựng (Bài 1 – Bài 15)
          </span>
          <span className="text-xs font-mono text-stone-500">
            Bài {activeLesson.lessonNumber} / 15 ({activeLesson.words.length} từ)
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
          {LESSON_VOCAB_LIST.map((lesson) => {
            const isActive = lesson.id === activeLesson.id;
            const allMastered = lesson.words.every((w) =>
              masteredIds.includes(w.id)
            );
            const matchCompleted = matchDoneLessons.includes(lesson.id);
            const isLessonDone = allMastered || matchCompleted;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`text-left px-3 py-2 rounded-xl border transition-all flex flex-col gap-0.5 ${
                  isActive
                    ? "bg-emerald-800 text-white border-emerald-900 shadow-xs"
                    : isLessonDone
                    ? "bg-emerald-50/70 text-stone-800 border-emerald-200 hover:border-emerald-400"
                    : "bg-stone-50/70 text-stone-700 border-stone-200 hover:bg-stone-100 hover:border-stone-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-bold font-mono ${
                      isActive ? "text-amber-200" : "text-emerald-800"
                    }`}
                  >
                    Bài {lesson.lessonNumber}
                  </span>
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-[10px] font-mono ${
                        isActive ? "text-emerald-100" : "text-stone-400"
                      }`}
                    >
                      {lesson.words.length} từ
                    </span>
                    {isLessonDone && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? "text-amber-200" : "text-emerald-600"
                        }`}
                      />
                    )}
                  </div>
                </div>
                <span
                  className={`text-xs font-serif truncate ${
                    isActive ? "text-white/95" : "text-stone-700"
                  }`}
                  title={`${lesson.titleHanzi} — ${lesson.titleVi}`}
                >
                  {lesson.titleHanzi}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Thanh thông tin bài đang học & Chuyển chế độ */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-800 text-white text-xs font-mono font-bold">
                Bài {activeLesson.lessonNumber}
              </span>
              <span className="text-xs font-medium text-stone-500">
                Đã thuộc {lessonMasteredCount}/{activeLesson.words.length} từ
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h3 className="text-xl font-serif font-bold text-stone-900">
                {activeLesson.titleHanzi}
              </h3>
              <span className="text-sm text-stone-500">
                — {activeLesson.titleVi}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Chuyển chế độ học */}
            <div className="inline-flex p-1 bg-stone-100 rounded-xl border border-stone-200">
              <button
                type="button"
                onClick={() => setStudyMode("flashcard")}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  studyMode === "flashcard"
                    ? "bg-emerald-800 text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Flashcard</span>
              </button>
              <button
                type="button"
                onClick={() => setStudyMode("match")}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  studyMode === "match"
                    ? "bg-emerald-800 text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Nối Từ</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  activeLessonIndex > 0 &&
                  setSelectedLessonId(
                    LESSON_VOCAB_LIST[activeLessonIndex - 1].id
                  )
                }
                disabled={activeLessonIndex === 0}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Bài trước</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  activeLessonIndex < LESSON_VOCAB_LIST.length - 1 &&
                  setSelectedLessonId(
                    LESSON_VOCAB_LIST[activeLessonIndex + 1].id
                  )
                }
                disabled={activeLessonIndex === LESSON_VOCAB_LIST.length - 1}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <span>Bài sau</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* === CHẾ ĐỘ 1: FLASHCARD (CHỮ HÁN + PINYIN ↔ TIẾNG VIỆT) === */}
        {studyMode === "flashcard" && currentCard && (
          <div className="pt-2 space-y-6">
            {/* Thanh điều chỉnh Flashcard */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-50/80 border border-stone-200/80 rounded-xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFrontMode((prev) =>
                      prev === "hanzi" ? "meaning" : "hanzi"
                    );
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    Mặt trước:{" "}
                    {frontMode === "hanzi" ? "Chữ Hán + Pinyin" : "Tiếng Việt"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleShuffleDeck}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  <Shuffle className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Trộn thẻ</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleMasteredWord(currentCard.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  masteredIds.includes(currentCard.id)
                    ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-100"
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${
                    masteredIds.includes(currentCard.id)
                      ? "text-emerald-700"
                      : "text-stone-400"
                  }`}
                />
                <span>
                  {masteredIds.includes(currentCard.id)
                    ? "Đã thuộc từ này"
                    : "Đánh dấu đã thuộc"}
                </span>
              </button>
            </div>

            {/* Thẻ 3D */}
            <div className="flex flex-col items-center justify-center space-y-5">
              <div
                className="w-full max-w-xl h-72 sm:h-80 cursor-pointer select-none [perspective:1200px]"
                onClick={() => setIsFlipped((prev) => !prev)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] shadow-md rounded-2xl ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* MẶT TRƯỚC */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-gradient-to-br from-stone-50 via-amber-50/30 to-emerald-50/30 border border-stone-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-emerald-800">
                          Bài {activeLesson.lessonNumber}
                        </span>
                        <span>·</span>
                        <span>
                          {frontMode === "hanzi" ? "Chữ Hán & Pinyin" : "Tiếng Việt"}
                        </span>
                        {currentCard.isExtra && (
                          <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-medium">
                            *Ngoài HSK 1
                          </span>
                        )}
                        {currentCard.isProperNoun && (
                          <span className="ml-1 px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 text-[10px] font-medium">
                            Danh từ riêng
                          </span>
                        )}
                      </div>
                      <span className="font-mono">
                        {cardIndex + 1} / {deckWords.length}
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center my-auto px-2">
                      {frontMode === "hanzi" ? (
                        <div className="space-y-2.5">
                          <div className="text-5xl sm:text-6xl font-serif font-bold text-stone-900 tracking-wide">
                            {currentCard.hanzi}
                          </div>
                          <div className="text-lg sm:text-xl font-medium text-emerald-800 tracking-wide">
                            {currentCard.pinyin}
                          </div>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(
                                  currentCard.speakForm || currentCard.hanzi
                                );
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-medium text-emerald-800 hover:bg-emerald-50 transition-colors shadow-2xs"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Nghe phát âm</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-snug">
                          {currentCard.meaning}
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs text-stone-400">
                      Bấm vào thẻ để lật xem{" "}
                      {frontMode === "hanzi" ? "nghĩa tiếng Việt" : "chữ Hán & Pinyin"}
                    </div>
                  </div>

                  {/* MẶT SAU */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white border border-emerald-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-emerald-200/80">
                      <span>
                        {frontMode === "hanzi"
                          ? "Nghĩa Tiếng Việt"
                          : "Chữ Hán & Pinyin"}
                      </span>
                      <span className="font-mono">
                        Bài {activeLesson.lessonNumber}
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center my-auto px-2">
                      {frontMode === "hanzi" ? (
                        <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-100 leading-snug">
                          {currentCard.meaning}
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <div className="text-5xl sm:text-6xl font-serif font-bold text-amber-100 tracking-wide">
                            {currentCard.hanzi}
                          </div>
                          <div className="text-lg sm:text-xl font-medium text-emerald-200 tracking-wide">
                            {currentCard.pinyin}
                          </div>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(
                                  currentCard.speakForm || currentCard.hanzi
                                );
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800/80 border border-emerald-600 text-xs font-medium text-amber-100 hover:bg-emerald-700 transition-colors"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Nghe phát âm</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs text-emerald-200/70">
                      Bấm để lật lại
                    </div>
                  </div>
                </div>
              </div>

              {/* Điều hướng trước / sau */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  className="px-4 py-2 rounded-xl bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Thẻ trước</span>
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-stone-100 text-xs font-mono font-bold text-stone-700">
                  {cardIndex + 1} / {deckWords.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <span>Thẻ tiếp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === CHẾ ĐỘ 2: NỐI TỪ (CHỮ HÁN - TIẾNG VIỆT, KHÔNG PINYIN) === */}
        {studyMode === "match" && (
          <div className="pt-2 space-y-5">
            {/* Thanh trạng thái nối từ */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-50/80 border border-stone-200/80 rounded-xl px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-700">
                <span className="inline-flex items-center gap-1.5 font-mono text-emerald-800">
                  <Clock className="w-3.5 h-3.5" />
                  {formatSeconds(elapsedSeconds)}
                </span>
                <span>
                  Lượt:{" "}
                  <span className="font-mono text-emerald-800">
                    {Math.min(roundIndex + 1, Math.max(1, rounds.length))} /{" "}
                    {Math.max(1, rounds.length)}
                  </span>
                </span>
                <span>
                  Đã nối:{" "}
                  <span className="font-mono text-emerald-800">
                    {totalMatchedOverall} / {activeLesson.words.length}
                  </span>{" "}
                  cặp
                </span>
                <span>
                  Nối nhầm:{" "}
                  <span className="font-mono text-rose-700">{mistakes}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => startMatchForLesson(activeLesson)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5 text-emerald-700" />
                <span>Chơi lại bài này</span>
              </button>
            </div>

            {isMatchCompleted ? (
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-800 text-amber-200 flex items-center justify-center shadow-sm">
                  <Trophy className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-serif font-bold text-stone-900">
                    Hoàn thành nối từ Bài {activeLesson.lessonNumber}!
                  </h4>
                  <p className="text-sm text-stone-600">
                    Bạn đã ghép đúng toàn bộ{" "}
                    <strong className="text-emerald-900">
                      {activeLesson.words.length} cặp từ
                    </strong>{" "}
                    trong{" "}
                    <strong className="font-mono text-emerald-900">
                      {formatSeconds(elapsedSeconds)}
                    </strong>{" "}
                    (số lần nối nhầm:{" "}
                    <strong className="font-mono text-stone-800">
                      {mistakes}
                    </strong>
                    ).
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => startMatchForLesson(activeLesson)}
                    className="px-4 py-2 rounded-xl bg-white border border-stone-300 text-stone-800 text-xs font-semibold hover:bg-stone-100 transition-colors"
                  >
                    Luyện lại Bài {activeLesson.lessonNumber}
                  </button>
                  {activeLessonIndex < LESSON_VOCAB_LIST.length - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedLessonId(
                          LESSON_VOCAB_LIST[activeLessonIndex + 1].id
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 transition-colors flex items-center gap-1.5"
                    >
                      <span>
                        Sang Bài{" "}
                        {LESSON_VOCAB_LIST[activeLessonIndex + 1].lessonNumber}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-stone-500 text-center">
                  Chọn 1 thẻ <strong>Chữ Hán</strong> bên trái và ghép với{" "}
                  <strong>Nghĩa Tiếng Việt</strong> tương ứng bên phải (không
                  hiển thị Pinyin).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {/* Cột Chữ Hán */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 px-1">
                      Chữ Hán
                    </div>
                    {leftItems.map((word) => {
                      const matched = matchedInRound.includes(word.id);
                      const isSelected = selectedLeftId === word.id;
                      const isWrong = wrongPair?.leftId === word.id;
                      return (
                        <button
                          key={`left-${word.id}`}
                          type="button"
                          disabled={matched}
                          onClick={() => handleClickLeft(word)}
                          className={`w-full px-4 py-3.5 rounded-xl border text-center transition-all flex items-center justify-between gap-2 ${
                            matched
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700/60 opacity-55 cursor-default"
                              : isWrong
                              ? "bg-rose-50 border-rose-400 text-rose-800"
                              : isSelected
                              ? "bg-emerald-800 border-emerald-900 text-white shadow-sm scale-[1.01]"
                              : "bg-stone-50/70 border-stone-200 text-stone-900 hover:bg-white hover:border-emerald-400"
                          }`}
                        >
                          <span className="text-xl sm:text-2xl font-serif font-bold flex-1">
                            {word.hanzi}
                          </span>
                          <Volume2
                            className={`w-4 h-4 shrink-0 ${
                              isSelected
                                ? "text-amber-200"
                                : matched
                                ? "text-emerald-500"
                                : "text-stone-400"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Cột Nghĩa Tiếng Việt */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-600 px-1">
                      Nghĩa Tiếng Việt
                    </div>
                    {rightItems.map((word) => {
                      const matched = matchedInRound.includes(word.id);
                      const isSelected = selectedRightId === word.id;
                      const isWrong = wrongPair?.rightId === word.id;
                      return (
                        <button
                          key={`right-${word.id}`}
                          type="button"
                          disabled={matched}
                          onClick={() => handleClickRight(word)}
                          className={`w-full px-4 py-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 min-h-[58px] ${
                            matched
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700/60 opacity-55 cursor-default"
                              : isWrong
                              ? "bg-rose-50 border-rose-400 text-rose-800"
                              : isSelected
                              ? "bg-amber-100 border-amber-500 text-stone-900 shadow-sm scale-[1.01]"
                              : "bg-white border-stone-200 text-stone-800 hover:bg-stone-50 hover:border-emerald-400"
                          }`}
                        >
                          <span className="text-sm font-medium leading-snug">
                            {word.meaning}
                          </span>
                          {matched && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bảng xem nhanh danh sách từ vựng của bài */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowWordList((prev) => !prev)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-stone-50 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-700">
            <List className="w-4 h-4 text-emerald-800" />
            <span>
              Bảng từ vựng Bài {activeLesson.lessonNumber} ({activeLesson.words.length} từ)
            </span>
          </div>
          {showWordList ? (
            <ChevronUp className="w-4 h-4 text-stone-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-stone-500" />
          )}
        </button>

        {showWordList && (
          <div className="border-t border-stone-200 divide-y divide-stone-100">
            {activeLesson.words.map((word, idx) => {
              const isMastered = masteredIds.includes(word.id);
              return (
                <div
                  key={word.id}
                  className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-stone-50/70"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">
                    <span className="text-xs font-mono text-stone-400 w-6 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-lg font-serif font-bold text-stone-900 min-w-[84px] shrink-0">
                      {word.hanzi}
                    </span>
                    <span className="text-sm font-medium text-emerald-800 min-w-[100px] shrink-0">
                      {word.pinyin}
                    </span>
                    <span className="text-sm text-stone-700">
                      {word.meaning}
                    </span>
                    {word.isExtra && (
                      <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-medium shrink-0">
                        *Ngoài HSK 1
                      </span>
                    )}
                    {word.isProperNoun && (
                      <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-stone-200 text-stone-700 text-[10px] font-medium shrink-0">
                        Danh từ riêng
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakText(word.speakForm || word.hanzi)}
                      className="p-1.5 rounded-lg border border-stone-200 text-emerald-800 hover:bg-emerald-50 transition-colors"
                      title="Nghe phát âm"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMasteredWord(word.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isMastered
                          ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                          : "border-stone-200 text-stone-400 hover:text-stone-700"
                      }`}
                      title={isMastered ? "Đã thuộc" : "Đánh dấu đã thuộc"}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
