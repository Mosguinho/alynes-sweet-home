import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Locale } from '../types';
import { UI_COPY } from '../data/i18n';

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const copy = UI_COPY[locale];

  return (
    <section id="faq" className="bg-[#FBF7F2] py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
            {copy.faq.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.1rem,4.6vw,3.2rem)] leading-[1.08] tracking-[0.06em] text-[#3B231B]"
          >
            <span>{copy.faq.titleStart} </span>
            <span className="relative inline-block">
              {copy.faq.titleEnd}
              <svg
                viewBox="0 0 210 16"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-3.5"
              >
                <path
                  d="M4 12C54 2 156 3 206 11"
                  stroke="#D9932B"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#3B231B]/12 border-y border-[#3B231B]/12">
          {copy.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="text-[1.28rem] sm:text-[1.38rem] font-medium text-[#3B231B] group-hover:text-[#9E2335] transition-colors"
                    >
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3B231B]/18 text-[#3B231B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#F5ECDD]' : 'bg-transparent'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[0.94rem] leading-relaxed text-[#6C4A3D] pr-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
