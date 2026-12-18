import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PresetGroup, SEO_PRESETS, SeoPresetPage } from '../data/seoPresets';
import { SoundChannelId, SOUND_CHANNELS } from '../audio/types';

interface PseoDirectoryProps {
  activeSlug: string | null;
  onSelectMixPage: (slug: string) => void;
}

const FILTER_OPTIONS: { value: 'All' | PresetGroup; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'By Use Case', label: 'Use Cases' },
  { value: 'By Sound Mix', label: 'Sound Mixes' },
];

const SHORT_SOUND_LABELS: Record<SoundChannelId, string> = {
  white: 'White',
  pink: 'Pink',
  brown: 'Brown',
  rain: 'Rain',
  thunder: 'Thunder',
  wind: 'Wind',
  waves: 'Waves',
  fireplace: 'Fireplace',
};

function formatSoundTags(preset: SeoPresetPage): string {
  const active = SOUND_CHANNELS.filter((ch) => preset.values[ch.id] > 0).map(
    (ch) => SHORT_SOUND_LABELS[ch.id],
  );
  if (active.length <= 3) {
    return active.join(' · ');
  }
  return `${active.slice(0, 2).join(' · ')} · +${active.length - 2} more`;
}

export const PseoDirectory: React.FC<PseoDirectoryProps> = ({
  activeSlug,
  onSelectMixPage,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<'All' | PresetGroup>('All');

  const filtered =
    selectedGroup === 'All'
      ? SEO_PRESETS
      : SEO_PRESETS.filter((preset) => preset.group === selectedGroup);

  return (
    <section id="curated-mixes" aria-labelledby="curated-mixes-heading" className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="curated-mixes-heading"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Curated Soundscapes by Goal
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
            Open any preset page to load its sound mix, listening tips, and FAQs.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter soundscapes by category"
          className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-slate-300/90 bg-white p-1 shadow-xs dark:border-slate-700/80 dark:bg-[#1E293B]"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedGroup === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedGroup(option.value)}
                aria-pressed={active}
                className={`inline-flex h-7 items-center justify-center rounded-full px-3 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#5B5CE6] text-white shadow-xs dark:bg-[#818CF8] dark:text-slate-950'
                    : 'text-[#475569] hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((preset) => {
          const isCurrent = activeSlug === preset.slug;
          return (
            <a
              key={preset.slug}
              href={`/mix/${preset.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectMixPage(preset.slug);
              }}
              className={`group flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                isCurrent
                  ? 'border-[#5B5CE6] bg-white dark:border-[#818CF8] dark:bg-[#1E293B]'
                  : 'border-slate-300 bg-white hover:border-slate-400 dark:border-slate-700/80 dark:bg-[#1E293B] dark:hover:border-slate-500'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  <span className="font-semibold text-[#5B5CE6] dark:text-[#818CF8]">
                    {preset.group}
                  </span>
                  {preset.recommendedTimerMinutes > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-nums">{preset.recommendedTimerMinutes} min timer</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#5B5CE6] dark:group-hover:text-[#818CF8] transition-colors">
                  {preset.linkLabel}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {preset.shortSummary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5 text-xs dark:border-slate-700/70">
                <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
                  {formatSoundTags(preset)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800 group-hover:text-[#5B5CE6] dark:text-slate-200 dark:group-hover:text-[#818CF8] whitespace-nowrap shrink-0">
                  <span>{isCurrent ? 'Loaded' : 'Open Mix'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
