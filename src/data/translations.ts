import { Language } from '../types';

export interface TranslationDict {
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    experiences: string;
    about: string;
    contact: string;
    account: string;
    book: string;
    menu: string;
    close: string;
  };
  hero: {
    label: string;
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    collageCaptions: {
      stadium: string;
      supporters: string;
      neighborhood: string;
      tea: string;
    };
  };
  categoriesSection: {
    kicker: string;
    headline: string;
    intro: string;
    exploreLabel: string;
    fromLabel: string;
  };
  featuredVip: {
    kicker: string;
    headline: string;
    description: string;
    highlights: string[];
    cta: string;
    note: string;
  };
  storySection: {
    kicker: string;
    headline: string;
    p1: string;
    p2: string;
    rajaLabel: string;
    rajaDesc: string;
    wydadLabel: string;
    wydadDesc: string;
    cta: string;
  };
  statusLabels: {
    confirmed: string;
    pending: string;
    unavailable: string;
  };
  common: {
    perPerson: string;
    duration: string;
    meetingPoint: string;
    transportIncluded: string;
    transportNotIncluded: string;
    included: string;
    excluded: string;
    practicalInfo: string;
    cancellationSummary: string;
    faqTitle: string;
    backToExperiences: string;
    selectDate: string;
    selectTime: string;
    participants: string;
    total: string;
    subtotal: string;
    discount: string;
    addOns: string;
    continueToBooking: string;
    bookingUnavailable: string;
    spotsLeft: string;
    fullSession: string;
    confirmedOnlyNote: string;
    currencyNote: string;
  };
  bookingFlow: {
    pageTitle: string;
    pageSubtitle: string;
    steps: {
      experience: string;
      details: string;
      payment: string;
      confirmed: string;
    };
    chooseCategory: string;
    selectedSummary: string;
    visitorDetails: string;
    fullName: string;
    email: string;
    phone: string;
    country: string;
    specialNotes: string;
    validationError: string;
    proceedToPayment: string;
    editSelection: string;
    demoBannerTitle: string;
    demoBannerText: string;
    paymentMethod: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
    cardholder: string;
    payDemoButton: string;
    confirmedHeading: string;
    confirmedSubheading: string;
    referenceLabel: string;
    viewInAccount: string;
    bookAnother: string;
  };
  account: {
    title: string;
    subtitle: string;
    signInTab: string;
    createTab: string;
    guestTab: string;
    quickDemoBtn: string;
    signInBtn: string;
    createBtn: string;
    continueGuestBtn: string;
    signOutBtn: string;
    dashboardTabs: {
      bookings: string;
      receipts: string;
      profile: string;
    };
    noBookings: string;
    receiptNumber: string;
    paidOn: string;
    paymentMethod: string;
    statusLabel: string;
    saveProfile: string;
    profileSaved: string;
    demoNotice: string;
  };
  footer: {
    manifesto: string;
    exploreHeading: string;
    companyHeading: string;
    policiesHeading: string;
    about: string;
    contact: string;
    faq: string;
    terms: string;
    cancellation: string;
    copyright: string;
    cityLine: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    brandName: 'RojoVerde',
    tagline: 'Feel Casablanca. Live Football.',
    nav: {
      home: 'Home',
      experiences: 'Experiences',
      about: 'About',
      contact: 'Contact',
      account: 'My Account',
      book: 'Book an Experience',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      label: 'CASABLANCA / MOROCCO / FOOTBALL CULTURE',
      headline: 'CASABLANCA. FOOTBALL. CULTURE.',
      subtitle:
        'Discover the city through its legendary clubs, passionate supporters and unforgettable football experiences.',
      ctaPrimary: 'EXPLORE EXPERIENCES',
      ctaSecondary: 'DISCOVER CASABLANCA',
      collageCaptions: {
        stadium: 'Stade Mohammed V · Matchday Atmosphere',
        supporters: 'Derb Sultan & Maarif · Supporter Gatherings',
        neighborhood: 'Street Pitches · Where Talent Begins',
        tea: 'Terrace Cafés · Green & Red Conversations',
      },
    },
    categoriesSection: {
      kicker: 'CURATED PORTFOLIOS · FIVE WAYS INTO THE GAME',
      headline: 'MORE THAN A MATCH.',
      intro:
        'From archival club heritage and neighborhood cafés to official derby hospitality, every RojoVerde experience opens a respectful window into Casablanca’s football life.',
      exploreLabel: 'View Experience',
      fromLabel: 'From',
    },
    featuredVip: {
      kicker: 'FEATURED EXPERIENCE · CONFIRMED FIXTURES ONLY',
      headline: 'VIP MATCHDAY IN CASABLANCA',
      description:
        'A full-day immersion built around a confirmed Raja or Wydad fixture: morning heritage briefing, curated lunch, private stadium transfer, official seating, and post-match café debrief.',
      highlights: [
        'Official match ticket & private matchday transport',
        'Pre-match historical introduction & neighborhood lunch',
        'Optional post-match player meeting when officially confirmed',
      ],
      cta: 'EXPLORE VIP MATCHDAY',
      note: 'Fixtures and post-match player meetings are published strictly upon official club confirmation.',
    },
    storySection: {
      kicker: 'EDITORIAL ESSAY · CASABLANCA IDENTITY',
      headline: 'TWO CLUBS. ONE CITY. A THOUSAND STORIES.',
      p1: 'In Casablanca, football is neither weekend background noise nor a tourist postcard. It is an architectural rhythm shared across tramways, bakeries, Art Deco boulevards, and oceanside pitches.',
      p2: 'Raja and Wydad divide families at dinner tables and unite neighborhoods in pride. RojoVerde operates neutrally between green and red—giving visitors authentic access led by locals who love the city’s entire football story.',
      rajaLabel: 'Green · Heritage of Creativity',
      rajaDesc: 'Born in Derb Sultan in 1949, celebrated for expressive football and roaring southern curves.',
      wydadLabel: 'Red · Heritage of Resilience',
      wydadDesc: 'Founded in 1937 as a symbol of Moroccan sporting independence, anchored in historic silverware.',
      cta: 'READ OUR STORY',
    },
    statusLabels: {
      confirmed: 'Confirmed Availability',
      pending: 'Pending Confirmation',
      unavailable: 'Currently Unavailable',
    },
    common: {
      perPerson: 'per person',
      duration: 'Duration',
      meetingPoint: 'Meeting Point',
      transportIncluded: 'Private Transport Included',
      transportNotIncluded: 'Transport Not Included',
      included: "What's Included",
      excluded: "What's Excluded",
      practicalInfo: 'Practical Information',
      cancellationSummary: 'Cancellation Policy',
      faqTitle: 'Frequently Asked Questions',
      backToExperiences: 'All Experiences',
      selectDate: 'Select Date',
      selectTime: 'Select Time',
      participants: 'Participants',
      total: 'Total',
      subtotal: 'Subtotal',
      discount: 'Multi-Location Discount',
      addOns: 'Extended Option',
      continueToBooking: 'Continue to Booking',
      bookingUnavailable: 'Booking Currently Disabled',
      spotsLeft: 'spots remaining',
      fullSession: 'Session Full',
      confirmedOnlyNote: 'Only confirmed dates and sessions can be reserved.',
      currencyNote: 'All sample prices displayed in Moroccan Dirhams (MAD)',
    },
    bookingFlow: {
      pageTitle: 'RESERVE YOUR EXPERIENCE',
      pageSubtitle:
        'Review your itinerary, confirm participant count, and complete the demonstration checkout.',
      steps: {
        experience: '01. Selection',
        details: '02. Visitor Details',
        payment: '03. Payment Demo',
        confirmed: '04. Confirmation',
      },
      chooseCategory: 'Choose Experience Category',
      selectedSummary: 'Selected Experience Summary',
      visitorDetails: 'Visitor Information',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone / WhatsApp',
      country: 'Country of Residence',
      specialNotes: 'Languages Spoken or Accessibility Notes (Optional)',
      validationError: 'Please enter your full name, a valid email address, and a phone number.',
      proceedToPayment: 'Continue to Checkout Demo',
      editSelection: 'Modify Selection',
      demoBannerTitle: 'PAYMENT DEMONSTRATION SCREEN',
      demoBannerText:
        'No real payment provider is connected and no card will be charged. Submitting confirms a sample booking in your browser session.',
      paymentMethod: 'Demonstration Payment Method',
      cardNumber: 'Card Number (Demo)',
      expiry: 'Expiry (MM/YY)',
      cvc: 'CVC',
      cardholder: 'Name on Card',
      payDemoButton: 'Complete Demo Booking',
      confirmedHeading: 'BOOKING REQUEST RECORDED',
      confirmedSubheading:
        'Your sample reservation has been saved to this demonstration session and added to My Account.',
      referenceLabel: 'Booking Reference',
      viewInAccount: 'View in My Account',
      bookAnother: 'Explore More Experiences',
    },
    account: {
      title: 'CUSTOMER ACCOUNT',
      subtitle:
        'Frontend demonstration workspace. Sign in, create a sample profile, or continue as a guest to manage bookings and receipts.',
      signInTab: 'Sign In',
      createTab: 'Create Account',
      guestTab: 'Continue as Guest',
      quickDemoBtn: 'Sign In with Sample Traveler Account',
      signInBtn: 'Sign In (Demo)',
      createBtn: 'Create Sample Account',
      continueGuestBtn: 'Continue as Guest',
      signOutBtn: 'Sign Out',
      dashboardTabs: {
        bookings: 'My Bookings',
        receipts: 'Payment Receipts',
        profile: 'My Profile',
      },
      noBookings: 'No bookings recorded yet in this session.',
      receiptNumber: 'Receipt',
      paidOn: 'Issued',
      paymentMethod: 'Method',
      statusLabel: 'Booking Status',
      saveProfile: 'Save Profile Changes',
      profileSaved: 'Profile preferences updated for this session.',
      demoNotice: 'Frontend prototype only — no real authentication or database storage.',
    },
    footer: {
      manifesto:
        'Independent football culture and curated travel platform celebrating both sides of Casablanca’s iconic football heritage.',
      exploreHeading: 'Experiences',
      companyHeading: 'RojoVerde',
      policiesHeading: 'Policies & Info',
      about: 'About Us',
      contact: 'Contact',
      faq: 'FAQ',
      terms: 'Terms of Service',
      cancellation: 'Cancellation Policy',
      copyright: '© 2026 RojoVerde Experiences. Casablanca, Morocco.',
      cityLine: 'Feel Casablanca. Live Football.',
    },
  },
  fr: {
    brandName: 'RojoVerde',
    tagline: 'Ressentez Casablanca. Vivez le Football.',
    nav: {
      home: 'Accueil',
      experiences: 'Expériences',
      about: 'À propos',
      contact: 'Contact',
      account: 'Mon Compte',
      book: 'Réserver',
      menu: 'Menu',
      close: 'Fermer',
    },
    hero: {
      label: 'CASABLANCA / MAROC / CULTURE FOOTBALL',
      headline: 'CASABLANCA. FOOTBALL. CULTURE.',
      subtitle:
        'Découvrez la ville à travers ses clubs légendaires, ses supporters passionnés et des expériences football inoubliables.',
      ctaPrimary: 'EXPLORER LES EXPÉRIENCES',
      ctaSecondary: 'DÉCOUVRIR CASABLANCA',
      collageCaptions: {
        stadium: 'Stade Mohammed V · Ferveur des Tribunes',
        supporters: 'Derb Sultan & Maarif · Rencontres de Supporters',
        neighborhood: 'Terrains de Quartier · Là où tout commence',
        tea: 'Cafés de Terrasse · Dialogues Vert & Rouge',
      },
    },
    categoriesSection: {
      kicker: 'PROGRAMMES SUR MESURE · CINQ PORTES D’ENTRÉE',
      headline: 'PLUS QU’UN SIMPLE MATCH.',
      intro:
        'Des archives historiques aux cafés de quartier jusqu’aux loges les jours de match, chaque expérience RojoVerde ouvre un accès respectueux à la culture football casablancaise.',
      exploreLabel: 'Découvrir',
      fromLabel: 'À partir de',
    },
    featuredVip: {
      kicker: 'EXPÉRIENCE PHARE · MATCHS CONFIRMÉS UNIQUEMENT',
      headline: 'JOUR DE MATCH VIP À CASABLANCA',
      description:
        'Une journée complète autour d’une rencontre officielle confirmée du Raja ou du Wydad : accueil éditorial, déjeuner choisi, transport privé, billet officiel et débriefing après-match.',
      highlights: [
        'Billet officiel de match & transport privé aller-retour',
        'Introduction historique d’avant-match & déjeuner local',
        'Rencontre optionnelle avec des joueurs après match si confirmée officiellement',
      ],
      cta: 'VOIR LE JOUR DE MATCH VIP',
      note: 'Les affiches et rencontres d’après-match ne sont affichées qu’après confirmation officielle des clubs.',
    },
    storySection: {
      kicker: 'RÉCIT ÉDITORIAL · IDENTITÉ CASABLANCAISE',
      headline: 'DEUX CLUBS. UNE VILLE. MILLE HISTOIRES.',
      p1: 'À Casablanca, le football n’est ni un bruit de fond ni une carte postale figée. C’est un rythme quotidien partagé entre les rames de tramway, les cafés de quartier et les terrains face à l’Atlantique.',
      p2: 'Le Raja et le Wydad animent les débats familiaux tout en unissant les quartiers dans une même fierté. RojoVerde reste neutre entre le vert et le rouge pour offrir aux voyageurs un regard authentique.',
      rajaLabel: 'Vert · Héritage de Créativité',
      rajaDesc: 'Né à Derb Sultan en 1949, reconnu pour son jeu flamboyant et la puissance du Virage Sud.',
      wydadLabel: 'Rouge · Héritage de Résilience',
      wydadDesc: 'Fondé en 1937 comme symbole de souveraineté sportive, porté par un palmarès historique.',
      cta: 'LIRE NOTRE HISTOIRE',
    },
    statusLabels: {
      confirmed: 'Disponibilité Confirmée',
      pending: 'En Attente de Confirmation',
      unavailable: 'Actuellement Indisponible',
    },
    common: {
      perPerson: 'par personne',
      duration: 'Durée',
      meetingPoint: 'Point de Rendez-vous',
      transportIncluded: 'Transport Privé Inclus',
      transportNotIncluded: 'Transport Non Inclus',
      included: 'Ce qui est inclus',
      excluded: 'Non inclus',
      practicalInfo: 'Informations Pratiques',
      cancellationSummary: 'Politique d’Annulation',
      faqTitle: 'Questions Fréquentes',
      backToExperiences: 'Toutes les Expériences',
      selectDate: 'Choisir une Date',
      selectTime: 'Choisir un Horaire',
      participants: 'Participants',
      total: 'Total',
      subtotal: 'Sous-total',
      discount: 'Remise Multi-Sites',
      addOns: 'Option Prolongée',
      continueToBooking: 'Poursuivre la Réservation',
      bookingUnavailable: 'Réservation Indisponible',
      spotsLeft: 'places restantes',
      fullSession: 'Session Complète',
      confirmedOnlyNote: 'Seules les dates et sessions confirmées peuvent être réservées.',
      currencyNote: 'Tous les tarifs indicatifs sont affichés en dirhams marocains (MAD)',
    },
    bookingFlow: {
      pageTitle: 'RÉSERVER VOTRE EXPÉRIENCE',
      pageSubtitle:
        'Vérifiez votre sélection, ajustez le nombre de participants et testez l’interface de paiement.',
      steps: {
        experience: '01. Sélection',
        details: '02. Coordonnées',
        payment: '03. Démo Paiement',
        confirmed: '04. Confirmation',
      },
      chooseCategory: 'Choisir une Catégorie',
      selectedSummary: 'Récapitulatif de l’Expérience',
      visitorDetails: 'Coordonnées du Voyageur',
      fullName: 'Nom Complet',
      email: 'Adresse E-mail',
      phone: 'Téléphone / WhatsApp',
      country: 'Pays de Résidence',
      specialNotes: 'Langues parlées ou remarques particulières (Optionnel)',
      validationError: 'Veuillez saisir votre nom complet, un e-mail valide et un numéro de téléphone.',
      proceedToPayment: 'Continuer vers la Démo Paiement',
      editSelection: 'Modifier la Sélection',
      demoBannerTitle: 'ÉCRAN DE DÉMONSTRATION DE PAIEMENT',
      demoBannerText:
        'Aucun prestataire de paiement réel n’est connecté et aucune carte ne sera débitée. La validation enregistre une réservation d’exemple dans votre session.',
      paymentMethod: 'Moyen de Paiement (Démo)',
      cardNumber: 'Numéro de Carte (Démo)',
      expiry: 'Expiration (MM/AA)',
      cvc: 'CVC',
      cardholder: 'Titulaire de la Carte',
      payDemoButton: 'Valider la Réservation Démo',
      confirmedHeading: 'DEMANDE ENREGISTRÉE',
      confirmedSubheading:
        'Votre réservation de démonstration a été ajoutée à votre session et figure dans Mon Compte.',
      referenceLabel: 'Référence de Réservation',
      viewInAccount: 'Voir dans Mon Compte',
      bookAnother: 'Explorer d’autres Expériences',
    },
    account: {
      title: 'ESPACE CLIENT',
      subtitle:
        'Démonstration frontend uniquement. Connectez-vous, créez un profil d’essai ou continuez en tant qu’invité.',
      signInTab: 'Connexion',
      createTab: 'Créer un Compte',
      guestTab: 'Continuer en Invité',
      quickDemoBtn: 'Connexion Rapide (Profil Exemple)',
      signInBtn: 'Se Connecter (Démo)',
      createBtn: 'Créer un Compte Exemple',
      continueGuestBtn: 'Continuer en tant qu’Invité',
      signOutBtn: 'Se Déconnecter',
      dashboardTabs: {
        bookings: 'Mes Réservations',
        receipts: 'Reçus de Paiement',
        profile: 'Mon Profil',
      },
      noBookings: 'Aucune réservation enregistrée dans cette session.',
      receiptNumber: 'Reçu',
      paidOn: 'Émis le',
      paymentMethod: 'Moyen',
      statusLabel: 'Statut',
      saveProfile: 'Enregistrer le Profil',
      profileSaved: 'Préférences mises à jour pour cette session.',
      demoNotice: 'Prototype frontend uniquement — aucune authentification réelle ni base de données.',
    },
    footer: {
      manifesto:
        'Plateforme culturelle et touristique indépendante dédiée aux deux visages du football casablancais.',
      exploreHeading: 'Expériences',
      companyHeading: 'RojoVerde',
      policiesHeading: 'Informations Légales',
      about: 'À propos',
      contact: 'Contact',
      faq: 'FAQ',
      terms: 'Conditions Générales',
      cancellation: 'Politique d’Annulation',
      copyright: '© 2026 RojoVerde Experiences. Casablanca, Maroc.',
      cityLine: 'Ressentez Casablanca. Vivez le Football.',
    },
  },
};
