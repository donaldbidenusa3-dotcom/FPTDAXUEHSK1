export type Hsk2ExerciseCategory =
  | "rearrange"
  | "underline_question"
  | "qa"
  | "trans_vi_zh"
  | "reading_tf"
  | "reading_match";

export interface Hsk2ExerciseItem {
  id: string;
  type: "rearrange" | "underline_question" | "qa" | "trans_vi_zh";
  lesson: string;            // "Bài 1", "Bài 2", ..., "Bài 12", "Bài 4+5", "CQ2"
  source: string;            // Nguồn tài liệu
  prompt: string;            // Đề bài chính
  underlinePart?: string;    // Phần gạch chân (cho dạng đặt câu hỏi)
  pinyin?: string;           // Pinyin đề bài (nếu có)
  hint?: string;             // Từ gợi ý trong ngoặc / lưu ý
  scrambledWords?: string[]; // Mảng từ rời (cho dạng sắp xếp)
  expectedAnswer: string;    // Đáp án chuẩn HSK 2
  altAnswers?: string[];     // Đáp án tương đương hợp lệ khác
  expectedPinyin?: string;   // Pinyin đáp án
  explanation?: string;      // Giải thích ngữ pháp / lưu ý
}

export interface Hsk2ReadingTfItem {
  id: string;
  lessonGroup: "Bài 1–6" | "Bài 7–12";
  number: number;
  passage: string;
  passageVi: string;
  statement: string;
  statementVi: string;
  isTrue: boolean;
  explanation: string;
}

export interface Hsk2ReadingMatchSet {
  id: string;
  lessonGroup: "Bài 1–6" | "Bài 7–12";
  setNumber: number;
  title: string;
  leftItems: { num: number; text: string; vi: string }[];
  rightItems: { key: string; text: string; vi: string }[];
  answers: Record<number, string>;
  note?: string;
}
