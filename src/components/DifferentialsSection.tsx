import { ArrowUpRight, Sparkles, Gift, Heart, Languages } from 'lucide-react';
import { Locale, OrderOption } from '../types';
import { ORDER_OPTIONS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface DifferentialsSectionProps {
  locale: Locale;
  onSelectOrderOption: (option: OrderOption) => void;
}

const PILLAR_ICONS = [Sparkles, Heart, Gift, Languages];

export function DifferentialsSection({ locale, onSelectOrderOption }: DifferentialsSectionProps) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="destaques"
      className="relative bg-[#F6EBE4] chamfered-band py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
            {copy.differentials.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.1rem,4.8vw,3.35rem)] leading-[1.08] tracking-[0.05em] text-[#3B231B]"
          >
            {copy.differentials.titleStart}
            <br />
            <span className="relative inline-block">
              {copy.differentials.titleEnd}
              <svg
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-3.5"
              >
                <path
                  d="M4 12C64 2 178 2 236 10"
                  stroke="#9E2335"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* 3 Complementary Options (stacked cleanly below lg, 3-col balanced heights on lg+) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-stretch">
          {ORDER_OPTIONS.map((option, idx) => {
            const isCenter = idx === 1;
            return (
              <article
                key={option.id}
                className={`group flex h-full flex-col items-center text-center max-w-md mx-auto lg:max-w-none ${
                  isCenter ? 'lg:-mt-5' : 'lg:mt-4'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectOrderOption(option)}
                  className={`relative overflow-hidden rounded-full bg-[#FBF7F2] p-2.5 shadow-[0_22px_50px_-28px_rgba(59,35,27,0.45)] transition-transform duration-500 group-hover:scale-[1.03] cursor-pointer ${
                    isCenter
                      ? 'w-[240px] h-[240px] lg:w-[264px] lg:h-[264px] ring-2 ring-[#D9932B]/45'
                      : 'w-[216px] h-[216px] lg:w-[234px] lg:h-[234px]'
                  }`}
                >
                  <img
                    src={option.image}
                    alt={option.imageAlt[locale]}
                    width={420}
                    height={420}
                    loading="lazy"
                    style={{ objectPosition: option.objectPosition || 'center center' }}
                    className="h-full w-full rounded-full object-cover"
                  />
                </button>

                <p className="mt-6 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9E2335]">
                  {option.eyebrow[locale]}
                </p>

                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="mt-1.5 text-[1.65rem] font-medium leading-tight text-[#3B231B]"
                >
                  {option.title[locale]}
                </h3>

                <p className="mt-2.5 max-w-[300px] text-[0.9rem] leading-relaxed text-[#6C4A3D]">
                  {option.description[locale]}
                </p>

                <ul className="mt-4 space-y-1.5 text-[0.83rem] text-[#4F3226] max-w-[300px]">
                  {option.includes[locale].map((line) => (
                    <li key={line} className="leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectOrderOption(option)}
                    className="inline-flex min-h-11 items-center gap-1.5 border-b border-[#3B231B]/45 pb-1 text-[0.73rem] font-medium uppercase tracking-[0.2em] text-[#3B231B] hover:border-[#9E2335] hover:text-[#9E2335] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{copy.differentials.orderThis}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4 Brand Differentials Pillars */}
        <div className="mt-20 border-t border-[#3B231B]/12 pt-12">
          <p className="text-center text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#6C4A3D] mb-8">
            {copy.differentials.highlightsTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.differentials.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? Sparkles;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl bg-[#FBF7F2]/80 border border-[#3B231B]/8 p-6 text-center"
                >
                  <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5ECDD] text-[#9E590D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="mt-3.5 text-[1.25rem] font-semibold text-[#3B231B]"
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-[#6C4A3D]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
