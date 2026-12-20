import { QUESTIONS_PART_1 } from './part1';
import { QUESTIONS_PART_2 } from './part2';
import { QUESTIONS_PART_3 } from './part3';
import type { Question } from '../../types/trainer';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export function getQuestionsByChapter(chapterId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionById(questionId: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === questionId);
}
