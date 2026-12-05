import React, { createContext, useContext, useEffect, useState } from 'react';
import { SAMPLE_INITIAL_BOOKINGS } from '../data/experiences';
import { TRANSLATIONS, TranslationDict } from '../data/translations';
import {
  BookingDraft,
  BookingRecord,
  DemoUser,
  ExperienceSlug,
  Language,
  LocalizedText,
  PageRoute,
} from '../types';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDict;
  loc: (text: LocalizedText) => string;
  route: PageRoute;
  navigate: (next: PageRoute) => void;
  bookingDraft: BookingDraft | null;
  setBookingDraft: (draft: BookingDraft | null) => void;
  startBookingFromExperience: (draft: BookingDraft) => void;
  user: DemoUser;
  signInDemo: () => void;
  signInCustom: (name: string, email: string) => void;
  createAccount: (name: string, email: string, city: string) => void;
  continueAsGuest: () => void;
  signOut: () => void;
  updateProfile: (patch: Partial<DemoUser>) => void;
  bookings: BookingRecord[];
  addBooking: (record: BookingRecord) => void;
}

const DEFAULT_USER: DemoUser = {
  mode: 'signed-out',
  name: 'Nadia El Fassi',
  email: 'nadia.elfassi@example.com',
  phone: '+212 6 61 00 42 18',
  city: 'Casablanca / Paris',
  preferredLanguage: 'en',
};

const VALID_SLUGS: ExperienceSlug[] = [
  'club-museums',
  'stadium-training-visits',
  'meet-the-supporters',
  'city-tours',
  'vip-matchday',
];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { name: 'home' };
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'experiences') {
    if (parts[1] && VALID_SLUGS.includes(parts[1] as ExperienceSlug)) {
      return { name: 'experience', slug: parts[1] as ExperienceSlug };
    }
    return { name: 'experiences' };
  }
  if (parts[0] === 'book') {
    if (parts[1] && VALID_SLUGS.includes(parts[1] as ExperienceSlug)) {
      return { name: 'book', slug: parts[1] as ExperienceSlug };
    }
    return { name: 'book' };
  }
  if (parts[0] === 'account') return { name: 'account' };
  if (parts[0] === 'about') return { name: 'about' };
  if (parts[0] === 'contact') return { name: 'contact' };
  if (parts[0] === 'faq') return { name: 'faq' };
  if (parts[0] === 'terms') return { name: 'terms' };
  if (parts[0] === 'cancellation') return { name: 'cancellation' };
  return { name: 'home' };
}

function serializeRoute(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'experiences':
      return '#/experiences';
    case 'experience':
      return `#/experiences/${route.slug}`;
    case 'book':
      return route.slug ? `#/book/${route.slug}` : '#/book';
    case 'account':
      return '#/account';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'faq':
      return '#/faq';
    case 'terms':
      return '#/terms';
    case 'cancellation':
      return '#/cancellation';
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);
  const [user, setUser] = useState<DemoUser>(DEFAULT_USER);
  const [bookings, setBookings] = useState<BookingRecord[]>(SAMPLE_INITIAL_BOOKINGS);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageRoute) => {
    const hash = serializeRoute(next);
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startBookingFromExperience = (draft: BookingDraft) => {
    setBookingDraft(draft);
    navigate({ name: 'book', slug: draft.category });
  };

  const signInDemo = () => {
    setUser({
      ...DEFAULT_USER,
      mode: 'signed-in',
      preferredLanguage: language,
    });
  };

  const signInCustom = (name: string, email: string) => {
    setUser({
      ...DEFAULT_USER,
      mode: 'signed-in',
      name: name.trim() || 'RojoVerde Guest',
      email: email.trim() || 'traveler@example.com',
      preferredLanguage: language,
    });
  };

  const createAccount = (name: string, email: string, city: string) => {
    setUser({
      mode: 'signed-in',
      name: name.trim(),
      email: email.trim(),
      phone: '+212 6 00 00 00 00',
      city: city.trim() || 'Casablanca',
      preferredLanguage: language,
    });
  };

  const continueAsGuest = () => {
    setUser({
      ...DEFAULT_USER,
      mode: 'guest',
      name: language === 'fr' ? 'Voyageur Invité' : 'Guest Traveler',
      email: 'guest@example.com',
    });
  };

  const signOut = () => {
    setUser({ ...DEFAULT_USER, mode: 'signed-out' });
  };

  const updateProfile = (patch: Partial<DemoUser>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const addBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const loc = (text: LocalizedText) => text[language];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        loc,
        route,
        navigate,
        bookingDraft,
        setBookingDraft,
        startBookingFromExperience,
        user,
        signInDemo,
        signInCustom,
        createAccount,
        continueAsGuest,
        signOut,
        updateProfile,
        bookings,
        addBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
