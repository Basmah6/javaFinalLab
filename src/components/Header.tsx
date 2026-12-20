import React from 'react';
import type { AppView } from '../types/trainer';

interface HeaderProps {
  currentView: AppView;
  mistakeCount: number;
  onNavigate: (view: AppView) => void;
  onContinue: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  mistakeCount,
  onNavigate,
  onContinue,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'all-practice', label: 'All Practice' },
    { id: 'mistakes', label: mistakeCount > 0 ? `Mistakes (${mistakeCount})` : 'Mistakes' },
    { id: 'exam', label: 'Exam Sim' },
  ];

  const isActive = (id: AppView) =>
    currentView === id || (id === 'all-practice' && currentView === 'chapter');

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 h-16">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          CS4108 Java Trainer
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive(item.id)
                  ? 'text-accent font-semibold'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {item.label}
              {isActive(item.id) && (
                <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-accent rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onContinue}
            className="rounded-xl bg-accent px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        className="flex md:hidden items-center justify-between gap-2 border-t border-line px-4 py-2 overflow-x-auto"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors ${
              isActive(item.id)
                ? 'bg-accent-soft text-accent-ink font-semibold'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
