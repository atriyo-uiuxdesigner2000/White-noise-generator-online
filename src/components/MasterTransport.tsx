import React from 'react';
import {
  Check,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SLEEP_TIMER_OPTIONS, SleepTimerMinutes } from '../audio/types';

interface MasterTransportProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  masterVolume: number;
  onMasterVolumeChange: (val: number) => void;
  isMasterMuted: boolean;
  onToggleMasterMute: () => void;
  sleepTimerMinutes: SleepTimerMinutes;
  remainingSeconds: number | null;
  isFadingOut: boolean;
  onSelectSleepTimer: (minutes: SleepTimerMinutes) => void;
  onResetMix: () => void;
  onRestorePreset?: () => void;
  showRestorePreset?: boolean;
  onCopyLink: () => void;
  copiedLink: boolean;
  activeChannelsCount: number;
}

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MasterTransport: React.FC<MasterTransportProps> = ({
  isPlaying,
  onTogglePlay,
  masterVolume,
  onMasterVolumeChange,
  isMasterMuted,
  onToggleMasterMute,
  sleepTimerMinutes,
  remainingSeconds,
  isFadingOut,
  onSelectSleepTimer,
  onResetMix,
  onRestorePreset,
  showRestorePreset,
  onCopyLink,
  copiedLink,
  activeChannelsCount,
}) => {
  const effectiveMaster = isMasterMuted ? 0 : masterVolume;

  return (
    <section
      aria-label="Master playback and timer controls"
      className="rounded-xl border border-slate-300 bg-white p-4 sm:px-5 sm:py-4 dark:border-slate-700/80 dark:bg-[#1E293B]"
    >
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Primary Play/Pause + Master Volume */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg bg-[#5B5CE6] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4B4CD4] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 dark:bg-[#818CF8] dark:text-slate-950 dark:hover:bg-[#6E7BF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CE6]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Pause Sound</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Start Sound</span>
              </>
            )}
            <span className="ml-1 hidden sm:inline text-xs font-normal opacity-80">
              · Space
            </span>
          </button>

          <div className="flex items-center gap-3 min-w-[210px] sm:w-64">
            <button
              type="button"
              onClick={onToggleMasterMute}
              aria-label={isMasterMuted ? 'Unmute master volume' : 'Mute master volume'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isMasterMuted || masterVolume === 0 ? (
                <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#5B5CE6] dark:text-[#818CF8]" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label
                  htmlFor="master-volume-slider"
                  className="font-medium text-slate-700 dark:text-slate-200"
                >
                  Master Volume
                </label>
                <span className="font-mono-nums text-slate-600 dark:text-slate-300">
                  {effectiveMaster}%
                </span>
              </div>
              <div className="relative flex h-4 items-center">
                <div className="pointer-events-none absolute inset-x-0 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <svg className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                    <rect
                      width={`${effectiveMaster}%`}
                      height="100%"
                      className="fill-[#5B5CE6] dark:fill-[#818CF8]"
                    />
                  </svg>
                </div>
                <input
                  id="master-volume-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={masterVolume}
                  onChange={(e) => onMasterVolumeChange(Number(e.target.value))}
                  className="calmdrift-slider relative z-10 w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Utility Actions: Copy Mix Link + Restore/Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[13px] font-medium text-[#475569] dark:text-[#94A3B8] font-mono-nums">
            {activeChannelsCount} {activeChannelsCount === 1 ? 'channel' : 'channels'} active
          </span>

          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                <span>Copy Mix Link</span>
              </>
            )}
          </button>

          {showRestorePreset && onRestorePreset && (
            <button
              type="button"
              onClick={onRestorePreset}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Restore Preset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetMix}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span>Reset Mix</span>
          </button>
        </div>
      </div>

      {/* Gentle Fade-Out Sleep Timer Bar */}
      <div className="mt-3.5 flex flex-col gap-2.5 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700/70">
        <div className="flex items-center gap-2 text-[13px] font-medium text-slate-700 dark:text-slate-200">
          <Timer className="h-4 w-4 text-[#5B5CE6] dark:text-amber-400 shrink-0" aria-hidden="true" />
          <span>Sleep Timer</span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-normal text-[#475569] dark:text-[#94A3B8]">
            30s gentle fade-out
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {remainingSeconds !== null && remainingSeconds > 0 && (
            <div className="flex items-center gap-2 text-xs font-mono-nums text-slate-800 dark:text-amber-300">
              <span>{formatSeconds(remainingSeconds)}</span>
              {isFadingOut && (
                <span className="text-amber-700 dark:text-amber-300 font-sans font-medium">
                  · Fading gently
                </span>
              )}
            </div>
          )}

          <div
            role="group"
            aria-label="Sleep timer duration"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800/90"
          >
            {SLEEP_TIMER_OPTIONS.map((option) => {
              const active = sleepTimerMinutes === option.minutes;
              return (
                <button
                  key={option.minutes}
                  type="button"
                  onClick={() => onSelectSleepTimer(option.minutes)}
                  aria-pressed={active}
                  className={`min-h-8 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-amber-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
