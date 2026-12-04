import { extractAnnotationSnippet } from './annotationSnippet.utils';

export const getFileNameFromKey = (storageKey: string): string => {
  const baseName = storageKey.split('/').pop();
  return baseName || storageKey;
};

export interface AnnotationRequestContext {
  generation: number;
  moduleId: number | null;
  answerId: number | null;
  isLoading: boolean;
}

export interface AnnotationDataContext {
  moduleId: number;
  answerId: number | null;
}

export const FEEDBACK_TEMPLATE_VI = `### 1. Điểm mạnh & Khen ngợi
- Hoàn thành đầy đủ nội dung theo yêu cầu đề bài.

### 2. Điểm cần khắc phục
- Cần chú ý thêm về cấu trúc câu và độ chính xác từ vựng.

### 3. Đề xuất luyện tập
- Ôn tập lại các điểm ngữ pháp trọng tâm và luyện tập thêm bài tập tương tự.`;

export const FEEDBACK_TEMPLATE_EN = `### 1. Strengths & Commendations
- Completed all required tasks clearly.

### 2. Areas for Improvement
- Pay closer attention to sentence structure and lexical precision.

### 3. Actionable Next Steps
- Review key grammatical rules and practice vocabulary drills.`;

export const extractSubmissionSnippet = (
  transcriptText: string | null | undefined,
  studentAnswerText: string,
  start?: number,
  end?: number
): string | null => {
  const baseText = transcriptText || (studentAnswerText.trim().length > 0 ? studentAnswerText : null);
  if (!baseText) return null;
  const res = extractAnnotationSnippet(baseText, start, end, '');
  return res.length > 0 ? res : null;
};
