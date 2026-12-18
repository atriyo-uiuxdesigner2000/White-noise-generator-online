import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { getPresetBySlug, SeoFaqItem, SeoPresetPage } from '../data/seoPresets';

interface PseoDetailSectionProps {
  preset: SeoPresetPage;
  onSelectPreset: (slug: string) => void;
}

export const FaqAccordion: React.FC<{
  faqs: SeoFaqItem[];
  heading?: string;
  noTopDivider?: boolean;
}> = ({ faqs, heading = 'Frequently Asked Questions', noTopDivider = false }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={
        noTopDivider
          ? ''
          : 'mt-7 border-t border-slate-200 pt-6 dark:border-slate-700/70'
      }
    >
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
        {heading}
      </h3>
      <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700/70 dark:border-slate-700/70">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-semibold text-slate-900 hover:text-[#5B5CE6] transition-colors dark:text-slate-100 dark:hover:text-[#818CF8]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-150 dark:text-[#94A3B8] ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="pb-4 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PseoDetailSection: React.FC<PseoDetailSectionProps> = ({
  preset,
  onSelectPreset,
}) => {
  const related = preset.relatedSlugs
    .map((slug) => getPresetBySlug(slug))
    .filter((item): item is SeoPresetPage => Boolean(item));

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
            {preset.whyTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-slate-300">
            {preset.whyItWorks}
          </p>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 dark:lg:border-slate-700/70">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Recommended listening &amp; volume tips
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
            {preset.listeningTips.map((tip, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span aria-hidden="true" className="text-[#5B5CE6] dark:text-[#818CF8] font-semibold">
                  ·
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <FaqAccordion faqs={preset.faqs} />

      {related.length > 0 && (
        <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-700/70">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Related Sound Mixes
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {related.map((rel) => (
              <a
                key={rel.slug}
                href={`/mix/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPreset(rel.slug);
                }}
                className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-slate-800 hover:border-[#5B5CE6] transition-colors dark:border-slate-700 dark:bg-[#0F172A]/60 dark:text-slate-200 dark:hover:border-[#818CF8]"
              >
                <span className="truncate">{rel.linkLabel}</span>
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
