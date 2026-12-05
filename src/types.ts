export type Language = 'en' | 'fr';

export type ExperienceSlug =
  | 'club-museums'
  | 'stadium-training-visits'
  | 'meet-the-supporters'
  | 'city-tours'
  | 'vip-matchday';

export type PageRoute =
  | { name: 'home' }
  | { name: 'experiences' }
  | { name: 'experience'; slug: ExperienceSlug }
  | { name: 'book'; slug?: ExperienceSlug }
  | { name: 'account' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'faq' }
  | { name: 'terms' }
  | { name: 'cancellation' };

export type AvailabilityStatus = 'confirmed' | 'pending' | 'unavailable';

export interface LocalizedText {
  en: string;
  fr: string;
}

export interface LocalizedList {
  en: string[];
  fr: string[];
}

export interface DateSlot {
  id: string;
  date: string;
  time: string;
  status: AvailabilityStatus;
  spotsLeft?: number;
}

export interface MuseumListing {
  id: 'raja-museum' | 'wydad-museum';
  clubAffiliation: 'raja' | 'wydad';
  name: LocalizedText;
  status: AvailabilityStatus;
  statusNote: LocalizedText;
  summary: LocalizedText;
  location: LocalizedText;
  durationGuided: LocalizedText;
  durationSelfGuided: LocalizedText;
  priceGuided: number;
  priceSelfGuided: number;
  highlights: LocalizedList;
  dates: DateSlot[];
}

export interface StadiumLocation {
  id: string;
  name: LocalizedText;
  district: LocalizedText;
  affiliationNote: LocalizedText;
  durationMinutes: number;
  price: number;
  description: LocalizedText;
  highlights: LocalizedList;
  accessCaveat: LocalizedText;
}

export interface SupporterHost {
  name: string;
  club: 'raja' | 'wydad';
  sinceYear: number;
  neighborhood: string;
  bio: LocalizedText;
}

export interface SupporterSession {
  id: string;
  title: LocalizedText;
  date: string;
  time: string;
  meetingPoint: LocalizedText;
  neighborhood: string;
  hosts: [SupporterHost, SupporterHost];
  capacity: number;
  spotsRemaining: number;
  pricePerPerson: number;
  extendedAddOnPrice: number;
  status: AvailabilityStatus;
}

export interface CityTourItinerary {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  duration: LocalizedText;
  meetingPoint: LocalizedText;
  departureTime: string;
  pricePerPerson: number;
  transportIncluded: boolean;
  description: LocalizedText;
  stops: LocalizedList;
  dates: DateSlot[];
}

export interface VipFixture {
  id: string;
  club: 'raja' | 'wydad';
  opponent: string;
  competition: LocalizedText;
  date: string;
  kickoffWindow: string;
  venue: string;
  status: AvailabilityStatus;
  standardPrice: number;
  playersPackageConfirmed: boolean;
  playersPackagePrice: number;
  playersMeetingNote: LocalizedText;
  spotsLeft: number;
}

export interface BookingDraft {
  category: ExperienceSlug;
  title: LocalizedText;
  subtitle: LocalizedText;
  date: string;
  time: string;
  participants: number;
  unitPrice: number;
  discountAmount: number;
  addOnAmount: number;
  totalPrice: number;
  status: AvailabilityStatus;
  meetingPoint: LocalizedText;
  detailsSummary: LocalizedText;
  transportIncluded: boolean;
}

export interface BookingRecord {
  id: string;
  reference: string;
  createdAt: string;
  category: ExperienceSlug;
  title: LocalizedText;
  subtitle: LocalizedText;
  date: string;
  time: string;
  participants: number;
  totalPaid: number;
  discountApplied: number;
  status: AvailabilityStatus;
  customerName: string;
  customerEmail: string;
  meetingPoint: LocalizedText;
  paymentMethodLabel: string;
}

export interface DemoUser {
  mode: 'signed-in' | 'guest' | 'signed-out';
  name: string;
  email: string;
  phone: string;
  city: string;
  preferredLanguage: Language;
}
