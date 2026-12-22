import { ArrowUp, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { Locale } from '../types';
import { BRAND_INFO } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const copy = UI_COPY[locale];

  return (
    <footer className="border-t border-[#3B231B]/12 bg-[#FBF7F2] px-4 sm:px-6 lg:px-10 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <BrandLogo variant="full" className="items-center md:items-start md:text-left" />
            <p className="mt-3 text-[0.86rem] text-[#6C4A3D] flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#9E590D] shrink-0" aria-hidden="true" />
              <span>{copy.footer.subtitle}</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9E590D]">
              {copy.footer.quickLinks}
            </h2>
            <nav
              aria-label={locale === 'pt' ? 'Navegação do rodapé' : 'Footer navigation'}
              className="mt-4 flex flex-col gap-1"
            >
              {[
                { href: '#assinatura', label: copy.nav.signature },
                { href: '#portfolio', label: copy.nav.portfolio },
                { href: '#sobre', label: copy.nav.about },
                { href: '#faq', label: copy.nav.faq },
                { href: '#contato', label: copy.nav.orderBtn },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-10 items-center justify-center md:justify-start text-[0.9rem] text-[#3B231B] hover:text-[#9E2335] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#9E590D]">
              {copy.footer.contactTitle}
            </h2>
            <div className="mt-4 flex flex-col gap-2 items-center md:items-start">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-[0.9rem] text-[#3B231B] hover:text-[#9E2335] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#9E590D]" aria-hidden="true" />
                <span>{BRAND_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-[0.9rem] text-[#3B231B] hover:text-[#9E2335] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#9E590D]" aria-hidden="true" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
              <p className="mt-1 inline-flex rounded-full border border-[#3B231B]/18 bg-[#F5ECDD]/70 px-3.5 py-1.5 text-[0.72rem] text-[#4F3226]">
                {copy.footer.notePrice}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#3B231B]/10 pt-6 text-[0.8rem] text-[#6C4A3D]">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name} · {copy.footer.rights}
          </p>
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3B231B]/20 px-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#9E590D] hover:text-[#9E590D] transition-colors"
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
