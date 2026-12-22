import { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react';
import { Locale, SelectedSweet, SweetItem } from '../types';
import { SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface SignatureMarqueeProps {
  locale: Locale;
  selectedSweets: SelectedSweet[];
  onToggleSelect: (sweet: SweetItem) => void;
  onOpenSweet: (sweet: SweetItem) => void;
  onOpenMenuModal: () => void;
}

export function SignatureMarquee({
  locale,
  selectedSweets,
  onToggleSelect,
  onOpenSweet,
  onOpenMenuModal,
}: SignatureMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[locale];

  const featured = SWEETS_CATALOG.filter((item) => item.featuredInMarquee);
  const looped = [...featured, ...featured];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setPaused(true);
  }, []);

  const isSelected = (id: string) => selectedSweets.some((s) => s.id === id);

  const scrollMobileRail = (dir: -1 | 1) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * (rail.clientWidth * 0.82), behavior: 'smooth' });
  };

  const renderCard = (item: SweetItem, keySuffix: string) => {
    const active = isSelected(item.id);
    return (
      <article
        key={`${item.id}-${keySuffix}`}
        className="group relative flex w-[272px] sm:w-[292px] lg:w-[308px] shrink-0 flex-col items-center rounded-t-[160px] rounded-b-[130px] bg-[#F5ECDD] px-5 pt-7 pb-8 text-center border border-[#3B231B]/8 transition-transform duration-300 hover:-translate-y-1.5"
      >
        <span className="inline-flex rounded-full bg-[#3B2219] px-3.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2]">
          {item.badge[locale]}
        </span>

        <button
          type="button"
          onClick={() => onOpenSweet(item)}
          aria-label={`${copy.marquee.details}: ${item.name[locale]}`}
          className="mt-5 h-[220px] w-[220px] sm:h-[234px] sm:w-[234px] overflow-hidden rounded-full bg-[#FBF7F2] p-2 shadow-[0_18px_36px_-22px_rgba(59,35,27,0.45)] cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.imageAlt[locale]}
            width={400}
            height={400}
            loading="lazy"
            style={{ objectPosition: item.objectPosition || 'center center' }}
            className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="mt-5 min-h-[2.7rem] text-[1.45rem] leading-[1.1] tracking-[0.04em] text-[#3B231B] px-1"
        >
          {item.name[locale]}
        </h3>

        <p className="mt-2 line-clamp-2 text-[0.86rem] leading-relaxed text-[#6C4A3D] max-w-[235px]">
          {item.shortDescription[locale]}
        </p>

        <p className="mt-2.5 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[#9E590D]">
          {item.priceNote[locale]}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onOpenSweet(item)}
            className="inline-flex min-h-11 items-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2] px-4 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-[#3B231B] hover:border-[#3B231B] transition-colors cursor-pointer"
          >
            {copy.marquee.details}
          </button>
          <button
            type="button"
            onClick={() => onToggleSelect(item)}
            aria-pressed={active}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.7rem] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer ${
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
      </article>
    );
  };

  return (
    <section
      id="assinatura"
      className="relative overflow-x-clip bg-[#FBF7F2] py-20 sm:py-24 lg:py-28"
    >
      {/* Heading */}
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
          {copy.marquee.eyebrow}
        </p>
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="mt-2.5 text-[clamp(2.15rem,5vw,3.5rem)] leading-[1.06] tracking-[0.06em] text-[#3B231B]"
        >
          <span>{copy.marquee.titleStart} </span>
          <span className="relative inline-block">
            {copy.marquee.titleEnd}
            <svg
              viewBox="0 0 220 18"
              fill="none"
              aria-hidden="true"
              className="absolute -bottom-2 left-0 w-full h-3.5"
            >
              <path
                d="M4 13C56 3 160 2 216 11"
                stroke="#D9932B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-[#6C4A3D]">
          {copy.marquee.subtitle}
        </p>
      </div>

      {/* Desktop/Tablet Infinite Marquee */}
      <div className="hidden md:block mt-14 overflow-hidden">
        <div
          className={`marquee-track gap-7 px-4 ${paused ? 'is-paused' : ''}`}
        >
          {looped.map((item, idx) => renderCard(item, idx < featured.length ? 'a' : 'b'))}
        </div>
      </div>

      {/* Mobile Scroll-Snap Horizontal Rail (one card with peek of next + touch & arrows) */}
      <div className="md:hidden mt-10 relative">
        <div
          ref={mobileRailRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 no-scrollbar scroll-smooth"
        >
          {featured.map((item) => (
            <div key={item.id} className="snap-center shrink-0">
              {renderCard(item, 'm')}
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollMobileRail(-1)}
            aria-label={copy.marquee.scrollPrev}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2] text-[#3B231B]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollMobileRail(1)}
            aria-label={copy.marquee.scrollNext}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2] text-[#3B231B]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Controls Below Marquee */}
      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-3 px-4">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="hidden md:inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3B231B]/25 bg-[#FBF7F2] px-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#3B231B] transition-colors cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.marquee.resume}
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.marquee.pause}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenMenuModal}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3B231B]/30 bg-[#F5ECDD] px-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:bg-[#3B2219] hover:text-[#FBF7F2] transition-colors cursor-pointer text-center"
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.marquee.viewMenu}</span>
        </button>
      </div>
    </section>
  );
}
