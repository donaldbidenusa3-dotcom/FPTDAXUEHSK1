import React, { useState, useEffect, useMemo } from "react";
import {
  Hsk2ExerciseCategory,
  Hsk2ExerciseItem,
  Hsk2ReadingTfItem,
  Hsk2ReadingMatchSet
} from "../data/hsk2Types";
import { HSK2_QUIZ_EXERCISES } from "../data/hsk2QuizExercises";
import { HSK2_TRANSLATION_EXERCISES } from "../data/hsk2TranslationExercises";
import {
  HSK2_READING_TF_ITEMS,
  HSK2_READING_MATCH_SETS
} from "../data/hsk2ReadingExercises";
import { speakText } from "../utils/diff";
import {
  CheckCircle2,
  XCircle,
  Edit3,
  Save,
  RotateCcw,
  Volume2,
  Search
} from "lucide-react";

const STORAGE_CUSTOM_EXERCISES = "hsk2_exercises_custom";
const STORAGE_TF_PROGRESS = "hsk2_reading_tf_progress";
const STORAGE_MATCH_PROGRESS = "hsk2_reading_match_progress";

const INITIAL_HSK2_WRITTEN: Hsk2ExerciseItem[] = [
  ...HSK2_QUIZ_EXERCISES,
  ...HSK2_TRANSLATION_EXERCISES
];

const LESSON_ORDER = [
  "Bài 1",
  "Bài 2",
  "Bài 3",
  "Bài 4",
  "Bài 4+5",
  "Bài 5",
  "Bài 6",
  "CQ2",
  "Bài 7",
  "Bài 8",
  "Bài 9",
  "Bài 9–10",
  "Bài 10",
  "Bài 11",
  "Bài 12"
];

const normalizeAnswer = (str: string): string => {
  return str
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .replace(/[\s\t\r\n]+/g, "")
    .replace(/[，,、。.？?！!：:;；"'“”‘’()（）[\]【】《》—\-·]/g, "");
};

const renderWithUnderline = (sentence: string, underlinePart?: string) => {
  if (!underlinePart) return sentence;
  const idx = sentence.indexOf(underlinePart);
  if (idx === -1) return sentence;
  return (
    <>
      <span>{sentence.slice(0, idx)}</span>
      <span className="underline decoration-2 decoration-sky-700 underline-offset-4 bg-sky-100/80 text-sky-950 px-1 rounded-xs font-bold">
        {underlinePart}
      </span>
      <span>{sentence.slice(idx + underlinePart.length)}</span>
    </>
  );
};

export const Hsk2ExerciseHub: React.FC = () => {
  const [exercises, setExercises] = useState<Hsk2ExerciseItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CUSTOM_EXERCISES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === INITIAL_HSK2_WRITTEN.length) {
          return parsed;
        }
      }
    } catch {
      // ignore corrupted storage
    }
    return INITIAL_HSK2_WRITTEN;
  });

  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TF_PROGRESS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [matchSelections, setMatchSelections] = useState<
    Record<string, Record<number, string>>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MATCH_PROGRESS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.selections || {};
      }
    } catch {
      // ignore
    }
    return {};
  });

  const [matchChecked, setMatchChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MATCH_PROGRESS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.checked || {};
      }
    } catch {
      // ignore
    }
    return {};
  });

  const [activeCategory, setActiveCategory] =
    useState<Hsk2ExerciseCategory>("rearrange");
  const [lessonFilter, setLessonFilter] = useState<string>("Tất cả");
  const [readingGroupFilter, setReadingGroupFilter] = useState<string>("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmingReset, setConfirmingReset] = useState(false);

  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [checkedResults, setCheckedResults] = useState<
    Record<string, { isExact: boolean; userAnswer: string }>
  >({});

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editExpectedAnswer, setEditExpectedAnswer] = useState("");
  const [editExpectedPinyin, setEditExpectedPinyin] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_EXERCISES, JSON.stringify(exercises));
    } catch {
      // ignore quota error
    }
  }, [exercises]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TF_PROGRESS, JSON.stringify(tfAnswers));
    } catch {
      // ignore
    }
  }, [tfAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_MATCH_PROGRESS,
        JSON.stringify({ selections: matchSelections, checked: matchChecked })
      );
    } catch {
      // ignore
    }
  }, [matchSelections, matchChecked]);

  const counts = useMemo(
    () => ({
      rearrange: exercises.filter((e) => e.type === "rearrange").length,
      underline_question: exercises.filter((e) => e.type === "underline_question")
        .length,
      qa: exercises.filter((e) => e.type === "qa").length,
      trans_vi_zh: exercises.filter((e) => e.type === "trans_vi_zh").length,
      reading_tf: HSK2_READING_TF_ITEMS.length,
      reading_match: HSK2_READING_MATCH_SETS.length
    }),
    [exercises]
  );

  const categoryTabs: {
    id: Hsk2ExerciseCategory;
    label: string;
    countLabel: string;
  }[] = [
    { id: "rearrange", label: "A. Sắp xếp câu", countLabel: `${counts.rearrange}` },
    {
      id: "underline_question",
      label: "B. Đặt câu hỏi gạch chân",
      countLabel: `${counts.underline_question}`
    },
    { id: "qa", label: "C. Trả lời gợi ý", countLabel: `${counts.qa}` },
    {
      id: "trans_vi_zh",
      label: "D. Dịch Việt → Trung",
      countLabel: `${counts.trans_vi_zh}`
    },
    {
      id: "reading_tf",
      label: "E. Đọc hiểu Đúng / Sai",
      countLabel: `${counts.reading_tf}`
    },
    {
      id: "reading_match",
      label: "F. Nối câu hội thoại",
      countLabel: `${counts.reading_match} bài`
    }
  ];

  const isReadingCategory =
    activeCategory === "reading_tf" || activeCategory === "reading_match";

  const availableLessons = useMemo(() => {
    if (isReadingCategory) return [];
    const set = new Set(
      exercises
        .filter((item) => item.type === activeCategory)
        .map((item) => item.lesson)
    );
    const ordered = LESSON_ORDER.filter((l) => set.has(l));
    const extras = Array.from(set).filter((l) => !LESSON_ORDER.includes(l));
    return ["Tất cả", ...ordered, ...extras];
  }, [exercises, activeCategory, isReadingCategory]);

  const filteredWritten = useMemo(() => {
    if (isReadingCategory) return [];
    const q = searchTerm.trim().toLowerCase();
    return exercises.filter((item) => {
      if (item.type !== activeCategory) return false;
      if (lessonFilter !== "Tất cả" && item.lesson !== lessonFilter) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.lesson.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)) ||
        (item.pinyin && item.pinyin.toLowerCase().includes(q)) ||
        item.expectedAnswer.toLowerCase().includes(q)
      );
    });
  }, [exercises, activeCategory, lessonFilter, searchTerm, isReadingCategory]);

  const filteredTf = useMemo<Hsk2ReadingTfItem[]>(() => {
    const q = searchTerm.trim().toLowerCase();
    return HSK2_READING_TF_ITEMS.filter((item) => {
      if (
        readingGroupFilter !== "Tất cả" &&
        item.lessonGroup !== readingGroupFilter
      )
        return false;
      if (!q) return true;
      return (
        item.passage.toLowerCase().includes(q) ||
        item.statement.toLowerCase().includes(q) ||
        item.passageVi.toLowerCase().includes(q) ||
        item.statementVi.toLowerCase().includes(q)
      );
    });
  }, [readingGroupFilter, searchTerm]);

  const filteredMatchSets = useMemo<Hsk2ReadingMatchSet[]>(() => {
    const q = searchTerm.trim().toLowerCase();
    return HSK2_READING_MATCH_SETS.filter((set) => {
      if (
        readingGroupFilter !== "Tất cả" &&
        set.lessonGroup !== readingGroupFilter
      )
        return false;
      if (!q) return true;
      return (
        set.title.toLowerCase().includes(q) ||
        set.leftItems.some(
          (l) =>
            l.text.toLowerCase().includes(q) || l.vi.toLowerCase().includes(q)
        ) ||
        set.rightItems.some(
          (r) =>
            r.text.toLowerCase().includes(q) || r.vi.toLowerCase().includes(q)
        )
      );
    });
  }, [readingGroupFilter, searchTerm]);

  const tfStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const item of HSK2_READING_TF_ITEMS) {
      if (typeof tfAnswers[item.id] === "boolean") {
        answered += 1;
        if (tfAnswers[item.id] === item.isTrue) correct += 1;
      }
    }
    return { answered, correct, total: HSK2_READING_TF_ITEMS.length };
  }, [tfAnswers]);

  const handleCheckWritten = (item: Hsk2ExerciseItem) => {
    const val = userInputs[item.id] || "";
    if (!val.trim()) return;
    const normUser = normalizeAnswer(val);
    const candidates = [item.expectedAnswer, ...(item.altAnswers || [])];
    const isExact =
      normUser.length > 0 &&
      candidates.some((c) => normalizeAnswer(c) === normUser);

    setCheckedResults((prev) => ({
      ...prev,
      [item.id]: { isExact, userAnswer: val }
    }));
  };

  const clearCheckedResult = (id: string) => {
    setCheckedResults((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const startEditing = (item: Hsk2ExerciseItem) => {
    setEditingId(item.id);
    setEditExpectedAnswer(item.expectedAnswer);
    setEditExpectedPinyin(item.expectedPinyin || "");
  };

  const saveEditing = (id: string) => {
    setExercises((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              expectedAnswer: editExpectedAnswer.trim(),
              expectedPinyin: editExpectedPinyin.trim()
            }
          : item
      )
    );
    setEditingId(null);
  };

  const executeReset = () => {
    setExercises(INITIAL_HSK2_WRITTEN);
    setUserInputs({});
    setCheckedResults({});
    setTfAnswers({});
    setMatchSelections({});
    setMatchChecked({});
    try {
      localStorage.removeItem(STORAGE_CUSTOM_EXERCISES);
      localStorage.removeItem(STORAGE_TF_PROGRESS);
      localStorage.removeItem(STORAGE_MATCH_PROGRESS);
    } catch {
      // ignore
    }
    setConfirmingReset(false);
  };

  const totalMatchPairs = HSK2_READING_MATCH_SETS.reduce(
    (sum, s) => sum + s.leftItems.length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Thanh thông tin & Đặt lại tiến độ HSK 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-sky-50/70 border border-sky-200/80 rounded-xl px-4 py-3">
        <div className="text-xs sm:text-sm text-sky-950 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold">Ngân hàng CHN123 (Bài 1–12)</span>
          <span className="text-sky-400" aria-hidden="true">·</span>
          <span className="tabular-nums">
            {INITIAL_HSK2_WRITTEN.length} câu tự luận
          </span>
          <span className="text-sky-400" aria-hidden="true">·</span>
          <span className="tabular-nums">
            {HSK2_READING_TF_ITEMS.length} câu đọc Đúng/Sai
          </span>
          <span className="text-sky-400" aria-hidden="true">·</span>
          <span className="tabular-nums">
            {HSK2_READING_MATCH_SETS.length} bảng nối ({totalMatchPairs} cặp)
          </span>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sky-900 bg-white border border-sky-200 rounded-lg hover:bg-sky-100/60 transition-colors self-start sm:self-auto shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại dữ liệu HSK 2</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg self-start sm:self-auto shrink-0">
            <span className="text-xs font-medium text-red-800">
              Khôi phục đáp án &amp; xóa tiến độ HSK 2?
            </span>
            <button
              type="button"
              onClick={executeReset}
              className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
            >
              Đồng ý
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-2 py-1 text-xs font-medium text-stone-600 hover:text-stone-900"
            >
              Hủy
            </button>
          </div>
        )}
      </div>

      {/* Tabs 6 dạng bài tập HSK 2 */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-stone-200">
        {categoryTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setActiveCategory(t.id);
              setLessonFilter("Tất cả");
              setSearchTerm("");
            }}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-t-lg border-b-2 whitespace-nowrap transition-all ${
              activeCategory === t.id
                ? "border-sky-900 text-sky-950 bg-sky-50/70"
                : "border-transparent text-stone-600 hover:text-stone-900 hover:bg-stone-50"
            }`}
          >
            {t.label}{" "}
            <span className="font-mono tabular-nums opacity-75">
              ({t.countLabel})
            </span>
          </button>
        ))}
      </div>

      {/* Bộ lọc theo bài / nhóm bài */}
      {!isReadingCategory ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {availableLessons.map((lesson) => {
            const active = lessonFilter === lesson;
            return (
              <button
                key={lesson}
                type="button"
                onClick={() => setLessonFilter(lesson)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  active
                    ? "bg-sky-900 text-white border-sky-900 shadow-2xs"
                    : "bg-white text-stone-600 border-stone-200 hover:bg-sky-50 hover:text-sky-900 hover:border-sky-200"
                }`}
              >
                {lesson}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {["Tất cả", "Bài 1–6", "Bài 7–12"].map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setReadingGroupFilter(group)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  readingGroupFilter === group
                    ? "bg-sky-900 text-white border-sky-900 shadow-2xs"
                    : "bg-white text-stone-600 border-stone-200 hover:bg-sky-50 hover:text-sky-900"
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          {activeCategory === "reading_tf" && (
            <div className="flex items-center gap-3 text-xs text-stone-600">
              <span className="tabular-nums font-medium">
                Đã làm: <strong className="text-sky-950">{tfStats.answered}</strong>/{tfStats.total} · Đúng:{" "}
                <strong className="text-emerald-700">{tfStats.correct}</strong>
              </span>
              {tfStats.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setTfAnswers({})}
                  className="text-sky-800 hover:text-sky-950 underline underline-offset-2 font-medium"
                >
                  Làm lại
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Ô tìm kiếm */}
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={`Tìm trong ${
            categoryTabs.find((x) => x.id === activeCategory)?.label
          }...`}
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700/20 focus:border-sky-700 placeholder:text-stone-400 text-stone-800"
        />
      </div>

      {/* ================= DẠNG A–D: TỰ LUẬN & VIẾT CÂU ================= */}
      {!isReadingCategory && (
        <div className="space-y-5">
          {filteredWritten.map((item, idx) => {
            const inputVal = userInputs[item.id] || "";
            const result = checkedResults[item.id];
            const isEditing = editingId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4 hover:border-sky-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-sky-900 font-medium">
                      <span className="font-mono font-bold tabular-nums">
                        #{idx + 1}
                      </span>
                      <span className="text-stone-300" aria-hidden="true">·</span>
                      <span>{item.lesson}</span>
                      <span className="text-stone-300" aria-hidden="true">·</span>
                      <span className="text-stone-500 font-normal">
                        {item.source}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 leading-relaxed">
                      {item.type === "underline_question"
                        ? renderWithUnderline(item.prompt, item.underlinePart)
                        : item.prompt}
                    </h3>

                    {item.pinyin && (
                      <div className="text-xs text-sky-800 font-sans">
                        {item.pinyin}
                      </div>
                    )}

                    {item.hint && (
                      <div className="text-xs font-medium text-amber-900 bg-amber-50 inline-block px-2.5 py-1 rounded-md border border-amber-200/70">
                        Gợi ý: {item.hint}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => startEditing(item)}
                    className="p-1.5 text-stone-500 hover:text-sky-800 hover:bg-sky-50 rounded-md transition-colors text-xs inline-flex items-center gap-1 shrink-0"
                    title="Chỉnh sửa đáp án mẫu"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span className="hidden sm:inline">Sửa đáp án</span>
                  </button>
                </div>

                {/* Từ rời cho dạng sắp xếp câu */}
                {item.scrambledWords && item.scrambledWords.length > 0 && (
                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2">
                    <div className="text-xs text-stone-500 font-medium">
                      Từ cho sẵn (bấm để ghép vào câu):
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.scrambledWords.map((word, wIdx) => (
                        <button
                          key={wIdx}
                          type="button"
                          onClick={() => {
                            const updated = inputVal ? inputVal + word : word;
                            setUserInputs((prev) => ({
                              ...prev,
                              [item.id]: updated
                            }));
                            clearCheckedResult(item.id);
                          }}
                          className="px-3 py-1.5 bg-white hover:bg-sky-50 border border-stone-200 rounded-lg text-sm font-medium text-stone-800 shadow-2xs hover:border-sky-300 transition-colors"
                        >
                          {word}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setUserInputs((prev) => ({ ...prev, [item.id]: "" }));
                          clearCheckedResult(item.id);
                        }}
                        className="px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                      >
                        Xóa trắng
                      </button>
                    </div>
                  </div>
                )}

                {/* Ô nhập câu trả lời */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputVal}
                      onChange={(e) => {
                        const val = e.target.value;
                        setUserInputs((prev) => ({ ...prev, [item.id]: val }));
                        clearCheckedResult(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCheckWritten(item);
                      }}
                      placeholder="Gõ câu trả lời tiếng Trung rồi ấn Kiểm tra..."
                      className="flex-1 px-4 py-2.5 text-sm bg-stone-50/70 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700/20 focus:border-sky-700 focus:bg-white text-stone-900 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => handleCheckWritten(item)}
                      disabled={!inputVal.trim()}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-900 rounded-lg hover:bg-sky-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs shrink-0"
                    >
                      Kiểm tra
                    </button>
                  </div>

                  {result && (
                    <div className="flex items-center gap-2 pt-0.5 text-xs">
                      {result.isExact ? (
                        <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Chính xác!</span>
                        </div>
                      ) : (
                        <span className="text-amber-800 font-medium">
                          Đã ghi nhận câu trả lời. Hãy đối chiếu với đáp án mẫu HSK 2 bên dưới:
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Chỉ hiện đáp án chuẩn sau khi bấm Kiểm tra */}
                {Boolean(result) && !isEditing && (
                  <div className="p-4 bg-sky-50/70 rounded-xl border border-sky-200/80 space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-sky-900">
                        Đáp án chuẩn HSK 2
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(item.expectedAnswer)}
                        className="p-1 text-sky-800 hover:text-sky-950 rounded-full hover:bg-sky-100 transition-colors"
                        title="Nghe phát âm đáp án"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-base font-serif font-bold text-sky-950">
                      {item.expectedAnswer}
                    </div>
                    {item.expectedPinyin && (
                      <div className="text-xs text-sky-800 font-sans">
                        {item.expectedPinyin}
                      </div>
                    )}
                    {item.altAnswers && item.altAnswers.length > 0 && (
                      <div className="text-xs text-stone-600">
                        Cách viết tương đương:{" "}
                        <span className="font-medium text-stone-800">
                          {item.altAnswers.join(" / ")}
                        </span>
                      </div>
                    )}
                    {item.explanation && (
                      <div className="text-xs text-stone-600 border-t border-sky-200/60 pt-1.5 mt-1">
                        {item.explanation}
                      </div>
                    )}
                  </div>
                )}

                {/* Form chỉnh sửa đáp án mẫu */}
                {isEditing && (
                  <div className="p-4 bg-amber-50/80 rounded-xl border border-amber-300 space-y-3">
                    <div className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Chỉnh sửa đáp án mẫu</span>
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1 font-medium">
                        Đáp án chuẩn (Chữ Hán) *
                      </label>
                      <input
                        type="text"
                        value={editExpectedAnswer}
                        onChange={(e) => setEditExpectedAnswer(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1 font-medium">
                        Phiên âm Pinyin
                      </label>
                      <input
                        type="text"
                        value={editExpectedPinyin}
                        onChange={(e) => setEditExpectedPinyin(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-900"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEditing(item.id)}
                        className="inline-flex items-center gap-1 px-4 py-1.5 text-xs font-semibold text-white bg-sky-900 rounded-lg hover:bg-sky-950 transition-colors"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Lưu đáp án mới</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredWritten.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
              Không tìm thấy câu hỏi phù hợp.
            </div>
          )}
        </div>
      )}

      {/* ================= DẠNG E: ĐỌC HIỂU ĐÚNG / SAI (30 câu) ================= */}
      {activeCategory === "reading_tf" && (
        <div className="space-y-4">
          {filteredTf.map((item) => {
            const picked = tfAnswers[item.id];
            const hasAnswered = typeof picked === "boolean";
            const isCorrect = hasAnswered && picked === item.isTrue;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-xs space-y-4 transition-colors ${
                  hasAnswered
                    ? isCorrect
                      ? "border-emerald-300"
                      : "border-red-300"
                    : "border-stone-200 hover:border-sky-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-sky-900 font-medium">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold tabular-nums">
                      #{item.number}
                    </span>
                    <span className="text-stone-300" aria-hidden="true">·</span>
                    <span>{item.lessonGroup}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(item.passage)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-sky-800 hover:bg-sky-50 rounded-md transition-colors"
                    title="Nghe đoạn văn"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe đoạn văn</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <p className="text-base sm:text-lg font-serif text-stone-900 leading-relaxed">
                    {item.passage}
                  </p>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/80 text-sm sm:text-base font-medium text-stone-900 flex items-start gap-2">
                    <span className="text-sky-800 font-bold shrink-0">★</span>
                    <span>{item.statement}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setTfAnswers((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      picked === true
                        ? item.isTrue
                          ? "bg-emerald-700 text-white border-emerald-700"
                          : "bg-red-600 text-white border-red-600"
                        : "bg-white text-stone-700 border-stone-200 hover:bg-sky-50 hover:border-sky-300"
                    }`}
                  >
                    对 · Đúng (✓)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTfAnswers((prev) => ({ ...prev, [item.id]: false }))
                    }
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      picked === false
                        ? !item.isTrue
                          ? "bg-emerald-700 text-white border-emerald-700"
                          : "bg-red-600 text-white border-red-600"
                        : "bg-white text-stone-700 border-stone-200 hover:bg-sky-50 hover:border-sky-300"
                    }`}
                  >
                    错 · Sai (✗)
                  </button>
                </div>

                {hasAnswered && (
                  <div
                    className={`p-4 rounded-xl border space-y-2 text-xs sm:text-sm ${
                      isCorrect
                        ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                        : "bg-red-50/70 border-red-200 text-red-950"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                      <span>
                        {isCorrect ? "Chính xác!" : "Chưa đúng."} Đáp án đúng:{" "}
                        {item.isTrue ? "对 (Đúng)" : "错 (Sai)"}
                      </span>
                    </div>
                    <div className="text-stone-700">
                      <span className="font-semibold">Dịch đoạn văn:</span>{" "}
                      {item.passageVi}
                    </div>
                    <div className="text-stone-700">
                      <span className="font-semibold">Dịch nhận định:</span>{" "}
                      {item.statementVi}
                    </div>
                    <div className="text-stone-700 border-t border-stone-900/10 pt-1.5">
                      <span className="font-semibold">Giải thích:</span>{" "}
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredTf.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
              Không tìm thấy câu đọc hiểu nào phù hợp.
            </div>
          )}
        </div>
      )}

      {/* ================= DẠNG F: NỐI CÂU HỘI THOẠI (8 bảng × 5 cặp) ================= */}
      {activeCategory === "reading_match" && (
        <div className="space-y-6">
          {filteredMatchSets.map((set) => {
            const currentSelections = matchSelections[set.id] || {};
            const isChecked = Boolean(matchChecked[set.id]);
            const correctCount = set.leftItems.filter(
              (l) => currentSelections[l.num] === set.answers[l.num]
            ).length;
            const answeredCount = set.leftItems.filter(
              (l) => Boolean(currentSelections[l.num])
            ).length;

            return (
              <div
                key={set.id}
                className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                  <div>
                    <div className="text-xs font-medium text-sky-900">
                      {set.lessonGroup} · Bảng {set.setNumber}
                    </div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                      {set.title}
                    </h3>
                  </div>

                  {isChecked && (
                    <div className="text-xs sm:text-sm font-semibold text-sky-950 tabular-nums">
                      Kết quả: {correctCount}/{set.leftItems.length} đúng
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                  {/* Cột trái: Câu 1–5 + lựa chọn A–E */}
                  <div className="space-y-3">
                    {set.leftItems.map((left) => {
                      const chosen = currentSelections[left.num] || "";
                      const rightKey = set.answers[left.num];
                      const rowCorrect = isChecked && chosen === rightKey;
                      const rowWrong = isChecked && chosen !== rightKey;

                      return (
                        <div
                          key={left.num}
                          className={`p-3 rounded-xl border space-y-2 transition-colors ${
                            rowCorrect
                              ? "bg-emerald-50/60 border-emerald-300"
                              : rowWrong
                              ? "bg-red-50/60 border-red-300"
                              : "bg-stone-50/70 border-stone-200"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-sm font-serif text-stone-900 leading-relaxed">
                              <span className="font-mono font-bold text-sky-900 mr-1.5">
                                {left.num}.
                              </span>
                              {left.text}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakText(left.text)}
                              className="p-1 text-stone-400 hover:text-sky-800 rounded-md shrink-0"
                              title="Nghe câu"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {set.rightItems.map((opt) => {
                              const selected = chosen === opt.key;
                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  onClick={() => {
                                    setMatchSelections((prev) => ({
                                      ...prev,
                                      [set.id]: {
                                        ...(prev[set.id] || {}),
                                        [left.num]: selected ? "" : opt.key
                                      }
                                    }));
                                    if (matchChecked[set.id]) {
                                      setMatchChecked((prev) => ({
                                        ...prev,
                                        [set.id]: false
                                      }));
                                    }
                                  }}
                                  className={`w-8 h-7 text-xs font-mono font-bold rounded-md border transition-colors ${
                                    selected
                                      ? "bg-sky-900 text-white border-sky-900"
                                      : "bg-white text-stone-600 border-stone-200 hover:bg-sky-50 hover:text-sky-900"
                                  }`}
                                >
                                  {opt.key}
                                </button>
                              );
                            })}
                            {isChecked && (
                              <span
                                className={`ml-2 text-xs font-semibold ${
                                  rowCorrect ? "text-emerald-700" : "text-red-700"
                                }`}
                              >
                                {rowCorrect ? "✓ Đúng" : `✗ Đáp án: ${rightKey}`}
                              </span>
                            )}
                          </div>

                          {isChecked && (
                            <div className="text-xs text-stone-600 pt-0.5">
                              {left.vi}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Cột phải: Phương án A–E */}
                  <div className="space-y-2.5 bg-sky-50/40 p-4 rounded-xl border border-sky-100">
                    <div className="text-xs font-semibold text-sky-900 uppercase tracking-wider mb-1">
                      Các câu ghép A – E
                    </div>
                    {set.rightItems.map((right) => (
                      <div
                        key={right.key}
                        className="p-2.5 bg-white rounded-lg border border-stone-200/80 space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-serif text-stone-900 leading-relaxed">
                            <span className="font-mono font-bold text-sky-900 mr-1.5">
                              {right.key}.
                            </span>
                            {right.text}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakText(right.text)}
                            className="p-1 text-stone-400 hover:text-sky-800 rounded-md shrink-0"
                            title="Nghe câu"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {isChecked && (
                          <div className="text-xs text-stone-600 pl-5">
                            {right.vi}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nút kiểm tra / làm lại bảng nối */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="text-xs text-stone-500 tabular-nums">
                    Đã chọn: {answeredCount}/{set.leftItems.length} câu
                  </div>
                  <div className="flex items-center gap-2">
                    {(answeredCount > 0 || isChecked) && (
                      <button
                        type="button"
                        onClick={() => {
                          setMatchSelections((prev) => {
                            const next = { ...prev };
                            delete next[set.id];
                            return next;
                          });
                          setMatchChecked((prev) => ({
                            ...prev,
                            [set.id]: false
                          }));
                        }}
                        className="px-3.5 py-2 text-xs font-medium text-stone-600 bg-white border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                      >
                        Làm lại bảng này
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setMatchChecked((prev) => ({ ...prev, [set.id]: true }))
                      }
                      disabled={answeredCount === 0}
                      className="px-5 py-2 text-xs font-semibold text-white bg-sky-900 rounded-lg hover:bg-sky-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
                    >
                      Kiểm tra bảng này
                    </button>
                  </div>
                </div>

                {isChecked && (
                  <div className="p-3 bg-sky-50/70 border border-sky-200/70 rounded-xl text-xs text-sky-950 font-mono">
                    Đáp án chuẩn:{" "}
                    {set.leftItems
                      .map((l) => `${l.num}-${set.answers[l.num]}`)
                      .join(" · ")}
                  </div>
                )}
              </div>
            );
          })}

          {filteredMatchSets.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
              Không tìm thấy bảng nối câu nào phù hợp.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
