import React from 'react';
import { SEO_PRESETS } from '../data/seoPresets';

interface FooterDirectoryProps {
  activeSlug: string | null;
  onSelectMixPage: (slug: string) => void;
  onNavigateHome: () => void;
}

export const FooterDirectory: React.FC<FooterDirectoryProps> = ({
  activeSlug,
  onSelectMixPage,
  onNavigateHome,
}) => {
  const byUseCase = SEO_PRESETS.filter((p) => p.group === 'By Use Case');
  const bySoundMix = SEO_PRESETS.filter((p) => p.group === 'By Sound Mix');

  return (
    <footer className="mt-10 border-t border-slate-300/80 bg-[#FAF9F6] py-10 text-sm text-[#475569] dark:border-slate-800 dark:bg-[#0F172A] dark:text-[#94A3B8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="font-display text-base font-bold text-slate-900 hover:text-[#5B5CE6] dark:text-slate-100 dark:hover:text-[#818CF8]"
            >
              White noise generator online
            </a>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed">
              Sound Mixes &amp; Use Cases Directory. Free browser-generated rain, white noise, pink noise, and brown noise with zero audio loops.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              By Use Case
            </h2>
            <ul className="mt-3 space-y-2 text-[13px]">
              {byUseCase.map((preset) => {
                const isActive = activeSlug === preset.slug;
                return (
                  <li key={preset.slug}>
                    <a
                      href={`/mix/${preset.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectMixPage(preset.slug);
                      }}
                      className={`hover:underline underline-offset-4 transition-colors ${
                        isActive
                          ? 'font-semibold text-[#5B5CE6] dark:text-[#818CF8]'
                          : 'hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {preset.linkLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              By Sound Mix
            </h2>
            <ul className="mt-3 space-y-2 text-[13px]">
              {bySoundMix.map((preset) => {
                const isActive = activeSlug === preset.slug;
                return (
                  <li key={preset.slug}>
                    <a
                      href={`/mix/${preset.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectMixPage(preset.slug);
                      }}
                      className={`hover:underline underline-offset-4 transition-colors ${
                        isActive
                          ? 'font-semibold text-[#5B5CE6] dark:text-[#818CF8]'
                          : 'hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {preset.linkLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-300/70 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <p>White Noise &amp; Rain Sound Mixer · 100% Client-Side Audio</p>
          <p>Press Spacebar to play or pause · Share any mix via URL</p>
        </div>
      </div>
    </footer>
  );
};
