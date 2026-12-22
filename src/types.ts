export type Locale = 'pt' | 'en';

export type SweetCategory = 'all' | 'balas' | 'bolos' | 'docinhos';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface SweetItem {
  id: string;
  category: Exclude<SweetCategory, 'all'>;
  image: string;
  secondaryImage?: string;
  instagramUrl: string;
  imageAlt: LocalizedText;
  badge: LocalizedText;
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  flavors: {
    pt: string[];
    en: string[];
  };
  servingNote: LocalizedText;
  priceNote: LocalizedText;
  objectPosition?: string;
  featuredInMarquee?: boolean;
}

export interface HeroSlide {
  id: string;
  linkedSweetId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  archText: LocalizedText;
  mainImage: string;
  mainImageAlt: LocalizedText;
  objectPosition?: string;
  orbitTopLeft: {
    image: string;
    alt: LocalizedText;
    label: LocalizedText;
  };
  orbitBottomRight: {
    image: string;
    alt: LocalizedText;
    label: LocalizedText;
  };
  palette: {
    bg: string;
    circleBg: string;
    archColor: string;
    pillBg: string;
    pillText: string;
    haloColor: string;
  };
}

export interface SelectedSweet {
  id: string;
  flavor?: string;
  quantityNote?: string;
}

export interface OrderOption {
  id: string;
  title: LocalizedText;
  eyebrow: LocalizedText;
  description: LocalizedText;
  includes: {
    pt: string[];
    en: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  formOptionValue: string;
  suggestedSweetId: string;
  objectPosition?: string;
}

export interface VerifiedComment {
  id: string;
  handle: string;
  text: string;
  postUrl: string;
  postLabel: LocalizedText;
  dateLabel: LocalizedText;
}

export interface InstagramHighlight {
  id: string;
  title: LocalizedText;
  url: string;
  coverImage: string;
}

export interface OrderFormState {
  name: string;
  occasion: string;
  eventDate: string;
  quantity: string;
  notes: string;
}
