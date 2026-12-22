import { Instagram, MessageCircle } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO, INSTAGRAM_HIGHLIGHTS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface AboutSocialMosaicProps {
  locale: Locale;
}

const TOP_CIRCLES = [
  {
    src: '/images/instagram/bala-coco-aberta.jpg',
    alt: {
      pt: 'Bala Baiana caramelizada partida mostrando o recheio macio de coco',
      en: 'Cracked caramelized Bala Baiana revealing soft coconut center',
    },
    objectPosition: 'center center',
  },
  {
    src: '/images/instagram/alyne-profile.jpg',
    alt: {
      pt: 'Alyne, confeiteira e fundadora da Alyne’s Sweet Home em Abington, MA',
      en: 'Alyne, founder and baker of Alyne’s Sweet Home in Abington, MA',
    },
    objectPosition: 'center 25%',
    isFounder: true,
  },
  {
    src: '/images/instagram/embalagem-adesivo-clean.jpg',
    alt: {
      pt: 'Embalagens oficiais Alyne’s Sweet Home com balas caramelizadas e laço de cetim',
      en: 'Official Alyne’s Sweet Home gift boxes and ribbon bags with balas',
    },
    objectPosition: 'center 42%',
  },
];

const BOTTOM_CIRCLES = [
  {
    src: '/images/instagram/docinho-ninho.jpg',
    alt: {
      pt: 'Docinhos de Leite Ninho carimbados com coração',
      en: 'Heart-stamped Leite Ninho brigadeiros',
    },
    objectPosition: 'center center',
  },
  {
    src: '/images/instagram/pudim-caramelo.jpg',
    alt: {
      pt: 'Pudim de leite condensado com calda âmbar',
      en: 'Brazilian condensed-milk caramel pudim',
    },
    objectPosition: 'center center',
  },
];

export function AboutSocialMosaic({ locale }: AboutSocialMosaicProps) {
  const copy = UI_COPY[locale];

  const renderBioBlock = () => (
    <div className="flex flex-col items-center justify-center text-center px-2 py-4 max-w-md mx-auto">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
        {copy.about.eyebrow}
      </p>

      <div className="mt-4 flex flex-col items-center gap-2.5">
        <a
          href={BRAND_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2.5 text-[0.86rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] hover:text-[#9E2335] transition-colors"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#F5ECDD]">
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{BRAND_INFO.instagramHandle.toUpperCase()}</span>
        </a>

        <a
          href={BRAND_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2.5 text-[0.9rem] font-medium tracking-[0.12em] text-[#3B231B] hover:text-[#9E590D] transition-colors"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#F5ECDD]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{BRAND_INFO.whatsappDisplay}</span>
        </a>
      </div>

      <h2
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mt-6 text-[1.55rem] sm:text-[1.75rem] font-medium leading-snug text-[#3B231B]"
      >
        {copy.about.title}
      </h2>

      <p
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mt-3 text-[1.1rem] italic leading-relaxed text-[#6C4A3D]"
      >
        {copy.about.bio}
      </p>

      <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#9E2335]">
        {copy.about.signature}
      </p>
    </div>
  );

  return (
    <section id="sobre" className="bg-[#FBF7F2] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* DESKTOP: 5 circular photos (3 top + 2 flanking bio bottom center) matching Célia Cakes */}
        <div className="hidden md:block">
          <div className="grid grid-cols-3 gap-8 lg:gap-12 items-center">
            {TOP_CIRCLES.map((photo) => (
              <div key={photo.src} className="flex justify-center">
                <div
                  className={`overflow-hidden rounded-full bg-[#F5ECDD] p-2.5 shadow-[0_24px_55px_-30px_rgba(59,35,27,0.48)] ${
                    photo.isFounder
                      ? 'h-[235px] w-[235px] lg:h-[268px] lg:w-[268px] ring-2 ring-[#D9932B]/50'
                      : 'h-[205px] w-[205px] lg:h-[238px] lg:w-[238px]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={400}
                    height={400}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition }}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-[1fr_minmax(280px,420px)_1fr] gap-8 lg:gap-10 items-center">
            <div className="flex justify-center">
              <div className="h-[205px] w-[205px] lg:h-[234px] lg:w-[234px] overflow-hidden rounded-full bg-[#F5ECDD] p-2.5 shadow-[0_24px_55px_-30px_rgba(59,35,27,0.48)]">
                <img
                  src={BOTTOM_CIRCLES[0].src}
                  alt={BOTTOM_CIRCLES[0].alt[locale]}
                  width={400}
                  height={400}
                  loading="lazy"
                  style={{ objectPosition: BOTTOM_CIRCLES[0].objectPosition }}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>

            {renderBioBlock()}

            <div className="flex justify-center">
              <div className="h-[205px] w-[205px] lg:h-[234px] lg:w-[234px] overflow-hidden rounded-full bg-[#F5ECDD] p-2.5 shadow-[0_24px_55px_-30px_rgba(59,35,27,0.48)]">
                <img
                  src={BOTTOM_CIRCLES[1].src}
                  alt={BOTTOM_CIRCLES[1].alt[locale]}
                  width={400}
                  height={400}
                  loading="lazy"
                  style={{ objectPosition: BOTTOM_CIRCLES[1].objectPosition }}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: Strictly 2 columns with bio/contact block between the two groups */}
        <div className="md:hidden space-y-6">
          <div className="grid grid-cols-2 gap-4 items-center">
            <div className="aspect-square overflow-hidden rounded-full bg-[#F5ECDD] p-2 shadow-md">
              <img
                src={TOP_CIRCLES[0].src}
                alt={TOP_CIRCLES[0].alt[locale]}
                width={300}
                height={300}
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-full bg-[#F5ECDD] p-2 shadow-md ring-2 ring-[#D9932B]/50">
              <img
                src={TOP_CIRCLES[1].src}
                alt={TOP_CIRCLES[1].alt[locale]}
                width={300}
                height={300}
                loading="lazy"
                style={{ objectPosition: 'center 25%' }}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-[#F5ECDD]/55 border border-[#3B231B]/8 px-4 py-6">
            {renderBioBlock()}
          </div>

          <div className="grid grid-cols-2 gap-4 items-center">
            <div className="aspect-square overflow-hidden rounded-full bg-[#F5ECDD] p-2 shadow-md">
              <img
                src={BOTTOM_CIRCLES[0].src}
                alt={BOTTOM_CIRCLES[0].alt[locale]}
                width={300}
                height={300}
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-full bg-[#F5ECDD] p-2 shadow-md">
              <img
                src={BOTTOM_CIRCLES[1].src}
                alt={BOTTOM_CIRCLES[1].alt[locale]}
                width={300}
                height={300}
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Real Instagram Highlights Strip */}
        <div className="mt-16 border-t border-[#3B231B]/10 pt-10 text-center">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-[#6C4A3D] mb-6">
            {copy.about.highlightsLabel}
          </p>
          <div className="flex flex-nowrap sm:flex-wrap items-start justify-start sm:justify-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar pb-2 px-1">
            {INSTAGRAM_HIGHLIGHTS.map((hl) => (
              <a
                key={hl.id}
                href={hl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 flex-col items-center gap-2 focus-visible:rounded-2xl w-[74px]"
              >
                <span className="h-[68px] w-[68px] rounded-full p-[3px] bg-gradient-to-tr from-[#D9932B] via-[#C85A48] to-[#9E2335] transition-transform duration-300 group-hover:scale-105">
                  <span className="block h-full w-full overflow-hidden rounded-full bg-[#FBF7F2] p-[2px]">
                    <img
                      src={hl.coverImage}
                      alt={hl.title[locale]}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </span>
                </span>
                <span className="text-[0.76rem] font-medium text-[#3B231B] group-hover:text-[#9E2335] transition-colors">
                  {hl.title[locale]}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
