import { useEffect, useRef, useState } from 'react';
import { BookOpen, Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: () => void;
  selectedCount: number;
  onOpenMenuModal: () => void;
  onScrollToOrder: () => void;
}

export function Header({
  locale,
  onToggleLocale,
  selectedCount,
  onOpenMenuModal,
  onScrollToOrder,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copy = UI_COPY[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const navLinks = [
    { href: '#assinatura', label: copy.nav.signature },
    { href: '#portfolio', label: copy.nav.portfolio },
    { href: '#sobre', label: copy.nav.about },
    { href: '#faq', label: copy.nav.faq },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF7F2]/92 backdrop-blur-md border-b border-[#3B231B]/10 shadow-[0_8px_28px_-20px_rgba(59,35,27,0.45)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 h-[72px] sm:h-[80px]">
          <a
            href="#inicio"
            aria-label={locale === 'pt' ? "Alyne's Sweet Home — início" : "Alyne's Sweet Home — home"}
            className="focus-visible:rounded-full"
          >
            <BrandLogo variant="compact" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={locale === 'pt' ? 'Navegação principal' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.76rem] font-medium uppercase tracking-[0.22em] text-[#3B231B]/85 hover:text-[#9E2335] transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={copy.nav.langSwitch}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/70 px-3 text-[0.72rem] font-semibold tracking-[0.14em] text-[#3B231B] hover:border-[#9E590D] hover:text-[#9E590D] transition-colors cursor-pointer"
            >
              <span className={locale === 'pt' ? 'underline underline-offset-4 text-[#9E2335]' : 'opacity-60'}>
                PT
              </span>
              <span className="opacity-35">/</span>
              <span className={locale === 'en' ? 'underline underline-offset-4 text-[#9E2335]' : 'opacity-60'}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenMenuModal}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#3B231B]/25 bg-[#FBF7F2]/75 px-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#3B231B] hover:bg-[#F5ECDD] transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.nav.menuBtn}
            </button>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BRAND_INFO.instagramHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/75 text-[#3B231B] hover:border-[#9E2335] hover:text-[#9E2335] transition-colors"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onScrollToOrder}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#3B2219] px-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#FBF7F2] hover:bg-[#5B3426] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.nav.orderBtn}</span>
              {selectedCount > 0 && (
                <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9932B] px-1 text-[0.68rem] font-semibold text-[#2A160E]">
                  {selectedCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Actions (Keep Brand + Order CTA + Language + Hamburger accessible >=44px) */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={copy.nav.langSwitch}
              className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/85 px-2.5 text-[0.72rem] font-semibold tracking-[0.08em] text-[#3B231B]"
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={onScrollToOrder}
              aria-label={copy.nav.orderBtn}
              className="relative inline-flex h-11 items-center gap-1.5 rounded-full bg-[#3B2219] px-3.5 text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[#FBF7F2]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {selectedCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9932B] px-1 text-[0.68rem] font-bold text-[#2A160E]">
                  {selectedCount}
                </span>
              )}
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={copy.nav.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/20 bg-[#FBF7F2]/85 text-[#3B231B]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          id="mobile-nav-drawer"
          aria-label={copy.nav.openMenu}
        >
          <div
            className="absolute inset-0 bg-[#26140D]/55 backdrop-blur-xs"
            onClick={() => {
              setDrawerOpen(false);
              menuBtnRef.current?.focus();
            }}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col bg-[#FBF7F2] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#3B231B]/12 pb-4">
              <BrandLogo variant="compact" />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label={copy.nav.closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3B231B]/20 text-[#3B231B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu móvel" className="mt-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-12 items-center border-b border-[#3B231B]/8 text-[0.95rem] font-medium uppercase tracking-[0.2em] text-[#3B231B] hover:text-[#9E2335]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenMenuModal();
                }}
                className="flex min-h-12 items-center gap-2.5 border-b border-[#3B231B]/8 text-left text-[0.95rem] font-medium uppercase tracking-[0.2em] text-[#9E590D]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {copy.nav.menuBtn}
              </button>
            </nav>

            <div className="mt-auto space-y-3 pt-6 border-t border-[#3B231B]/12">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onScrollToOrder();
                }}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3B2219] px-5 text-xs font-medium uppercase tracking-[0.2em] text-[#FBF7F2]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {copy.nav.orderBtn}
                {selectedCount > 0 ? ` (${selectedCount})` : ''}
              </button>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#3B231B]/25 text-xs font-medium uppercase tracking-[0.18em] text-[#3B231B]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                {BRAND_INFO.instagramHandle}
              </a>
              <p className="text-center text-xs text-[#6C4A3D]">
                {BRAND_INFO.location[locale]} · {BRAND_INFO.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
