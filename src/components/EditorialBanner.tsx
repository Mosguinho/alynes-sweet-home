import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Locale } from '../types';
import { UI_COPY } from '../data/i18n';

gsap.registerPlugin(ScrollTrigger);

interface EditorialBannerProps {
  locale: Locale;
  onScrollToOrder: () => void;
}

export function EditorialBanner({ locale, onScrollToOrder }: EditorialBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.to(textRef.current, {
          xPercent: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.03,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const line = `${copy.editorial.marqueeLine}${copy.editorial.marqueeLine}${copy.editorial.marqueeLine}`;

  return (
    <section
      ref={sectionRef}
      aria-label={copy.editorial.eyebrow}
      className="relative flex min-h-[420px] sm:min-h-[520px] lg:min-h-[580px] flex-col justify-between overflow-hidden bg-[#3B2219] text-[#FBF7F2]"
    >
      {/* Full-bleed macro photograph of glossy golden caramelized balas */}
      <img
        ref={bgRef}
        src="/images/instagram/bala-brilho-clean.jpg"
        alt="Macro das balas caramelizadas douradas e brilhantes da Alyne's Sweet Home"
        width={1200}
        height={900}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
      />
      {/* Rich espresso gradient scrim for WCAG AA+ contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#2A160E]/92 via-[#2A160E]/48 to-[#2A160E]/65"
      />

      {/* Top Eyebrow */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14">
        <p className="text-[0.74rem] font-medium uppercase tracking-[0.28em] text-[#F3CF8D]">
          {copy.editorial.eyebrow}
        </p>
      </div>

      {/* Oversized Scrolling Editorial Display Type */}
      <div className="relative z-10 my-8 overflow-hidden pointer-events-none select-none">
        <div
          ref={textRef}
          style={{ fontFamily: 'var(--font-display)' }}
          className="whitespace-nowrap text-[clamp(3.2rem,9.5vw,7.6rem)] leading-none tracking-[0.06em] text-[#FBF7F2]/90"
        >
          {line}
        </div>
      </div>

      {/* Bottom Copy & Action */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col sm:flex-row sm:items-end justify-between gap-6 px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14">
        <p className="max-w-lg text-[0.98rem] sm:text-[1.08rem] leading-relaxed text-[#FBF7F2]/95">
          {copy.editorial.quote}
        </p>
        <button
          type="button"
          onClick={onScrollToOrder}
          className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-[#FBF7F2] px-6 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#3B2219] hover:bg-[#F3CF8D] transition-colors cursor-pointer shrink-0"
        >
          <span>{copy.editorial.cta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
