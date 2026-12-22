import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ExternalLink, Plus, X } from 'lucide-react';
import { Locale, SweetItem } from '../types';
import { UI_COPY } from '../data/i18n';

interface SweetLightboxModalProps {
  sweet: SweetItem | null;
  locale: Locale;
  isSelected: boolean;
  onClose: () => void;
  onToggleSelect: (sweet: SweetItem, flavor?: string) => void;
  onGoToOrderForm: (sweet: SweetItem, flavor?: string) => void;
}

export function SweetLightboxModal({
  sweet,
  locale,
  isSelected,
  onClose,
  onToggleSelect,
  onGoToOrderForm,
}: SweetLightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [activePhoto, setActivePhoto] = useState<'primary' | 'secondary'>('primary');
  const copy = UI_COPY[locale];

  useEffect(() => {
    if (!sweet) return;
    setSelectedFlavor(sweet.flavors[locale][0] || '');
    setActivePhoto('primary');

    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevActive?.focus?.();
    };
  }, [sweet, locale, onClose]);

  if (!sweet) return null;

  const flavors = sweet.flavors[locale];
  const displaySrc =
    activePhoto === 'secondary' && sweet.secondaryImage ? sweet.secondaryImage : sweet.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-sweet-title"
    >
      <div
        className="absolute inset-0 bg-[#26140D]/62 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 grid w-full max-w-4xl max-h-[92vh] grid-cols-1 md:grid-cols-2 overflow-y-auto md:overflow-hidden rounded-[30px] bg-[#FBF7F2] shadow-2xl">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={copy.modals.close}
          className="absolute right-3.5 top-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF7F2]/92 text-[#3B231B] border border-[#3B231B]/15 hover:bg-[#3B2219] hover:text-[#FBF7F2] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left: Full Photo */}
        <div className="relative flex flex-col bg-[#F5ECDD]">
          <div className="relative aspect-[4/3.6] md:aspect-auto md:flex-1 overflow-hidden">
            <img
              src={displaySrc}
              alt={sweet.imageAlt[locale]}
              className="h-full w-full object-cover"
              style={{ objectPosition: sweet.objectPosition || 'center center' }}
            />
            <span className="absolute left-4 bottom-4 rounded-full bg-[#3B2219]/92 px-3.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2] backdrop-blur-xs">
              {sweet.badge[locale]}
            </span>
          </div>
          {sweet.secondaryImage && (
            <div className="flex gap-2 p-3 justify-center bg-[#F5ECDD]">
              <button
                type="button"
                onClick={() => setActivePhoto('primary')}
                className={`h-14 w-14 overflow-hidden rounded-xl border-2 cursor-pointer ${
                  activePhoto === 'primary' ? 'border-[#9E2335]' : 'border-transparent opacity-70'
                }`}
              >
                <img src={sweet.image} alt="" className="h-full w-full object-cover" />
              </button>
              <button
                type="button"
                onClick={() => setActivePhoto('secondary')}
                className={`h-14 w-14 overflow-hidden rounded-xl border-2 cursor-pointer ${
                  activePhoto === 'secondary' ? 'border-[#9E2335]' : 'border-transparent opacity-70'
                }`}
              >
                <img src={sweet.secondaryImage} alt="" className="h-full w-full object-cover" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Content & Actions */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:overflow-y-auto md:max-h-[90vh]">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9E590D] pr-12">
              {sweet.servingNote[locale]}
            </p>
            <h2
              id="lightbox-sweet-title"
              style={{ fontFamily: 'var(--font-display)' }}
              className="mt-2 text-[2rem] sm:text-[2.25rem] leading-[1.08] text-[#3B231B] pr-10"
            >
              {sweet.name[locale]}
            </h2>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-[#6C4A3D]">
              {sweet.fullDescription[locale]}
            </p>

            {/* Flavors Selector */}
            <div className="mt-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#3B231B]">
                {copy.modals.selectFlavor}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {flavors.map((fl) => {
                  const active = selectedFlavor === fl;
                  return (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setSelectedFlavor(fl)}
                      aria-pressed={active}
                      className={`min-h-10 rounded-full px-4 text-[0.8rem] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#3B2219] text-[#FBF7F2]'
                          : 'border border-[#3B231B]/22 bg-white text-[#3B231B] hover:border-[#9E590D]'
                      }`}
                    >
                      {fl}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-[#9E590D]">
              {sweet.priceNote[locale]}
            </p>

            <a
              href={sweet.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-[0.78rem] font-medium text-[#9E2335] hover:underline"
            >
              <span>{copy.modals.viewOriginalPost}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 flex flex-col gap-2.5 pt-5 border-t border-[#3B231B]/10">
            <button
              type="button"
              onClick={() => onToggleSelect(sweet, selectedFlavor)}
              className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full text-[0.76rem] font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#9E2335] text-[#FBF7F2] hover:bg-[#7D1B2A]'
                  : 'border border-[#3B231B]/30 bg-[#F5ECDD] text-[#3B231B] hover:bg-[#3B2219] hover:text-[#FBF7F2]'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.modals.alreadySelected}</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.modals.addToOrder}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onGoToOrderForm(sweet, selectedFlavor)}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3B2219] text-[0.76rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2] hover:bg-[#5B3426] transition-colors cursor-pointer"
            >
              <span>{copy.modals.goToOrderForm}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
