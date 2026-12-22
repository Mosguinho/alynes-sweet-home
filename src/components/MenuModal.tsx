import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, MessageCircle, Plus, X } from 'lucide-react';
import { Locale, SelectedSweet, SweetCategory, SweetItem } from '../types';
import { BRAND_INFO, SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface MenuModalProps {
  open: boolean;
  locale: Locale;
  selectedSweets: SelectedSweet[];
  onClose: () => void;
  onToggleSelect: (sweet: SweetItem) => void;
}

const TABS: SweetCategory[] = ['all', 'balas', 'bolos', 'docinhos'];

export function MenuModal({
  open,
  locale,
  selectedSweets,
  onClose,
  onToggleSelect,
}: MenuModalProps) {
  const [tab, setTab] = useState<SweetCategory>('all');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copy = UI_COPY[locale];

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const list =
    tab === 'all' ? SWEETS_CATALOG : SWEETS_CATALOG.filter((item) => item.category === tab);

  const isSelected = (id: string) => selectedSweets.some((s) => s.id === id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-menu-title"
    >
      <div
        className="absolute inset-0 bg-[#26140D]/62 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-[30px] bg-[#FBF7F2] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#3B231B]/10 px-6 py-5 bg-[#F5ECDD]/70">
          <div>
            <h2
              id="full-menu-title"
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-[1.9rem] sm:text-[2.2rem] leading-none tracking-[0.06em] text-[#3B231B]"
            >
              {copy.modals.menuTitle}
            </h2>
            <p className="mt-1.5 text-[0.84rem] text-[#6C4A3D]">{copy.modals.menuSubtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={copy.modals.close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2] text-[#3B231B] hover:bg-[#3B2219] hover:text-[#FBF7F2] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 px-6 py-4 border-b border-[#3B231B]/10">
          {TABS.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`min-h-10 rounded-full px-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#3B2219] text-[#FBF7F2]'
                    : 'border border-[#3B231B]/20 bg-white text-[#3B231B] hover:border-[#9E590D]'
                }`}
              >
                {copy.modals.tabs[t]}
              </button>
            );
          })}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {list.map((item) => {
            const active = isSelected(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#3B231B]/10 bg-white p-3.5"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <img
                    src={item.image}
                    alt={item.imageAlt[locale]}
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover"
                    style={{ objectPosition: item.objectPosition || 'center center' }}
                  />
                  <div className="min-w-0">
                    <h3
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="text-[1.28rem] font-semibold leading-snug text-[#3B231B]"
                    >
                      {item.name[locale]}
                    </h3>
                    <p className="text-[0.83rem] text-[#6C4A3D] leading-snug mt-0.5">
                      {item.flavors[locale].join(' · ')}
                    </p>
                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[0.72rem] font-medium text-[#9E2335] hover:underline"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSelect(item)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9E2335] text-[#FBF7F2]'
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
            );
          })}
        </div>

        {/* Sticky Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#3B231B]/12 bg-[#F5ECDD]/85 px-6 py-4">
          <p className="text-[0.8rem] text-[#4F3226]">
            {BRAND_INFO.location[locale]} · {BRAND_INFO.whatsappDisplay}
          </p>
          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#3B2219] px-6 text-[0.74rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2] hover:bg-[#5B3426] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{copy.modals.orderViaWhatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
