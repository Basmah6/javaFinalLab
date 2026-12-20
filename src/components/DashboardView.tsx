import React from 'react';
import { ArrowRight, RotateCcw, BookOpen, AlertCircle, Timer } from 'lucide-react';
import type { ChapterMeta, Question, TrainerState } from '../types/trainer';
import { RichText } from './RichText';

interface DashboardViewProps {
  chapters: ChapterMeta[];
  allQuestions: Question[];
  state: TrainerState;
  onStartChapter: (chapterId: string) => void;
  onContinueLearning: () => void;
  onReviewMistakes: () => void;
  onPracticeAll: () => void;
  onOpenExam: () => void;
  onRequestReset: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  chapters,
  allQuestions,
  state,
  onStartChapter,
  onContinueLearning,
  onReviewMistakes,
  onPracticeAll,
  onOpenExam,
  onRequestReset,
}) => {
  const totalQuestions = allQuestions.length;
  const completedEntries = allQuestions
    .map((q) => state.progress[q.id])
    .filter((p) => p?.completed);
  const completedCount = completedEntries.length;
  const correctCount = completedEntries.filter((p) => p?.isCorrect).length;
  const mistakeCount = allQuestions.filter((q) => state.progress[q.id]?.needsReview).length;

  const progressPercent = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;
  const accuracyPercent = completedCount > 0 ? Math.round((correctCount / completedCount) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Welcome Section */}
      <section className="rounded-2xl bg-surface p-6 sm:p-8 shadow-sm border border-line">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-accent-ink">
            CS4108 Advanced Programming · Umm Al-Qura University Labs
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-ink">
            Practical Java Exam Trainer
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary">
            Prepare for your practical Java programming exam by writing real Java code, fixing
            errors, completing methods and pipelines, and selecting correct Java implementations —
            with flexible requirement checking and timed exam simulations saved in your browser.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onContinueLearning}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Continue Learning</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onReviewMistakes}
            className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <AlertCircle className="h-4 w-4 text-ink-secondary" />
            <span>Review Mistakes{mistakeCount > 0 ? ` (${mistakeCount})` : ''}</span>
          </button>
          <button
            type="button"
            onClick={onPracticeAll}
            className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-4 w-4 text-ink-secondary" />
            <span>Practice All Chapters</span>
          </button>
          <button
            type="button"
            onClick={onOpenExam}
            className="inline-flex items-center gap-2 rounded-xl bg-accent-soft px-4 py-2.5 text-sm font-medium text-accent-ink hover:bg-[#E2E1F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Timer className="h-4 w-4" />
            <span>Practical Exam Simulation</span>
          </button>
        </div>
      </section>

      {/* Key Study Metrics Row */}
      <section aria-label="Study progress overview">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <MetricCard label="Total Questions" value={String(totalQuestions)} sub="11 separate labs" />
          <MetricCard label="Completed" value={String(completedCount)} sub={`of ${totalQuestions} questions`} />
          <MetricCard
            label="Accuracy"
            value={completedCount > 0 ? `${accuracyPercent}%` : '—'}
            sub={completedCount > 0 ? `${correctCount} correct` : 'No attempts yet'}
          />
          <MetricCard label="Current Progress" value={`${progressPercent}%`} sub="Overall mastery" progress={progressPercent} />
          <MetricCard
            label="Incorrect / Review"
            value={String(mistakeCount)}
            sub={mistakeCount === 0 ? 'All clear' : 'Ready to revisit'}
          />
        </div>
      </section>

      {/* Chapters Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              Study Chapters by Lab File
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Each uploaded CS4108 lab and assignment has its own dedicated practice section.
            </p>
          </div>
          <p className="text-xs text-ink-muted tabular-nums">
            {chapters.length} sections · {allQuestions.filter((q) => q.mode === 'code').length} Write Code · {allQuestions.filter((q) => q.mode === 'mcq').length} Choose Code
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {chapters.map((ch) => {
            const chQuestions = allQuestions.filter((q) => q.chapterId === ch.id);
            const chCompleted = chQuestions.filter((q) => state.progress[q.id]?.completed).length;
            const chCorrect = chQuestions.filter((q) => state.progress[q.id]?.isCorrect).length;
            const chCode = chQuestions.filter((q) => q.mode === 'code').length;
            const chMcq = chQuestions.filter((q) => q.mode === 'mcq').length;
            const chPct = chQuestions.length > 0 ? Math.round((chCompleted / chQuestions.length) * 100) : 0;

            return (
              <article
                key={ch.id}
                className="flex flex-col justify-between rounded-2xl bg-surface p-6 shadow-sm border border-line hover:border-line-strong transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-accent-ink">
                    {ch.label} · {chCode} Write · {chMcq} Select
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-ink leading-snug">
                    <RichText text={ch.title} />
                  </h3>
                  <p className="mt-2 text-xs leading-[1.6] text-ink-secondary">
                    <RichText text={ch.topics.join(' · ')} />
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-line/80 space-y-3">
                  <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
                    <span>
                      {chCompleted}/{chQuestions.length} completed
                      {chCompleted > 0 ? ` · ${chCorrect} correct` : ''}
                    </span>
                    <span className="font-semibold text-ink-secondary">{chPct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-300"
                      style={{ width: `${chPct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartChapter(ch.id)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-surface-muted px-4 py-2 text-sm font-medium text-ink hover:bg-accent hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{chCompleted > 0 && chCompleted < chQuestions.length ? 'Continue Practice' : 'Start Practice'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet Past Exam Results Summary (if any) */}
      {state.examHistory.length > 0 && (
        <section className="rounded-2xl bg-surface p-6 border border-line">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold text-ink">Recent Exam Simulations</h2>
            <button
              type="button"
              onClick={onOpenExam}
              className="text-sm font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start New Exam
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-line text-xs text-ink-muted">
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 font-medium">Score</th>
                  <th className="py-2 pr-4 font-medium">Correct</th>
                  <th className="py-2 pr-4 font-medium">Incorrect</th>
                  <th className="py-2 font-medium">Time Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70 tabular-nums">
                {state.examHistory.slice(0, 5).map((ex) => {
                  const mins = Math.floor(ex.timeUsedSeconds / 60);
                  const secs = ex.timeUsedSeconds % 60;
                  return (
                    <tr key={ex.id}>
                      <td className="py-2.5 pr-4 text-ink-secondary">
                        {new Date(ex.timestamp).toLocaleDateString()}
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-ink">{ex.scorePercent}%</td>
                      <td className="py-2.5 pr-4 text-ink-secondary">{ex.correctCount}/{ex.totalQuestions}</td>
                      <td className="py-2.5 pr-4 text-ink-secondary">{ex.incorrectCount}</td>
                      <td className="py-2.5 text-ink-secondary">
                        {mins}m {String(secs).padStart(2, '0')}s
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Calm Footer */}
      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted">
        <p>Progress is stored locally in your browser via LocalStorage. No external servers or APIs are used.</p>
        <button
          type="button"
          onClick={onRequestReset}
          className="inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-wrong transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Progress</span>
        </button>
      </footer>
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string;
  sub: string;
  progress?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, sub, progress }) => (
  <div className="rounded-2xl bg-surface p-5 border border-line">
    <p className="text-xs font-medium text-ink-muted">{label}</p>
    <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
      {value}
    </p>
    {progress !== undefined ? (
      <div className="mt-2.5 h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
        <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
    ) : (
      <p className="mt-1 text-xs text-ink-secondary">{sub}</p>
    )}
  </div>
);
