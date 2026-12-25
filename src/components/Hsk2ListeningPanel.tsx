import React, { useState, useEffect, useRef } from "react";
import { HSK2_LISTENING_LESSONS, Hsk2ListeningLesson } from "../data/hsk2Listening";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  AlertCircle,
  Clock
} from "lucide-react";

const STORAGE_HSK2_COMPLETED_KEY = "hsk2_listening_completed";
const SPEED_OPTIONS = [0.75, 1, 1.25];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLessonRanges(lessonNumbers: number[]): string {
  if (lessonNumbers.length === 0) return "";
  const sorted = [...lessonNumbers].sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push(start === end ? `Bài ${start}` : `Bài ${start} – Bài ${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push(start === end ? `Bài ${start}` : `Bài ${start} – Bài ${end}`);
  return ranges.join(", ");
}

export const Hsk2ListeningPanel: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(HSK2_LISTENING_LESSONS[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HSK2_COMPLETED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // Form panel state
  const [showEmbeddedForm, setShowEmbeddedForm] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [iframeLoading, setIframeLoading] = useState(true);

  const activeIndex = Math.max(
    0,
    HSK2_LISTENING_LESSONS.findIndex((l) => l.id === selectedId)
  );
  const activeLesson: Hsk2ListeningLesson = HSK2_LISTENING_LESSONS[activeIndex];
  const readyLessons = HSK2_LISTENING_LESSONS.filter((l) => Boolean(l.audioSrc));
  const readyAudioCount = readyLessons.length;
  const readyRangeLabel = formatLessonRanges(readyLessons.map((l) => l.lessonNumber));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HSK2_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    const audio = audioRef.current;
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
    setIframeLoading(true);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      if (activeLesson.audioSrc) {
        audio.load();
        audio.playbackRate = playbackRate;
        audio.muted = isMuted;
      }
    }
  }, [activeLesson.id]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio || !activeLesson.audioSrc) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        setAudioError(false);
      } catch {
        setAudioError(true);
        setIsPlaying(false);
      }
    }
  };

  const skipSeconds = (delta: number) => {
    const audio = audioRef.current;
    if (!audio || !activeLesson.audioSrc) return;
    const target = Math.min(
      Math.max(0, audio.currentTime + delta),
      duration || audio.duration || 0
    );
    audio.currentTime = target;
    setCurrentTime(target);
  };

  const handleRestart = () => {
    const audio = audioRef.current;
    if (!audio || !activeLesson.audioSrc) return;
    audio.currentTime = 0;
    setCurrentTime(0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyLink = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Fallback ignored if clipboard blocked in iframe
    }
  };

  const goToLesson = (index: number) => {
    if (index >= 0 && index < HSK2_LISTENING_LESSONS.length) {
      setSelectedId(HSK2_LISTENING_LESSONS[index].id);
    }
  };

  const isCompleted = completedIds.includes(activeLesson.id);
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Tóm tắt trạng thái tài liệu HSK 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-sky-50/80 border border-sky-200 rounded-xl text-xs text-sky-950">
        <div>
          <span className="font-bold text-sky-900">
            {readyAudioCount}/{HSK2_LISTENING_LESSONS.length} bài đã có file nghe MP3
            {readyRangeLabel ? ` (${readyRangeLabel})` : ""}
          </span>
          <span className="mx-1.5 text-sky-400">·</span>
          <span className="text-sky-800">
            {readyAudioCount < HSK2_LISTENING_LESSONS.length
              ? `${HSK2_LISTENING_LESSONS.length - readyAudioCount} bài còn lại đang chờ bổ sung file nghe, link Google Form đã sẵn sàng cho cả ${HSK2_LISTENING_LESSONS.length} bài.`
              : `Đã đầy đủ file nghe MP3 và link Google Form cho cả ${HSK2_LISTENING_LESSONS.length} bài.`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0 px-3 py-1.5 bg-white border border-sky-200 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-sky-700" />
          <span className="font-semibold text-stone-700">
            Tiến độ HSK 2:{" "}
            <span className="font-mono text-sky-900 font-bold">
              {completedIds.length} / {HSK2_LISTENING_LESSONS.length}
            </span>
          </span>
        </div>
      </div>

      {/* Bộ chọn nhanh 15 bài (Bài 1 -> Bài 15) */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Chọn bài luyện nghe HSK 2
          </span>
          <span className="text-xs text-stone-500 font-mono">
            Đang chọn: Bài {activeLesson.lessonNumber}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {HSK2_LISTENING_LESSONS.map((lesson) => {
            const active = lesson.id === activeLesson.id;
            const done = completedIds.includes(lesson.id);
            const hasAudio = Boolean(lesson.audioSrc);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`text-left px-3 py-2 rounded-xl border transition-all flex flex-col gap-0.5 ${
                  active
                    ? "bg-sky-900 text-white border-sky-950 shadow-xs"
                    : done
                    ? "bg-sky-50/80 text-stone-800 border-sky-200 hover:border-sky-400"
                    : hasAudio
                    ? "bg-stone-50/70 text-stone-700 border-stone-200 hover:bg-stone-100 hover:border-stone-300"
                    : "bg-stone-50/40 text-stone-600 border-dashed border-stone-300 hover:bg-stone-100/70"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-bold font-mono ${
                      active ? "text-amber-200" : "text-sky-900"
                    }`}
                  >
                    Bài {lesson.lessonNumber}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {!hasAudio && (
                      <Clock
                        className={`w-3 h-3 ${
                          active ? "text-sky-200" : "text-stone-400"
                        }`}
                        aria-label="Chờ bổ sung file nghe"
                      />
                    )}
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          active ? "text-amber-200" : "text-sky-700"
                        }`}
                      />
                    )}
                  </div>
                </div>
                <span
                  className={`text-xs font-serif truncate ${
                    active ? "text-white/95" : "text-stone-700"
                  }`}
                  title={`${lesson.hanziTitle} - ${lesson.viTitle}`}
                >
                  {lesson.hanziTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PHÍA TRÊN: Trình phát Audio luyện nghe HSK 2 */}
      <section
        aria-label="Trình phát audio luyện nghe HSK 2"
        className="lg:sticky lg:top-[68px] z-20 bg-white rounded-2xl border border-sky-900/15 p-4 sm:p-5 shadow-sm space-y-4"
      >
        {activeLesson.audioSrc && (
          <audio
            ref={audioRef}
            src={activeLesson.audioSrc}
            preload="metadata"
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration || 0);
            }}
            onTimeUpdate={(e) => {
              setCurrentTime(e.currentTarget.currentTime || 0);
            }}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setAudioError(true);
              setIsPlaying(false);
            }}
          />
        )}

        {/* Tiêu đề bài đang nghe & nút chuyển bài */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-900 text-white text-xs font-mono font-bold">
                HSK 2 · Bài {activeLesson.lessonNumber}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                {activeLesson.questionStructure}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 pt-1">
              <h3 className="text-xl font-serif font-bold text-stone-900">
                {activeLesson.hanziTitle}
              </h3>
              <span className="text-sm text-sky-900 font-medium">
                {activeLesson.pinyinTitle}
              </span>
              <span className="text-xs sm:text-sm text-stone-500">
                — {activeLesson.viTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goToLesson(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Bài trước</span>
            </button>
            <button
              type="button"
              onClick={() => goToLesson(activeIndex + 1)}
              disabled={activeIndex === HSK2_LISTENING_LESSONS.length - 1}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
            >
              <span>Bài sau</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Nếu có file nghe MP3 thì hiển thị trình phát, nếu chưa có thì hiển thị ô chờ bổ sung */}
        {activeLesson.audioSrc ? (
          <div className="bg-stone-50/90 border border-stone-200/80 rounded-xl p-3 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Nút Phát / Tua */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="w-11 h-11 rounded-full bg-sky-900 hover:bg-sky-950 text-white flex items-center justify-center shadow-xs transition-transform active:scale-95"
                  aria-label={isPlaying ? "Tạm dừng" : "Phát audio"}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => skipSeconds(-10)}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 text-xs font-semibold flex items-center gap-1 transition-colors"
                  title="Tua lùi 10 giây"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>-10s</span>
                </button>

                <button
                  type="button"
                  onClick={() => skipSeconds(10)}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 text-xs font-semibold flex items-center gap-1 transition-colors"
                  title="Tua tới 10 giây"
                >
                  <span>+10s</span>
                  <RotateCw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-100 text-xs font-medium hidden sm:flex items-center gap-1 transition-colors"
                  title="Nghe lại từ đầu"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Từ đầu</span>
                </button>
              </div>

              {/* Tốc độ phát & Âm lượng */}
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white border border-stone-200 rounded-lg p-0.5">
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPlaybackRate(rate)}
                      className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors ${
                        playbackRate === rate
                          ? "bg-sky-900 text-white"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="p-2 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors"
                  aria-label={isMuted ? "Bật tiếng" : "Tắt tiếng"}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-rose-600" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-sky-900" />
                  )}
                </button>
              </div>
            </div>

            {/* Thanh tiến trình kéo tua */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stone-600 w-11 shrink-0">
                {formatTime(currentTime)}
              </span>
              <div className="relative flex-1 flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  disabled={!duration}
                  aria-label="Thanh thời gian audio HSK 2"
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-sky-900 bg-stone-200"
                  style={{
                    background: `linear-gradient(to right, #0c4a6e ${progressPercent}%, #e7e5e4 ${progressPercent}%)`
                  }}
                />
              </div>
              <span className="text-xs font-mono text-stone-500 w-11 text-right shrink-0">
                {formatTime(duration)}
              </span>
            </div>

            {audioError && (
              <div className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  Không thể phát file audio tự động. Vui lòng thử bấm nút Phát lại hoặc kiểm tra kết nối.
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-xl border border-dashed border-sky-300 bg-sky-50/50 px-4 py-3.5 text-xs sm:text-sm text-sky-950">
            <Clock className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-sky-900">
                File nghe Bài {activeLesson.lessonNumber} đang chờ bổ sung
              </p>
              <p className="text-xs text-sky-800/90">
                Sau khi bạn gửi file MP3 cho Bài {activeLesson.lessonNumber}, trình phát audio sẽ hiển thị trực tiếp tại đây. Hiện tại bạn vẫn có thể mở trước phiếu Google Form điền đáp án bên dưới.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* PHÍA DƯỚI: Link điền đáp án & Form nhúng trực tiếp */}
      <section
        aria-label="Phiếu điền đáp án luyện nghe HSK 2"
        className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden"
      >
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-900">
              Phiếu Điền &amp; Kiểm Tra Đáp Án — HSK 2 · Bài {activeLesson.lessonNumber}
            </div>
            <p className="text-xs sm:text-sm text-stone-600">
              {activeLesson.audioSrc
                ? "Nghe file audio phía trên và điền đáp án vào biểu mẫu bên dưới để nộp bài và xem điểm trên Google Forms."
                : "Phiếu Google Form đã sẵn sàng. Khi bổ sung file nghe MP3, bạn có thể nghe và điền trực tiếp ngay trên cùng trang."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={activeLesson.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Mở Form Trong Tab Mới</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopyLink(activeLesson.formUrl, activeLesson.id)}
              className="px-3 py-2 rounded-xl bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {copiedId === activeLesson.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-sky-700" />
                  <span className="text-sky-900">Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleCompleted(activeLesson.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isCompleted
                  ? "bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100"
                  : "bg-white border-stone-200 text-stone-700 hover:bg-stone-100"
              }`}
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${
                  isCompleted ? "text-sky-700" : "text-stone-400"
                }`}
              />
              <span>{isCompleted ? "Đã hoàn thành" : "Đánh dấu đã xong"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowEmbeddedForm((prev) => !prev)}
              className="px-3 py-2 rounded-xl bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              {showEmbeddedForm ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Thu gọn Form</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hiện Form tại đây</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hiển thị trực tiếp link rõ ràng ngay dưới thanh công cụ */}
        <div className="px-4 sm:px-5 py-2.5 bg-amber-50/60 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-amber-900 shrink-0">
              Link điền đáp án Bài {activeLesson.lessonNumber}:
            </span>
            <a
              href={activeLesson.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sky-900 hover:text-sky-950 underline truncate"
            >
              {activeLesson.formUrl}
            </a>
          </div>
          <span className="text-amber-800/90">
            {activeLesson.requiresLogin ? (
              <>
                Form này yêu cầu đăng nhập Google — vui lòng bấm{" "}
                <strong>Mở Form Trong Tab Mới</strong> để làm bài.
              </>
            ) : (
              <>
                Nếu biểu mẫu không tải hoặc yêu cầu đăng nhập, hãy bấm{" "}
                <strong>Mở Form Trong Tab Mới</strong>.
              </>
            )}
          </span>
        </div>

        {/* Google Form nhúng */}
        {showEmbeddedForm && (
          <div className="relative bg-stone-50">
            {iframeLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF8F5]/80 z-10 pointer-events-none gap-2">
                <div className="w-6 h-6 border-2 border-sky-900 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-medium text-stone-600">
                  Đang tải phiếu đáp án HSK 2 Bài {activeLesson.lessonNumber}...
                </span>
              </div>
            )}
            <iframe
              key={activeLesson.id}
              src={activeLesson.embedFormUrl}
              title={`Phiếu điền đáp án HSK 2 Bài ${activeLesson.lessonNumber} - ${activeLesson.hanziTitle}`}
              onLoad={() => setIframeLoading(false)}
              className="w-full h-[760px] border-0 bg-white"
            />
          </div>
        )}
      </section>

      {/* Danh sách link nhanh toàn bộ 15 bài HSK 2 ở cuối */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Danh sách nhanh tất cả link đáp án HSK 2 (Bài 1 – Bài 15)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {HSK2_LISTENING_LESSONS.map((lesson) => {
            const isCurrent = lesson.id === activeLesson.id;
            const hasAudio = Boolean(lesson.audioSrc);
            return (
              <div
                key={lesson.id}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs ${
                  isCurrent
                    ? "bg-sky-50/80 border-sky-300"
                    : "bg-stone-50/60 border-stone-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(lesson.id)}
                  className="text-left min-w-0 flex-1 hover:text-sky-900 transition-colors flex items-center gap-1.5"
                >
                  <span className="font-mono font-bold text-sky-900 shrink-0">
                    Bài {lesson.lessonNumber}:
                  </span>
                  <span className="font-serif font-medium text-stone-800 truncate">
                    {lesson.hanziTitle}
                  </span>
                  {!hasAudio && (
                    <Clock
                      className="w-3 h-3 text-stone-400 shrink-0"
                      aria-label="Chờ file nghe"
                    />
                  )}
                </button>
                <a
                  href={lesson.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded-md bg-white border border-stone-200 hover:border-sky-400 text-sky-900 font-medium inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <span>Form</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
