import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO, INSTAGRAM_HIGHLIGHTS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface AboutSocialMosaicProps {
  locale: Locale;
}

const DETAIL_PHOTOS = [
  {
    src: '/images/instagram/bala-coco-aberta.jpg',
    alt: {
      pt: 'Bala Baiana caramelizada partida mostrando o recheio macio de coco',
      en: 'Cracked caramelized Bala Baiana revealing soft coconut center',
    },
    objectPosition: 'center center',
  },
  {
    src: '/images/instagram/embalagem-adesivo-clean.jpg',
    alt: {
      pt: 'Embalagens oficiais Alyne’s Sweet Home com balas caramelizadas e laço de cetim',
      en: 'Official Alyne’s Sweet Home gift boxes and ribbon bags with balas',
    },
    objectPosition: 'center 42%',
  },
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

  const renderBioBlock = (alignLeft = false) => (
    <div
      className={`flex flex-col ${
        alignLeft ? 'items-start text-left' : 'items-center text-center'
      }`}
    >
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#9E590D]">
        {copy.about.eyebrow}
      </p>

      <h2
        style={{ fontFamily: 'var(--font-display)' }}
        className="mt-3 text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.08] tracking-[0.02em] text-[#3B231B]"
      >
        {copy.about.title}
      </h2>

      <p
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mt-4 text-[1.18rem] sm:text-[1.24rem] italic leading-relaxed text-[#6C4A3D]"
      >
        {copy.about.bio}
      </p>

      <p className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9E2335]">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{copy.about.signature}</span>
      </p>

      <div
        className={`mt-6 flex flex-wrap gap-3 ${
          alignLeft ? 'justify-start' : 'justify-center'
        }`}
      >
        <a
          href={BRAND_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3B231B]/22 bg-[#F5ECDD]/80 px-4 text-[0.76rem] font-medium text-[#3B231B] hover:border-[#9E2335] hover:text-[#9E2335] transition-colors"
        >
          <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{BRAND_INFO.instagramHandle}</span>
        </a>

        <a
          href={BRAND_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3B2219] px-4 text-[0.76rem] font-medium text-[#FBF7F2] hover:bg-[#5B3426] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{BRAND_INFO.whatsappDisplay}</span>
        </a>
      </div>
    </div>
  );

  return (
    <section id="sobre" className="bg-[#FBF7F2] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* DESKTOP: Editorial 2-column showcase spotlighting the crisp 1080x1080 portrait */}
        <div className="hidden md:grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-[30px] bg-[#F5ECDD] border border-[#3B231B]/10 shadow-[0_30px_70px_-38px_rgba(59,35,27,0.45)] aspect-square">
              <img
                src="/images/instagram/alyne-profile.jpg"
                alt={
                  locale === 'pt'
                    ? 'Alyne, confeiteira e fundadora da Alyne’s Sweet Home em Abington, MA'
                    : 'Alyne, founder and baker of Alyne’s Sweet Home in Abington, MA'
                }
                width={1080}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-8">
            {renderBioBlock(true)}

            <div className="grid grid-cols-4 gap-3.5">
              {DETAIL_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="aspect-square overflow-hidden rounded-[18px] bg-[#F5ECDD] border border-[#3B231B]/8"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt[locale]}
                    width={320}
                    height={320}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE: 2 columns of photos above (including sharp Alyne portrait), bio/contact between groups, 2 columns below */}
        <div className="md:hidden space-y-6">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="aspect-square overflow-hidden rounded-[22px] bg-[#F5ECDD] border border-[#3B231B]/10 shadow-sm">
              <img
                src="/images/instagram/alyne-profile.jpg"
                alt={
                  locale === 'pt'
                    ? 'Alyne, confeiteira da Alyne’s Sweet Home'
                    : 'Alyne, founder of Alyne’s Sweet Home'
                }
                width={540}
                height={540}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-[22px] bg-[#F5ECDD] border border-[#3B231B]/10 shadow-sm">
              <img
                src={DETAIL_PHOTOS[1].src}
                alt={DETAIL_PHOTOS[1].alt[locale]}
                width={400}
                height={400}
                loading="lazy"
                style={{ objectPosition: DETAIL_PHOTOS[1].objectPosition }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-[26px] bg-[#F5ECDD]/65 border border-[#3B231B]/10 px-5 py-7">
            {renderBioBlock(false)}
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="aspect-square overflow-hidden rounded-[22px] bg-[#F5ECDD] border border-[#3B231B]/10 shadow-sm">
              <img
                src={DETAIL_PHOTOS[2].src}
                alt={DETAIL_PHOTOS[2].alt[locale]}
                width={400}
                height={400}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-[22px] bg-[#F5ECDD] border border-[#3B231B]/10 shadow-sm">
              <img
                src={DETAIL_PHOTOS[3].src}
                alt={DETAIL_PHOTOS[3].alt[locale]}
                width={400}
                height={400}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Real Instagram Highlights Strip */}
        <div className="mt-16 border-t border-[#3B231B]/10 pt-10 text-center">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-[#6C4A3D] mb-6">
            {copy.about.highlightsLabel}
          </p>
          <div className="flex flex-nowrap sm:flex-wrap items-start justify-start sm:justify-center gap-3 sm:gap-7 overflow-x-auto no-scrollbar pb-2 px-1">
            {INSTAGRAM_HIGHLIGHTS.map((hl) => (
              <a
                key={hl.id}
                href={hl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 flex-col items-center gap-2 focus-visible:rounded-2xl w-[70px] sm:w-[76px]"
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
