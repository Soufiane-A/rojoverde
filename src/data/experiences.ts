import {
  BookingRecord,
  CityTourItinerary,
  ExperienceSlug,
  LocalizedList,
  LocalizedText,
  MuseumListing,
  StadiumLocation,
  SupporterSession,
  VipFixture,
} from '../types';
import { IMAGES } from './images';

export interface ExperienceCategorySummary {
  slug: ExperienceSlug;
  index: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  startingPrice: number;
  image: string;
  imageAlt: LocalizedText;
  statusNote: LocalizedText;
}

export const EXPERIENCE_CATEGORIES: ExperienceCategorySummary[] = [
  {
    slug: 'club-museums',
    index: '01',
    title: { en: 'Club Museums', fr: 'Musées des Clubs' },
    shortDesc: {
      en: 'Trophy halls, archival shirts, and curated heritage inside Casablanca’s historic club spaces.',
      fr: 'Salles des trophées, maillots d’époque et archives dans les espaces patrimoniaux des clubs.',
    },
    startingPrice: 50,
    image: IMAGES.museumArchive,
    imageAlt: {
      en: 'Curated football heritage gallery with vintage boots and green and red jerseys',
      fr: 'Galerie patrimoniale avec crampons anciens et maillots vert et rouge',
    },
    statusNote: {
      en: 'Wydad Confirmed · Raja Unavailable',
      fr: 'Wydad Confirmé · Raja Indisponible',
    },
  },
  {
    slug: 'stadium-training-visits',
    index: '02',
    title: { en: 'Stadium & Training Visits', fr: 'Stades & Centres d’Entraînement' },
    shortDesc: {
      en: 'Build a custom guided route across Casablanca’s legendary arenas and training complexes with bundle savings.',
      fr: 'Composez votre parcours guidé entre stades mythiques et centres d’entraînement avec tarifs dégressifs.',
    },
    startingPrice: 100,
    image: IMAGES.stadiumPanorama,
    imageAlt: {
      en: 'Wide view of Stade Mohammed V terraces in Casablanca at golden hour',
      fr: 'Vue panoramique du Stade Mohammed V à Casablanca au coucher du soleil',
    },
    statusNote: {
      en: 'Guided Only · Up to 20% Multi-Site Savings',
      fr: 'Visite Guidée · Jusqu’à -20% Multi-Sites',
    },
  },
  {
    slug: 'meet-the-supporters',
    index: '03',
    title: { en: 'Meet the Supporters', fr: 'Rencontrer les Supporters' },
    shortDesc: {
      en: 'Share mint tea and real matchday stories with one Raja supporter and one Wydad supporter together.',
      fr: 'Partagez un thé à la menthe et des récits de tribune avec un supporter du Raja et un du Wydad réunis.',
    },
    startingPrice: 150,
    image: IMAGES.cafeTeaSupporters,
    imageAlt: {
      en: 'Two local Raja and Wydad supporters conversing over mint tea at a Casablanca terrace café',
      fr: 'Deux supporters du Raja et du Wydad discutant autour d’un thé à la menthe à Casablanca',
    },
    statusNote: {
      en: 'Scheduled Small Groups · Dual Hosts',
      fr: 'Sessions Programmées · Duo de Hôtes',
    },
  },
  {
    slug: 'city-tours',
    index: '04',
    title: { en: 'Football City Tours', fr: 'Circuits Football en Ville' },
    shortDesc: {
      en: 'Fixed half-day cultural itineraries linking Art Deco boulevards, Derb Sultan, and historic pitches with transport.',
      fr: 'Itinéraires culturels fixes reliant boulevards Art Déco, Derb Sultan et stades historiques avec transport.',
    },
    startingPrice: 280,
    image: IMAGES.neighborhoodPitch,
    imageAlt: {
      en: 'Street football pitch framed by Art Deco Casablanca architecture at sunset',
      fr: 'Terrain de rue entouré d’architecture Art Déco à Casablanca au coucher du soleil',
    },
    statusNote: {
      en: '3 Fixed Routes · Transport Included',
      fr: '3 Parcours Fixes · Transport Inclus',
    },
  },
  {
    slug: 'vip-matchday',
    index: '05',
    title: { en: 'VIP Matchday', fr: 'Jour de Match VIP' },
    shortDesc: {
      en: 'Full-day match immersion around confirmed Raja or Wydad fixtures with official seats and private transport.',
      fr: 'Immersion complète autour d’un match confirmé du Raja ou du Wydad avec places officielles et transport.',
    },
    startingPrice: 950,
    image: IMAGES.derbyChoreo,
    imageAlt: {
      en: 'Casablanca derby atmosphere with green and red supporter stands under night floodlights',
      fr: 'Ambiance du derby casablancais avec tribunes vertes et rouges sous les projecteurs',
    },
    statusNote: {
      en: 'Confirmed Fixtures Only',
      fr: 'Matchs Confirmés Uniquement',
    },
  },
];

export const MUSEUM_LISTINGS: MuseumListing[] = [
  {
    id: 'raja-museum',
    clubAffiliation: 'raja',
    name: {
      en: 'Raja Club Athletic Museum',
      fr: 'Musée du Raja Club Athletic',
    },
    status: 'unavailable',
    statusNote: {
      en: 'Currently Unavailable — Archive renovation & exhibition rotation underway. Booking disabled until reopening is confirmed.',
      fr: 'Actuellement Indisponible — Rénovation des archives et renouvellement d’exposition en cours. Réservation désactivée jusqu’à confirmation.',
    },
    summary: {
      en: 'Dedicated to the Green Eagles’ history since 1949 in Derb Sultan, featuring continental trophies, 1989 & 1999 CAF Champions League memorabilia, and Virage Sud tifos.',
      fr: 'Consacré à l’histoire des Aigles Verts depuis 1949 à Derb Sultan : trophées continentaux, souvenirs des Ligues des Champions 1989 et 1999 et tifos du Virage Sud.',
    },
    location: {
      en: 'Oasis Complex Exhibition Wing, Casablanca',
      fr: 'Aile d’Exposition du Complexe Oasis, Casablanca',
    },
    durationGuided: { en: '75 minutes (Curator-led)', fr: '75 minutes (Avec médiateur)' },
    durationSelfGuided: { en: '45 minutes (Audio notes)', fr: '45 minutes (Parcours libre)' },
    priceGuided: 100,
    priceSelfGuided: 50,
    highlights: {
      en: [
        'Original 1949 Derb Sultan founding documents (replicas & commentary)',
        'African Champions League and Arab Club Championship exhibition',
        '2013 FIFA Club World Cup final match artifacts',
      ],
      fr: [
        'Documents fondateurs de 1949 à Derb Sultan (reproductions commentées)',
        'Galerie des sacres en Ligue des Champions africaine',
        'Pièces d’archives de la Coupe du Monde des Clubs 2013',
      ],
    },
    dates: [
      { id: 'raja-d1', date: '2026-12-12', time: '10:30', status: 'unavailable' },
      { id: 'raja-d2', date: '2026-12-14', time: '14:30', status: 'unavailable' },
    ],
  },
  {
    id: 'wydad-museum',
    clubAffiliation: 'wydad',
    name: {
      en: 'Wydad Athletic Club Museum',
      fr: 'Musée du Wydad Athletic Club',
    },
    status: 'confirmed',
    statusNote: {
      en: 'Confirmed Open — Verified visiting slots published for December 2026.',
      fr: 'Ouverture Confirmée — Créneaux vérifiés publiés pour décembre 2026.',
    },
    summary: {
      en: 'Tracing Wydad’s legacy from 1937 water-polo origins through record Moroccan league titles and CAF Champions League triumphs in the Red Castle’s curated gallery.',
      fr: 'Retrace l’épopée du Wydad depuis sa fondation en 1937 jusqu’aux records en Botola et aux sacres africains au cœur de la galerie du Château Rouge.',
    },
    location: {
      en: 'Complexe Mohamed Benjelloun Heritage Hall, Maarif',
      fr: 'Galerie du Complexe Mohamed Benjelloun, Maarif',
    },
    durationGuided: { en: '75 minutes (Curator-led)', fr: '75 minutes (Avec médiateur)' },
    durationSelfGuided: { en: '45 minutes (Audio notes)', fr: '45 minutes (Parcours libre)' },
    priceGuided: 100,
    priceSelfGuided: 50,
    highlights: {
      en: [
        '1937 resistance-era sporting archive and vintage wool shirts',
        'Botola Pro championship shield collection & CAF trophies',
        'Interactive Curva Nord acoustic & tifo photography wall',
      ],
      fr: [
        'Archives sportives de 1937 et maillots historiques en laine',
        'Collection des trophées Botola Pro et Coupes d’Afrique',
        'Mur photographique consacré aux tifos et chants de la Curva Nord',
      ],
    },
    dates: [
      { id: 'wac-d1', date: '2026-12-08', time: '10:00', status: 'confirmed', spotsLeft: 10 },
      { id: 'wac-d2', date: '2026-12-09', time: '14:30', status: 'confirmed', spotsLeft: 6 },
      { id: 'wac-d3', date: '2026-12-11', time: '11:00', status: 'confirmed', spotsLeft: 8 },
      { id: 'wac-d4', date: '2026-12-13', time: '16:00', status: 'unavailable', spotsLeft: 0 },
      { id: 'wac-d5', date: '2026-12-16', time: '10:00', status: 'confirmed', spotsLeft: 12 },
    ],
  },
];

export const STADIUM_LOCATIONS: StadiumLocation[] = [
  {
    id: 'stade-mohammed-v',
    name: { en: 'Stade Mohammed V', fr: 'Stade Mohammed V' },
    district: { en: 'Maârif', fr: 'Maârif' },
    affiliationNote: {
      en: 'Shared Municipal Arena · Home of Both Clubs',
      fr: 'Enceinte Municipale Partagée · Théâtre du Derby',
    },
    durationMinutes: 90,
    price: 140,
    description: {
      en: 'Inaugurated in 1955 as Stade Marcel Cerdan, Donor is the cathedral of Moroccan football—hosting Africa’s fiercest derby and continental finals.',
      fr: 'Inauguré en 1955, « Donor » est la cathédrale du football marocain, théâtre du derby casablancais et de grandes finales africaines.',
    },
    highlights: {
      en: [
        'Architectural walk around the iconic concrete bowl & press tribune',
        'Storytelling on 1955–2026 renovations and AFCON milestones',
        'Pitch-perimeter viewpoint (subject to stadium operations)',
      ],
      fr: [
        'Découverte architecturale des tribunes et de la galerie presse',
        'Récits des rénovations de 1955 à 2026 et des épopées africaines',
        'Point de vue en bordure de pelouse (selon calendrier opérationnel)',
      ],
    },
    accessCaveat: {
      en: 'Interior tunnel and dressing room access is never guaranteed on match preparation days.',
      fr: 'L’accès au tunnel et aux vestiaires n’est jamais garanti les veilles ou jours de match.',
    },
  },
  {
    id: 'stade-larbi-zaouli',
    name: { en: 'Stade Larbi Zaouli', fr: 'Stade Larbi Zaouli' },
    district: { en: 'Hay Mohammadi', fr: 'Hay Mohammadi' },
    affiliationNote: {
      en: 'Historic Working-Class Ground · TAS Home',
      fr: 'Stade Populaire Historique · Hay Mohammadi',
    },
    durationMinutes: 60,
    price: 100,
    description: {
      en: 'Beloved concrete ground in eastern Casablanca where neighborhood talent, Raja & Wydad academy stars, and Tihad Athlétique Sportif history intersect.',
      fr: 'Enceinte mythique de l’est casablancais où s’entrecroisent football populaire, formation locale et histoire du TAS.',
    },
    highlights: {
      en: [
        'Eastern Casablanca neighborhood football heritage',
        'Main stand acoustics & local supporter murals',
        'Stories of Moroccan internationals formed on eastern pitches',
      ],
      fr: [
        'Patrimoine footballistique de Hay Mohammadi',
        'Tribune historique et fresques locales',
        'Parcours des internationaux issus des quartiers est',
      ],
    },
    accessCaveat: {
      en: 'Pitch entry depends on municipal maintenance and local club training schedules.',
      fr: 'L’accès au terrain dépend de l’entretien municipal et des entraînements locaux.',
    },
  },
  {
    id: 'raja-oasis',
    name: { en: "Raja's Oasis Training Complex", fr: 'Complexe Oasis du Raja' },
    district: { en: 'Oasis', fr: 'Oasis' },
    affiliationNote: {
      en: 'Raja Club Athletic Grounds',
      fr: 'Centre du Raja Club Athletic',
    },
    durationMinutes: 75,
    price: 120,
    description: {
      en: 'Explore the outer grounds and historical context of the club’s long-standing Oasis campus, learning how academy methodology shaped generations of technical players.',
      fr: 'Découvrez les abords et l’histoire du site emblématique de l’Oasis, berceau de générations de joueurs techniques.',
    },
    highlights: {
      en: [
        'Guided walk around permitted complex zones and heritage boards',
        'History of Raja’s youth academy and technical philosophy',
        'Insights into daily club life in the Oasis district',
      ],
      fr: [
        'Visite commentée des espaces autorisés et repères historiques',
        'Histoire de la formation et de l’identité de jeu du Raja',
        'Immersion dans le quotidien sportif du quartier Oasis',
      ],
    },
    accessCaveat: {
      en: 'First-team training pitches and medical wings remain strictly restricted when squad sessions occur.',
      fr: 'Les terrains de l’équipe première restent strictement fermés durant les séances du groupe pro.',
    },
  },
  {
    id: 'wydad-benjelloun',
    name: {
      en: "Wydad's Mohamed Benjelloun Complex",
      fr: 'Complexe Mohamed Benjelloun du Wydad',
    },
    district: { en: 'Maârif / Oasis Border', fr: 'Maârif / Lisière Oasis' },
    affiliationNote: {
      en: 'Wydad Athletic Club Grounds',
      fr: 'Centre du Wydad Athletic Club',
    },
    durationMinutes: 75,
    price: 120,
    description: {
      en: 'Visit the historic heart of Wydad’s sporting operations, understanding the club’s multi-sport roots and championship preparation culture.',
      fr: 'Visitez le cœur sportif historique du Wydad pour comprendre ses racines omnisports et sa culture de la gagne.',
    },
    highlights: {
      en: [
        'Guided tour of publicly accessible forecourts and trophy facade',
        'Multi-sport legacy: football, basketball, and water polo',
        'Stories of iconic Wydad captains and coaches',
      ],
      fr: [
        'Parcours guidé des esplanades accessibles et de la façade historique',
        'Héritage omnisports : football, basket et water-polo',
        'Portraits des capitaines et entraîneurs marquants',
      ],
    },
    accessCaveat: {
      en: 'Restricted player zones, locker rooms, and closed training sessions cannot be guaranteed.',
      fr: 'L’accès aux zones réservées aux joueurs et séances à huis clos ne peut être garanti.',
    },
  },
];

export const STADIUM_DATES: { id: string; date: string; time: string; status: 'confirmed' | 'unavailable' }[] = [
  { id: 'stad-1', date: '2026-12-08', time: '09:30', status: 'confirmed' },
  { id: 'stad-2', date: '2026-12-10', time: '14:00', status: 'confirmed' },
  { id: 'stad-3', date: '2026-12-12', time: '10:00', status: 'unavailable' },
  { id: 'stad-4', date: '2026-12-14', time: '09:30', status: 'confirmed' },
  { id: 'stad-5', date: '2026-12-16', time: '14:00', status: 'confirmed' },
];

export const SUPPORTER_SESSIONS: SupporterSession[] = [
  {
    id: 'sup-sess-1',
    title: {
      en: 'Derb Sultan & Maârif Terrace Tea Dialogue',
      fr: 'Thé & Récits entre Derb Sultan et Maârif',
    },
    date: '2026-12-09',
    time: '17:00',
    meetingPoint: {
      en: 'Café Impérial Terrace, Rue Jura, Maârif',
      fr: 'Terrasse du Café Impérial, Rue Jura, Maârif',
    },
    neighborhood: 'Maârif',
    hosts: [
      {
        name: 'Karim B.',
        club: 'raja',
        sinceYear: 1998,
        neighborhood: 'Derb Sultan',
        bio: {
          en: 'Season-ticket holder in Virage Sud for 25+ years and amateur archivist of Casablanca chants.',
          fr: 'Abonné au Virage Sud depuis plus de 25 ans et passionné par l’histoire des chants casablancais.',
        },
      },
      {
        name: 'Youssef E.',
        club: 'wydad',
        sinceYear: 2002,
        neighborhood: 'Bourgogne',
        bio: {
          en: 'Curva Nord regular and lifelong Wydad supporter who runs neighborhood youth tournaments.',
          fr: 'Habitué de la Curva Nord et organisateur de tournois de quartier à Bourgogne.',
        },
      },
    ],
    capacity: 8,
    spotsRemaining: 5,
    pricePerPerson: 150,
    extendedAddOnPrice: 100,
    status: 'confirmed',
  },
  {
    id: 'sup-sess-2',
    title: {
      en: 'Habous Literary Café & Derby Memory Night',
      fr: 'Café du Quartier Habous & Mémoires du Derby',
    },
    date: '2026-12-11',
    time: '18:00',
    meetingPoint: {
      en: 'Salon de Thé La Palette, Quartier Habous',
      fr: 'Salon de Thé La Palette, Quartier Habous',
    },
    neighborhood: 'Habous',
    hosts: [
      {
        name: 'Salma M.',
        club: 'wydad',
        sinceYear: 2007,
        neighborhood: 'Habous',
        bio: {
          en: 'Documentary photographer capturing women supporters across Moroccan stadiums.',
          fr: 'Photographe documentaire suivant la place des femmes dans les stades marocains.',
        },
      },
      {
        name: 'Amine R.',
        club: 'raja',
        sinceYear: 2004,
        neighborhood: 'Mers Sultan',
        bio: {
          en: 'Sports journalist and tifo art historian documenting Casablanca’s visual fan culture.',
          fr: 'Journaliste sportif et spécialiste de l’esthétique des tifos casablancais.',
        },
      },
    ],
    capacity: 8,
    spotsRemaining: 0,
    pricePerPerson: 150,
    extendedAddOnPrice: 100,
    status: 'unavailable',
  },
  {
    id: 'sup-sess-3',
    title: {
      en: 'Corniche Seafront Match Culture Briefing',
      fr: 'Rencontre Culture Foot face à la Corniche',
    },
    date: '2026-12-13',
    time: '16:30',
    meetingPoint: {
      en: 'Café La Côte, Boulevard de la Corniche, Ain Diab',
      fr: 'Café La Côte, Boulevard de la Corniche, Aïn Diab',
    },
    neighborhood: 'Ain Diab',
    hosts: [
      {
        name: 'Karim B.',
        club: 'raja',
        sinceYear: 1998,
        neighborhood: 'Derb Sultan',
        bio: {
          en: 'Season-ticket holder in Virage Sud for 25+ years and amateur archivist of Casablanca chants.',
          fr: 'Abonné au Virage Sud depuis plus de 25 ans et passionné par l’histoire des chants casablancais.',
        },
      },
      {
        name: 'Youssef E.',
        club: 'wydad',
        sinceYear: 2002,
        neighborhood: 'Bourgogne',
        bio: {
          en: 'Curva Nord regular and lifelong Wydad supporter who runs neighborhood youth tournaments.',
          fr: 'Habitué de la Curva Nord et organisateur de tournois de quartier à Bourgogne.',
        },
      },
    ],
    capacity: 8,
    spotsRemaining: 6,
    pricePerPerson: 150,
    extendedAddOnPrice: 100,
    status: 'confirmed',
  },
];

export const CITY_TOURS: CityTourItinerary[] = [
  {
    id: 'origins-casablanca-football',
    title: {
      en: 'Origins of Casablanca Football',
      fr: 'Les Origines du Football Casablancais',
    },
    subtitle: {
      en: 'From 1920s port pitches to independence-era sporting clubs.',
      fr: 'Des terrains portuaires des années 1920 aux clubs de l’Indépendance.',
    },
    duration: { en: '3h 30m', fr: '3h 30' },
    meetingPoint: {
      en: 'Place des Nations Unies (Clock Tower Arch)',
      fr: 'Place des Nations Unies (Arche de l’Horloge)',
    },
    departureTime: '09:30',
    pricePerPerson: 280,
    transportIncluded: true,
    description: {
      en: 'Trace how port workers, neighborhood associations, and early Moroccan pioneers built the nation’s football capital across historic downtown boulevards and old harbor grounds.',
      fr: 'Retracez comment les dockers, associations locales et pionniers marocains ont façonné la capitale du football entre le centre Art Déco et l’ancien port.',
    },
    stops: {
      en: [
        'Stop 1: Place des Nations Unies — 1920s multi-cultural league origins',
        'Stop 2: Old Roches Noires & Port perimeter — birthplace of grassroots football',
        'Stop 3: Parc de la Ligue Arabe — historic club meeting grounds',
        'Stop 4: Stade Mohammed V exterior — 1955 inauguration story',
      ],
      fr: [
        'Étape 1 : Place des Nations Unies — les débuts des années 1920',
        'Étape 2 : Roches Noires & abords du Port — berceau du football populaire',
        'Étape 3 : Parc de la Ligue Arabe — lieux historiques de rassemblement',
        'Étape 4 : Esplanade du Stade Mohammed V — inauguration de 1955',
      ],
    },
    dates: [
      { id: 'ct1-d1', date: '2026-12-08', time: '09:30', status: 'confirmed', spotsLeft: 6 },
      { id: 'ct1-d2', date: '2026-12-10', time: '09:30', status: 'confirmed', spotsLeft: 4 },
      { id: 'ct1-d3', date: '2026-12-12', time: '09:30', status: 'unavailable', spotsLeft: 0 },
    ],
  },
  {
    id: 'raja-wydad-heritage',
    title: {
      en: 'Raja & Wydad Heritage',
      fr: 'Patrimoine Raja & Wydad',
    },
    subtitle: {
      en: 'Equal-footing exploration of Green and Red strongholds across the city.',
      fr: 'Exploration équilibrée des bastions Verts et Rouges à travers la ville.',
    },
    duration: { en: '4h 00m', fr: '4h 00' },
    meetingPoint: {
      en: 'Cinéma Lynx Corner, Avenue Mers Sultan',
      fr: 'Angle Cinéma Lynx, Avenue Mers Sultan',
    },
    departureTime: '14:00',
    pricePerPerson: 320,
    transportIncluded: true,
    description: {
      en: 'A balanced half-day journey connecting Derb Sultan’s founding cafés with Maârif’s historic club corridors, murals, and jersey heritage shops.',
      fr: 'Un parcours d’une demi-journée reliant les cafés fondateurs de Derb Sultan aux artères historiques du Maârif et fresques de supporters.',
    },
    stops: {
      en: [
        'Stop 1: Derb Sultan cafés — where Raja’s artistic identity took shape',
        'Stop 2: Old Medina & Bab Marrakesh — Wydad’s 1937 founding roots',
        'Stop 3: Street mural trail & vintage shirt workshops',
        'Stop 4: Maârif supporter avenue & mint tea conclusion',
      ],
      fr: [
        'Étape 1 : Cafés de Derb Sultan — berceau de l’identité du Raja',
        'Étape 2 : Ancienne Médina & Bab Marrakech — racines du Wydad (1937)',
        'Étape 3 : Parcours des fresques urbaines et ateliers de maillots',
        'Étape 4 : Avenue des supporters au Maârif & thé de clôture',
      ],
    },
    dates: [
      { id: 'ct2-d1', date: '2026-12-09', time: '14:00', status: 'confirmed', spotsLeft: 7 },
      { id: 'ct2-d2', date: '2026-12-13', time: '14:00', status: 'confirmed', spotsLeft: 3 },
      { id: 'ct2-d3', date: '2026-12-15', time: '14:00', status: 'confirmed', spotsLeft: 8 },
    ],
  },
  {
    id: 'football-and-casablanca',
    title: {
      en: 'Football & Casablanca',
      fr: 'Football & Casablanca',
    },
    subtitle: {
      en: 'Architecture, Atlantic oceanfront pitches, and urban supporter art.',
      fr: 'Architecture, terrains face à l’Atlantique et art urbain des supporters.',
    },
    duration: { en: '4h 30m', fr: '4h 30' },
    meetingPoint: {
      en: 'Villa des Arts Forecourt, Boulevard Brahim Roudani',
      fr: 'Parvis de la Villa des Arts, Boulevard Brahim Roudani',
    },
    departureTime: '10:00',
    pricePerPerson: 350,
    transportIncluded: true,
    description: {
      en: 'How football shapes Casablanca’s modern skyline, street art, music, and Atlantic corniche life—designed for culture lovers and architectural travelers.',
      fr: 'Comment le football façonne le paysage urbain, le street art, la musique et le littoral casablancais — pensé pour les amateurs de culture et d’architecture.',
    },
    stops: {
      en: [
        'Stop 1: Boulevard Mohammed V Art Deco corridor & vintage sports press',
        'Stop 2: Hassan II Mosque esplanade & Atlantic beach football pitches',
        'Stop 3: Hay Mohammadi neighborhood pitches & local youth academy view',
        'Stop 4: Anfa rooftop panorama overlooking stadium floodlights',
      ],
      fr: [
        'Étape 1 : Boulevard Mohammed V Art Déco & histoire de la presse sportive',
        'Étape 2 : Esplanade Hassan II & terrains de plage sur l’Atlantique',
        'Étape 3 : Terrains de Hay Mohammadi et culture de formation',
        'Étape 4 : Panorama d’Anfa avec vue sur les projecteurs du stade',
      ],
    },
    dates: [
      { id: 'ct3-d1', date: '2026-12-11', time: '10:00', status: 'confirmed', spotsLeft: 5 },
      { id: 'ct3-d2', date: '2026-12-14', time: '10:00', status: 'confirmed', spotsLeft: 6 },
    ],
  },
];

export const VIP_FIXTURES: VipFixture[] = [
  {
    id: 'vip-wac-confirmed',
    club: 'wydad',
    opponent: 'RS Berkane',
    competition: { en: 'Botola Pro Inwi — Confirmed Fixture', fr: 'Botola Pro Inwi — Match Confirmé' },
    date: '2026-12-12',
    kickoffWindow: '18:00 GMT+1',
    venue: 'Stade Mohammed V, Casablanca',
    status: 'confirmed',
    standardPrice: 950,
    playersPackageConfirmed: true,
    playersPackagePrice: 1450,
    playersMeetingNote: {
      en: 'Post-match player meeting is officially confirmed on club schedule for this fixture. It takes place AFTER the final whistle and remains subject to matchday medical/security protocols and individual player availability.',
      fr: 'La rencontre d’après-match avec des joueurs est officiellement confirmée au calendrier pour ce match. Elle a lieu APRÈS le coup de sifflet final et reste soumise aux impératifs sportifs et à la disponibilité des joueurs.',
    },
    spotsLeft: 4,
  },
  {
    id: 'vip-rca-standard',
    club: 'raja',
    opponent: 'FUS Rabat',
    competition: { en: 'Botola Pro Inwi — Confirmed Fixture', fr: 'Botola Pro Inwi — Match Confirmé' },
    date: '2026-12-19',
    kickoffWindow: '20:00 GMT+1',
    venue: 'Stade Mohammed V, Casablanca',
    status: 'confirmed',
    standardPrice: 950,
    playersPackageConfirmed: false,
    playersPackagePrice: 1450,
    playersMeetingNote: {
      en: 'Post-match player meeting is NOT confirmed for this fixture and is therefore unavailable for booking.',
      fr: 'La rencontre d’après-match avec des joueurs n’est PAS confirmée pour ce match et n’est donc pas proposée.',
    },
    spotsLeft: 6,
  },
];

export const VIP_TIMELINE: LocalizedList = {
  en: [
    '11:30 · Private welcome & tactical/cultural matchday briefing over Moroccan coffee',
    '12:30 · Guided football heritage visit through historic neighborhood landmarks',
    '14:00 · Curated 3-course Casablanca lunch (vegetarian & dietary options included)',
    '16:15 · Private chauffeur transfer to stadium VIP hospitality perimeter',
    '18:00 · Official covered grandstand ticket & RojoVerde bilingual match host',
    '20:15 · Post-match terrace debrief (and confirmed post-match player meeting when selected & applicable)',
  ],
  fr: [
    '11h30 · Accueil privé & briefing culturel et tactique autour d’un café',
    '12h30 · Visite patrimoniale guidée dans les quartiers historiques du football',
    '14h00 · Déjeuner casablancais en 3 services (options végétariennes incluses)',
    '16h15 · Transfert privé avec chauffeur jusqu’au périmètre hospitalité du stade',
    '18h00 · Billet officiel en tribune couverte & accompagnateur bilingue RojoVerde',
    '20h15 · Débriefing d’après-match en terrasse (et rencontre joueurs si confirmée et sélectionnée)',
  ],
};

export const SAMPLE_INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-sample-1',
    reference: 'RV-2026-8412',
    createdAt: '2026-11-28',
    category: 'city-tours',
    title: {
      en: 'Raja & Wydad Heritage Tour',
      fr: 'Circuit Patrimoine Raja & Wydad',
    },
    subtitle: {
      en: 'Guided City Tour · Transport Included',
      fr: 'Circuit Guidé · Transport Inclus',
    },
    date: '2026-12-09',
    time: '14:00',
    participants: 2,
    totalPaid: 640,
    discountApplied: 0,
    status: 'confirmed',
    customerName: 'Nadia El Fassi',
    customerEmail: 'nadia.elfassi@example.com',
    meetingPoint: {
      en: 'Cinéma Lynx Corner, Avenue Mers Sultan',
      fr: 'Angle Cinéma Lynx, Avenue Mers Sultan',
    },
    paymentMethodLabel: 'Visa •••• 4242 (Demo)',
  },
  {
    id: 'bk-sample-2',
    reference: 'RV-2026-8499',
    createdAt: '2026-12-01',
    category: 'vip-matchday',
    title: {
      en: 'VIP Matchday — Wydad vs RS Berkane',
      fr: 'Jour de Match VIP — Wydad vs RS Berkane',
    },
    subtitle: {
      en: 'VIP Matchday Standard Package',
      fr: 'Formule Jour de Match VIP Standard',
    },
    date: '2026-12-12',
    time: '11:30',
    participants: 1,
    totalPaid: 950,
    discountApplied: 0,
    status: 'pending',
    customerName: 'Nadia El Fassi',
    customerEmail: 'nadia.elfassi@example.com',
    meetingPoint: {
      en: 'RojoVerde Lounge, Quartier Gautier',
      fr: 'Salon RojoVerde, Quartier Gautier',
    },
    paymentMethodLabel: 'Mastercard •••• 8819 (Demo)',
  },
];

export const EXPERIENCE_FAQS: Record<ExperienceSlug, { q: LocalizedText; a: LocalizedText }[]> = {
  'club-museums': [
    {
      q: {
        en: 'Why is the Raja Museum currently marked unavailable?',
        fr: 'Pourquoi le Musée du Raja est-il actuellement indiqué comme indisponible ?',
      },
      a: {
        en: 'RojoVerde only opens bookings when a club museum confirms visitor access. While Raja’s archival exhibition undergoes rotation, bookings remain disabled.',
        fr: 'RojoVerde n’ouvre les réservations que lorsque l’accès visiteur est confirmé par le club. Pendant la rotation des archives du Raja, la réservation reste fermée.',
      },
    },
    {
      q: {
        en: 'What is the difference between Guided and Self-Guided formats?',
        fr: 'Quelle différence entre visite guidée et visite libre ?',
      },
      a: {
        en: 'Guided visits include a 75-minute bilingual football historian who shares context behind key trophies and derby moments. Self-guided entry provides printed/audio notes.',
        fr: 'La visite guidée inclut 75 minutes avec un médiateur bilingue. La visite libre fournit un livret et des notes audio.',
      },
    },
  ],
  'stadium-training-visits': [
    {
      q: {
        en: 'Is pitchside or locker-room access guaranteed?',
        fr: 'L’accès à la pelouse ou aux vestiaires est-il garanti ?',
      },
      a: {
        en: 'No. Stadium and training complex interiors are governed by club security and match preparation. We always communicate permitted zones transparently before arrival.',
        fr: 'Non. Les zones intérieures dépendent des impératifs de sécurité et d’entraînement des clubs. Les espaces accessibles sont précisés avec transparence.',
      },
    },
    {
      q: {
        en: 'How do multi-location bundle discounts work?',
        fr: 'Comment fonctionnent les remises multi-sites ?',
      },
      a: {
        en: 'Combine 2 locations for 10% off, 3 locations for 15% off, or all 4 locations for 20% off. Transport between venues is not included.',
        fr: 'Combinez 2 sites pour -10%, 3 sites pour -15% ou les 4 sites pour -20%. Le transport entre les sites n’est pas inclus.',
      },
    },
  ],
  'meet-the-supporters': [
    {
      q: {
        en: 'Do both Raja and Wydad supporters really attend together?',
        fr: 'Un supporter du Raja et un du Wydad participent-ils vraiment ensemble ?',
      },
      a: {
        en: 'Yes. Every scheduled group session is co-hosted by one verified Raja supporter and one verified Wydad supporter for balanced, respectful dialogue.',
        fr: 'Oui. Chaque session de groupe est co-animée par un supporter vérifié du Raja et un supporter vérifié du Wydad pour un échange équilibré.',
      },
    },
    {
      q: {
        en: 'What does the optional extended single-supporter experience include?',
        fr: 'Que comprend l’option prolongée avec un seul supporter ?',
      },
      a: {
        en: 'For +100 MAD per person, you can extend your session by 90 minutes with one host of your choice to explore their home neighborhood café and chant history.',
        fr: 'Pour +100 MAD par personne, prolongez la rencontre de 90 minutes avec l’un des deux hôtes dans son quartier d’origine.',
      },
    },
  ],
  'city-tours': [
    {
      q: {
        en: 'Can I customize the stops on a Football City Tour?',
        fr: 'Puis-je personnaliser les étapes d’un Circuit Football en Ville ?',
      },
      a: {
        en: 'Our Football City Tours follow three carefully paced fixed itineraries with private transport included to ensure smooth timing across Casablanca traffic.',
        fr: 'Nos circuits suivent trois itinéraires fixes soigneusement chronométrés avec transport inclus pour s’adapter à la circulation casablancaise.',
      },
    },
    {
      q: {
        en: 'Is hotel pickup included?',
        fr: 'La prise en charge à l’hôtel est-elle incluse ?',
      },
      a: {
        en: 'Tours depart from central Casablanca landmarks listed on each itinerary. Private transport is included between all tour stops after departure.',
        fr: 'Les départs se font depuis les points centraux indiqués. Le transport privé est inclus entre toutes les étapes du circuit.',
      },
    },
  ],
  'vip-matchday': [
    {
      q: {
        en: 'When is the VIP Matchday + Players option available?',
        fr: 'Quand l’option Jour de Match VIP + Joueurs est-elle disponible ?',
      },
      a: {
        en: 'Only when officially confirmed with the host club for a specific fixture. Even when confirmed, the meeting takes place after the match and depends on post-match player availability.',
        fr: 'Uniquement lorsqu’elle est officiellement confirmée avec le club pour un match précis. Même confirmée, la rencontre a lieu après le match et dépend de la disponibilité des joueurs.',
      },
    },
    {
      q: {
        en: 'How do you handle match schedule changes?',
        fr: 'Que se passe-t-il en cas de changement d’horaire du match ?',
      },
      a: {
        en: 'We only publish confirmed fixtures. Should Moroccan league or CAF authorities reschedule kickoff, your full-day itinerary automatically adjusts or qualifies for free rebooking.',
        fr: 'Nous ne publions que des matchs confirmés. En cas de report officiel, le programme s’adapte ou donne droit à un report sans frais.',
      },
    },
  ],
};
