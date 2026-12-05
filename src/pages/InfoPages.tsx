import { useApp } from '../context/AppContext';
import { EXPERIENCE_FAQS } from '../data/experiences';

export function FaqPage() {
  const { language, loc, navigate } = useApp();

  const generalFaqs = [
    {
      q: {
        en: 'Is RojoVerde affiliated with Raja or Wydad?',
        fr: 'RojoVerde est-il affilié au Raja ou au Wydad ?',
      },
      a: {
        en: 'No. RojoVerde Experiences is an independent cultural tourism platform representing Casablanca’s green and red football heritage equally.',
        fr: 'Non. RojoVerde Experiences est une plateforme culturelle indépendante qui représente à égalité les deux clubs majeurs de Casablanca.',
      },
    },
    {
      q: {
        en: 'Are experiences safe for solo travelers and families?',
        fr: 'Les expériences sont-elles adaptées aux voyageurs solo et aux familles ?',
      },
      a: {
        en: 'Yes. All city tours, supporter cafés, and VIP matchday groups are led by vetted bilingual local hosts in curated neighborhoods and official seating sections.',
        fr: 'Oui. Toutes nos visites et journées de match sont encadrées par des hôtes locaux bilingues dans des quartiers sélectionnés et des tribunes officielles.',
      },
    },
  ];

  const allFaqs = [
    ...generalFaqs,
    ...Object.values(EXPERIENCE_FAQS).flat(),
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-10">
      <div className="pb-6 border-b border-[#242421]/15 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
          {language === 'fr' ? 'AIDE & INFORMATIONS' : 'HELP & QUESTIONS'}
        </p>
        <h1 className="font-display text-5xl uppercase text-[#242421]">
          {language === 'fr' ? 'QUESTIONS FRÉQUENTES' : 'FREQUENTLY ASKED QUESTIONS'}
        </h1>
      </div>

      <div className="bg-[#FFFFFF] border border-[#242421]/15 divide-y divide-[#242421]/12">
        {allFaqs.map((item, idx) => (
          <div key={idx} className="p-6 space-y-2">
            <h2 className="text-base font-semibold text-[#242421]">{loc(item.q)}</h2>
            <p className="text-sm text-[#242421]/75 leading-relaxed">{loc(item.a)}</p>
          </div>
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={() => navigate({ name: 'contact' })}
          className="px-6 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
        >
          {language === 'fr' ? 'Poser une autre question' : 'Ask Another Question'}
        </button>
      </div>
    </div>
  );
}

export function CancellationPolicyPage() {
  const { language } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-8">
      <div className="pb-6 border-b border-[#242421]/15 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D62832]">
          {language === 'fr'
            ? 'MODÈLE INDICATIF MODIFIABLE · POLITIQUE D’ANNULATION'
            : 'EDITABLE PLACEHOLDER POLICY · CANCELLATION TERMS'}
        </p>
        <h1 className="font-display text-5xl uppercase text-[#242421]">
          {language === 'fr' ? 'POLITIQUE D’ANNULATION' : 'CANCELLATION POLICY'}
        </h1>
      </div>

      <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6 text-sm text-[#242421]/80 leading-relaxed">
        <p className="p-4 bg-[#F4F0E7] border border-[#242421]/15 text-xs font-medium text-[#242421]">
          {language === 'fr'
            ? 'Note : Ce document constitue un modèle indicatif modifiable destiné à la démonstration. Les règles définitives seront ajustées avant le lancement commercial.'
            : 'Note: This text is an editable placeholder policy for prototype demonstration purposes and should be finalized with legal counsel before commercial launch.'}
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr'
              ? '01. Musées, Stades & Circuits Urbains'
              : '01. Museums, Stadium Visits & City Tours'}
          </h2>
          <p>
            {language === 'fr'
              ? 'Les réservations standards peuvent être modifiées ou annulées sans frais jusqu’à 48 heures avant l’heure de départ indiquée.'
              : 'Placeholder rule: Standard bookings may be rescheduled or cancelled free of charge up to 48 hours before the scheduled start time.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? '02. Rencontrer les Supporters' : '02. Meet the Supporters'}
          </h2>
          <p>
            {language === 'fr'
              ? 'Annulation gratuite jusqu’à 24 heures avant la session. En cas d’indisponibilité imprévue d’un hôte, un remplaçant vérifié du même club est proposé ou le remboursement intégral s’applique.'
              : 'Placeholder rule: Free cancellation up to 24 hours prior to session start. If a host is unavailable unexpectedly, an equivalent verified host or full refund is provided.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? '03. Jour de Match VIP & Rencontres Joueurs' : '03. VIP Matchday & Player Meetings'}
          </h2>
          <p>
            {language === 'fr'
              ? 'En raison de l’émission nominative des billets officiels, les annulations sont proposées sans frais jusqu’à 7 jours avant le coup d’envoi. Si une rencontre joueurs confirmée est annulée après le match pour raison sportive ou médicale, la part correspondante est remboursée.'
              : 'Placeholder rule: Because official match tickets are issued per guest name, free cancellation applies up to 7 days prior. Should an officially confirmed post-match player meeting be cancelled due to matchday protocols, the add-on supplement is refunded.'}
          </p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { language } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-8">
      <div className="pb-6 border-b border-[#242421]/15 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#242421]/60">
          {language === 'fr'
            ? 'MODÈLE INDICATIF MODIFIABLE · CONDITIONS'
            : 'EDITABLE PLACEHOLDER TERMS · ROJOVERDE'}
        </p>
        <h1 className="font-display text-5xl uppercase text-[#242421]">
          {language === 'fr' ? 'CONDITIONS GÉNÉRALES' : 'TERMS OF SERVICE'}
        </h1>
      </div>

      <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6 text-sm text-[#242421]/80 leading-relaxed">
        <p className="p-4 bg-[#F4F0E7] border border-[#242421]/15 text-xs font-medium text-[#242421]">
          {language === 'fr'
            ? 'Note : Ces conditions générales sont des textes de démonstration modifiables. Aucune transaction réelle n’est exécutée sur ce prototype.'
            : 'Note: These terms are editable placeholder copy for prototype demonstration. No real payment or binding reservation is executed on this site.'}
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? '01. Nature des Expériences' : '01. Scope of Experiences'}
          </h2>
          <p>
            {language === 'fr'
              ? 'RojoVerde Experiences organise des expériences culturelles et touristiques autour du football à Casablanca. Les visites de stades et complexes dépendent toujours des règlements de sécurité et d’accès en vigueur le jour de la visite.'
              : 'RojoVerde Experiences curates football culture itineraries in Casablanca. Stadium and training center access remains subject to venue security and club operations on the day of visit.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? '02. Respect & Neutralité' : '02. Respectful Conduct'}
          </h2>
          <p>
            {language === 'fr'
              ? 'Les visiteurs s’engagent à respecter les supporters, les quartiers visités et les consignes de sécurité dans les stades et cafés partenaires.'
              : 'Guests agree to uphold respectful behavior toward local residents, rival supporters, club heritage spaces, and RojoVerde hosts at all times.'}
          </p>
        </section>
      </div>
    </div>
  );
}
