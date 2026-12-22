import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO, HERO_SLIDES } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { AmbientSugarCanvas } from './AmbientSugarCanvas';

interface HeroCircularProps {
  locale: Locale;
  onOpenSweetById: (sweetId: string) => void;
  onOrderDirect: (sweetId: string) => void;
}

export function HeroCircular({ locale, onOpenSweetById, onOrderDirect }: HeroCircularProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const copy = UI_COPY[locale];
  const slide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setMotionPaused(true);
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const repeatedArch = `${slide.archText[locale]}${slide.archText[locale]}`;
  const slideNum = `0${activeIndex + 1}`;
  const totalNum = `0${HERO_SLIDES.length}`;

  return (
    <section
      id="inicio"
      aria-label="Alyne's Sweet Home"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ backgroundColor: slide.palette.bg }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-[76px] sm:pt-[84px] pb-6 sm:pb-7 transition-colors duration-500 grain-overlay select-none"
    >
      {/* Three.js subtle caramel sugar particles */}
      <AmbientSugarCanvas accentHex={slide.palette.archColor} isPaused={motionPaused} />

      {/* Top Eyebrow */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center pt-1">
        <p className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3B231B]/12 bg-[#FBF7F2]/75 px-3.5 sm:px-4 py-1 text-[0.65rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#6C4A3D] backdrop-blur-xs whitespace-nowrap">
          <span
            className="hidden sm:inline-block h-1.5 w-1.5 rounded-full shrink-0"
            style={{ backgroundColor: slide.palette.archColor }}
            aria-hidden="true"
          />
          <span>{locale === 'pt' ? 'Doces Gourmet · Abington, MA' : 'Brazilian Sweets · Abington, MA'}</span>
        </p>
      </div>

      {/* Main Circular Showcase Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 sm:px-6 lg:px-10 my-2 sm:my-3">
        {/* Desktop Prev Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={copy.hero.prev}
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[#3B231B]/15 bg-[#FBF7F2]/80 px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#3B231B] hover:bg-[#FBF7F2] hover:border-[#3B231B]/40 transition-all cursor-pointer shrink-0"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{copy.hero.prev}</span>
        </button>

        {/* Center Circular Composition */}
        <div className="relative mx-auto flex flex-col items-center justify-center flex-1">
          <div className="relative flex items-center justify-center w-[min(78vw,286px)] h-[min(78vw,286px)] sm:w-[376px] sm:h-[376px] lg:w-[404px] lg:h-[404px]">
            {/* Warm ambient glow */}
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full blur-3xl transition-colors duration-500"
              style={{ backgroundColor: slide.palette.haloColor }}
            />

            {/* Rotating SVG Arched Display Typography — tuned to exact 2πr circumference */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full arch-spin ${
                motionPaused ? 'is-paused' : ''
              }`}
            >
              <defs>
                <path
                  id="heroArchPath"
                  d="M 250, 250 m -212, 0 a 212,212 0 1,1 424,0 a 212,212 0 1,1 -424,0"
                />
              </defs>
              <text
                style={{
                  fontFamily: 'var(--font-display)',
                  fill: slide.palette.archColor,
                  fontSize: '19px',
                  letterSpacing: '0.16em',
                }}
              >
                <textPath
                  href="#heroArchPath"
                  startOffset="0%"
                  textLength="1308"
                  lengthAdjust="spacing"
                >
                  {repeatedArch}
                </textPath>
              </text>
            </svg>

            {/* Inner Tonal Circle + Interactive Protagonist Photo */}
            <button
              type="button"
              onClick={() => onOpenSweetById(slide.linkedSweetId)}
              aria-label={`${copy.hero.viewDetails}: ${slide.title[locale]}`}
              style={{ backgroundColor: slide.palette.circleBg }}
              className="group relative h-[74%] w-[74%] overflow-hidden rounded-full p-2.5 sm:p-3 shadow-[0_26px_65px_-28px_rgba(59,35,27,0.48)] transition-all duration-500 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#9E2335]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FBF7F2]">
                <img
                  key={slide.id}
                  src={slide.mainImage}
                  alt={slide.mainImageAlt[locale]}
                  width={600}
                  height={600}
                  fetchPriority="high"
                  style={{ objectPosition: slide.objectPosition || 'center center' }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="sr-only">{copy.hero.viewDetails}</span>
              </div>
              <span
                className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-[#2A1710]/85 px-3.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {copy.hero.viewDetails}
              </span>
            </button>

            {/* Orbiting Craft Medallion — Top Left (positioned cleanly outside arch text ring) */}
            <button
              type="button"
              onClick={() => onOpenSweetById(slide.linkedSweetId)}
              tabIndex={-1}
              aria-hidden="true"
              className={`hidden lg:flex absolute -left-36 top-10 items-center gap-2 rounded-full border border-[#FBF7F2] bg-[#FBF7F2]/94 p-1.5 pr-3.5 shadow-[0_14px_34px_-12px_rgba(59,35,27,0.34)] backdrop-blur-xs float-a ${
                motionPaused ? 'float-paused' : ''
              }`}
            >
              <img
                src={slide.orbitTopLeft.image}
                alt=""
                width={52}
                height={52}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] whitespace-nowrap">
                {slide.orbitTopLeft.label[locale]}
              </span>
            </button>

            {/* Orbiting Craft Medallion — Bottom Right (positioned cleanly outside arch text ring) */}
            <button
              type="button"
              onClick={() => onOpenSweetById(slide.linkedSweetId)}
              tabIndex={-1}
              aria-hidden="true"
              className={`hidden lg:flex absolute -right-36 bottom-12 items-center gap-2 rounded-full border border-[#FBF7F2] bg-[#FBF7F2]/94 p-1.5 pl-3.5 shadow-[0_14px_34px_-12px_rgba(59,35,27,0.34)] backdrop-blur-xs float-b ${
                motionPaused ? 'float-paused' : ''
              }`}
            >
              <span className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] whitespace-nowrap">
                {slide.orbitBottomRight.label[locale]}
              </span>
              <img
                src={slide.orbitBottomRight.image}
                alt=""
                width={52}
                height={52}
                className="h-11 w-11 rounded-full object-cover"
              />
            </button>
          </div>

          {/* Primary Headline & CTA */}
          <div className="mt-2 sm:mt-3 max-w-xl text-center px-1">
            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-[clamp(1.85rem,4.6vw,3rem)] leading-[1.06] tracking-[0.04em] text-[#3B231B]"
            >
              {slide.title[locale]}
            </h1>
            <p className="mt-2 text-[0.9rem] sm:text-[0.96rem] leading-relaxed text-[#6C4A3D] max-w-md mx-auto">
              {slide.subtitle[locale]}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onOrderDirect(slide.linkedSweetId)}
                style={{
                  backgroundColor: slide.palette.pillBg,
                  color: slide.palette.pillText,
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 sm:px-6 py-2.5 text-[0.72rem] sm:text-[0.74rem] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] shadow-[0_14px_30px_-14px_rgba(59,35,27,0.6)] hover:opacity-92 transition-all cursor-pointer"
              >
                <span>{copy.hero.orderCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href="#assinatura"
                className="inline-flex min-h-11 items-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2]/80 px-5 py-2.5 text-[0.72rem] sm:text-[0.74rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#3B231B] hover:bg-[#FBF7F2] transition-colors"
              >
                {copy.hero.exploreCta}
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Next Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label={copy.hero.next}
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[#3B231B]/15 bg-[#FBF7F2]/80 px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#3B231B] hover:bg-[#FBF7F2] hover:border-[#3B231B]/40 transition-all cursor-pointer shrink-0"
        >
          <span>{copy.hero.next}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Controls Row — cleanly clear of mobile FAB */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-10 pr-4 sm:pr-20 lg:pr-10">
        {/* Location & Motion Toggle */}
        <div className="flex items-center gap-2.5 text-[0.68rem] sm:text-[0.72rem] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#6C4A3D]">
          <span className="whitespace-nowrap">{BRAND_INFO.location[locale]}</span>
          <span aria-hidden="true" className="opacity-40">•</span>
          <button
            type="button"
            onClick={() => setMotionPaused((prev) => !prev)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#3B231B]/18 bg-[#FBF7F2]/80 px-3 text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] hover:bg-[#FBF7F2] transition-colors cursor-pointer whitespace-nowrap"
          >
            {motionPaused ? (
              <>
                <Play className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Ativar' : 'Play'}</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{locale === 'pt' ? 'Pausar' : 'Pause'}</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Prev/Next + Counter & Dots */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label={copy.hero.prev}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/85 text-[#3B231B]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Slides">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${idx + 1}: ${s.title[locale]}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-10 items-center justify-center px-0.5 cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isActive ? 'w-6' : 'w-2 opacity-35'
                    }`}
                    style={{ backgroundColor: slide.palette.archColor }}
                  />
                </button>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="text-[0.72rem] font-medium tracking-[0.18em] text-[#3B231B] tabular-nums whitespace-nowrap"
          >
            {slideNum} / {totalNum}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label={copy.hero.next}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/85 text-[#3B231B]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
