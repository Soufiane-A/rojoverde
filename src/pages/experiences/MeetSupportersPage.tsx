import { useState } from 'react';
import { Calendar, MapPin, Minus, Plus, Users } from 'lucide-react';
import { ExperienceDetailShell } from '../../components/ExperienceDetailShell';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useApp } from '../../context/AppContext';
import { SUPPORTER_SESSIONS } from '../../data/experiences';
import { IMAGES } from '../../data/images';
import { formatMad } from '../../utils/currency';

export function MeetSupportersPage() {
  const { language, t, loc, startBookingFromExperience } = useApp();
  const availableSessions = SUPPORTER_SESSIONS.filter((s) => s.status === 'confirmed');
  const [selectedSessionId, setSelectedSessionId] = useState<string>(availableSessions[0].id);
  const [participants, setParticipants] = useState<number>(2);
  const [includeExtended, setIncludeExtended] = useState<boolean>(false);
  const [extendedClub, setExtendedClub] = useState<'raja' | 'wydad'>('raja');

  const activeSession =
    SUPPORTER_SESSIONS.find((s) => s.id === selectedSessionId) || availableSessions[0];
  const maxAllowed = Math.max(1, activeSession.spotsRemaining);
  const effectiveParticipants = Math.min(participants, maxAllowed);

  const addOnPerPerson = includeExtended ? activeSession.extendedAddOnPrice : 0;
  const baseTotal = activeSession.pricePerPerson * effectiveParticipants;
  const addOnTotal = addOnPerPerson * effectiveParticipants;
  const totalPrice = baseTotal + addOnTotal;

  const chosenExtendedHost =
    activeSession.hosts.find((h) => h.club === extendedClub) || activeSession.hosts[0];

  const handleBook = () => {
    if (activeSession.status !== 'confirmed' || activeSession.spotsRemaining <= 0) return;
    startBookingFromExperience({
      category: 'meet-the-supporters',
      title: activeSession.title,
      subtitle: {
        en: includeExtended
          ? `Dual-Host Session + Extended Walk with ${chosenExtendedHost.name} (${chosenExtendedHost.club === 'raja' ? 'Raja' : 'Wydad'})`
          : 'Dual-Host Group Session (Raja + Wydad Supporters)',
        fr: includeExtended
          ? `Session Duo + Prolongation avec ${chosenExtendedHost.name} (${chosenExtendedHost.club === 'raja' ? 'Raja' : 'Wydad'})`
          : 'Session Groupe Duo (Supporters Raja + Wydad)',
      },
      date: activeSession.date,
      time: activeSession.time,
      participants: effectiveParticipants,
      unitPrice: activeSession.pricePerPerson,
      discountAmount: 0,
      addOnAmount: addOnTotal,
      totalPrice,
      status: 'confirmed',
      meetingPoint: activeSession.meetingPoint,
      detailsSummary: {
        en: `${loc(activeSession.meetingPoint)} · Hosted by ${activeSession.hosts[0].name} & ${activeSession.hosts[1].name}`,
        fr: `${loc(activeSession.meetingPoint)} · Animé par ${activeSession.hosts[0].name} & ${activeSession.hosts[1].name}`,
      },
      transportIncluded: false,
    });
  };

  const stickyPanel = (
    <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-5">
      <div className="pb-4 border-b border-[#242421]/12 space-y-1">
        <StatusIndicator status={activeSession.status} />
        <h3 className="font-display text-2xl uppercase text-[#242421] pt-1">
          {loc(activeSession.title)}
        </h3>
        <p className="text-xs text-[#242421]/70">
          {activeSession.date} · {activeSession.time} · {loc(activeSession.meetingPoint)}
        </p>
      </div>

      {/* Optional Extended Experience Toggle */}
      <div className="p-4 bg-[#F4F0E7]/70 border border-[#242421]/15 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#242421]">
              {language === 'fr'
                ? 'Option Prolongée · 1 Supporter'
                : 'Optional Extended Walk · 1 Supporter'}
            </p>
            <p className="text-xs text-[#242421]/75 mt-1 leading-relaxed">
              {language === 'fr'
                ? 'Prolongez de 90 min avec l’un des deux hôtes dans son quartier.'
                : 'Add 90 extra minutes with just one supporter in their home district.'}
            </p>
          </div>
          <span className="text-xs font-bold tabular-nums shrink-0 text-[#242421]">
            +{formatMad(activeSession.extendedAddOnPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIncludeExtended((v) => !v)}
          className={`w-full py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
            includeExtended
              ? 'bg-[#242421] text-[#FFFFFF] border-[#242421]'
              : 'bg-[#FFFFFF] text-[#242421] border-[#242421]/25 hover:border-[#242421]'
          }`}
        >
          {includeExtended
            ? language === 'fr'
              ? 'Option Prolongée Activée'
              : 'Extended Experience Added'
            : language === 'fr'
              ? 'Ajouter l’Option Prolongée'
              : 'Add Extended Experience'}
        </button>

        {includeExtended && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            {activeSession.hosts.map((host) => {
              const chosen = extendedClub === host.club;
              return (
                <button
                  key={host.name}
                  type="button"
                  onClick={() => setExtendedClub(host.club)}
                  className={`p-2.5 border text-left text-xs transition-colors cursor-pointer ${
                    chosen
                      ? host.club === 'raja'
                        ? 'border-[#087A42] bg-[#087A42]/10 text-[#242421] font-semibold'
                        : 'border-[#D62832] bg-[#D62832]/10 text-[#242421] font-semibold'
                      : 'border-[#242421]/20 bg-[#FFFFFF] text-[#242421]/75'
                  }`}
                >
                  <span className="block">{host.name}</span>
                  <span className="text-[11px] opacity-75">
                    {host.club === 'raja' ? 'Raja' : 'Wydad'} · {host.neighborhood}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Participants */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
            {t.common.participants}
          </span>
          <span className="text-[11px] text-[#242421]/60 tabular-nums">
            {activeSession.spotsRemaining} {t.common.spotsLeft}
          </span>
        </div>
        <div className="inline-flex items-center border border-[#242421]/25">
          <button
            type="button"
            aria-label="Decrease participants"
            onClick={() => setParticipants((p) => Math.max(1, p - 1))}
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center text-sm font-semibold tabular-nums">
            {effectiveParticipants}
          </span>
          <button
            type="button"
            aria-label="Increase participants"
            onClick={() => setParticipants((p) => Math.min(maxAllowed, p + 1))}
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Pricing Summary */}
      <div className="pt-4 border-t border-[#242421]/12 space-y-2 text-sm">
        <div className="flex items-center justify-between text-[#242421]/75">
          <span>
            {formatMad(activeSession.pricePerPerson)} × {effectiveParticipants}
          </span>
          <span className="tabular-nums">{formatMad(baseTotal)}</span>
        </div>
        {addOnTotal > 0 && (
          <div className="flex items-center justify-between text-[#242421]/75">
            <span>
              {t.common.addOns} (+{formatMad(addOnPerPerson)} × {effectiveParticipants})
            </span>
            <span className="tabular-nums">{formatMad(addOnTotal)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-base font-bold text-[#242421] pt-1">
          <span>{t.common.total}</span>
          <span className="tabular-nums text-xl">{formatMad(totalPrice)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleBook}
        className="w-full py-3.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors cursor-pointer"
      >
        {t.common.continueToBooking}
      </button>
    </div>
  );

  return (
    <ExperienceDetailShell
      slug="meet-the-supporters"
      kicker={
        language === 'fr'
          ? 'CATÉGORIE 03 · CULTURE DE TRIBUNE'
          : 'CATEGORY 03 · SUPPORTER DIALOGUE'
      }
      title={language === 'fr' ? 'RENCONTRER LES SUPPORTERS' : 'MEET THE SUPPORTERS'}
      description={
        language === 'fr'
          ? 'Une rencontre en petit groupe co-animée par un supporter vérifié du Raja et un supporter vérifié du Wydad, réunis ensemble autour d’un thé dans les cafés emblématiques de Casablanca.'
          : 'A scheduled small-group conversation hosted jointly by two verified local supporters—one Raja, one Wydad—meeting travelers together in authentic Casablanca cafés and football landmarks.'
      }
      heroImage={IMAGES.cafeTeaSupporters}
      heroAlt={
        language === 'fr'
          ? 'Deux supporters locaux du Raja et du Wydad autour d’un thé à Casablanca'
          : 'Raja and Wydad supporters sharing mint tea at a Casablanca café'
      }
      durationText={includeExtended ? '3h 30m (Extended)' : '2h 00m'}
      meetingText={loc(activeSession.meetingPoint)}
      priceHeadline={language === 'fr' ? '150 MAD / pers. (+100 MAD prolongée)' : '150 MAD / person (+100 MAD extended)'}
      included={
        language === 'fr'
          ? [
              'Session de 2h avec un hôte Raja ET un hôte Wydad réunis ensemble',
              'Thé à la menthe ou café marocain traditionnel offert',
              'Traduction culturelle des chants, tifos et rivalité fraternelle',
            ]
          : [
              '2-hour group session hosted jointly by one Raja and one Wydad supporter',
              'Traditional Moroccan mint tea or coffee at the session café',
              'Stories behind chants, tifos, and neighborhood football etiquette',
            ]
      }
      excluded={
        language === 'fr'
          ? [
              'Transport jusqu’au café de rendez-vous',
              'Billets de match',
              'Repas complets hors boissons d’accueil',
            ]
          : [
              'Transport to and from the café meeting point',
              'Stadium match tickets',
              'Full meals beyond welcome drinks',
            ]
      }
      practicalNotes={
        language === 'fr'
          ? [
              'Capacité limitée à 8 voyageurs maximum par session pour préserver la qualité des échanges.',
              'Les lieux varient selon les dates : cafés historiques de Maârif, Habous ou de la Corniche.',
              'L’option prolongée (+100 MAD) s’effectue avec un seul des deux supporters après la session commune.',
            ]
          : [
              'Sessions are capped at 8 guests so everyone participates comfortably.',
              'Meeting venues vary by date across historic cafés in Maârif, Habous, and the Corniche.',
              'Optional extended walk (+100 MAD) pairs you with one selected supporter after the main gathering.',
            ]
      }
      cancellationText={
        language === 'fr'
          ? 'Annulation gratuite jusqu’à 24 heures avant le début de la session (politique indicative).'
          : 'Free cancellation up to 24 hours before session start time (placeholder policy).'
      }
      stickyPanel={stickyPanel}
    >
      {/* Scheduled Sessions List */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'SESSIONS PROGRAMMÉES' : 'SCHEDULED SESSIONS'}
          </h2>
          <p className="text-sm text-[#242421]/70">
            {language === 'fr'
              ? 'Chaque session réunit obligatoirement un hôte Vert et un hôte Rouge.'
              : 'Every session features one Raja host and one Wydad host meeting you together.'}
          </p>
        </div>

        <div className="space-y-5">
          {SUPPORTER_SESSIONS.map((session) => {
            const full = session.status !== 'confirmed' || session.spotsRemaining === 0;
            const selected = session.id === selectedSessionId;
            return (
              <div
                key={session.id}
                className={`bg-[#FFFFFF] border p-6 space-y-5 ${
                  full
                    ? 'border-[#242421]/10 opacity-70'
                    : selected
                      ? 'border-[#242421]'
                      : 'border-[#242421]/15'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <StatusIndicator status={session.status} />
                    <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#242421]">
                      {loc(session.title)}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#242421]/70">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {session.date} · {session.time}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {loc(session.meetingPoint)}
                      </span>
                    </div>
                  </div>

                  <div className="text-right space-y-2">
                    <p className="text-xl font-bold text-[#242421] tabular-nums">
                      {formatMad(session.pricePerPerson)}{' '}
                      <span className="text-xs font-normal text-[#242421]/60">
                        / {language === 'fr' ? 'pers.' : 'guest'}
                      </span>
                    </p>
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setParticipants((p) => Math.min(p, session.spotsRemaining));
                      }}
                      className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                        full
                          ? 'border-[#242421]/15 bg-[#F4F0E7] text-[#242421]/45 cursor-not-allowed'
                          : selected
                            ? 'bg-[#242421] text-[#FFFFFF] border-[#242421] cursor-pointer'
                            : 'bg-[#F4F0E7] text-[#242421] border-[#242421]/25 hover:border-[#242421] cursor-pointer'
                      }`}
                    >
                      {full
                        ? t.common.fullSession
                        : selected
                          ? language === 'fr'
                            ? 'Session Choisie'
                            : 'Selected Session'
                          : language === 'fr'
                            ? 'Choisir'
                            : 'Select Session'}
                    </button>
                  </div>
                </div>

                {/* Host Profiles Side-by-Side (Equal Green & Red) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#242421]/10">
                  {session.hosts.map((host) => (
                    <div
                      key={host.name}
                      className={`p-4 border ${
                        host.club === 'raja'
                          ? 'border-[#087A42]/30 bg-[#087A42]/[0.03]'
                          : 'border-[#D62832]/30 bg-[#D62832]/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                        <span
                          className={
                            host.club === 'raja' ? 'text-[#087A42]' : 'text-[#D62832]'
                          }
                        >
                          {host.club === 'raja' ? 'Raja Host' : 'Wydad Host'}
                        </span>
                        <span className="text-[#242421]/55 font-mono tabular-nums">
                          {language === 'fr' ? 'Depuis' : 'Since'} {host.sinceYear}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-sm text-[#242421]">
                        {host.name} · {host.neighborhood}
                      </p>
                      <p className="mt-1.5 text-xs text-[#242421]/75 leading-relaxed">
                        {loc(host.bio)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-[#242421]/70 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    {language === 'fr' ? 'Capacité max :' : 'Group capacity:'} {session.capacity}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {full
                      ? t.common.fullSession
                      : `${session.spotsRemaining} / ${session.capacity} ${t.common.spotsLeft}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ExperienceDetailShell>
  );
}
