import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Code2, ListChecks } from 'lucide-react';
import type { ChapterMeta, Question, TrainerState, Verdict } from '../types/trainer';
import { QuestionCard } from './QuestionCard';
import { RichText } from './RichText';

interface MistakesViewProps {
  chapters: ChapterMeta[];
  allQuestions: Question[];
  state: TrainerState;
  onAttempt: (
    question: Question,
    options: {
      verdict: Verdict;
      isCorrect: boolean;
      lastAnswer?: string;
      lastSelectedIndex?: number;
    }
  ) => void;
  onBack: () => void;
  onPracticeAll: () => void;
}

export const MistakesView: React.FC<MistakesViewProps> = ({
  chapters,
  allQuestions,
  state,
  onAttempt,
  onBack,
  onPracticeAll,
}) => {
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'code' | 'mcq'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const chapterMap = useMemo(() => {
    const map = new Map<string, ChapterMeta>();
    chapters.forEach((c) => map.set(c.id, c));
    return map;
  }, [chapters]);

  const mistakeQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (!state.progress[q.id]?.needsReview) return false;
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (modeFilter !== 'all' && q.mode !== modeFilter) return false;
      return true;
    });
  }, [allQuestions, state.progress, chapterFilter, modeFilter]);

  useEffect(() => {
    if (mistakeQuestions.length === 0) {
      setActiveId(null);
      return;
    }
    if (!activeId || !mistakeQuestions.some((q) => q.id === activeId)) {
      setActiveId(mistakeQuestions[0].id);
    }
  }, [mistakeQuestions, activeId]);

  const totalMistakes = allQuestions.filter((q) => state.progress[q.id]?.needsReview).length;
  const activeIdx = mistakeQuestions.findIndex((q) => q.id === activeId);
  const currentQuestion = activeIdx >= 0 ? mistakeQuestions[activeIdx] : null;
  const hasNext = activeIdx >= 0 && activeIdx < mistakeQuestions.length - 1;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-accent-ink">Mistakes Review</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Revisit Questions to Master
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Questions answered incorrectly, partially, or flagged for review appear here until you solve them correctly.
            </p>
          </div>
          <p className="text-sm text-ink-muted tabular-nums shrink-0">
            <span className="font-semibold text-ink">{totalMistakes}</span> pending review
          </p>
        </div>
      </div>

      {totalMistakes === 0 ? (
        <div className="rounded-2xl bg-surface border border-line p-10 text-center space-y-4">
          <CheckCircle2 className="h-10 w-10 text-correct mx-auto" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-ink">No mistakes waiting for review</h2>
            <p className="text-sm text-ink-secondary max-w-md mx-auto">
              Whenever you answer a question incorrectly or need to review part of a code solution,
              it will be saved here automatically so you can retry it later.
            </p>
          </div>
          <button
            type="button"
            onClick={onPracticeAll}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Practice All Chapters
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <div className="inline-flex items-center gap-1 rounded-xl bg-surface-muted p-1 border border-line">
              {(['all', 'code', 'mcq'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModeFilter(m)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    modeFilter === m
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {m === 'all' ? 'All Types' : m === 'code' ? 'Write the Code' : 'Choose the Code'}
                </button>
              ))}
            </div>

            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              aria-label="Filter mistakes by chapter"
              className="rounded-xl border border-line-strong bg-surface px-3 py-1.5 text-xs sm:text-sm text-ink cursor-pointer"
            >
              <option value="all">All Chapters</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}: {c.title}
                </option>
              ))}
            </select>
          </div>

          {mistakeQuestions.length === 0 ? (
            <div className="rounded-2xl bg-surface border border-line p-8 text-center">
              <p className="text-sm text-ink-secondary">
                No mistakes match your current chapter/type filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
              <aside className="rounded-2xl bg-surface border border-line p-3 lg:sticky lg:top-20 max-h-[320px] lg:max-h-[calc(100vh-110px)] overflow-y-auto">
                <div className="px-2 py-1.5 mb-1 flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-semibold text-ink">Mistake Queue</span>
                  <span className="tabular-nums">{mistakeQuestions.length}</span>
                </div>
                <ul className="space-y-1">
                  {mistakeQuestions.map((q) => {
                    const prog = state.progress[q.id];
                    const selected = q.id === activeId;
                    return (
                      <li key={q.id}>
                        <button
                          type="button"
                          onClick={() => setActiveId(q.id)}
                          className={`w-full text-left rounded-xl px-2.5 py-2 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-accent-soft text-accent-ink'
                              : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                          }`}
                        >
                          <p className={`text-xs font-medium truncate ${selected ? 'text-accent-ink' : 'text-ink'}`}>
                            <RichText text={q.title} />
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-muted">
                            {q.mode === 'code' ? (
                              <Code2 className="h-3 w-3 shrink-0" />
                            ) : (
                              <ListChecks className="h-3 w-3 shrink-0" />
                            )}
                            <span>{chapterMap.get(q.chapterId)?.label}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {prog?.attempts ?? 1} attempt{(prog?.attempts ?? 1) === 1 ? '' : 's'}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </aside>

              <div className="min-w-0">
                {currentQuestion && (
                  <QuestionCard
                    question={currentQuestion}
                    chapterLabel={chapterMap.get(currentQuestion.chapterId)?.label ?? 'CS4108'}
                    progress={state.progress[currentQuestion.id]}
                    onAttempt={(opts) => onAttempt(currentQuestion, opts)}
                    onNext={() => hasNext && setActiveId(mistakeQuestions[activeIdx + 1].id)}
                    hasNext={hasNext}
                  />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
