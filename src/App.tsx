import React, { useState, useEffect } from "react";
import { FlashcardSection } from "./components/FlashcardSection";
import { QuizGameSection } from "./components/QuizGameSection";
import { GrammarSection } from "./components/GrammarSection";
import { SpeakingSection } from "./components/SpeakingSection";
import { ExerciseHubSection } from "./components/ExerciseHubSection";
import { ListeningSection } from "./components/ListeningSection";
import { LessonVocabSection } from "./components/LessonVocabSection";
import { HskLevel } from "./data/lessonVocab";
import { 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Image as ImageIcon, 
  CheckSquare,
  Headphones,
  Layers
} from "lucide-react";

export type NavTab = "flashcard" | "lesson-vocab" | "quiz" | "grammar" | "speaking" | "listening" | "exercises";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>("flashcard");
  const [vocabLevel, setVocabLevel] = useState<HskLevel>(() => {
    try {
      const saved = localStorage.getItem("hsk_active_vocab_level");
      if (saved === "hsk1" || saved === "hsk2") return saved;
    } catch {
      // ignore
    }
    return "hsk1";
  });

  useEffect(() => {
    try {
      localStorage.setItem("hsk_active_vocab_level", vocabLevel);
    } catch {
      // ignore
    }
  }, [vocabLevel]);

  const navItems = [
    {
      id: "flashcard" as NavTab,
      label: "Flashcard 3D",
      subtitle: "198 Từ Vựng HSK 1",
      icon: BookOpen
    },
    {
      id: "lesson-vocab" as NavTab,
      label: "Từ Vựng Theo Bài",
      subtitle: "Bài 1 – Bài 15 · Flashcard & Nối Từ",
      icon: Layers
    },
    {
      id: "quiz" as NavTab,
      label: "Học (Quiz & Nối Thẻ)",
      subtitle: "Không lặp câu đúng",
      icon: GraduationCap
    },
    {
      id: "grammar" as NavTab,
      label: "Kho Công Thức",
      subtitle: "Ngữ Pháp CHN113",
      icon: FileText
    },
    {
      id: "speaking" as NavTab,
      label: "Tranh Luyện Nói",
      subtitle: "26 Chủ Đề Chuẩn Đề Thi",
      icon: ImageIcon
    },
    {
      id: "listening" as NavTab,
      label: "Luyện Nghe",
      subtitle: "HSK 1 (12 bài) & HSK 2 (15 bài)",
      icon: Headphones
    },
    {
      id: "exercises" as NavTab,
      label: "Phân Dạng Bài Tập",
      subtitle: "Hiện Đáp Án Trực Tiếp",
      icon: CheckSquare
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col font-sans selection:bg-emerald-800 selection:text-white">
      {/* Top Bar Contract (1 dòng, 3 phân vùng rõ ràng) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 transition-all">
        {/* Vùng 1: Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-950 flex items-center justify-center text-white font-serif font-bold text-lg shadow-xs border border-emerald-700/50">
            汉
          </div>
          <a
            href="/"
            className="text-base lg:text-lg font-serif font-bold tracking-tight text-stone-900 whitespace-nowrap"
          >
            HSK 1 Learning Hub
          </a>
        </div>

        {/* Vùng 2: Navigation Links (7 tabs điều hướng chính) */}
        <nav className="hidden xl:flex items-center gap-1 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-emerald-800 text-white shadow-xs font-bold"
                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/50"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-amber-200" : "text-stone-500"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Vùng 3: Primary Action / Quick Badge */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden 2xl:flex items-center gap-1.5 text-xs text-stone-500 font-mono whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>CHN113 Chuẩn HSK 1</span>
          </div>
          <button
            onClick={() => setActiveTab("exercises")}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors shadow-xs whitespace-nowrap shrink-0"
          >
            Luyện Đề Ngay
          </button>
        </div>
      </header>

      {/* Thanh điều hướng cho màn hình Tablet / Mobile (< xl) */}
      <div className="xl:hidden flex items-center gap-1.5 px-4 sm:px-6 py-2 bg-stone-100 border-b border-stone-200 overflow-x-auto scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap flex items-center gap-1.5 transition-all shrink-0 ${
                isActive
                  ? "bg-emerald-800 text-white font-bold shadow-2xs"
                  : "text-stone-600 bg-white border border-stone-200 hover:border-stone-300"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8">
        {activeTab === "flashcard" && (
          <FlashcardSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
        {activeTab === "lesson-vocab" && (
          <LessonVocabSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
        {activeTab === "quiz" && (
          <QuizGameSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
        {activeTab === "grammar" && <GrammarSection />}
        {activeTab === "speaking" && (
          <SpeakingSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
        {activeTab === "listening" && (
          <ListeningSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
        {activeTab === "exercises" && (
          <ExerciseHubSection level={vocabLevel} onChangeLevel={setVocabLevel} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200/80 bg-stone-100/60 py-6 px-4 sm:px-8 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-stone-800">
              HSK 1 &amp; 2 Chinese Learning Hub
            </span>
            <span>·</span>
            <span>Tài liệu ôn thi chuẩn CHN113 &amp; Giáo trình HSK 2</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 tabular-nums">
            <span>198 Từ HSK 1</span>
            <span>·</span>
            <span>174 Từ HSK 2</span>
            <span>·</span>
            <span>48 Đề Tranh Nói</span>
            <span>·</span>
            <span>12 Bài Nghe HSK 1 · 15 Bài Nghe HSK 2</span>
            <span>·</span>
            <span>Bài Tập HSK 1 &amp; 2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
