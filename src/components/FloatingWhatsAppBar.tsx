import { useEffect, useState } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface FloatingWhatsAppBarProps {
  locale: Locale;
  selectedCount: number;
  onScrollToOrder: () => void;
}

export function FloatingWhatsAppBar({
  locale,
  selectedCount,
  onScrollToOrder,
}: FloatingWhatsAppBarProps) {
  const [pastHero, setPastHero] = useState(false);
  const [inOrderSection, setInOrderSection] = useState(false);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const orderEl = document.getElementById('contato');
    let observer: IntersectionObserver | null = null;
    if (orderEl) {
      observer = new IntersectionObserver(
        (entries) => setInOrderSection(entries[0]?.isIntersecting ?? false),
        { threshold: 0.15 }
      );
      observer.observe(orderEl);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const showSelectionPill = selectedCount > 0 && pastHero && !inOrderSection;

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center justify-end gap-2.5 pointer-events-none">
      {showSelectionPill && (
        <button
          type="button"
          onClick={onScrollToOrder}
          className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-[#3B2219] pl-3.5 pr-4 text-[0.74rem] font-medium text-[#FBF7F2] shadow-[0_14px_34px_-12px_rgba(38,20,13,0.65)] border border-[#D9932B]/40 hover:bg-[#5B3426] transition-colors cursor-pointer"
        >
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#D9932B] px-1.5 text-[0.72rem] font-bold text-[#2A160E]">
            {selectedCount}
          </span>
          <span className="hidden sm:inline">{copy.floating.selectedCount(selectedCount)}</span>
          <span className="uppercase tracking-[0.14em] text-[#F3CF8D] inline-flex items-center gap-1 whitespace-nowrap">
            {copy.floating.reviewBtn}
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>
      )}

      <a
        href={BRAND_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.floating.whatsappAria}
        className={`pointer-events-auto inline-flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#1E6B42] text-white shadow-[0_14px_34px_-10px_rgba(30,107,66,0.65)] hover:bg-[#175534] transition-all ${
          pastHero ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-90 sm:opacity-100 sm:pointer-events-auto sm:scale-100'
        }`}
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
