import { useRef, useState } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, ExternalLink, Plus } from 'lucide-react';
import { Locale, SelectedSweet, SweetItem } from '../types';
import { SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface SignatureShowcaseProps {
  locale: Locale;
  selectedSweets: SelectedSweet[];
  onToggleSelect: (sweet: SweetItem) => void;
  onOpenSweet: (sweet: SweetItem) => void;
  onOpenMenuModal: () => void;
}

export function SignatureShowcase({
  locale,
  selectedSweets,
  onToggleSelect,
  onOpenSweet,
  onOpenMenuModal,
}: SignatureShowcaseProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [railIndex, setRailIndex] = useState(0);
  const copy = UI_COPY[locale];

  const spotlightIds = ['pudim-leite-condensado', 'bala-coco-tradicional'];
  const spotlight = spotlightIds
    .map((id) => SWEETS_CATALOG.find((item) => item.id === id))
    .filter((item): item is SweetItem => Boolean(item));

  const lookbookOrder = [
    'bolo-nuvem',
    'bomba-morango',
    'mousses-verao',
    'barra-chocolate-coco',
    'bala-limao',
    'docinho-ninho-coracao',
    'bolo-chocolate-ninho',
    'embalagens-personalizadas',
    'bala-ninho-nutella',
    'caixa-coracao-presente',
  ];
  const lookbook = lookbookOrder
    .map((id) => SWEETS_CATALOG.find((item) => item.id === id))
    .filter((item): item is SweetItem => Boolean(item));
  const isSelected = (id: string) => selectedSweets.some((s) => s.id === id);

  const handleScrollRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.85, 360);
    rail.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const cardWidth = 312;
    const idx = Math.round(rail.scrollLeft / cardWidth);
    setRailIndex(Math.max(0, Math.min(lookbook.length - 1, idx)));
  };

  return (
    <section
      id="assinatura"
      className="relative bg-[#FBF7F2] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#3B231B]/12 pb-8">
          <div className="max-w-2xl">
            <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
              {copy.showcase.eyebrow}
            </p>
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="mt-2.5 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.04] tracking-[0.04em] text-[#3B231B]"
            >
              {copy.showcase.titleStart}{' '}
              <em
                style={{ fontFamily: 'var(--font-serif)' }}
                className="italic font-medium text-[#9E2335] tracking-normal"
              >
                {copy.showcase.titleEnd}
              </em>
            </h2>
            <p className="mt-3 text-[0.96rem] leading-relaxed text-[#6C4A3D] max-w-xl">
              {copy.showcase.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMenuModal}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#3B231B]/25 bg-[#F5ECDD] px-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:bg-[#3B2219] hover:text-[#FBF7F2] transition-colors cursor-pointer shrink-0"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.showcase.viewMenuShort}</span>
          </button>
        </div>

        {/* 1. Asymmetric Editorial Duet — 2 Signature Creations */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {spotlight.map((item, idx) => {
            const active = isSelected(item.id);
            const spanClass = idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-[28px] bg-[#F5ECDD]/70 border border-[#3B231B]/10 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenSweet(item)}
                  aria-label={`${copy.showcase.details}: ${item.name[locale]}`}
                  className="block w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[340px] overflow-hidden bg-[#ECE1D1] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt[locale]}
                    width={900}
                    height={640}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition || 'center center' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#3B2219] px-3 py-1 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2]">
                      {item.badge[locale]}
                    </span>
                    <span className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[#9E590D]">
                      {item.priceNote[locale]}
                    </span>
                  </div>

                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="mt-4 text-[1.85rem] sm:text-[2.1rem] font-medium leading-[1.1] text-[#3B231B]"
                  >
                    {item.name[locale]}
                  </h3>

                  <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[#6C4A3D] max-w-xl">
                    {item.fullDescription[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.flavors[locale].map((fl) => (
                      <span
                        key={fl}
                        className="rounded-full border border-[#3B231B]/14 bg-[#FBF7F2] px-3 py-1 text-[0.74rem] text-[#4F3226]"
                      >
                        {fl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleSelect(item)}
                      aria-pressed={active}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#9E2335] text-[#FBF7F2] hover:bg-[#7D1B2A]'
                          : 'bg-[#3B2219] text-[#FBF7F2] hover:bg-[#5B3426]'
                      }`}
                    >
                      {active ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.showcase.selected}
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.showcase.select}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenSweet(item)}
                      className="inline-flex min-h-11 items-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2] px-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] hover:border-[#3B231B] transition-colors cursor-pointer"
                    >
                      {copy.showcase.details}
                    </button>

                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 px-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#6C4A3D] hover:text-[#9E2335] transition-colors ml-auto"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2. Visitor-Controlled Editorial Lookbook Rail (NO auto marquee) */}
        <div className="mt-16">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#9E590D]">
                {copy.showcase.lookbookEyebrow}
              </p>
              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-[1.5rem] sm:text-[1.75rem] font-medium text-[#3B231B]"
              >
                {copy.showcase.lookbookTitle}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline text-[0.72rem] tracking-[0.18em] text-[#6C4A3D] tabular-nums mr-1">
                {String(railIndex + 1).padStart(2, '0')} / {String(lookbook.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleScrollRail(-1)}
                aria-label={copy.showcase.scrollPrev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/22 bg-[#FBF7F2] text-[#3B231B] hover:border-[#3B231B] hover:bg-[#F5ECDD] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollRail(1)}
                aria-label={copy.showcase.scrollNext}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/22 bg-[#FBF7F2] text-[#3B231B] hover:border-[#3B231B] hover:bg-[#F5ECDD] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
          >
            {lookbook.map((item) => {
              const active = isSelected(item.id);
              return (
                <article
                  key={item.id}
                  className="group snap-start flex w-[274px] sm:w-[296px] shrink-0 flex-col overflow-hidden rounded-[24px] bg-white border border-[#3B231B]/10 transition-transform duration-300 hover:-translate-y-1"
                >
                  <button
                    type="button"
                    onClick={() => onOpenSweet(item)}
                    aria-label={`${copy.showcase.details}: ${item.name[locale]}`}
                    className="block w-full aspect-[4/3.6] overflow-hidden bg-[#F5ECDD] cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt[locale]}
                      width={420}
                      height={380}
                      loading="lazy"
                      style={{ objectPosition: item.objectPosition || 'center center' }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#9E590D]">
                      {item.badge[locale]}
                    </span>
                    <h4
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="mt-1.5 text-[1.32rem] font-medium leading-snug text-[#3B231B]"
                    >
                      {item.name[locale]}
                    </h4>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[#6C4A3D] line-clamp-2">
                      {item.shortDescription[locale]}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenSweet(item)}
                        className="inline-flex min-h-10 items-center text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] hover:text-[#9E2335] transition-colors cursor-pointer"
                      >
                        {copy.showcase.details}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSelect(item)}
                        aria-pressed={active}
                        className={`inline-flex min-h-10 items-center gap-1 rounded-full px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#9E2335] text-[#FBF7F2]'
                            : 'bg-[#3B2219] text-[#FBF7F2] hover:bg-[#5B3426]'
                        }`}
                      >
                        {active ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.showcase.selected}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.showcase.select}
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
      </div>
    </section>
  );
}
