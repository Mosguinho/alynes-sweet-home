import { useEffect, useState } from 'react';
import { ArrowRight, Check, Pause, Play, Plus, Sparkles } from 'lucide-react';
import { Locale, SelectedSweet, SweetItem } from '../types';
import { BRAND_INFO, SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { AmbientSugarCanvas } from './AmbientSugarCanvas';

interface HeroStory {
  id: string;
  num: string;
  linkedSweetId: string;
  tabLabel: { pt: string; en: string };
  stageBg: string;
  accentHex: string;
  buttonBg: string;
  outside: {
    image: string;
    alt: { pt: string; en: string };
    label: { pt: string; en: string };
    caption: { pt: string; en: string };
    objectPosition?: string;
  };
  inside: {
    image: string;
    alt: { pt: string; en: string };
    label: { pt: string; en: string };
    caption: { pt: string; en: string };
    objectPosition?: string;
  };
}

const HERO_STORIES: HeroStory[] = [
  {
    id: 'story-balas',
    num: '01',
    linkedSweetId: 'bala-coco-tradicional',
    tabLabel: { pt: 'Balas Caramelizadas', en: 'Caramelized Balas' },
    stageBg: '#FBF6EE',
    accentHex: '#9E590D',
    buttonBg: '#3B2219',
    outside: {
      image: '/images/instagram/bala-coco-macro.jpg',
      alt: {
        pt: 'Bala Baiana caramelizada dourada brilhante em forminha branca',
        en: 'Glossy golden caramelized Bala Baiana in a white ruffled liner',
      },
      label: { pt: 'Por fora', en: 'Outside' },
      caption: {
        pt: 'Casquinha fina de caramelo âmbar brilhante',
        en: 'Mirror-gloss amber caramel shell',
      },
      objectPosition: 'center 52%',
    },
    inside: {
      image: '/images/instagram/bala-coco-aberta.jpg',
      alt: {
        pt: 'Bala Baiana aberta revelando o recheio macio e cremoso de coco',
        en: 'Caramelized Bala Baiana cracked open revealing soft coconut center',
      },
      label: { pt: 'Por dentro', en: 'Inside' },
      caption: {
        pt: 'Recheio macio de coco artesanal cremoso',
        en: 'Soft, velvety handmade coconut center',
      },
      objectPosition: 'center 50%',
    },
  },
  {
    id: 'story-presentes',
    num: '02',
    linkedSweetId: 'caixa-coracao-presente',
    tabLabel: { pt: 'Caixas Presente', en: 'Gift Boxes' },
    stageBg: '#F9EFF1',
    accentHex: '#9E2335',
    buttonBg: '#7A1F2D',
    outside: {
      image: '/images/instagram/caixa-coracao-logo.jpg',
      alt: {
        pt: 'Caixa presenteável da Alyne’s Sweet Home com coração lapidado vermelho e laço de cetim',
        en: 'Alyne’s Sweet Home gift box with ruby faceted chocolate heart and satin ribbon',
      },
      label: { pt: 'Por fora', en: 'Outside' },
      caption: {
        pt: 'Coração lapidado em embalagem com fita de cetim',
        en: 'Faceted ruby heart in satin-ribbon gift box',
      },
      objectPosition: 'center 16%',
    },
    inside: {
      image: '/images/instagram/bomba-morango.jpg',
      alt: {
        pt: 'Bomba de Morango partida ao meio com morango inteiro, brigadeiro branco e chocolate',
        en: 'Strawberry chocolate bomb sliced open showing whole fresh strawberry and brigadeiro',
      },
      label: { pt: 'Por dentro', en: 'Inside' },
      caption: {
        pt: 'Bomba de Morango com fruta inteira e brigadeiro',
        en: 'Whole strawberry cradled in smooth brigadeiro',
      },
      objectPosition: 'center 46%',
    },
  },
  {
    id: 'story-sobremesas',
    num: '03',
    linkedSweetId: 'pudim-leite-condensado',
    tabLabel: { pt: 'Bolos & Pudim', en: 'Cakes & Pudim' },
    stageBg: '#F6EFE8',
    accentHex: '#633B2C',
    buttonBg: '#3B2219',
    outside: {
      image: '/images/instagram/pudim-caramelo.jpg',
      alt: {
        pt: 'Pudim de leite condensado brasileiro inteiro coberto com calda dourada de caramelo',
        en: 'Classic Brazilian condensed-milk caramel pudim gleaming with amber syrup',
      },
      label: { pt: 'Pudim', en: 'Pudim' },
      caption: {
        pt: 'Pudim brasileiro liso com calda generosa de caramelo',
        en: 'Silky Brazilian flan glazed in golden caramel',
      },
      objectPosition: 'center 48%',
    },
    inside: {
      image: '/images/instagram/bolo-chocolate-ninho.jpg',
      alt: {
        pt: 'Camadas de bolo úmido de chocolate com creme de Leite Ninho e raspas',
        en: 'Layered moist chocolate cake with creamy Leite Ninho and chocolate curls',
      },
      label: { pt: 'Camadas', en: 'Layers' },
      caption: {
        pt: 'Bolo úmido de chocolate com creme de Leite Ninho',
        en: 'Moist chocolate cake with Leite Ninho cream',
      },
      objectPosition: 'center 52%',
    },
  },
];

interface HeroAtelierProps {
  locale: Locale;
  selectedSweets: SelectedSweet[];
  onToggleSelect: (sweet: SweetItem) => void;
  onOpenSweetById: (sweetId: string) => void;
  onOrderDirect: (sweetId: string) => void;
}

export function HeroAtelier({
  locale,
  selectedSweets,
  onToggleSelect,
  onOpenSweetById,
  onOrderDirect,
}: HeroAtelierProps) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'outside' | 'inside'>('outside');
  const [motionPaused, setMotionPaused] = useState(false);

  const copy = UI_COPY[locale];
  const story = HERO_STORIES[storyIndex];
  const activeFrame = viewMode === 'outside' ? story.outside : story.inside;
  const linkedSweet = SWEETS_CATALOG.find((s) => s.id === story.linkedSweetId);
  const isLinkedSelected = linkedSweet
    ? selectedSweets.some((s) => s.id === linkedSweet.id)
    : false;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setMotionPaused(true);
  }, []);

  const handleSelectStory = (idx: number) => {
    setStoryIndex(idx);
    setViewMode('outside');
  };

  return (
    <section
      id="inicio"
      aria-label="Alyne's Sweet Home"
      style={{ backgroundColor: story.stageBg }}
      className="relative overflow-x-clip pt-[88px] sm:pt-[96px] lg:pt-[104px] pb-12 sm:pb-16 lg:pb-20 transition-colors duration-500 grain-overlay"
    >
      {/* Subtle Three.js ambient sugar particles */}
      <AmbientSugarCanvas accentHex={story.accentHex} isPaused={motionPaused} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN — Editorial Story, Headline, CTA & Story Selector */}
          <div className="flex flex-col items-start text-left">
            <p className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#3B231B]/12 bg-[#FBF7F2]/85 px-3 sm:px-4 py-1.5 text-[0.62rem] sm:text-[0.7rem] font-medium uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#6C4A3D] whitespace-nowrap max-w-full">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: story.accentHex }}
                aria-hidden="true"
              />
              <span>{copy.hero.eyebrow}</span>
            </p>

            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="mt-5 text-[clamp(2.35rem,5.4vw,4.3rem)] leading-[1.02] tracking-[0.015em] text-[#3B231B] max-w-[14ch]"
            >
              {locale === 'pt' ? (
                <>
                  Doçura brasileira com{' '}
                  <em
                    style={{ fontFamily: 'var(--font-serif)', color: story.accentHex }}
                    className="italic font-medium tracking-normal transition-colors duration-500"
                  >
                    brilho de caramelo.
                  </em>
                </>
              ) : (
                <>
                  Brazilian sweets with{' '}
                  <em
                    style={{ fontFamily: 'var(--font-serif)', color: story.accentHex }}
                    className="italic font-medium tracking-normal transition-colors duration-500"
                  >
                    golden caramel.
                  </em>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-lg text-[0.98rem] sm:text-[1.05rem] leading-relaxed text-[#6C4A3D]">
              {copy.hero.lead}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOrderDirect(story.linkedSweetId)}
                style={{ backgroundColor: story.buttonBg }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 sm:px-6 text-[0.72rem] sm:text-[0.75rem] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#FBF7F2] shadow-[0_14px_30px_-14px_rgba(59,35,27,0.55)] hover:opacity-92 transition-all cursor-pointer"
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

            {/* Editorial Story Switcher (replaces circular carousel) */}
            <div className="mt-9 w-full max-w-lg border-t border-[#3B231B]/12 pt-5">
              <div
                role="tablist"
                aria-label={copy.hero.storySwitcherLabel}
                className="grid grid-cols-3 gap-2 sm:gap-4"
              >
                {HERO_STORIES.map((s, idx) => {
                  const active = idx === storyIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectStory(idx)}
                      className={`group flex flex-col items-start text-left pb-2 border-b-2 transition-all cursor-pointer min-h-12 ${
                        active
                          ? 'border-[#9E590D] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-90'
                      }`}
                    >
                      <span
                        className="text-[0.68rem] font-semibold tracking-[0.2em] tabular-nums"
                        style={{ color: active ? s.accentHex : '#6C4A3D' }}
                      >
                        {s.num}
                      </span>
                      <span className="mt-0.5 text-[0.76rem] sm:text-[0.82rem] font-medium leading-tight text-[#3B231B]">
                        {s.tabLabel[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.72rem] uppercase tracking-[0.18em] text-[#6C4A3D]">
                <span>{BRAND_INFO.location[locale]}</span>
                <button
                  type="button"
                  onClick={() => setMotionPaused((prev) => !prev)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#3B231B]/18 bg-[#FBF7F2]/80 px-3 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] hover:bg-[#FBF7F2] transition-colors cursor-pointer whitespace-nowrap"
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
          </div>

          {/* RIGHT COLUMN — Editorial Frame with Signature "Por fora / Por dentro" Toggle */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            <div className="rounded-[32px] bg-[#FBF7F2] border border-[#3B231B]/10 p-3 sm:p-4 shadow-[0_30px_70px_-38px_rgba(59,35,27,0.45)]">
              {/* Toggle Control Bar Above Photo (zero badges overlapping the photo) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 px-1">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#6C4A3D]">
                  {copy.hero.textureToggleLabel}
                </span>
                <div
                  role="group"
                  aria-label={copy.hero.textureToggleLabel}
                  className="inline-flex rounded-full bg-[#F5ECDD] p-1 border border-[#3B231B]/10"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'outside'}
                    onClick={() => setViewMode('outside')}
                    className={`min-h-9 rounded-full px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-all cursor-pointer whitespace-nowrap ${
                      viewMode === 'outside'
                        ? 'bg-[#3B2219] text-[#FBF7F2] shadow-xs'
                        : 'text-[#3B231B]/80 hover:text-[#3B231B]'
                    }`}
                  >
                    {story.outside.label[locale]}
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'inside'}
                    onClick={() => setViewMode('inside')}
                    className={`min-h-9 rounded-full px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-all cursor-pointer whitespace-nowrap ${
                      viewMode === 'inside'
                        ? 'bg-[#3B2219] text-[#FBF7F2] shadow-xs'
                        : 'text-[#3B231B]/80 hover:text-[#3B231B]'
                    }`}
                  >
                    {story.inside.label[locale]}
                  </button>
                </div>
              </div>

              {/* Unobstructed High-Resolution Editorial Photograph */}
              <button
                type="button"
                onClick={() => onOpenSweetById(story.linkedSweetId)}
                aria-label={`${copy.hero.viewDetails}: ${linkedSweet?.name[locale] ?? ''}`}
                className="group relative block w-full aspect-[4/4.1] sm:aspect-[4/3.8] overflow-hidden rounded-[24px] bg-[#EFE5D6] cursor-pointer"
              >
                <img
                  key={`${story.id}-${viewMode}`}
                  src={activeFrame.image}
                  alt={activeFrame.alt[locale]}
                  width={800}
                  height={760}
                  fetchPriority="high"
                  style={{ objectPosition: activeFrame.objectPosition || 'center center' }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>

              {/* Clean Caption & Quick Select Bar Below Photo */}
              <div className="pt-4 pb-1 px-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-[1.32rem] font-medium leading-tight text-[#3B231B]"
                  >
                    {linkedSweet?.name[locale]}
                  </p>
                  <p className="text-[0.82rem] text-[#6C4A3D] mt-0.5">
                    {activeFrame.caption[locale]}
                  </p>
                </div>

                {linkedSweet && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenSweetById(linkedSweet.id)}
                      className="inline-flex min-h-10 items-center rounded-full border border-[#3B231B]/20 px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#3B231B] hover:border-[#3B231B] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copy.showcase.details}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSelect(linkedSweet)}
                      aria-pressed={isLinkedSelected}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        isLinkedSelected
                          ? 'bg-[#9E2335] text-[#FBF7F2] hover:bg-[#7D1B2A]'
                          : 'bg-[#3B2219] text-[#FBF7F2] hover:bg-[#5B3426]'
                      }`}
                    >
                      {isLinkedSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.showcase.selected}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.showcase.select}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
