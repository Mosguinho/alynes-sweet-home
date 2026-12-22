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
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const detailPhotoRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (mainPhotoRef.current) {
        gsap.fromTo(
          mainPhotoRef.current,
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
      if (detailPhotoRef.current) {
        gsap.fromTo(
          detailPhotoRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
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

  return (
    <section
      id="editorial"
      ref={sectionRef}
      aria-label={copy.editorial.eyebrow}
      className="relative overflow-hidden bg-[#2D1912] text-[#FBF7F2] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        {/* Left: Dark Cocoa Editorial Manifesto */}
        <div className="max-w-xl">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.28em] text-[#F3CF8D]">
            {copy.editorial.eyebrow}
          </p>

          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-4 text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.05] tracking-[0.02em] text-[#FBF7F2]"
          >
            {copy.editorial.headline}
          </h2>

          <p
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-5 text-[1.2rem] sm:text-[1.32rem] italic leading-relaxed text-[#F3E5D4]"
          >
            {copy.editorial.quote}
          </p>

          {/* 3 Authentic Craft Notes */}
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#FBF7F2]/16 pt-7">
            {copy.editorial.notes.map((note) => (
              <div key={note.label}>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#F3CF8D]">
                  {note.label}
                </dt>
                <dd className="mt-1.5 text-[0.86rem] leading-snug text-[#FBF7F2]/88">
                  {note.value}
                </dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={onScrollToOrder}
            className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FBF7F2] px-6 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-[#2D1912] hover:bg-[#F3CF8D] transition-colors cursor-pointer"
          >
            <span>{copy.editorial.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Right: Dual Macro Photo Composition with ScrollTrigger Parallax */}
        <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none pb-8 sm:pb-12">
          <div
            ref={mainPhotoRef}
            className="overflow-hidden rounded-[28px] border border-[#FBF7F2]/14 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.65)] aspect-[4/4.2] sm:aspect-[4/3.8]"
          >
            <img
              src="/images/instagram/docinho-ninho.jpg"
              alt="Caixa artesanal de docinhos de Leite Ninho carimbados com coração da Alyne's Sweet Home"
              width={800}
              height={760}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            ref={detailPhotoRef}
            className="hidden sm:block absolute -bottom-2 -left-6 w-[44%] aspect-[4/3] overflow-hidden rounded-[20px] border-4 border-[#2D1912] shadow-2xl"
          >
            <img
              src="/images/instagram/bomba-morango.jpg"
              alt="Bomba de Morango com fruta inteira, brigadeiro branco e chocolate"
              width={420}
              height={320}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
