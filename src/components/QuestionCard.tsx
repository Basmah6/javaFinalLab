import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Eye,
  EyeOff,
  RotateCcw,
  ArrowRight,
  Info,
} from 'lucide-react';
import type {
  CodeQuestion,
  EvaluationResult,
  McqQuestion,
  Question,
  QuestionProgress,
  Verdict,
} from '../types/trainer';
import { evaluateJavaAnswer } from '../utils/javaEvaluator';
import { CodeBlock, InlineJavaCode } from './CodeBlock';
import { RichPrompt, RichText } from './RichText';

interface QuestionCardProps {
  question: Question;
  chapterLabel: string;
  progress?: QuestionProgress;
  onAttempt: (options: {
    verdict: Verdict;
    isCorrect: boolean;
    lastAnswer?: string;
    lastSelectedIndex?: number;
  }) => void;
  onNext?: () => void;
  hasNext?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  chapterLabel,
  progress,
  onAttempt,
  onNext,
  hasNext,
}) => {
  const [codeInput, setCodeInput] = useState('');
  const [evalResult, setEvalResult] = useState<EvaluationResult | null>(null);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Reset local interactive state when switching questions
  useEffect(() => {
    if (question.mode === 'code') {
      setCodeInput(progress?.lastAnswer ?? question.starterCode ?? '');
      setEvalResult(null);
      setSelectedMcq(null);
    } else {
      setSelectedMcq(null);
      setCodeInput('');
      setEvalResult(null);
    }
    setShowHint(false);
    setShowSolution(false);
  }, [question.id]);

  const handleCodeCheck = () => {
    if (question.mode !== 'code') return;
    const result = evaluateJavaAnswer(question, codeInput);
    setEvalResult(result);
    onAttempt({
      verdict: result.verdict,
      isCorrect: result.verdict === 'correct',
      lastAnswer: codeInput,
    });
  };

  const handleCodeTryAgain = () => {
    if (question.mode !== 'code') return;
    setEvalResult(null);
    setShowSolution(false);
  };

  const handleCodeResetStarter = () => {
    if (question.mode !== 'code') return;
    setCodeInput(question.starterCode ?? '');
    setEvalResult(null);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = codeInput.substring(0, start) + '    ' + codeInput.substring(end);
      setCodeInput(nextValue);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const handleSelectMcq = (idx: number) => {
    if (question.mode !== 'mcq' || selectedMcq !== null) return;
    setSelectedMcq(idx);
    const isCorrect = idx === question.correctIndex;
    onAttempt({
      verdict: isCorrect ? 'correct' : 'incorrect',
      isCorrect,
      lastSelectedIndex: idx,
    });
  };

  const handleMcqRetry = () => {
    setSelectedMcq(null);
    setShowHint(false);
  };

  return (
    <div className="rounded-2xl bg-surface border border-line shadow-sm p-5 sm:p-7 space-y-6">
      {/* Unboxed quiet metadata header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span className="font-medium text-accent-ink">{chapterLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{question.mode === 'code' ? 'Write the Code' : 'Choose the Code'}</span>
          <span aria-hidden="true">·</span>
          <span>{question.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{question.style}</span>
          {progress?.completed && (
            <>
              <span aria-hidden="true">·</span>
              <span className={progress.isCorrect ? 'text-correct font-medium' : 'text-wrong font-medium'}>
                {progress.isCorrect ? 'Previously solved' : 'Needs review'}
              </span>
            </>
          )}
        </div>
        <h2 className="text-xl sm:text-[22px] font-semibold tracking-tight text-ink leading-snug">
          <RichText text={question.title} />
        </h2>
        <div className="pt-0.5">
          <RichPrompt text={question.prompt} />
        </div>
      </div>

      {question.codeSnippet && (
        <CodeBlock code={question.codeSnippet} label="Reference Java Code" />
      )}

      {/* MODE A: WRITE THE CODE */}
      {question.mode === 'code' && (
        <CodeModeBody
          question={question}
          codeInput={codeInput}
          evalResult={evalResult}
          showHint={showHint}
          showSolution={showSolution}
          onChangeCode={setCodeInput}
          onKeyDown={handleEditorKeyDown}
          onCheck={handleCodeCheck}
          onToggleHint={() => setShowHint((s) => !s)}
          onToggleSolution={() => setShowSolution((s) => !s)}
          onTryAgain={handleCodeTryAgain}
          onResetStarter={handleCodeResetStarter}
          onNext={onNext}
          hasNext={hasNext}
        />
      )}

      {/* MODE B: MULTIPLE CHOICE */}
      {question.mode === 'mcq' && (
        <McqModeBody
          question={question}
          selectedIndex={selectedMcq}
          showHint={showHint}
          onSelect={handleSelectMcq}
          onToggleHint={() => setShowHint((s) => !s)}
          onRetry={handleMcqRetry}
          onNext={onNext}
          hasNext={hasNext}
        />
      )}
    </div>
  );
};

interface CodeModeBodyProps {
  question: CodeQuestion;
  codeInput: string;
  evalResult: EvaluationResult | null;
  showHint: boolean;
  showSolution: boolean;
  onChangeCode: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onCheck: () => void;
  onToggleHint: () => void;
  onToggleSolution: () => void;
  onTryAgain: () => void;
  onResetStarter: () => void;
  onNext?: () => void;
  hasNext?: boolean;
}

const CodeModeBody: React.FC<CodeModeBodyProps> = ({
  question,
  codeInput,
  evalResult,
  showHint,
  showSolution,
  onChangeCode,
  onKeyDown,
  onCheck,
  onToggleHint,
  onToggleSolution,
  onTryAgain,
  onResetStarter,
  onNext,
  hasNext,
}) => {
  const verdictStyles = (v: Verdict) => {
    switch (v) {
      case 'correct':
        return {
          wrap: 'bg-correct-bg border-correct-border text-correct',
          icon: <CheckCircle2 className="h-5 w-5 shrink-0" />,
        };
      case 'partial':
      case 'review':
        return {
          wrap: 'bg-partial-bg border-partial-border text-partial',
          icon: <AlertTriangle className="h-5 w-5 shrink-0" />,
        };
      default:
        return {
          wrap: 'bg-wrong-bg border-wrong-border text-wrong',
          icon: <XCircle className="h-5 w-5 shrink-0" />,
        };
    }
  };

  return (
    <div className="space-y-4">
      {/* Editor */}
      <div className="rounded-xl border border-line-strong bg-code-bg overflow-hidden shadow-[0_1px_2px_rgba(30,41,59,0.03)]">
        <div className="flex items-center justify-between gap-3 border-b border-line-strong/60 bg-surface-muted px-4 py-2.5">
          <span className="text-xs font-medium text-ink-secondary">Java Code Editor</span>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-ink-muted">Tab inserts 4 spaces</span>
            <button
              type="button"
              onClick={onResetStarter}
              className="font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Editor
            </button>
          </div>
        </div>
        <textarea
          value={codeInput}
          onChange={(e) => onChangeCode(e.target.value)}
          onKeyDown={onKeyDown}
          rows={Math.max(8, Math.min(18, codeInput.split('\n').length + 3))}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder="Write your Java code here..."
          className="code-editor w-full resize-y bg-code-bg px-4 py-4 text-[13.5px] leading-[1.68] text-ink placeholder:text-ink-muted/70 focus:outline-none"
          aria-label="Java code editor"
        />
      </div>

      {/* Honest structural checking note */}
      <div className="flex items-start gap-2 text-xs text-ink-muted leading-relaxed">
        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        <p>
          Flexible structural checker: evaluates required Java classes, methods, keywords, and logic
          without compiling or executing code. Spacing, indentation, comments, and alternative valid
          variable names are accepted.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onCheck}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Check Answer</span>
        </button>
        <button
          type="button"
          onClick={onToggleHint}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Lightbulb className="h-4 w-4" />
          <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
        </button>
        <button
          type="button"
          onClick={onToggleSolution}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          <span>{showSolution ? 'Hide Solution' : 'Show Solution'}</span>
        </button>
        {evalResult && (
          <button
            type="button"
            onClick={onTryAgain}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        )}
        {hasNext && onNext && (
          <button
            type="button"
            onClick={onNext}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-surface-muted px-4 py-2.5 text-sm font-medium text-ink hover:bg-line transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Next Question</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Hint Panel */}
      {showHint && (
        <div className="rounded-xl bg-accent-soft/75 border border-accent/20 p-4 text-sm text-ink">
          <p className="font-semibold text-accent-ink mb-1">Hint</p>
          <p className="text-ink-secondary leading-[1.65]">
            <RichText text={question.hint} />
          </p>
        </div>
      )}

      {/* Evaluation Feedback & Requirement Checklist */}
      {evalResult && (() => {
        const st = verdictStyles(evalResult.verdict);
        return (
          <div className="space-y-4">
            <div className={`rounded-xl border p-4 ${st.wrap}`}>
              <div className="flex items-start gap-3">
                {st.icon}
                <div className="space-y-1">
                  <p className="font-semibold text-sm sm:text-base">{evalResult.headline}</p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-[1.65]">
                    <RichText text={evalResult.summary} />
                  </p>
                  {evalResult.syntaxWarning && (
                    <p className="text-xs font-medium mt-1.5 text-partial leading-relaxed">
                      Syntax note: <RichText text={evalResult.syntaxWarning} />
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface-muted/40 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="font-semibold text-ink">Requirement Checklist</span>
                <span className="tabular-nums">
                  {evalResult.passedCount} / {evalResult.totalCount} satisfied
                </span>
              </div>
              <ul className="space-y-2.5">
                {evalResult.results.map((r) => (
                  <li key={r.id} className="flex items-start gap-2.5 text-sm">
                    {r.status === 'pass' ? (
                      <CheckCircle2 className="h-4 w-4 text-correct mt-0.5 shrink-0" />
                    ) : r.status === 'review' ? (
                      <AlertTriangle className="h-4 w-4 text-partial mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-wrong mt-0.5 shrink-0" />
                    )}
                    <div className="leading-[1.55]">
                      <span className="font-medium text-ink">
                        <RichText text={r.label} />
                      </span>
                      {r.status !== 'pass' && (
                        <p className="text-xs text-ink-secondary mt-1 leading-[1.6]">
                          <RichText text={r.feedback} />
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {evalResult.verdict === 'correct' && (
              <p className="text-sm text-ink-secondary leading-[1.7]">
                <span className="font-semibold text-ink">Explanation: </span>
                <RichText text={question.explanation} />
              </p>
            )}
          </div>
        );
      })()}

      {/* Model Solution (only when explicitly requested) */}
      {showSolution && (
        <div className="space-y-3 pt-2 border-t border-line">
          <CodeBlock code={question.solution} label="Model Solution" />
          <p className="text-sm text-ink-secondary leading-[1.7]">
            <span className="font-semibold text-ink">Explanation: </span>
            <RichText text={question.explanation} />
          </p>
        </div>
      )}
    </div>
  );
};

interface McqModeBodyProps {
  question: McqQuestion;
  selectedIndex: number | null;
  showHint: boolean;
  onSelect: (index: number) => void;
  onToggleHint: () => void;
  onRetry: () => void;
  onNext?: () => void;
  hasNext?: boolean;
}

const McqModeBody: React.FC<McqModeBodyProps> = ({
  question,
  selectedIndex,
  showHint,
  onSelect,
  onToggleHint,
  onRetry,
  onNext,
  hasNext,
}) => {
  const answered = selectedIndex !== null;
  const isCorrect = selectedIndex === question.correctIndex;
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-4">
      <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isOptionCorrect = idx === question.correctIndex;

          let cardClass =
            'border-line bg-surface hover:border-accent/60 hover:bg-accent-soft/30 cursor-pointer';
          if (answered) {
            if (isOptionCorrect) {
              cardClass = 'border-correct-border bg-correct-bg cursor-default';
            } else if (isSelected && !isOptionCorrect) {
              cardClass = 'border-wrong-border bg-wrong-bg cursor-default';
            } else {
              cardClass = 'border-line bg-surface-muted/40 opacity-80 cursor-default';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={answered}
              onClick={() => onSelect(idx)}
              className={`w-full text-left rounded-xl border p-4 transition-colors ${cardClass}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                    answered && isOptionCorrect
                      ? 'bg-correct text-white'
                      : answered && isSelected && !isOptionCorrect
                      ? 'bg-wrong text-white'
                      : 'bg-surface-muted text-ink-secondary'
                  }`}
                >
                  {letters[idx] ?? idx + 1}
                </span>
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 rounded-lg bg-code-bg/90 border border-line/80 px-3 py-2.5">
                      <InlineJavaCode code={opt.code ?? opt.label} />
                    </div>
                    {answered && isOptionCorrect && (
                      <CheckCircle2 className="h-4 w-4 text-correct shrink-0 mt-1" />
                    )}
                    {answered && isSelected && !isOptionCorrect && (
                      <XCircle className="h-4 w-4 text-wrong shrink-0 mt-1" />
                    )}
                  </div>
                  {answered && opt.reason && (
                    <p
                      className={`text-xs leading-[1.6] ${
                        isOptionCorrect ? 'text-correct' : 'text-ink-secondary'
                      }`}
                    >
                      <RichText text={opt.reason} />
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {answered && (
        <div
          className={`rounded-xl border p-4 flex items-start gap-3 ${
            isCorrect
              ? 'bg-correct-bg border-correct-border text-correct'
              : 'bg-wrong-bg border-wrong-border text-wrong'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="text-sm font-semibold">
              {isCorrect
                ? 'Correct!'
                : `Incorrect. Correct answer: ${letters[question.correctIndex]}.`}
            </p>
            <p className="text-xs sm:text-sm text-ink-secondary leading-[1.65]">
              <RichText text={question.explanation} />
            </p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        {!answered && (
          <button
            type="button"
            onClick={onToggleHint}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lightbulb className="h-4 w-4" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
        )}
        {answered && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        )}
        {hasNext && onNext && (
          <button
            type="button"
            onClick={onNext}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Next Question</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {showHint && !answered && (
        <div className="rounded-xl bg-accent-soft/75 border border-accent/20 p-4 text-sm text-ink">
          <p className="font-semibold text-accent-ink mb-1">Hint</p>
          <p className="text-ink-secondary leading-[1.65]">
            <RichText text={question.hint} />
          </p>
        </div>
      )}
    </div>
  );
};
