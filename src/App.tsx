/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CHAPTERS } from './data/chapters';
import { ALL_QUESTIONS } from './data/questions';
import type {
  AppView,
  ExamResult,
  Question,
  TrainerState,
  Verdict,
} from './types/trainer';
import {
  clearTrainerState,
  loadTrainerState,
  recordExamResult,
  recordQuestionAttempt,
  updateLastVisited,
  updatePreferredMode,
} from './utils/storage';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ChapterPracticeView } from './components/ChapterPracticeView';
import { MistakesView } from './components/MistakesView';
import { ExamSimView } from './components/ExamSimView';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  const [state, setState] = useState<TrainerState>(() => loadTrainerState());
  const [view, setView] = useState<AppView>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [initialQuestionId, setInitialQuestionId] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const mistakeCount = ALL_QUESTIONS.filter((q) => state.progress[q.id]?.needsReview).length;
  const activeChapter = activeChapterId
    ? CHAPTERS.find((c) => c.id === activeChapterId) ?? null
    : null;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'all-practice') {
      setActiveChapterId(null);
      setInitialQuestionId(null);
    }
    setView(nextView);
    scrollTop();
  };

  const handleStartChapter = (chapterId: string, questionId: string | null = null) => {
    setActiveChapterId(chapterId);
    setInitialQuestionId(questionId);
    setState((prev) => updateLastVisited(prev, chapterId, questionId));
    setView('chapter');
    scrollTop();
  };

  const handleContinueLearning = () => {
    // 1. Resume last visited chapter if it still has an incomplete/wrong question
    if (state.lastChapterId) {
      const chQuestions = ALL_QUESTIONS.filter((q) => q.chapterId === state.lastChapterId);
      const nextInChapter = chQuestions.find((q) => !state.progress[q.id]?.isCorrect);
      if (nextInChapter) {
        handleStartChapter(state.lastChapterId, nextInChapter.id);
        return;
      }
    }
    // 2. Otherwise jump to the first unsolved question across all chapters
    const firstUnsolved = ALL_QUESTIONS.find((q) => !state.progress[q.id]?.isCorrect);
    if (firstUnsolved) {
      handleStartChapter(firstUnsolved.chapterId, firstUnsolved.id);
      return;
    }
    // 3. Fallback: Practice all chapters from start
    handleNavigate('all-practice');
  };

  const handleAttempt = (
    question: Question,
    options: {
      verdict: Verdict;
      isCorrect: boolean;
      lastAnswer?: string;
      lastSelectedIndex?: number;
    }
  ) => {
    setState((prev) => recordQuestionAttempt(prev, question.id, question.chapterId, options));
  };

  const handleModePreferenceChange = (mode: 'all' | 'code' | 'mcq') => {
    setState((prev) => updatePreferredMode(prev, mode));
  };

  const handleFinishExam = (
    result: ExamResult,
    perQuestionUpdates: {
      question: Question;
      verdict: Verdict;
      isCorrect: boolean;
      lastAnswer?: string;
      lastSelectedIndex?: number;
    }[]
  ) => {
    setState((prev) => {
      let next = recordExamResult(prev, result);
      for (const u of perQuestionUpdates) {
        next = recordQuestionAttempt(next, u.question.id, u.question.chapterId, {
          verdict: u.verdict,
          isCorrect: u.isCorrect,
          lastAnswer: u.lastAnswer,
          lastSelectedIndex: u.lastSelectedIndex,
        });
      }
      return next;
    });
  };

  const handleConfirmReset = () => {
    const fresh = clearTrainerState();
    setState(fresh);
    setResetOpen(false);
    setActiveChapterId(null);
    setInitialQuestionId(null);
    setView('dashboard');
    scrollTop();
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        currentView={view}
        mistakeCount={mistakeCount}
        onNavigate={handleNavigate}
        onContinue={handleContinueLearning}
      />

      <main className="pb-12">
        {view === 'dashboard' && (
          <DashboardView
            chapters={CHAPTERS}
            allQuestions={ALL_QUESTIONS}
            state={state}
            onStartChapter={(id) => handleStartChapter(id)}
            onContinueLearning={handleContinueLearning}
            onReviewMistakes={() => handleNavigate('mistakes')}
            onPracticeAll={() => handleNavigate('all-practice')}
            onOpenExam={() => handleNavigate('exam')}
            onRequestReset={() => setResetOpen(true)}
          />
        )}

        {(view === 'chapter' || view === 'all-practice') && (
          <ChapterPracticeView
            key={`${view}-${activeChapterId ?? 'all'}-${initialQuestionId ?? ''}`}
            chapter={view === 'chapter' ? activeChapter : null}
            chapters={CHAPTERS}
            questions={ALL_QUESTIONS}
            state={state}
            initialQuestionId={initialQuestionId}
            onModePreferenceChange={handleModePreferenceChange}
            onAttempt={handleAttempt}
            onBack={() => handleNavigate('dashboard')}
          />
        )}

        {view === 'mistakes' && (
          <MistakesView
            chapters={CHAPTERS}
            allQuestions={ALL_QUESTIONS}
            state={state}
            onAttempt={handleAttempt}
            onBack={() => handleNavigate('dashboard')}
            onPracticeAll={() => handleNavigate('all-practice')}
          />
        )}

        {view === 'exam' && (
          <ExamSimView
            chapters={CHAPTERS}
            allQuestions={ALL_QUESTIONS}
            state={state}
            onFinishExam={handleFinishExam}
            onBack={() => handleNavigate('dashboard')}
          />
        )}
      </main>

      <ConfirmModal
        open={resetOpen}
        title="Reset All Study Progress?"
        description="This will permanently clear all completed questions, saved code attempts, mistake tracking, and exam simulation history from your browser’s LocalStorage."
        confirmLabel="Reset Progress"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  );
}
