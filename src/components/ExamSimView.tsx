import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Flag,
  RotateCcw,
} from 'lucide-react';
import type {
  ChapterMeta,
  EvaluationResult,
  ExamResult,
  Question,
  TrainerState,
} from '../types/trainer';
import { evaluateJavaAnswer } from '../utils/javaEvaluator';
import { CodeBlock, InlineJavaCode } from './CodeBlock';
import { ConfirmModal } from './ConfirmModal';
import { RichPrompt, RichText } from './RichText';

interface ExamSimViewProps {
  chapters: ChapterMeta[];
  allQuestions: Question[];
  state: TrainerState;
  onFinishExam: (
    result: ExamResult,
    perQuestionUpdates: {
      question: Question;
      verdict: 'correct' | 'partial' | 'review' | 'incorrect';
      isCorrect: boolean;
      lastAnswer?: string;
      lastSelectedIndex?: number;
    }[]
  ) => void;
  onBack: () => void;
}

type ExamPhase = 'setup' | 'running' | 'results';

interface GradedItem {
  question: Question;
  status: 'correct' | 'partial' | 'incorrect' | 'unanswered';
  studentCode?: string;
  studentMcqIndex?: number;
  evalResult?: EvaluationResult;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  chapters,
  allQuestions,
  state,
  onFinishExam,
  onBack,
}) => {
  // Setup state
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [examLength, setExamLength] = useState<number>(10);
  const [timeLimitMin, setTimeLimitMin] = useState<number>(20);
  const [mixMode, setMixMode] = useState<'mixed' | 'code' | 'mcq'>('mixed');
  const [selectedChapters, setSelectedChapters] = useState<string[]>(chapters.map((c) => c.id));

  // Running state
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [codeAnswers, setCodeAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [startTimestamp, setStartTimestamp] = useState(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  // Results state
  const [gradedItems, setGradedItems] = useState<GradedItem[]>([]);
  const [lastExamResult, setLastExamResult] = useState<ExamResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'incorrect' | 'all'>('incorrect');

  const timerRef = useRef<number | null>(null);
  const chapterMap = useMemo(() => {
    const map = new Map<string, ChapterMeta>();
    chapters.forEach((c) => map.set(c.id, c));
    return map;
  }, [chapters]);

  const eligiblePool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (!selectedChapters.includes(q.chapterId)) return false;
      if (mixMode !== 'mixed' && q.mode !== mixMode) return false;
      return true;
    });
  }, [allQuestions, selectedChapters, mixMode]);

  const submitExam = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setConfirmSubmitOpen(false);

    const usedSeconds = Math.max(
      1,
      Math.min(timeLimitMin * 60, Math.round((Date.now() - startTimestamp) / 1000))
    );

    const items: GradedItem[] = [];
    const updates: {
      question: Question;
      verdict: 'correct' | 'partial' | 'review' | 'incorrect';
      isCorrect: boolean;
      lastAnswer?: string;
      lastSelectedIndex?: number;
    }[] = [];

    let correctCount = 0;
    let partialCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    let earnedPoints = 0;
    const wrongIds: string[] = [];

    for (const q of examQuestions) {
      if (q.mode === 'mcq') {
        const picked = mcqAnswers[q.id];
        if (picked === undefined) {
          unansweredCount++;
          wrongIds.push(q.id);
          items.push({ question: q, status: 'unanswered' });
        } else if (picked === q.correctIndex) {
          correctCount++;
          earnedPoints += 1;
          items.push({ question: q, status: 'correct', studentMcqIndex: picked });
          updates.push({
            question: q,
            verdict: 'correct',
            isCorrect: true,
            lastSelectedIndex: picked,
          });
        } else {
          incorrectCount++;
          wrongIds.push(q.id);
          items.push({ question: q, status: 'incorrect', studentMcqIndex: picked });
          updates.push({
            question: q,
            verdict: 'incorrect',
            isCorrect: false,
            lastSelectedIndex: picked,
          });
        }
      } else {
        const text = (codeAnswers[q.id] ?? '').trim();
        const starter = (q.starterCode ?? '').trim();
        if (!text || text === starter) {
          unansweredCount++;
          wrongIds.push(q.id);
          items.push({ question: q, status: 'unanswered', studentCode: text });
        } else {
          const ev = evaluateJavaAnswer(q, text);
          if (ev.verdict === 'correct') {
            correctCount++;
            earnedPoints += 1;
            items.push({ question: q, status: 'correct', studentCode: text, evalResult: ev });
            updates.push({
              question: q,
              verdict: 'correct',
              isCorrect: true,
              lastAnswer: text,
            });
          } else if (ev.verdict === 'partial' || ev.verdict === 'review') {
            partialCount++;
            earnedPoints += ev.scoreRatio;
            wrongIds.push(q.id);
            items.push({ question: q, status: 'partial', studentCode: text, evalResult: ev });
            updates.push({
              question: q,
              verdict: ev.verdict,
              isCorrect: false,
              lastAnswer: text,
            });
          } else {
            incorrectCount++;
            wrongIds.push(q.id);
            items.push({ question: q, status: 'incorrect', studentCode: text, evalResult: ev });
            updates.push({
              question: q,
              verdict: 'incorrect',
              isCorrect: false,
              lastAnswer: text,
            });
          }
        }
      }
    }

    const total = examQuestions.length || 1;
    const scorePercent = Math.round((earnedPoints / total) * 100);

    const result: ExamResult = {
      id: `exam-${Date.now()}`,
      timestamp: Date.now(),
      totalQuestions: examQuestions.length,
      correctCount,
      partialCount,
      incorrectCount,
      unansweredCount,
      scorePercent,
      timeLimitMinutes: timeLimitMin,
      timeUsedSeconds: usedSeconds,
      chapterIds: selectedChapters,
      questionIds: examQuestions.map((q) => q.id),
      wrongQuestionIds: wrongIds,
    };

    setGradedItems(items);
    setLastExamResult(result);
    setReviewFilter(wrongIds.length > 0 ? 'incorrect' : 'all');
    setPhase('results');
    onFinishExam(result, updates);
  };

  // Countdown timer effect
  useEffect(() => {
    if (phase !== 'running') return;
    timerRef.current = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerRef.current ?? undefined);
          timerRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [phase]);

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (phase === 'running' && remainingSeconds === 0 && examQuestions.length > 0) {
      submitExam();
    }
  }, [phase, remainingSeconds]);

  const startExam = () => {
    if (eligiblePool.length === 0) return;
    const count = Math.min(examLength, eligiblePool.length);

    let chosen: Question[];
    if (mixMode === 'mixed') {
      const codePool = shuffle(eligiblePool.filter((q) => q.mode === 'code'));
      const mcqPool = shuffle(eligiblePool.filter((q) => q.mode === 'mcq'));
      const halfCode = Math.min(codePool.length, Math.ceil(count * 0.5));
      const halfMcq = Math.min(mcqPool.length, count - halfCode);
      const picked = [...codePool.slice(0, halfCode), ...mcqPool.slice(0, halfMcq)];
      if (picked.length < count) {
        const usedIds = new Set(picked.map((p) => p.id));
        const rest = shuffle(eligiblePool.filter((q) => !usedIds.has(q.id)));
        picked.push(...rest.slice(0, count - picked.length));
      }
      chosen = shuffle(picked);
    } else {
      chosen = shuffle(eligiblePool).slice(0, count);
    }

    const initialCode: Record<string, string> = {};
    chosen.forEach((q) => {
      if (q.mode === 'code' && q.starterCode) {
        initialCode[q.id] = q.starterCode;
      }
    });

    setExamQuestions(chosen);
    setCurrentIdx(0);
    setMcqAnswers({});
    setCodeAnswers(initialCode);
    setFlagged({});
    setRemainingSeconds(timeLimitMin * 60);
    setStartTimestamp(Date.now());
    setPhase('running');
  };

  const toggleChapter = (id: string) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const isAnswered = (q: Question): boolean => {
    if (q.mode === 'mcq') return mcqAnswers[q.id] !== undefined;
    const val = (codeAnswers[q.id] ?? '').trim();
    const starter = (q.starterCode ?? '').trim();
    return val.length > 0 && val !== starter;
  };

  const answeredCount = examQuestions.filter(isAnswered).length;

  // =========================================================================
  // PHASE 1: SETUP
  // =========================================================================
  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="rounded-2xl bg-surface border border-line shadow-sm p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-accent-ink">Practical Exam Simulation</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Configure Your Mock Practical Exam
            </h1>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
              Questions are randomly selected across your chosen CS4108 labs. No hints or answers
              are revealed during the countdown — full grading, explanations, and model solutions
              appear after submission.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-line">
            {/* Length */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-ink">Exam Length</label>
              <div className="grid grid-cols-2 gap-2">
                {[5, 10, 15, 20].map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setExamLength(len)}
                    className={`rounded-xl border px-3 py-2 text-sm font-medium transition-colors tabular-nums cursor-pointer ${
                      examLength === len
                        ? 'border-accent bg-accent-soft text-accent-ink'
                        : 'border-line bg-surface text-ink-secondary hover:bg-surface-muted'
                    }`}
                  >
                    {len} Qs
                  </button>
                ))}
              </div>
            </div>

            {/* Time Limit */}
            <div className="space-y-2">
              <label htmlFor="exam-time" className="block text-xs font-semibold text-ink">
                Time Limit
              </label>
              <select
                id="exam-time"
                value={timeLimitMin}
                onChange={(e) => setTimeLimitMin(Number(e.target.value))}
                className="w-full rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm text-ink cursor-pointer"
              >
                <option value={10}>10 minutes</option>
                <option value={20}>20 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
              <p className="text-[11px] text-ink-muted">Auto-submits when time expires.</p>
            </div>

            {/* Question Mix */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-ink">Question Mix</label>
              <div className="space-y-1.5">
                {(
                  [
                    { id: 'mixed', label: 'Mixed (Write + Choose Code)' },
                    { id: 'code', label: 'Write the Code Only' },
                    { id: 'mcq', label: 'Choose the Code Only' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMixMode(opt.id)}
                    className={`w-full text-left rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      mixMode === opt.id
                        ? 'border-accent bg-accent-soft text-accent-ink'
                        : 'border-line bg-surface text-ink-secondary hover:bg-surface-muted'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chapter Selection */}
          <div className="space-y-3 pt-4 border-t border-line">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink">
                Included Chapters ({selectedChapters.length}/{chapters.length})
              </span>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedChapters(chapters.map((c) => c.id))}
                  className="font-medium text-accent hover:text-accent-hover cursor-pointer"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapters([])}
                  className="font-medium text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {chapters.map((ch) => {
                const checked = selectedChapters.includes(ch.id);
                return (
                  <label
                    key={ch.id}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${
                      checked
                        ? 'border-accent/50 bg-accent-soft/40'
                        : 'border-line bg-surface hover:bg-surface-muted/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChapter(ch.id)}
                      className="mt-0.5 accent-[#5658C9]"
                    />
                    <span className="text-xs leading-snug">
                      <span className="font-semibold text-ink block">{ch.label}</span>
                      <span className="text-ink-secondary">{ch.title}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-line">
            <p className="text-xs text-ink-muted tabular-nums">
              {eligiblePool.length} matching questions available in selected labs.
              {eligiblePool.length > 0 && eligiblePool.length < examLength
                ? ` Exam will include ${eligiblePool.length} questions.`
                : ''}
            </p>
            <button
              type="button"
              disabled={eligiblePool.length === 0}
              onClick={startExam}
              className="rounded-xl bg-accent px-6 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Exam Simulation
            </button>
          </div>
        </div>

        {/* Past Exam History */}
        {state.examHistory.length > 0 && (
          <section className="rounded-2xl bg-surface border border-line p-6 space-y-3">
            <h2 className="text-base font-semibold text-ink">Previous Exam Results</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-line text-xs text-ink-muted">
                    <th className="py-2 pr-4 font-medium">Date</th>
                    <th className="py-2 pr-4 font-medium">Score</th>
                    <th className="py-2 pr-4 font-medium">Correct</th>
                    <th className="py-2 pr-4 font-medium">Partial</th>
                    <th className="py-2 pr-4 font-medium">Incorrect / Blank</th>
                    <th className="py-2 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70 tabular-nums">
                  {state.examHistory.map((ex) => (
                    <tr key={ex.id}>
                      <td className="py-2 pr-4 text-ink-secondary">
                        {new Date(ex.timestamp).toLocaleDateString()}
                      </td>
                      <td className="py-2 pr-4 font-semibold text-ink">{ex.scorePercent}%</td>
                      <td className="py-2 pr-4 text-ink-secondary">{ex.correctCount}</td>
                      <td className="py-2 pr-4 text-ink-secondary">{ex.partialCount}</td>
                      <td className="py-2 pr-4 text-ink-secondary">
                        {ex.incorrectCount + ex.unansweredCount}
                      </td>
                      <td className="py-2 text-ink-secondary">{formatTime(ex.timeUsedSeconds)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: RUNNING EXAM
  // =========================================================================
  if (phase === 'running') {
    const q = examQuestions[currentIdx];
    const isLowTime = remainingSeconds <= 120;
    const letters = ['A', 'B', 'C', 'D'];

    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 space-y-5">
        {/* Top exam bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface border border-line px-5 py-3.5 shadow-sm">
          <div className="text-sm">
            <span className="font-semibold text-ink">
              Question {currentIdx + 1} of {examQuestions.length}
            </span>
            <span className="text-ink-muted ml-2 tabular-nums">
              · {answeredCount} answered
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-2 font-mono text-sm font-semibold tabular-nums ${
              isLowTime ? 'text-wrong' : 'text-ink'
            }`}
            aria-live="polite"
          >
            <Clock className="h-4 w-4" />
            <span>{formatTime(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="rounded-xl bg-accent px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Submit Exam
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
          {/* Navigator */}
          <aside className="rounded-2xl bg-surface border border-line p-4 space-y-3">
            <p className="text-xs font-semibold text-ink">Question Navigator</p>
            <div className="grid grid-cols-5 gap-1.5">
              {examQuestions.map((item, idx) => {
                const done = isAnswered(item);
                const isFlag = !!flagged[item.id];
                const isCur = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative h-9 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      isCur
                        ? 'border-accent bg-accent text-white'
                        : done
                        ? 'border-accent/40 bg-accent-soft text-accent-ink'
                        : 'border-line bg-surface text-ink-secondary hover:bg-surface-muted'
                    }`}
                  >
                    {idx + 1}
                    {isFlag && (
                      <span
                        className="absolute top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-partial"
                        aria-label="Flagged"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-ink-muted leading-relaxed">
              Answers and hints remain hidden until you submit the exam.
            </p>
          </aside>

          {/* Question Area */}
          <div className="rounded-2xl bg-surface border border-line shadow-sm p-5 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-ink-muted">
                  <span className="font-medium text-accent-ink">
                    {q.mode === 'code' ? 'Write the Code' : 'Choose the Code'}
                  </span>{' '}
                  · {q.difficulty} · {q.style}
                </p>
                <h2 className="text-xl font-semibold text-ink leading-snug">
                  <RichText text={q.title} />
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  flagged[q.id]
                    ? 'border-partial-border bg-partial-bg text-partial'
                    : 'border-line bg-surface text-ink-secondary hover:bg-surface-muted'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{flagged[q.id] ? 'Flagged' : 'Flag'}</span>
              </button>
            </div>

            <RichPrompt text={q.prompt} />

            {q.codeSnippet && <CodeBlock code={q.codeSnippet} label="Reference Java Code" />}

            {q.mode === 'code' ? (
              <div className="rounded-xl border border-line-strong bg-code-bg overflow-hidden shadow-[0_1px_2px_rgba(30,41,59,0.03)]">
                <div className="flex items-center justify-between border-b border-line-strong/60 bg-surface-muted px-4 py-2.5 text-xs text-ink-secondary">
                  <span className="font-medium">Your Java Answer</span>
                  <span className="text-ink-muted">Tab inserts 4 spaces</span>
                </div>
                <textarea
                  value={codeAnswers[q.id] ?? ''}
                  onChange={(e) =>
                    setCodeAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      e.preventDefault();
                      const el = e.currentTarget;
                      const s = el.selectionStart;
                      const en = el.selectionEnd;
                      const cur = codeAnswers[q.id] ?? '';
                      const next = cur.slice(0, s) + '    ' + cur.slice(en);
                      setCodeAnswers((prev) => ({ ...prev, [q.id]: next }));
                      requestAnimationFrame(() => {
                        el.selectionStart = el.selectionEnd = s + 4;
                      });
                    }
                  }}
                  rows={10}
                  spellCheck={false}
                  placeholder="Write your Java code here..."
                  className="code-editor w-full resize-y bg-code-bg px-4 py-4 text-[13.5px] leading-[1.68] text-ink placeholder:text-ink-muted/70 focus:outline-none"
                />
              </div>
            ) : (
              <div className="space-y-2.5" role="radiogroup">
                {q.options.map((opt, idx) => {
                  const picked = mcqAnswers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                        picked
                          ? 'border-accent bg-accent-soft/70'
                          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-muted/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                            picked ? 'bg-accent text-white' : 'bg-surface-muted text-ink-secondary'
                          }`}
                        >
                          {letters[idx] ?? idx + 1}
                        </span>
                        <div className="min-w-0 flex-1 rounded-lg bg-code-bg/90 border border-line/80 px-3 py-2.5">
                          <InlineJavaCode code={opt.code ?? opt.label} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-line">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink disabled:opacity-40 hover:bg-surface-muted transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  <span>Finish & Submit</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <ConfirmModal
          open={confirmSubmitOpen}
          title="Submit Exam Simulation?"
          description={`You have answered ${answeredCount} of ${examQuestions.length} questions. Once submitted, your final score, explanations, and model solutions will be revealed.`}
          confirmLabel="Submit Exam"
          onConfirm={submitExam}
          onCancel={() => setConfirmSubmitOpen(false)}
        />
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: RESULTS
  // =========================================================================
  const displayedItems =
    reviewFilter === 'incorrect'
      ? gradedItems.filter((it) => it.status !== 'correct')
      : gradedItems;
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="rounded-2xl bg-surface border border-line shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-accent-ink">Exam Complete</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Final Score: {lastExamResult?.scorePercent ?? 0}%
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Time used: {formatTime(lastExamResult?.timeUsedSeconds ?? 0)} of{' '}
              {lastExamResult?.timeLimitMinutes ?? timeLimitMin}:00. Missed questions were added to
              your Mistakes Review list.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>New Exam</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-line tabular-nums">
          <div className="rounded-xl bg-correct-bg border border-correct-border p-4">
            <p className="text-xs font-medium text-correct">Correct</p>
            <p className="mt-1 text-2xl font-bold text-ink">{lastExamResult?.correctCount ?? 0}</p>
          </div>
          <div className="rounded-xl bg-partial-bg border border-partial-border p-4">
            <p className="text-xs font-medium text-partial">Partial / Review</p>
            <p className="mt-1 text-2xl font-bold text-ink">{lastExamResult?.partialCount ?? 0}</p>
          </div>
          <div className="rounded-xl bg-wrong-bg border border-wrong-border p-4">
            <p className="text-xs font-medium text-wrong">Incorrect</p>
            <p className="mt-1 text-2xl font-bold text-ink">{lastExamResult?.incorrectCount ?? 0}</p>
          </div>
          <div className="rounded-xl bg-surface-muted border border-line p-4">
            <p className="text-xs font-medium text-ink-muted">Unanswered</p>
            <p className="mt-1 text-2xl font-bold text-ink">{lastExamResult?.unansweredCount ?? 0}</p>
          </div>
        </div>
      </div>

      {/* Filter review list */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">Question Breakdown & Model Solutions</h2>
        <div className="inline-flex items-center gap-1 rounded-xl bg-surface-muted p-1 border border-line">
          <button
            type="button"
            onClick={() => setReviewFilter('incorrect')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              reviewFilter === 'incorrect' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            Incorrect / Review ({gradedItems.filter((i) => i.status !== 'correct').length})
          </button>
          <button
            type="button"
            onClick={() => setReviewFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              reviewFilter === 'all' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            All ({gradedItems.length})
          </button>
        </div>
      </div>

      {displayedItems.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-line p-8 text-center">
          <CheckCircle2 className="h-8 w-8 text-correct mx-auto mb-2" />
          <p className="text-sm font-medium text-ink">Perfect score — every question was correct!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedItems.map((item, idx) => {
            const q = item.question;
            const icon =
              item.status === 'correct' ? (
                <CheckCircle2 className="h-5 w-5 text-correct shrink-0" />
              ) : item.status === 'partial' ? (
                <AlertTriangle className="h-5 w-5 text-partial shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 text-wrong shrink-0" />
              );

            const statusLabel =
              item.status === 'correct'
                ? 'Correct'
                : item.status === 'partial'
                ? 'Partially Correct'
                : item.status === 'unanswered'
                ? 'Unanswered'
                : 'Incorrect';

            return (
              <article
                key={q.id}
                className="rounded-2xl bg-surface border border-line p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    {icon}
                    <div>
                      <p className="text-xs text-ink-muted">
                        {q.mode === 'code' ? 'Write the Code' : 'Choose the Code'} · {q.difficulty} · {statusLabel}
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-ink leading-snug">
                        {idx + 1}. <RichText text={q.title} />
                      </h3>
                    </div>
                  </div>
                </div>

                <RichPrompt text={q.prompt} className="text-sm" />

                {q.mode === 'mcq' && (
                  <div className="space-y-3">
                    {item.studentMcqIndex !== undefined && item.status !== 'correct' && (
                      <CodeBlock
                        code={q.options[item.studentMcqIndex].code ?? q.options[item.studentMcqIndex].label}
                        label={`Your Selection (Option ${letters[item.studentMcqIndex]})`}
                      />
                    )}
                    <CodeBlock
                      code={q.options[q.correctIndex].code ?? q.options[q.correctIndex].label}
                      label={`Correct Answer (Option ${letters[q.correctIndex]})`}
                    />
                  </div>
                )}

                {q.mode === 'code' && (
                  <div className="space-y-3">
                    {item.studentCode && (
                      <CodeBlock code={item.studentCode} label="Your Submitted Code" />
                    )}
                    {item.evalResult && item.status !== 'correct' && (
                      <div className="rounded-xl bg-surface-muted/50 border border-line p-4 text-xs space-y-2">
                        <p className="font-semibold text-ink">Missing / Review Checklist</p>
                        {item.evalResult.results
                          .filter((r) => r.status !== 'pass')
                          .map((r) => (
                            <p key={r.id} className="text-ink-secondary leading-[1.6]">
                              • <span className="font-medium text-ink"><RichText text={r.label} />:</span>{' '}
                              <RichText text={r.feedback} />
                            </p>
                          ))}
                      </div>
                    )}
                    <CodeBlock code={q.solution} label="Model Solution" />
                  </div>
                )}

                <p className="text-sm text-ink-secondary leading-[1.7]">
                  <span className="font-semibold text-ink">Explanation: </span>
                  <RichText text={q.explanation} />
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
