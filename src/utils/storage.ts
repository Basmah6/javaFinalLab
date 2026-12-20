import type { ExamResult, QuestionProgress, TrainerState, Verdict } from '../types/trainer';

const STORAGE_KEY = 'cs4108_java_trainer_v1';

const DEFAULT_STATE: TrainerState = {
  version: 1,
  progress: {},
  examHistory: [],
  lastChapterId: null,
  lastQuestionId: null,
  preferredMode: 'all',
};

export function loadTrainerState(): TrainerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<TrainerState>;
    return {
      version: 1,
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      lastChapterId: typeof parsed.lastChapterId === 'string' ? parsed.lastChapterId : null,
      lastQuestionId: typeof parsed.lastQuestionId === 'string' ? parsed.lastQuestionId : null,
      preferredMode:
        parsed.preferredMode === 'code' || parsed.preferredMode === 'mcq' || parsed.preferredMode === 'all'
          ? parsed.preferredMode
          : 'all',
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveTrainerState(state: TrainerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearTrainerState(): TrainerState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_STATE };
}

export function recordQuestionAttempt(
  state: TrainerState,
  questionId: string,
  chapterId: string,
  options: {
    verdict: Verdict;
    isCorrect: boolean;
    lastAnswer?: string;
    lastSelectedIndex?: number;
  }
): TrainerState {
  const prev: QuestionProgress | undefined = state.progress[questionId];
  const updated: QuestionProgress = {
    completed: true,
    isCorrect: options.isCorrect,
    lastVerdict: options.verdict,
    attempts: (prev?.attempts ?? 0) + 1,
    lastAnswer: options.lastAnswer ?? prev?.lastAnswer,
    lastSelectedIndex:
      options.lastSelectedIndex !== undefined ? options.lastSelectedIndex : prev?.lastSelectedIndex,
    updatedAt: Date.now(),
    needsReview: !options.isCorrect,
  };

  const nextState: TrainerState = {
    ...state,
    progress: {
      ...state.progress,
      [questionId]: updated,
    },
    lastChapterId: chapterId,
    lastQuestionId: questionId,
  };
  saveTrainerState(nextState);
  return nextState;
}

export function recordExamResult(state: TrainerState, result: ExamResult): TrainerState {
  const nextState: TrainerState = {
    ...state,
    examHistory: [result, ...state.examHistory].slice(0, 20),
  };
  saveTrainerState(nextState);
  return nextState;
}

export function updatePreferredMode(
  state: TrainerState,
  mode: 'all' | 'code' | 'mcq'
): TrainerState {
  const nextState: TrainerState = {
    ...state,
    preferredMode: mode,
  };
  saveTrainerState(nextState);
  return nextState;
}

export function updateLastVisited(
  state: TrainerState,
  chapterId: string | null,
  questionId: string | null
): TrainerState {
  const nextState: TrainerState = {
    ...state,
    lastChapterId: chapterId,
    lastQuestionId: questionId,
  };
  saveTrainerState(nextState);
  return nextState;
}
