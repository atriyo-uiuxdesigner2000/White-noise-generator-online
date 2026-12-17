import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getMixBySlug, PseoMixPage } from '../data/pseoMixes';

interface PseoDetailSectionProps {
  mix: PseoMixPage;
  onSelectMixPage: (slug: string) => void;
}

export const PseoDetailSection: React.FC<PseoDetailSectionProps> = ({
  mix,
  onSelectMixPage,
}) => {
  const related = mix.relatedSlugs
    .map((slug) => getMixBySlug(slug))
    .filter((item): item is PseoMixPage => Boolean(item));

  return (
    <section
      aria-labelledby="why-mix-works-heading"
      className="rounded-xl border border-slate-300 bg-white p-6 sm:p-8 dark:border-slate-700/80 dark:bg-[#1E293B]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2
            id="why-mix-works-heading"
            className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100"
          >
            Why This Soundscape Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-slate-300">
            {mix.whyItWorks}
          </p>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 dark:lg:border-slate-700/70">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Recommended Listening Tips
          </h3>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
            {mix.listeningTips.map((tip, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono-nums text-xs font-semibold text-[#5B5CE6] dark:text-[#818CF8] pt-0.5 shrink-0">
                  0{idx + 1}.
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-700/70">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Related Soundscapes
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {related.map((rel) => (
              <a
                key={rel.slug}
                href={`/mix/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectMixPage(rel.slug);
                }}
                className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-slate-800 hover:border-[#5B5CE6] transition-colors dark:border-slate-700 dark:bg-[#0F172A]/60 dark:text-slate-200 dark:hover:border-[#818CF8]"
              >
                <span className="truncate">{rel.h1}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#5B5CE6] dark:group-hover:text-[#818CF8] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
