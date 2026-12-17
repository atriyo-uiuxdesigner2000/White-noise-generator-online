import React, { useState } from 'react';
import { BookmarkPlus, Check, Link2, Play, Trash2 } from 'lucide-react';
import { MixValues, SavedMix, SOUND_CHANNELS } from '../audio/types';

interface SavedMixesPanelProps {
  savedMixes: SavedMix[];
  currentMix: MixValues;
  onSaveMix: (name: string) => void;
  onLoadMix: (mix: SavedMix) => void;
  onDeleteMix: (id: string) => void;
  onCopyMixUrl: (values: MixValues) => void;
}

function summarizeMix(values: MixValues): string {
  const active = SOUND_CHANNELS.filter((ch) => (values[ch.id] ?? 0) > 0).map(
    (ch) => `${ch.name.replace(' Noise', '').replace('Gentle ', '').replace('Distant ', '').replace('Soft ', '').replace('Cozy ', '')} ${values[ch.id]}%`,
  );
  if (active.length === 0) {
    return 'No active channels';
  }
  return active.join(' · ');
}

export const SavedMixesPanel: React.FC<SavedMixesPanelProps> = ({
  savedMixes,
  currentMix,
  onSaveMix,
  onLoadMix,
  onDeleteMix,
  onCopyMixUrl,
}) => {
  const [mixName, setMixName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const hasActiveChannel = SOUND_CHANNELS.some((ch) => (currentMix[ch.id] ?? 0) > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mixName.trim();
    if (!trimmed) {
      setErrorMsg('Enter a name for your mix before saving.');
      return;
    }
    if (!hasActiveChannel) {
      setErrorMsg('Raise at least one sound slider above 0% to save a mix.');
      return;
    }
    setErrorMsg('');
    onSaveMix(trimmed);
    setMixName('');
  };

  const handleCopy = (mix: SavedMix) => {
    onCopyMixUrl(mix.values);
    setCopiedId(mix.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === mix.id ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="saved-mixes"
      aria-labelledby="saved-mixes-heading"
      className="rounded-xl border border-slate-300 bg-white p-5 sm:p-6 dark:border-slate-700/80 dark:bg-[#1E293B]"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="saved-mixes-heading"
            className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Saved Custom Mixes
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
            Saved privately in your browser—no account needed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="save-mix-name" className="sr-only">
              Custom mix name
            </label>
            <input
              id="save-mix-name"
              type="text"
              maxLength={48}
              value={mixName}
              onChange={(e) => {
                setMixName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="e.g. Late Night Study"
              className="h-10 w-full sm:w-60 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#5B5CE6] focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#818CF8]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#5B5CE6] px-4 text-xs font-semibold text-white hover:bg-[#4B4CD4] transition-colors whitespace-nowrap shrink-0 dark:bg-[#818CF8] dark:text-slate-950 dark:hover:bg-[#6E7BF6]"
          >
            <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save Mix</span>
          </button>
        </form>
      </div>

      {errorMsg && (
        <p role="alert" className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-300">
          {errorMsg}
        </p>
      )}

      {savedMixes.length === 0 ? (
        <div className="mt-5 border-t border-slate-200 pt-5 text-sm text-[#475569] dark:border-slate-700/70 dark:text-[#94A3B8]">
          No saved mixes yet. Adjust sliders above and save your favorite balance here.
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-700/70 dark:border-slate-700/70">
          {savedMixes.map((mix) => (
            <li
              key={mix.id}
              className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {mix.name}
                </p>
                <p className="mt-0.5 text-[13px] text-[#475569] dark:text-[#94A3B8] truncate">
                  {summarizeMix(mix.values)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onLoadMix(mix)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>Load</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(mix)}
                  aria-label={`Copy shareable link for ${mix.name}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {copiedId === mix.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Link</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteMix(mix.id)}
                  aria-label={`Delete ${mix.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition-colors dark:border-slate-700 dark:text-slate-400 dark:hover:border-rose-800 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
