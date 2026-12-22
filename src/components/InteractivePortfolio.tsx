import { useState } from 'react';
import { Check, ExternalLink, Maximize2, Plus } from 'lucide-react';
import { Locale, SelectedSweet, SweetCategory, SweetItem } from '../types';
import { SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface InteractivePortfolioProps {
  locale: Locale;
  selectedSweets: SelectedSweet[];
  onToggleSelect: (sweet: SweetItem) => void;
  onOpenSweet: (sweet: SweetItem) => void;
}

const CATEGORIES: SweetCategory[] = ['all', 'balas', 'bolos', 'docinhos'];

export function InteractivePortfolio({
  locale,
  selectedSweets,
  onToggleSelect,
  onOpenSweet,
}: InteractivePortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<SweetCategory>('all');
  const copy = UI_COPY[locale];

  const items =
    activeCategory === 'all'
      ? SWEETS_CATALOG
      : SWEETS_CATALOG.filter((item) => item.category === activeCategory);

  const isSelected = (id: string) => selectedSweets.some((s) => s.id === id);

  return (
    <section id="portfolio" className="bg-[#FBF7F2] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
            {copy.portfolio.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.15rem,5vw,3.4rem)] leading-[1.06] tracking-[0.06em] text-[#3B231B]"
          >
            <span>{copy.portfolio.titleStart} </span>
            <span className="relative inline-block">
              {copy.portfolio.titleEnd}
              <svg
                viewBox="0 0 220 16"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-3.5"
              >
                <path
                  d="M4 12C54 2 162 3 216 11"
                  stroke="#D9932B"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-[#6C4A3D]">
            {copy.portfolio.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label={copy.portfolio.titleStart}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-11 rounded-full px-5 text-[0.73rem] font-medium uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#3B2219] text-[#FBF7F2] shadow-[0_10px_24px_-14px_rgba(59,35,27,0.7)]'
                    : 'border border-[#3B231B]/20 bg-[#FBF7F2] text-[#3B231B] hover:border-[#9E590D] hover:text-[#9E590D]'
                }`}
              >
                {copy.portfolio.filters[cat]}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => {
            const active = isSelected(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[28px] bg-[#F5ECDD]/70 border border-[#3B231B]/8 transition-all duration-300 hover:shadow-[0_20px_44px_-24px_rgba(59,35,27,0.42)] hover:-translate-y-1"
              >
                <div className="relative aspect-[4/4.35] overflow-hidden bg-[#EFE5D6]">
                  <button
                    type="button"
                    onClick={() => onOpenSweet(item)}
                    aria-label={`${copy.portfolio.openLightbox}: ${item.name[locale]}`}
                    className="block h-full w-full cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt[locale]}
                      width={520}
                      height={560}
                      loading="lazy"
                      style={{ objectPosition: item.objectPosition || 'center center' }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  <span className="pointer-events-none absolute left-3.5 bottom-3.5 rounded-full bg-[#FBF7F2]/94 px-3 py-1 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] shadow-xs backdrop-blur-xs">
                    {item.badge[locale]}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenSweet(item)}
                    aria-label={`${copy.portfolio.openLightbox}: ${item.name[locale]}`}
                    className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2A1710]/78 text-[#FBF7F2] hover:bg-[#2A1710] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-[1.35rem] font-medium leading-tight text-[#3B231B]"
                  >
                    {item.name[locale]}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-[#6C4A3D] flex-1">
                    {item.shortDescription[locale]}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#3B231B]/10 flex items-center justify-between gap-2">
                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#6C4A3D] hover:text-[#9E2335] transition-colors"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onToggleSelect(item)}
                      aria-pressed={active}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#9E2335] text-[#FBF7F2] hover:bg-[#7D1B2A]'
                          : 'bg-[#3B2219] text-[#FBF7F2] hover:bg-[#5B3426]'
                      }`}
                    >
                      {active ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.marquee.selected}
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.marquee.select}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
