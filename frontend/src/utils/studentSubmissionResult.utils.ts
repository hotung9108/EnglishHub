import type { SubmissionDetail, SubmittedAnswerItem } from '../api/services/submission.service';
import type { StudentAnnotationCategory } from './annotationCategory.utils';
import { extractAnswerContentText } from './annotationSnippet.utils';

export interface DisplayAnnotation {
  id: number;
  type: StudentAnnotationCategory;
  badgeLabel: string;
  original: string;
  suggestion: string | null;
  explanation: string;
  teacherNote?: string;
  approved: boolean;
  startOffset?: number;
  endOffset?: number;
}

export const ANNOTATION_FILTER_OPTIONS: ReadonlyArray<{
  category: StudentAnnotationCategory;
  labelKey: string;
}> = [
  { category: 'grammar', labelKey: 'studentResult.filterGrammar' },
  { category: 'vocabulary', labelKey: 'studentResult.filterVocab' },
  { category: 'cohesion', labelKey: 'studentResult.filterCohesion' },
  { category: 'punctuation', labelKey: 'studentResult.filterPunctuation' },
  { category: 'spelling', labelKey: 'studentResult.filterSpelling' },
  { category: 'pronunciation', labelKey: 'studentResult.filterPronunciation' },
  { category: 'fluency', labelKey: 'studentResult.filterFluency' },
  { category: 'positive', labelKey: 'studentResult.filterPositive' },
];

export interface QuestionDisplayItem {
  id: number;
  questionNumber: number;
  prompt: string;
  questionType: string;
  options: { key: string; text: string }[];
  studentAnswer: string;
  correctAnswer: string;
  isCorrect?: boolean;
  explanation?: string;
}

export function extractAnswerText(answers: SubmittedAnswerItem[] | undefined): string {
  return extractAnswerContentText(answers);
}

export function resolveRetryModuleId(
  modules: SubmissionDetail['modules'] | undefined,
  selectedModuleId: number | null,
  moduleDetailId: number | undefined,
): number | null {
  if (!modules?.length) return null;

  return modules.find(module => module.id === selectedModuleId)?.id
    ?? modules.find(module => module.id === moduleDetailId)?.id
    ?? modules[0]?.id
    ?? null;
}
