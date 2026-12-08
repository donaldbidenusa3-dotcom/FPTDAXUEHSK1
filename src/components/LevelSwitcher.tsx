import React from "react";
import { HskLevel } from "../data/lessonVocab";

interface LevelSwitcherProps {
  level: HskLevel;
  onChange: (level: HskLevel) => void;
  hsk1CountLabel: string;
  hsk2CountLabel: string;
}

export const LevelSwitcher: React.FC<LevelSwitcherProps> = ({
  level,
  onChange,
  hsk1CountLabel,
  hsk2CountLabel
}) => {
  return (
    <div
      role="tablist"
      aria-label="Chọn cấp độ HSK"
      className="inline-flex items-center p-1 bg-stone-100 border border-stone-200 rounded-xl shadow-2xs shrink-0"
    >
      <button
        type="button"
        role="tab"
        aria-selected={level === "hsk1"}
        onClick={() => onChange("hsk1")}
        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
          level === "hsk1"
            ? "bg-emerald-800 text-white shadow-xs"
            : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/50"
        }`}
      >
        <span>HSK 1</span>
        <span
          className={`text-[11px] font-mono tabular-nums ${
            level === "hsk1" ? "text-emerald-100" : "text-stone-400"
          }`}
        >
          {hsk1CountLabel}
        </span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={level === "hsk2"}
        onClick={() => onChange("hsk2")}
        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
          level === "hsk2"
            ? "bg-sky-900 text-white shadow-xs"
            : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/50"
        }`}
      >
        <span>HSK 2</span>
        <span
          className={`text-[11px] font-mono tabular-nums ${
            level === "hsk2" ? "text-sky-100" : "text-stone-400"
          }`}
        >
          {hsk2CountLabel}
        </span>
      </button>
    </div>
  );
};
