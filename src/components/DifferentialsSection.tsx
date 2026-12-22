import { ArrowUpRight } from 'lucide-react';
import { Locale, OrderOption } from '../types';
import { ORDER_OPTIONS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface DifferentialsSectionProps {
  locale: Locale;
  onSelectOrderOption: (option: OrderOption) => void;
}

export function DifferentialsSection({ locale, onSelectOrderOption }: DifferentialsSectionProps) {
  const copy = UI_COPY[locale];

  return (
    <section
      id="destaques"
      className="bg-[#F4ECE2] border-y border-[#3B231B]/10 py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
            {copy.differentials.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.15rem,4.8vw,3.4rem)] leading-[1.06] tracking-[0.03em] text-[#3B231B]"
          >
            {copy.differentials.titleStart}{' '}
            <em
              style={{ fontFamily: 'var(--font-serif)' }}
              className="italic font-medium text-[#9E2335] tracking-normal"
            >
              {copy.differentials.titleEnd}
            </em>
          </h2>
        </div>

        {/* 3 Clean Editorial Service Cards (single centered column on tablet, 3-col on lg+) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {ORDER_OPTIONS.map((option, idx) => (
            <article
              key={option.id}
              className={`group flex h-full w-full max-w-lg lg:max-w-none mx-auto flex-col overflow-hidden rounded-[26px] border transition-transform duration-300 hover:-translate-y-1 ${
                idx === 1
                  ? 'bg-[#3B2219] text-[#FBF7F2] border-[#3B2219] shadow-[0_24px_56px_-28px_rgba(59,35,27,0.55)]'
                  : 'bg-[#FBF7F2] text-[#3B231B] border-[#3B231B]/10'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectOrderOption(option)}
                className="block w-full aspect-[4/3] overflow-hidden bg-[#E7DAC9] cursor-pointer"
              >
                <img
                  src={option.image}
                  alt={option.imageAlt[locale]}
                  width={560}
                  height={420}
                  loading="lazy"
                  style={{ objectPosition: option.objectPosition || 'center center' }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-1 flex-col p-6">
                <p
                  className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${
                    idx === 1 ? 'text-[#F3CF8D]' : 'text-[#9E2335]'
                  }`}
                >
                  {option.eyebrow[locale]}
                </p>

                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="mt-2 text-[1.6rem] font-medium leading-tight"
                >
                  {option.title[locale]}
                </h3>

                <p
                  className={`mt-2.5 text-[0.9rem] leading-relaxed ${
                    idx === 1 ? 'text-[#FBF7F2]/85' : 'text-[#6C4A3D]'
                  }`}
                >
                  {option.description[locale]}
                </p>

                <ul
                  className={`mt-5 space-y-2 border-t pt-4 text-[0.83rem] ${
                    idx === 1
                      ? 'border-[#FBF7F2]/16 text-[#FBF7F2]/90'
                      : 'border-[#3B231B]/10 text-[#4F3226]'
                  }`}
                >
                  {option.includes[locale].map((line) => (
                    <li key={line} className="leading-snug flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                          idx === 1 ? 'bg-[#F3CF8D]' : 'bg-[#9E590D]'
                        }`}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectOrderOption(option)}
                    className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      idx === 1
                        ? 'bg-[#FBF7F2] text-[#3B2219] hover:bg-[#F3CF8D]'
                        : 'bg-[#3B2219] text-[#FBF7F2] hover:bg-[#5B3426]'
                    }`}
                  >
                    <span>{copy.differentials.orderThis}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Numbered 01-04 Artisanal Differentials Strip */}
        <div className="mt-16 border-t border-[#3B231B]/14 pt-12">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#6C4A3D] mb-8">
            {copy.differentials.highlightsTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.differentials.pillars.map((pillar, i) => (
              <div key={pillar.title} className="flex flex-col border-t border-[#3B231B]/18 pt-4">
                <span
                  style={{ fontFamily: 'var(--font-display)' }}
                  className="text-[2rem] leading-none text-[#9E590D]"
                >
                  0{i + 1}
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="mt-3 text-[1.32rem] font-semibold text-[#3B231B]"
                >
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[#6C4A3D]">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
