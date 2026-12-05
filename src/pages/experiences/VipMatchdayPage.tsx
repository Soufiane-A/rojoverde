import { useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Minus, Plus, ShieldCheck } from 'lucide-react';
import { ExperienceDetailShell } from '../../components/ExperienceDetailShell';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useApp } from '../../context/AppContext';
import { VIP_FIXTURES, VIP_TIMELINE } from '../../data/experiences';
import { IMAGES } from '../../data/images';
import { formatMad } from '../../utils/currency';

export function VipMatchdayPage() {
  const { language, t, loc, startBookingFromExperience } = useApp();
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(VIP_FIXTURES[0].id);
  const [packageTier, setPackageTier] = useState<'standard' | 'players'>('standard');
  const [participants, setParticipants] = useState<number>(2);

  const activeFixture =
    VIP_FIXTURES.find((f) => f.id === selectedFixtureId) || VIP_FIXTURES[0];

  // Enforce rule: Only allow/display VIP Matchday + Players when officially confirmed for that fixture
  const effectiveTier =
    packageTier === 'players' && activeFixture.playersPackageConfirmed
      ? 'players'
      : 'standard';

  const unitPrice =
    effectiveTier === 'players'
      ? activeFixture.playersPackagePrice
      : activeFixture.standardPrice;
  const maxAllowed = Math.max(1, activeFixture.spotsLeft);
  const effectiveParticipants = Math.min(participants, maxAllowed);
  const totalPrice = unitPrice * effectiveParticipants;

  const handleSelectFixture = (id: string) => {
    setSelectedFixtureId(id);
    const next = VIP_FIXTURES.find((f) => f.id === id);
    if (next && !next.playersPackageConfirmed) {
      setPackageTier('standard');
    }
  };

  const handleBook = () => {
    const clubName = activeFixture.club === 'raja' ? 'Raja CA' : 'Wydad AC';
    startBookingFromExperience({
      category: 'vip-matchday',
      title: {
        en: `VIP Matchday — ${clubName} vs ${activeFixture.opponent}`,
        fr: `Jour de Match VIP — ${clubName} vs ${activeFixture.opponent}`,
      },
      subtitle: {
        en:
          effectiveTier === 'players'
            ? 'VIP Matchday + Post-Match Players (Subject to Matchday Protocol)'
            : 'VIP Matchday Standard Package',
        fr:
          effectiveTier === 'players'
            ? 'Jour de Match VIP + Joueurs Après Match (Sous réserve du protocole)'
            : 'Formule Jour de Match VIP Standard',
      },
      date: activeFixture.date,
      time: '11:30',
      participants: effectiveParticipants,
      unitPrice,
      discountAmount: 0,
      addOnAmount: 0,
      totalPrice,
      status: 'confirmed',
      meetingPoint: {
        en: 'RojoVerde Hospitality Lounge, Quartier Gautier, Casablanca',
        fr: 'Salon Hospitalité RojoVerde, Quartier Gautier, Casablanca',
      },
      detailsSummary: {
        en: `${clubName} vs ${activeFixture.opponent} · ${activeFixture.kickoffWindow} · ${activeFixture.venue}`,
        fr: `${clubName} vs ${activeFixture.opponent} · ${activeFixture.kickoffWindow} · ${activeFixture.venue}`,
      },
      transportIncluded: true,
    });
  };

  const stickyPanel = (
    <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-5">
      <div className="pb-4 border-b border-[#242421]/12 space-y-1">
        <StatusIndicator status={activeFixture.status} />
        <h3 className="font-display text-2xl uppercase text-[#242421] pt-1">
          {activeFixture.club === 'raja' ? 'Raja CA' : 'Wydad AC'} vs {activeFixture.opponent}
        </h3>
        <p className="text-xs text-[#242421]/70 font-mono tabular-nums">
          {activeFixture.date} · {activeFixture.kickoffWindow}
        </p>
      </div>

      {/* Package Selector */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
          {language === 'fr' ? 'Formule VIP' : 'Select Package Option'}
        </label>

        <button
          type="button"
          onClick={() => setPackageTier('standard')}
          className={`w-full p-4 border text-left transition-colors cursor-pointer ${
            effectiveTier === 'standard'
              ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
              : 'border-[#242421]/20 bg-[#F4F0E7]/40 text-[#242421] hover:border-[#242421]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">VIP Matchday</span>
            <span className="text-base font-bold tabular-nums">{formatMad(activeFixture.standardPrice)}</span>
          </div>
          <p className="text-xs opacity-80 mt-1">
            {language === 'fr'
              ? 'Journée complète : accueil, visite, déjeuner, transport, billet officiel & débriefing.'
              : 'Full-day experience: briefing, heritage visit, lunch, transfer, official seat & debrief.'}
          </p>
        </button>

        {activeFixture.playersPackageConfirmed ? (
          <button
            type="button"
            onClick={() => setPackageTier('players')}
            className={`w-full p-4 border text-left transition-colors cursor-pointer ${
              effectiveTier === 'players'
                ? 'border-[#D62832] bg-[#D62832] text-[#FFFFFF]'
                : 'border-[#242421]/20 bg-[#F4F0E7]/40 text-[#242421] hover:border-[#242421]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">
                {language === 'fr' ? 'VIP Matchday + Joueurs' : 'VIP Matchday + Players'}
              </span>
              <span className="text-base font-bold tabular-nums">
                {formatMad(activeFixture.playersPackagePrice)}
              </span>
            </div>
            <p className="text-xs opacity-85 mt-1">
              {language === 'fr'
                ? 'Inclut la rencontre joueurs APRÈS le match (confirmée pour cette affiche, non garantie à 100%).'
                : 'Includes post-match player meeting AFTER the match (confirmed for this fixture; subject to availability).'}
            </p>
          </button>
        ) : (
          <div className="p-3.5 border border-[#242421]/12 bg-[#F4F0E7]/60 text-xs text-[#242421]/70">
            {loc(activeFixture.playersMeetingNote)}
          </div>
        )}
      </div>

      {/* Participants */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
            {t.common.participants}
          </span>
          <span className="text-[11px] text-[#242421]/60 tabular-nums">
            {activeFixture.spotsLeft} {t.common.spotsLeft}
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

      {/* Summary */}
      <div className="pt-4 border-t border-[#242421]/12 space-y-2 text-sm">
        <div className="flex items-center justify-between text-[#242421]/75">
          <span>
            {formatMad(unitPrice)} × {effectiveParticipants}
          </span>
          <span className="tabular-nums">{formatMad(totalPrice)}</span>
        </div>
        <div className="flex items-center justify-between text-base font-bold text-[#242421]">
          <span>{t.common.total}</span>
          <span className="tabular-nums text-xl">{formatMad(totalPrice)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleBook}
        className="w-full py-3.5 bg-[#D62832] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors cursor-pointer"
      >
        {t.common.continueToBooking}
      </button>
    </div>
  );

  return (
    <ExperienceDetailShell
      slug="vip-matchday"
      kicker={
        language === 'fr'
          ? 'CATÉGORIE 05 · IMMERSION JOUR DE MATCH'
          : 'CATEGORY 05 · FULL-DAY MATCH HOSPITALITY'
      }
      title={language === 'fr' ? 'JOUR DE MATCH VIP' : 'VIP MATCHDAY'}
      description={
        language === 'fr'
          ? 'Une expérience premium d’une journée complète autour d’une rencontre officielle confirmée du Raja ou du Wydad : culture, gastronomie locale, transport privé et tribune officielle.'
          : 'A full-day premium football immersion built around an officially confirmed Raja or Wydad fixture—combining heritage visits, curated dining, private transfers, and official matchday hospitality.'
      }
      heroImage={IMAGES.derbyChoreo}
      heroAlt={
        language === 'fr'
          ? 'Ambiance nocturne de derby au Stade Mohammed V à Casablanca'
          : 'Nighttime derby atmosphere at Stade Mohammed V in Casablanca'
      }
      durationText={language === 'fr' ? '9h – 10h (Journée complète)' : '9–10 hours (Full day)'}
      meetingText={language === 'fr' ? 'Salon RojoVerde, Quartier Gautier' : 'RojoVerde Lounge, Quartier Gautier'}
      priceHeadline={language === 'fr' ? '950 – 1,450 MAD / pers.' : '950 – 1,450 MAD / person'}
      included={
        language === 'fr'
          ? [
              'Accueil privé & briefing culturel d’avant-match',
              'Visite patrimoniale guidée dans les quartiers historiques',
              'Déjeuner casablancais en 3 services (boissons sans alcool incluses)',
              'Transport privé avec chauffeur jusqu’au stade et retour centre-ville',
              'Billet officiel de match & expérience hospitalité VIP',
              'Moment convivial d’après-match en terrasse',
            ]
          : [
              'Welcome reception & bilingual football culture briefing',
              'Guided pre-match heritage neighborhood visit',
              'Curated 3-course Casablanca lunch (soft drinks included)',
              'Private matchday chauffeur transfer to stadium & return',
              'Official match ticket & VIP hospitality lounge access',
              'Post-match café debrief with your host',
            ]
      }
      excluded={
        language === 'fr'
          ? [
              'Hébergement hôtelier et vols',
              'Garantie absolue sur la rencontre joueurs (dépendante des impératifs d’après-match)',
              'Achats personnels en boutique officielle',
            ]
          : [
              'Hotel accommodation and flights',
              'Absolute guarantee of player appearances (always subject to post-match availability)',
              'Personal merchandise purchases',
            ]
      }
      practicalNotes={
        language === 'fr'
          ? [
              'RojoVerde n’invente aucun calendrier : seules les affiches officiellement confirmées par la ligue ou la CAF sont affichées.',
              'Lorsque la formule « VIP Matchday + Joueurs » est proposée, la rencontre a toujours lieu APRÈS le match.',
              'Passeport ou pièce d’identité obligatoire pour l’accès aux zones officielles du stade.',
            ]
          : [
              'RojoVerde never invents match schedules or ticket allocations; fixtures appear strictly once confirmed.',
              'When VIP Matchday + Players is offered, the player meeting always occurs AFTER the match and depends on club protocol.',
              'Original passport or national ID is required for official stadium hospitality entry.',
            ]
      }
      cancellationText={
        language === 'fr'
          ? 'En raison de l’émission nominative des billets officiels, les annulations sans frais sont possibles jusqu’à 7 jours avant le match (politique indicative).'
          : 'Due to named official match ticket allocation, free cancellation applies up to 7 days prior to matchday (placeholder policy).'
      }
      stickyPanel={stickyPanel}
    >
      {/* Confirmed Fixtures Selector */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'MATCHS CONFIRMÉS' : 'CONFIRMED SAMPLE FIXTURES'}
          </h2>
          <p className="text-sm text-[#242421]/70">
            {language === 'fr'
              ? 'L’option « + Joueurs » n’apparaît que pour les rencontres officiellement confirmées avec le club.'
              : 'The VIP Matchday + Players tier is only displayed and selectable when officially confirmed for that fixture.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {VIP_FIXTURES.map((fixture) => {
            const isSelected = fixture.id === activeFixture.id;
            const isRaja = fixture.club === 'raja';
            return (
              <button
                key={fixture.id}
                type="button"
                onClick={() => handleSelectFixture(fixture.id)}
                className={`w-full text-left bg-[#FFFFFF] border p-6 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#242421]'
                    : 'border-[#242421]/15 hover:border-[#242421]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-bold uppercase tracking-wider ${
                          isRaja ? 'text-[#087A42]' : 'text-[#D62832]'
                        }`}
                      >
                        {isRaja ? 'Raja Club Athletic' : 'Wydad Athletic Club'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#242421]/65">{loc(fixture.competition)}</span>
                    </div>
                    <h3 className="font-display text-3xl uppercase text-[#242421]">
                      {isRaja ? 'Raja CA' : 'Wydad AC'} vs {fixture.opponent}
                    </h3>
                    <p className="text-xs font-mono tabular-nums text-[#242421]/75 inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {fixture.date} · {fixture.kickoffWindow} · {fixture.venue}
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <StatusIndicator status={fixture.status} />
                    <p className="text-lg font-bold tabular-nums text-[#242421] pt-1">
                      {language === 'fr' ? 'Dès' : 'From'} {formatMad(fixture.standardPrice)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#242421]/10 flex items-start gap-2 text-xs">
                  {fixture.playersPackageConfirmed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#087A42] shrink-0 mt-0.5" />
                      <span className="text-[#242421]/80">{loc(fixture.playersMeetingNote)}</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-[#242421]/55 shrink-0 mt-0.5" />
                      <span className="text-[#242421]/65">{loc(fixture.playersMeetingNote)}</span>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Day Matchday Timeline */}
      <div className="space-y-4 pt-6 border-t border-[#242421]/15">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#087A42]" aria-hidden="true" />
          <h3 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'PROGRAMME DE LA JOURNÉE' : 'FULL-DAY SCHEDULE'}
          </h3>
        </div>
        <div className="bg-[#FFFFFF] border border-[#242421]/12 divide-y divide-[#242421]/10">
          {VIP_TIMELINE[language].map((step, i) => (
            <div key={i} className="p-4 text-sm text-[#242421]/85 font-medium">
              {step}
            </div>
          ))}
        </div>
      </div>
    </ExperienceDetailShell>
  );
}
