export type TabId = 'inicio' | 'preguntas' | 'red' | 'espacio';

export type HeartOptionId = 'tristeza' | 'salud' | 'proposito';

export interface HeartAction {
  title: string;
  detail: string;
}

export interface HeartCheckOption {
  id: HeartOptionId;
  prompt: string;
  franklValue: string;
  heading: string;
  reflectionParagraphs: string[];
  thesisQuote: string;
  actions: HeartAction[];
  suggestedTab: TabId;
  suggestedTabLabel: string;
  suggestedFaqId?: number;
}

export type FaqCategory = 'todas' | 'duelo' | 'salud' | 'proposito' | 'familia';

export interface FaqItem {
  id: number;
  category: Exclude<FaqCategory, 'todas'>;
  categoryLabel: string;
  question: string;
  theoreticalBasis: string;
  paragraphs: string[];
  practicalTip: string;
}

export interface RegionalCenter {
  id: string;
  city: string;
  state: string;
  name: string;
  services: string;
  guidance: string;
  mapsQuery: string;
}

export interface PhoneLine {
  display: string;
  telHref: string;
  whatsappHref: string;
}

export interface NationalHelpline {
  id: string;
  name: string;
  organization: string;
  description: string;
  schedule: string;
  costLabel: string;
  phones: PhoneLine[];
  whatsappPreferred?: boolean;
}

export interface TrustedContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface SavedReflection {
  id: string;
  dateLabel: string;
  gratitude: string;
  purpose: string;
}

export interface SpaceStorageData {
  gratitude: string;
  purpose: string;
  contactsNote: string;
  contacts: TrustedContact[];
  history: SavedReflection[];
  lastSavedAt: string | null;
}
