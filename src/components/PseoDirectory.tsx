import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MixCategory, PSEO_MIXES, PseoMixPage } from '../data/pseoMixes';
import { SoundChannelId, SOUND_CHANNELS } from '../audio/types';

interface PseoDirectoryProps {
  activeSlug: string | null;
  onSelectMixPage: (slug: string) => void;
}

const CATEGORIES: ('All' | MixCategory)[] = [
  'All',
  'Deep Focus',
  'Sleep',
  'Relaxation',
  'Masking',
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

function formatSoundTags(mix: PseoMixPage): string {
  const active = SOUND_CHANNELS.filter((ch) => mix.values[ch.id] > 0).map(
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
  const [selectedCategory, setSelectedCategory] = useState<'All' | MixCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PSEO_MIXES
      : PSEO_MIXES.filter((m) => m.category === selectedCategory);

  return (
    <section id="curated-mixes" aria-labelledby="curated-mixes-heading" className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="curated-mixes-heading"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Curated Soundscapes by Goal
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
            Open any preset page to load its sound balance, reading tips, and shareable link.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter soundscapes by goal"
          className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-slate-300/90 bg-white p-1 shadow-xs dark:border-slate-700/80 dark:bg-[#1E293B]"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const shortLabel =
              category === 'Deep Focus'
                ? 'Focus'
                : category === 'Relaxation'
                  ? 'Relax'
                  : category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`inline-flex h-7 items-center justify-center rounded-full px-3 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#5B5CE6] text-white shadow-xs dark:bg-[#818CF8] dark:text-slate-950'
                    : 'text-[#475569] hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mix) => {
          const isCurrent = activeSlug === mix.slug;
          return (
            <a
              key={mix.slug}
              href={`/mix/${mix.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectMixPage(mix.slug);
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
                    {mix.category}
                  </span>
                  {mix.recommendedTimerMinutes > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-nums">{mix.recommendedTimerMinutes} min timer</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#5B5CE6] dark:group-hover:text-[#818CF8] transition-colors">
                  {mix.h1}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {mix.shortSummary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5 text-xs dark:border-slate-700/70">
                <span className="font-medium text-[#475569] dark:text-[#94A3B8]">
                  {formatSoundTags(mix)}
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
