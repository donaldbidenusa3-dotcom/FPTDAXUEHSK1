import React, { useState } from "react";
import { SPEAKING_PROMPTS, SpeakingPrompt } from "../data/speaking";
import { HSK2_SPEAKING_PROMPTS, Hsk2SpeakingPrompt } from "../data/hsk2Speaking";
import { HskLevel } from "../data/lessonVocab";
import { LevelSwitcher } from "./LevelSwitcher";
import { speakText } from "../utils/diff";
import { Volume2, AlertCircle } from "lucide-react";

interface SpeakingSectionProps {
  level: HskLevel;
  onChangeLevel: (level: HskLevel) => void;
}

export const SpeakingSection: React.FC<SpeakingSectionProps> = ({
  level,
  onChangeLevel
}) => {
  const [selectedHsk1, setSelectedHsk1] = useState<SpeakingPrompt | null>(
    SPEAKING_PROMPTS[0] || null
  );
  const [selectedHsk2, setSelectedHsk2] = useState<Hsk2SpeakingPrompt | null>(
    HSK2_SPEAKING_PROMPTS[0] || null
  );

  const isHsk2 = level === "hsk2";

  return (
    <div className="space-y-8">
      {/* Header & Chuyển đổi HSK 1 / HSK 2 */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b ${
          isHsk2 ? "border-sky-950/15" : "border-emerald-950/10"
        }`}
      >
        <div>
          <div
            className={`flex items-center gap-2 text-xs font-medium uppercase tracking-widest ${
              isHsk2 ? "text-sky-900" : "text-emerald-800"
            }`}
          >
            <span>Kho Tranh Luyện Nói Cuối Kì</span>
            <span aria-hidden="true">·</span>
            <span>{isHsk2 ? "CHN123 (HSK 2)" : "CHN113 (HSK 1)"}</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            {isHsk2
              ? `Tranh Luyện Nói HSK 2 (${HSK2_SPEAKING_PROMPTS.length} Đề Duy Nhất)`
              : `Visual Speaking Practice Gallery (${SPEAKING_PROMPTS.length} Đề Tranh)`}
          </h2>
        </div>

        <LevelSwitcher
          level={level}
          onChange={onChangeLevel}
          hsk1CountLabel={`${SPEAKING_PROMPTS.length} tranh`}
          hsk2CountLabel={`${HSK2_SPEAKING_PROMPTS.length} tranh`}
        />
      </div>

      {/* Thông báo nguyên tắc KHÔNG hiển thị câu trả lời mẫu */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
          <strong className="font-bold">Lưu ý sư phạm thi vấn đáp:</strong>{" "}
          Phần tranh luyện nói{" "}
          <strong>KHÔNG hiển thị câu trả lời mẫu</strong> để bạn tự rèn luyện
          phản xạ nhìn tranh đặt câu.
          {isHsk2
            ? " Bộ CHN123 gồm 22 bức tranh duy nhất (đã lọc bỏ các trang trùng lặp trong file PDF gốc), giữ nguyên từ khóa gốc có trên ảnh."
            : " Gợi ý nói từ 3 đến 5 câu theo chủ đề: giới thiệu bản thân, gia đình, thời gian, vị trí đồ vật, mua sắm..."}
        </div>
      </div>

      {/* ================= HSK 1 (GIỮ NGUYÊN 26 ĐỀ TRANH CHN113) ================= */}
      {!isHsk2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
            {selectedHsk1 ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono font-semibold text-emerald-800">
                      Trang {selectedHsk1.page} / {SPEAKING_PROMPTS.length} · Đề số #{selectedHsk1.number}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-stone-900 mt-0.5">
                      {selectedHsk1.title}
                    </h3>
                  </div>
                  <span className="text-xs text-stone-600 shrink-0">
                    {selectedHsk1.topic}
                  </span>
                </div>

                <div className="w-full bg-stone-100 rounded-xl overflow-hidden border border-stone-200 relative aspect-4/3 flex items-center justify-center">
                  <img
                    src={selectedHsk1.imageSrc}
                    alt={selectedHsk1.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                    Từ vựng HSK 1 gợi ý cho bức tranh này:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedHsk1.suggestedVocab.map((w, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => speakText(w)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-colors"
                        title="Bấm để nghe phát âm từ vựng"
                      >
                        <span className="font-serif font-bold">{w}</span>
                        <Volume2 className="w-3 h-3 text-emerald-700" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1">
                  <div className="font-semibold text-stone-800">
                    Gợi ý cấu trúc nói (3–5 câu):
                  </div>
                  <div>1. Đây là ai / đồ vật gì? (这是...)</div>
                  <div>2. Đang ở đâu / vào lúc mấy giờ? (在... / 现在...)</div>
                  <div>3. Đang làm gì? (在做什么... / 想...)</div>
                  <div>4. Cảm nghĩ hoặc đặc điểm (很好 / 很喜欢 / 很好吃...)</div>
                </div>
              </>
            ) : (
              <div className="text-center py-20 text-stone-400">
                Chọn một bức tranh bên phải để bắt đầu luyện tập
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-600 uppercase tracking-wider px-1">
              <span>Toàn bộ {SPEAKING_PROMPTS.length} đề tranh CHN113</span>
              <span>Bấm để xem</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 max-h-[640px] overflow-y-auto pr-1">
              {SPEAKING_PROMPTS.map((p) => {
                const isSelected = selectedHsk1?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedHsk1(p)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-2 transition-all group ${
                      isSelected
                        ? "bg-emerald-50 border-emerald-600 ring-2 ring-emerald-600/20 shadow-xs"
                        : "bg-white hover:bg-stone-50 border-stone-200"
                    }`}
                  >
                    <div className="w-full aspect-4/3 bg-stone-100 rounded-lg overflow-hidden border border-stone-200">
                      <img
                        src={p.imageSrc}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-emerald-800">
                        Đề số #{p.number}
                      </div>
                      <div className="text-xs font-medium text-stone-800 line-clamp-1">
                        {p.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= HSK 2 (22 ĐỀ TRANH CHN123 DUY NHẤT) ================= */}
      {isHsk2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
            {selectedHsk2 ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-sky-900 tabular-nums">
                      Tranh {selectedHsk2.number} / {HSK2_SPEAKING_PROMPTS.length} · CHN123
                    </span>
                    <h3 className="text-lg font-serif font-bold text-stone-900 mt-0.5">
                      {selectedHsk2.title}
                    </h3>
                  </div>
                  <span className="text-xs text-sky-900/80 font-medium shrink-0">
                    {selectedHsk2.topic}
                  </span>
                </div>

                <div className="w-full bg-white rounded-xl overflow-hidden border border-stone-200 relative aspect-4/3 flex items-center justify-center p-2">
                  <img
                    src={selectedHsk2.imageSrc}
                    alt={selectedHsk2.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                {selectedHsk2.slideKeywords &&
                  selectedHsk2.slideKeywords.length > 0 && (
                    <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-200/80 text-xs text-sky-950 space-y-1">
                      <div className="font-semibold text-sky-900">
                        Từ khóa có sẵn trên ảnh gốc:
                      </div>
                      <div className="font-serif text-sm">
                        {selectedHsk2.slideKeywords.join(" · ")}
                      </div>
                    </div>
                  )}

                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                    Từ vựng HSK 2 gợi ý để tự đặt câu:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedHsk2.suggestedVocab.map((w, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => speakText(w)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 text-sky-950 border border-sky-200 rounded-lg text-xs font-medium hover:bg-sky-100 transition-colors"
                        title="Bấm để nghe phát âm từ vựng"
                      >
                        <span className="font-serif font-bold">{w}</span>
                        <Volume2 className="w-3 h-3 text-sky-800" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1">
                  <div className="font-semibold text-stone-800">
                    Gợi ý khung nói HSK 2 (4–6 câu):
                  </div>
                  <div>1. Bối cảnh thời gian / thời tiết / địa điểm (的时候 / 离...远近 / 外面...)</div>
                  <div>2. Nhân vật &amp; hành động đang diễn ra (正在... / 准备... / 开始...)</div>
                  <div>3. Nguyên nhân – kết quả hoặc so sánh (因为...所以... / 比... / 有点儿...)</div>
                  <div>4. Đề nghị, hy vọng hoặc cảm nhận (我觉得... / 希望... / ...吧)</div>
                </div>
              </>
            ) : (
              <div className="text-center py-20 text-stone-400">
                Chọn một bức tranh bên phải để bắt đầu luyện tập
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-600 uppercase tracking-wider px-1">
              <span>Toàn bộ {HSK2_SPEAKING_PROMPTS.length} đề tranh CHN123</span>
              <span>Bấm để xem</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 max-h-[640px] overflow-y-auto pr-1">
              {HSK2_SPEAKING_PROMPTS.map((p) => {
                const isSelected = selectedHsk2?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedHsk2(p)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-2 transition-all group ${
                      isSelected
                        ? "bg-sky-50 border-sky-700 ring-2 ring-sky-700/20 shadow-xs"
                        : "bg-white hover:bg-stone-50 border-stone-200"
                    }`}
                  >
                    <div className="w-full aspect-4/3 bg-white rounded-lg overflow-hidden border border-stone-200">
                      <img
                        src={p.imageSrc}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-sky-900 tabular-nums">
                        Tranh #{p.number}
                      </div>
                      <div className="text-xs font-medium text-stone-800 line-clamp-1">
                        {p.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
