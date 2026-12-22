import { useEffect, useState } from 'react';
import { Locale, OrderFormState, OrderOption, SelectedSweet, SweetItem } from './types';
import { SWEETS_CATALOG } from './data/catalog';
import { UI_COPY } from './data/i18n';
import { Header } from './components/Header';
import { HeroAtelier } from './components/HeroAtelier';
import { SignatureShowcase } from './components/SignatureShowcase';
import { EditorialBanner } from './components/EditorialBanner';
import { DifferentialsSection } from './components/DifferentialsSection';
import { InteractivePortfolio } from './components/InteractivePortfolio';
import { AboutSocialMosaic } from './components/AboutSocialMosaic';
import { SocialProofSection } from './components/SocialProofSection';
import { FaqSection } from './components/FaqSection';
import { OrderFormSection } from './components/OrderFormSection';
import { Footer } from './components/Footer';
import { SweetLightboxModal } from './components/SweetLightboxModal';
import { MenuModal } from './components/MenuModal';
import { FloatingWhatsAppBar } from './components/FloatingWhatsAppBar';

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [selectedSweets, setSelectedSweets] = useState<SelectedSweet[]>([]);
  const [activeSweet, setActiveSweet] = useState<SweetItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<OrderFormState>({
    name: '',
    occasion: '',
    eventDate: '',
    quantity: '',
    notes: '',
  });

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    document.title =
      locale === 'pt'
        ? "Alyne's Sweet Home — Doces Gourmet Brasileiros em Abington, MA"
        : "Alyne's Sweet Home — Brazilian Gourmet Sweets in Abington, MA";
  }, [locale]);

  const scrollToOrder = () => {
    const el = document.getElementById('contato');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleSelectSweet = (sweet: SweetItem, flavor?: string) => {
    setSelectedSweets((prev) => {
      const exists = prev.some((item) => item.id === sweet.id);
      if (exists && !flavor) {
        return prev.filter((item) => item.id !== sweet.id);
      }
      if (exists && flavor) {
        return prev.filter((item) => item.id !== sweet.id);
      }
      return [
        ...prev,
        {
          id: sweet.id,
          flavor: flavor || sweet.flavors[locale][0],
        },
      ];
    });
  };

  const addQuickSweet = (sweet: SweetItem, flavor?: string) => {
    setSelectedSweets((prev) => {
      if (prev.some((item) => item.id === sweet.id)) {
        if (flavor) {
          return prev.map((item) => (item.id === sweet.id ? { ...item, flavor } : item));
        }
        return prev;
      }
      return [
        ...prev,
        {
          id: sweet.id,
          flavor: flavor || sweet.flavors[locale][0],
        },
      ];
    });
  };

  const removeSweet = (id: string) => {
    setSelectedSweets((prev) => prev.filter((item) => item.id !== id));
  };

  const updateSweetFlavor = (id: string, flavor: string) => {
    setSelectedSweets((prev) =>
      prev.map((item) => (item.id === id ? { ...item, flavor } : item))
    );
  };

  const openSweetById = (sweetId: string) => {
    const found = SWEETS_CATALOG.find((s) => s.id === sweetId);
    if (found) setActiveSweet(found);
  };

  const handleOrderDirect = (sweetId: string) => {
    const found = SWEETS_CATALOG.find((s) => s.id === sweetId);
    if (found) addQuickSweet(found);
    scrollToOrder();
  };

  const handleSelectOrderOption = (option: OrderOption) => {
    const suggested = SWEETS_CATALOG.find((s) => s.id === option.suggestedSweetId);
    if (suggested) addQuickSweet(suggested);

    const optIdx =
      option.id === 'option-eventos' ? 0 : option.id === 'option-sobremesa' ? 1 : 2;
    const localizedOccasion = UI_COPY[locale].order.occasionOptions[optIdx] || option.formOptionValue;

    setForm((prev) => ({
      ...prev,
      occasion: localizedOccasion,
    }));
    scrollToOrder();
  };

  const handleGoToOrderFromLightbox = (sweet: SweetItem, flavor?: string) => {
    addQuickSweet(sweet, flavor);
    setActiveSweet(null);
    window.setTimeout(scrollToOrder, 80);
  };

  const copy = UI_COPY[locale];

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#3B231B]">
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <Header
        locale={locale}
        onToggleLocale={() => setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'))}
        selectedCount={selectedSweets.length}
        onOpenMenuModal={() => setMenuOpen(true)}
        onScrollToOrder={scrollToOrder}
      />

      <main id="main-content">
        <HeroAtelier
          locale={locale}
          selectedSweets={selectedSweets}
          onToggleSelect={toggleSelectSweet}
          onOpenSweetById={openSweetById}
          onOrderDirect={handleOrderDirect}
        />

        <SignatureShowcase
          locale={locale}
          selectedSweets={selectedSweets}
          onToggleSelect={toggleSelectSweet}
          onOpenSweet={setActiveSweet}
          onOpenMenuModal={() => setMenuOpen(true)}
        />

        <EditorialBanner locale={locale} onScrollToOrder={scrollToOrder} />

        <DifferentialsSection
          locale={locale}
          onSelectOrderOption={handleSelectOrderOption}
        />

        <InteractivePortfolio
          locale={locale}
          selectedSweets={selectedSweets}
          onToggleSelect={toggleSelectSweet}
          onOpenSweet={setActiveSweet}
        />

        <AboutSocialMosaic locale={locale} />

        <SocialProofSection locale={locale} />

        <FaqSection locale={locale} />

        <OrderFormSection
          locale={locale}
          form={form}
          onChangeForm={setForm}
          selectedSweets={selectedSweets}
          onRemoveSweet={removeSweet}
          onAddQuickSweet={(s) => addQuickSweet(s)}
          onUpdateSweetFlavor={updateSweetFlavor}
        />
      </main>

      <Footer locale={locale} />

      <FloatingWhatsAppBar
        locale={locale}
        selectedCount={selectedSweets.length}
        onScrollToOrder={scrollToOrder}
      />

      <SweetLightboxModal
        sweet={activeSweet}
        locale={locale}
        isSelected={activeSweet ? selectedSweets.some((s) => s.id === activeSweet.id) : false}
        onClose={() => setActiveSweet(null)}
        onToggleSelect={toggleSelectSweet}
        onGoToOrderForm={handleGoToOrderFromLightbox}
      />

      <MenuModal
        open={menuOpen}
        locale={locale}
        selectedSweets={selectedSweets}
        onClose={() => setMenuOpen(false)}
        onToggleSelect={toggleSelectSweet}
      />
    </div>
  );
}

export default App;
