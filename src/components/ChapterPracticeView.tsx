import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Circle,
  Code2,
  ListChecks,
} from 'lucide-react';
import type {
  ChapterMeta,
  Difficulty,
  Question,
  TrainerState,
  Verdict,
} from '../types/trainer';
import { QuestionCard } from './QuestionCard';
import { RichText } from './RichText';

interface ChapterPracticeViewProps {
  chapter: ChapterMeta | null; // null = Practice All Chapters
  chapters: ChapterMeta[];
  questions: Question[];
  state: TrainerState;
  initialQuestionId?: string | null;
  onModePreferenceChange: (mode: 'all' | 'code' | 'mcq') => void;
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
}

export const ChapterPracticeView: React.FC<ChapterPracticeViewProps> = ({
  chapter,
  chapters,
  questions,
  state,
  initialQuestionId,
  onModePreferenceChange,
  onAttempt,
  onBack,
}) => {
  const [modeFilter, setModeFilter] = useState<'all' | 'code' | 'mcq'>(state.preferredMode);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [activeId, setActiveId] = useState<string | null>(initialQuestionId ?? null);

  const chapterMap = useMemo(() => {
    const map = new Map<string, ChapterMeta>();
    chapters.forEach((c) => map.set(c.id, c));
    return map;
  }, [chapters]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (chapter && q.chapterId !== chapter.id) return false;
      if (!chapter && chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (modeFilter !== 'all' && q.mode !== modeFilter) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [questions, chapter, chapterFilter, modeFilter, difficultyFilter]);

  useEffect(() => {
    if (filteredQuestions.length === 0) {
      setActiveId(null);
      return;
    }
    if (activeId && filteredQuestions.some((q) => q.id === activeId)) {
      return;
    }
    const firstUnfinished = filteredQuestions.find((q) => !state.progress[q.id]?.isCorrect);
    setActiveId((firstUnfinished ?? filteredQuestions[0]).id);
  }, [filteredQuestions, activeId]);

  const currentIndex = filteredQuestions.findIndex((q) => q.id === activeId);
  const currentQuestion = currentIndex >= 0 ? filteredQuestions[currentIndex] : null;
  const hasNext = currentIndex >= 0 && currentIndex < filteredQuestions.length - 1;

  const handleModeChange = (m: 'all' | 'code' | 'mcq') => {
    setModeFilter(m);
    onModePreferenceChange(m);
  };

  const handleNext = () => {
    if (hasNext) {
      setActiveId(filteredQuestions[currentIndex + 1].id);
    }
  };

  const scopeQuestions = chapter
    ? questions.filter((q) => q.chapterId === chapter.id)
    : questions;
  const scopeCompleted = scopeQuestions.filter((q) => state.progress[q.id]?.completed).length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top back link & chapter header */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-accent-ink">
              {chapter ? chapter.label : 'All Java Topics'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              {chapter ? chapter.title : 'Practice All Chapters'}
            </h1>
            <p className="mt-1.5 text-sm leading-[1.65] text-ink-secondary max-w-2xl">
              {chapter ? (
                <RichText text={chapter.summary} />
              ) : (
                'Choose between Write the Code and Choose the Code formats, and filter by topic or difficulty.'
              )}
            </p>
          </div>
          <div className="text-sm text-ink-muted tabular-nums shrink-0">
            <span className="font-semibold text-ink">{scopeCompleted}</span> / {scopeQuestions.length} completed
          </div>
        </div>
      </div>

      {/* Mode Selector & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-line">
        {/* Interactive Mode Segmented Control */}
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-surface-muted p-1 border border-line w-fit"
          role="tablist"
          aria-label="Practice mode"
        >
          {(
            [
              { id: 'code', label: 'Write the Code' },
              { id: 'mcq', label: 'Choose the Code' },
              { id: 'all', label: 'Both Formats' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={modeFilter === tab.id}
              onClick={() => handleModeChange(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                modeFilter === tab.id
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Difficulty + optional Chapter Filter */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!chapter && (
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              aria-label="Filter by chapter"
              className="rounded-xl border border-line-strong bg-surface px-3 py-1.5 text-xs sm:text-sm text-ink cursor-pointer"
            >
              <option value="all">All Chapters</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}: {c.title}
                </option>
              ))}
            </select>
          )}
          <div className="inline-flex items-center gap-1 rounded-xl bg-surface-muted p-1 border border-line">
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  difficultyFilter === diff
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Two-Column Practice Layout */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-line p-10 text-center space-y-3">
          <p className="text-base font-medium text-ink">No questions match those filters.</p>
          <p className="text-sm text-ink-secondary">
            Try switching the difficulty filter to All or selecting Both Formats.
          </p>
          <button
            type="button"
            onClick={() => {
              setDifficultyFilter('All');
              handleModeChange('all');
              setChapterFilter('all');
            }}
            className="mt-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
          {/* Question List Sidebar */}
          <aside className="rounded-2xl bg-surface border border-line p-3 lg:sticky lg:top-20 max-h-[340px] lg:max-h-[calc(100vh-110px)] overflow-y-auto">
            <div className="px-2 py-1.5 mb-1 flex items-center justify-between text-xs text-ink-muted">
              <span className="font-semibold text-ink">Questions</span>
              <span className="tabular-nums">{filteredQuestions.length}</span>
            </div>
            <ul className="space-y-1">
              {filteredQuestions.map((q, idx) => {
                const prog = state.progress[q.id];
                const isSelected = q.id === activeId;
                return (
                  <li key={q.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(q.id)}
                      className={`w-full text-left flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-accent-soft text-accent-ink'
                          : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {prog?.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-correct" aria-label="Correct" />
                        ) : prog?.completed ? (
                          <XCircle className="h-4 w-4 text-wrong" aria-label="Needs review" />
                        ) : (
                          <Circle className="h-4 w-4 text-ink-muted/50" aria-label="Not started" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`text-xs font-medium leading-snug truncate ${isSelected ? 'text-accent-ink' : 'text-ink'}`}>
                          {idx + 1}. <RichText text={q.title} />
                        </p>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-muted">
                          {q.mode === 'code' ? (
                            <Code2 className="h-3 w-3 shrink-0" />
                          ) : (
                            <ListChecks className="h-3 w-3 shrink-0" />
                          )}
                          <span>{q.difficulty}</span>
                          {!chapter && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{chapterMap.get(q.chapterId)?.label}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Active Question Stage */}
          <div className="min-w-0">
            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                chapterLabel={chapterMap.get(currentQuestion.chapterId)?.label ?? 'CS4108'}
                progress={state.progress[currentQuestion.id]}
                onAttempt={(opts) => onAttempt(currentQuestion, opts)}
                onNext={handleNext}
                hasNext={hasNext}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
