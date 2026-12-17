import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface TopBarProps {
  isNightMode: boolean;
  onToggleNightMode: () => void;
  onNavigateHome: (hash?: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  isNightMode,
  onToggleNightMode,
  onNavigateHome,
}) => {
  return (
    <header className="border-b border-slate-300/80 bg-[#FAF9F6]/95 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0F172A]/95 sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 py-2.5 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 truncate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B5CE6] rounded"
        >
          White noise generator online
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#mixer"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#mixer');
            }}
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Mixer
          </a>
          <a
            href="#curated-mixes"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#curated-mixes');
            }}
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Curated Mixes
          </a>
          <a
            href="#saved-mixes"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#saved-mixes');
            }}
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Saved Mixes
          </a>
          <a
            href="#acoustic-engine"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#acoustic-engine');
            }}
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
        </nav>

        {/* Zone 3: 1 primary action (Day / Night Sleep Mode 1-click toggle) */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onToggleNightMode}
            aria-pressed={isNightMode}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#1E293B] dark:text-slate-100 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CE6] dark:focus-visible:outline-[#818CF8]"
          >
            {isNightMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Day Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#5B5CE6]" aria-hidden="true" />
                <span>Night Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
