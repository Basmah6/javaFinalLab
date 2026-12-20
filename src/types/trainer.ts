export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuestionMode = 'code' | 'mcq';

export type QuestionStyle =
  | 'Complete the Code'
  | 'Write a Method'
  | 'Write a Class'
  | 'Fix the Error'
  | 'Predict the Output'
  | 'Identify the Error'
  | 'Choose the Syntax'
  | 'Complete the Constructor'
  | 'Implement Inheritance'
  | 'Write Event Handler'
  | 'Complete Stream Pipeline'
  | 'Exception Handling'
  | 'Implement Synchronization'
  | 'Small Complete Program';

export interface ChapterMeta {
  id: string;
  order: number;
  label: string;
  title: string;
  sourceFile: string;
  topics: string[];
  summary: string;
}

export interface RequirementRule {
  id: string;
  label: string;
  /** At least one regex pattern (tested against comment-stripped, normalized code) must match */
  anyOf?: string[];
  /** All regex patterns must match */
  allOf?: string[];
  /** None of these regex patterns may match (e.g., forbidding Swing in Model or raw ArrayList) */
  noneOf?: string[];
  /** Optional raw-code check (preserves exact spacing/quotes if needed) */
  rawAnyOf?: string[];
  /** Flag for regexes, defaults to 'i' omitted (case-sensitive for Java!) */
  flags?: string;
  /** Short tip displayed when this requirement is missing or needs review */
  feedback: string;
  /** If true, failure marks 'review' instead of strictly missing (for complex open-ended requirements) */
  soft?: boolean;
}

export interface BaseQuestion {
  id: string;
  chapterId: string;
  mode: QuestionMode;
  difficulty: Difficulty;
  style: QuestionStyle;
  title: string;
  prompt: string;
  codeSnippet?: string;
  hint: string;
  explanation: string;
}

export interface CodeQuestion extends BaseQuestion {
  mode: 'code';
  starterCode?: string;
  solution: string;
  alternativeSolutions?: string[];
  /** Explicit rules for flexible structural evaluation */
  rules: RequirementRule[];
  /** Optional note telling students what structural checking verifies vs runtime execution */
  reviewNote?: string;
  /** Whether the answer is expected to have balanced braces/parens (true for full Java snippets/classes, false for short expressions) */
  checkSyntaxBalance?: boolean;
}

export interface McqOption {
  label: string;
  code?: string;
  reason?: string;
}

export interface McqQuestion extends BaseQuestion {
  mode: 'mcq';
  options: McqOption[];
  correctIndex: number;
}

export type Question = CodeQuestion | McqQuestion;

export type Verdict = 'correct' | 'partial' | 'review' | 'incorrect';

export interface RuleResult {
  id: string;
  label: string;
  status: 'pass' | 'review' | 'fail';
  feedback: string;
}

export interface EvaluationResult {
  verdict: Verdict;
  headline: 'Correct!' | 'Partially Correct.' | 'Review This Part.' | 'Incorrect.';
  summary: string;
  scoreRatio: number; // 0..1
  passedCount: number;
  totalCount: number;
  results: RuleResult[];
  syntaxWarning?: string;
  isStructuralCheck: true;
}

export interface QuestionProgress {
  completed: boolean;
  isCorrect: boolean;
  lastVerdict?: Verdict;
  attempts: number;
  lastAnswer?: string;
  lastSelectedIndex?: number;
  updatedAt: number;
  /** True if answered wrong at least once and not yet mastered */
  needsReview: boolean;
}

export interface ExamResult {
  id: string;
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  partialCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scorePercent: number;
  timeLimitMinutes: number;
  timeUsedSeconds: number;
  chapterIds: string[];
  questionIds: string[];
  wrongQuestionIds: string[];
}

export interface TrainerState {
  version: number;
  progress: Record<string, QuestionProgress>;
  examHistory: ExamResult[];
  lastChapterId: string | null;
  lastQuestionId: string | null;
  preferredMode: 'all' | 'code' | 'mcq';
}

export type AppView = 'dashboard' | 'chapter' | 'all-practice' | 'mistakes' | 'exam';
