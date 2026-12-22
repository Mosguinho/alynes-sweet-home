import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO, SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { AmbientSugarCanvas } from './AmbientSugarCanvas';

interface HeroAtelierProps {
  locale: Locale;
  onOpenSweetById: (sweetId: string) => void;
  onScrollToOrder: () => void;
}

const TRIPTYCH_IDS = [
  'caixa-coracao-presente',
  'bolo-chocolate-ninho',
  'docinho-ninho-coracao',
] as const;

export function HeroAtelier({
  locale,
  onOpenSweetById,
  onScrollToOrder,
}: HeroAtelierProps) {
  const [motionPaused, setMotionPaused] = useState(false);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setMotionPaused(true);
  }, []);

  const primarySweet = SWEETS_CATALOG.find((s) => s.id === TRIPTYCH_IDS[0]);
  const topSecondary = SWEETS_CATALOG.find((s) => s.id === TRIPTYCH_IDS[1]);
  const bottomSecondary = SWEETS_CATALOG.find((s) => s.id === TRIPTYCH_IDS[2]);

  return (
    <section
      id="inicio"
      aria-label="Alyne's Sweet Home"
      className="relative overflow-x-clip bg-[#FBF6F1] pt-[88px] sm:pt-[96px] lg:pt-[104px] pb-14 sm:pb-16 lg:pb-20 grain-overlay"
    >
      {/* Subtle Three.js ambient particles */}
      <AmbientSugarCanvas accentHex="#B06D3E" isPaused={motionPaused} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.96fr_1.04fr] gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN — Editorial Story, Headline & CTAs */}
          <div className="flex flex-col items-start text-left">
            <p className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#3B231B]/12 bg-[#FBF7F2]/90 px-3 sm:px-4 py-1.5 text-[0.58rem] sm:text-[0.7rem] font-medium uppercase tracking-[0.11em] sm:tracking-[0.22em] text-[#6C4A3D] whitespace-nowrap max-w-full">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#9E2335]" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </p>

            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="mt-5 text-[clamp(2.3rem,5.2vw,4.15rem)] leading-[1.02] tracking-[0.015em] text-[#3B231B] max-w-[14ch]"
            >
              {locale === 'pt' ? (
                <>
                  Doces gourmet feitos com{' '}
                  <em
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-medium text-[#9E2335] tracking-normal"
                  >
                    carinho brasileiro.
                  </em>
                </>
              ) : (
                <>
                  Brazilian gourmet sweets,{' '}
                  <em
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-medium text-[#9E2335] tracking-normal"
                  >
                    homemade with love.
                  </em>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-lg text-[0.98rem] sm:text-[1.04rem] leading-relaxed text-[#6C4A3D]">
              {copy.hero.lead}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onScrollToOrder}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#3B2219] px-5 sm:px-6 text-[0.72rem] sm:text-[0.75rem] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#FBF7F2] shadow-[0_14px_30px_-14px_rgba(59,35,27,0.55)] hover:bg-[#5B3426] transition-all cursor-pointer"
              >
                <span>{copy.hero.orderCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href="#assinatura"
                className="inline-flex min-h-12 items-center rounded-full border border-[#3B231B]/25 bg-[#FBF7F2]/85 px-6 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#3B231B] hover:bg-[#FBF7F2] transition-colors"
              >
                {copy.hero.exploreCta}
              </a>
            </div>

            {/* Verified Mini Facts + Motion Control */}
            <div className="mt-9 w-full max-w-xl border-t border-[#3B231B]/12 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <dl className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.68rem] sm:text-[0.72rem] uppercase tracking-[0.14em] text-[#4F3226]">
                <div className="whitespace-nowrap">
                  <dt className="sr-only">Location</dt>
                  <dd>{BRAND_INFO.location[locale]}</dd>
                </div>
                <span aria-hidden="true" className="text-[#3B231B]/25">•</span>
                <div className="whitespace-nowrap">
                  <dt className="sr-only">Languages</dt>
                  <dd>PT &amp; EN</dd>
                </div>
                <span aria-hidden="true" className="text-[#3B231B]/25">•</span>
                <div className="whitespace-nowrap">
                  <dt className="sr-only">Availability</dt>
                  <dd>{locale === 'pt' ? 'Sob encomenda' : 'Made to order'}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-[#3B231B]/18 bg-[#FBF7F2]/85 px-3 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] hover:bg-[#FBF7F2] transition-colors cursor-pointer whitespace-nowrap"
              >
                {motionPaused ? (
                  <>
                    <Play className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{copy.hero.resumeMotion}</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{copy.hero.pauseMotion}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN — Asymmetric Editorial Triptych (diverse sweets, zero bala repetition) */}
          <div className="grid grid-cols-2 sm:grid-cols-[1.18fr_0.82fr] gap-3.5 sm:gap-4 items-stretch">
            {/* Protagonist tall card — Gift Box */}
            {primarySweet && (
              <button
                type="button"
                onClick={() => onOpenSweetById(primarySweet.id)}
                className="group col-span-2 sm:col-span-1 flex flex-col overflow-hidden rounded-[26px] bg-[#FBF7F2] border border-[#3B231B]/10 shadow-[0_26px_60px_-34px_rgba(59,35,27,0.45)] text-left cursor-pointer"
              >
                <div className="relative flex-1 min-h-[260px] sm:min-h-[370px] lg:min-h-[410px] w-full overflow-hidden bg-[#F2E3DF]">
                  <img
                    src={primarySweet.image}
                    alt={primarySweet.imageAlt[locale]}
                    width={720}
                    height={900}
                    fetchPriority="high"
                    style={{ objectPosition: 'center 22%' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#9E2335]">
                      {primarySweet.badge[locale]}
                    </p>
                    <p
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="text-[1.18rem] font-medium leading-tight text-[#3B231B] truncate"
                    >
                      {primarySweet.name[locale]}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#9E2335] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            )}

            {/* Right stacked pair — Chocolate & Ninho Cake + Heart-Stamped Ninho Sweets */}
            <div className="col-span-2 sm:col-span-1 grid grid-cols-2 sm:grid-cols-1 gap-3.5 sm:gap-4">
              {topSecondary && (
                <button
                  type="button"
                  onClick={() => onOpenSweetById(topSecondary.id)}
                  className="group flex flex-col overflow-hidden rounded-[22px] bg-[#FBF7F2] border border-[#3B231B]/10 shadow-[0_18px_42px_-28px_rgba(59,35,27,0.4)] text-left cursor-pointer"
                >
                  <div className="aspect-[4/3.5] sm:aspect-[4/3.3] w-full overflow-hidden bg-[#ECE1D4]">
                    <img
                      src={topSecondary.image}
                      alt={topSecondary.imageAlt[locale]}
                      width={480}
                      height={400}
                      fetchPriority="high"
                      style={{ objectPosition: topSecondary.objectPosition || 'center 52%' }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-3.5 py-2.5">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#9E590D]">
                      {topSecondary.badge[locale]}
                    </p>
                    <p
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="text-[1.02rem] font-medium leading-tight text-[#3B231B] line-clamp-1"
                    >
                      {topSecondary.name[locale]}
                    </p>
                  </div>
                </button>
              )}

              {bottomSecondary && (
                <button
                  type="button"
                  onClick={() => onOpenSweetById(bottomSecondary.id)}
                  className="group flex flex-col overflow-hidden rounded-[22px] bg-[#FBF7F2] border border-[#3B231B]/10 shadow-[0_18px_42px_-28px_rgba(59,35,27,0.4)] text-left cursor-pointer"
                >
                  <div className="aspect-[4/3.5] sm:aspect-[4/3.3] w-full overflow-hidden bg-[#F4E8E9]">
                    <img
                      src={bottomSecondary.image}
                      alt={bottomSecondary.imageAlt[locale]}
                      width={480}
                      height={400}
                      style={{ objectPosition: bottomSecondary.objectPosition || 'center center' }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-3.5 py-2.5">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#9E2335]">
                      {bottomSecondary.badge[locale]}
                    </p>
                    <p
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="text-[1.02rem] font-medium leading-tight text-[#3B231B] line-clamp-1"
                    >
                      {bottomSecondary.name[locale]}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
