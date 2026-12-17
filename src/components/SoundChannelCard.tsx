import React from 'react';
import {
  AudioLines,
  CloudLightning,
  CloudRain,
  Flame,
  Radio,
  Volume2,
  VolumeX,
  Waves,
  Wind,
} from 'lucide-react';
import { SoundChannelId, SoundChannelMeta } from '../audio/types';

interface SoundChannelCardProps {
  channel: SoundChannelMeta;
  value: number;
  isMuted: boolean;
  isPlaying: boolean;
  onChange: (id: SoundChannelId, val: number) => void;
  onToggleMute: (id: SoundChannelId) => void;
}

function ChannelIcon({ id, active }: { id: SoundChannelId; active: boolean }) {
  const colorClass = active
    ? 'text-[#5B5CE6] dark:text-[#818CF8]'
    : 'text-[#475569] dark:text-[#94A3B8]';

  switch (id) {
    case 'white':
      return <Radio className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'pink':
      return <AudioLines className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'brown':
      return <Volume2 className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'thunder':
      return <CloudLightning className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'wind':
      return <Wind className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'waves':
      return <Waves className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'fireplace':
      return <Flame className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
  }
}

export const SoundChannelCard: React.FC<SoundChannelCardProps> = ({
  channel,
  value,
  isMuted,
  isPlaying,
  onChange,
  onToggleMute,
}) => {
  const effectiveValue = isMuted ? 0 : value;
  const isChannelOn = effectiveValue > 0;
  const isActive = isChannelOn && isPlaying;

  return (
    <div
      className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
        isChannelOn
          ? 'border-[#5B5CE6]/50 bg-white dark:border-[#818CF8]/50 dark:bg-[#1E293B]'
          : 'border-slate-300 bg-white dark:border-slate-700/75 dark:bg-[#1E293B]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <ChannelIcon id={channel.id} active={isChannelOn} />
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {channel.name}
            </h3>
          </div>
          <p className="mt-0.5 text-[13px] leading-snug text-[#475569] dark:text-[#94A3B8]">
            {channel.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleMute(channel.id)}
          aria-pressed={isMuted || value === 0}
          aria-label={
            value === 0
              ? `Turn on ${channel.name}`
              : isMuted
                ? `Unmute ${channel.name}`
                : `Mute ${channel.name}`
          }
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            isChannelOn
              ? 'border-[#5B5CE6]/30 bg-[#5B5CE6]/10 text-[#5B5CE6] hover:bg-[#5B5CE6]/15 dark:border-[#818CF8]/35 dark:bg-[#818CF8]/15 dark:text-[#818CF8] dark:hover:bg-[#818CF8]/25'
              : 'border-slate-200 bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300'
          }`}
        >
          {isChannelOn ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
            {isMuted && value > 0
              ? 'Muted'
              : isActive
                ? 'Active'
                : isChannelOn
                  ? 'Ready'
                  : 'Off'}
          </span>
          <span className="font-mono-nums font-medium text-slate-800 dark:text-slate-200">
            {value}%
          </span>
        </div>

        <div className="relative flex h-5 items-center">
          <div className="pointer-events-none absolute inset-x-0 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700/90 overflow-hidden">
            <svg className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
              <rect
                width={`${effectiveValue}%`}
                height="100%"
                className={
                  isMuted
                    ? 'fill-slate-400 dark:fill-slate-500'
                    : 'fill-[#5B5CE6] dark:fill-[#818CF8]'
                }
              />
            </svg>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            aria-label={`${channel.name} volume`}
            onChange={(e) => onChange(channel.id, Number(e.target.value))}
            className="calmdrift-slider relative z-10 w-full"
          />
        </div>
      </div>
    </div>
  );
};
