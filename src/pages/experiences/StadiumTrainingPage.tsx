import { useState } from 'react';
import { AlertCircle, Calendar, CheckSquare, Clock, Minus, Plus, Square } from 'lucide-react';
import { ExperienceDetailShell } from '../../components/ExperienceDetailShell';
import { useApp } from '../../context/AppContext';
import { STADIUM_DATES, STADIUM_LOCATIONS } from '../../data/experiences';
import { IMAGES } from '../../data/images';
import { formatMad } from '../../utils/currency';

function getDiscountRate(count: number): number {
  if (count >= 4) return 0.2;
  if (count === 3) return 0.15;
  if (count === 2) return 0.1;
  return 0;
}

export function StadiumTrainingPage() {
  const { language, t, loc, startBookingFromExperience } = useApp();
  const [selectedIds, setSelectedIds] = useState<string[]>(['stade-mohammed-v']);
  const confirmedSlots = STADIUM_DATES.filter((s) => s.status === 'confirmed');
  const [selectedSlotId, setSelectedSlotId] = useState<string>(confirmedSlots[0].id);
  const [participants, setParticipants] = useState<number>(2);

  const toggleLocation = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const chosenLocations = STADIUM_LOCATIONS.filter((l) => selectedIds.includes(l.id));
  const basePerPerson = chosenLocations.reduce((sum, l) => sum + l.price, 0);
  const discountRate = getDiscountRate(chosenLocations.length);
  const discountPerPerson = Math.round(basePerPerson * discountRate);
  const netPerPerson = basePerPerson - discountPerPerson;
  const totalMinutes = chosenLocations.reduce((sum, l) => sum + l.durationMinutes, 0);

  const subtotal = basePerPerson * participants;
  const totalDiscount = discountPerPerson * participants;
  const totalPrice = netPerPerson * participants;

  const activeSlot = STADIUM_DATES.find((s) => s.id === selectedSlotId) || confirmedSlots[0];

  const handleBook = () => {
    const namesEn = chosenLocations.map((l) => l.name.en).join(', ');
    const namesFr = chosenLocations.map((l) => l.name.fr).join(', ');
    startBookingFromExperience({
      category: 'stadium-training-visits',
      title: {
        en: `Guided Stadium & Complex Visit (${chosenLocations.length} ${chosenLocations.length === 1 ? 'site' : 'sites'})`,
        fr: `Visite Guidée Stades & Centres (${chosenLocations.length} ${chosenLocations.length === 1 ? 'site' : 'sites'})`,
      },
      subtitle: {
        en: namesEn,
        fr: namesFr,
      },
      date: activeSlot.date,
      time: activeSlot.time,
      participants,
      unitPrice: basePerPerson,
      discountAmount: totalDiscount,
      addOnAmount: 0,
      totalPrice,
      status: 'confirmed',
      meetingPoint: chosenLocations[0].name,
      detailsSummary: {
        en: `${namesEn} · Guided Only · Transport NOT Included`,
        fr: `${namesFr} · Visite Guidée · Transport NON Inclus`,
      },
      transportIncluded: false,
    });
  };

  const stickyPanel = (
    <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-5">
      <div className="pb-4 border-b border-[#242421]/12 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#087A42]">
          {language === 'fr' ? 'Parcours Multi-Sites' : 'Custom Location Builder'}
        </p>
        <h3 className="font-display text-2xl uppercase text-[#242421]">
          {chosenLocations.length}{' '}
          {language === 'fr'
            ? chosenLocations.length > 1
              ? 'Sites Sélectionnés'
              : 'Site Sélectionné'
            : chosenLocations.length > 1
              ? 'Locations Selected'
              : 'Location Selected'}
        </h3>
        <p className="text-xs text-[#242421]/65">
          {language === 'fr' ? 'Durée estimée sur site :' : 'Estimated site time:'}{' '}
          <span className="font-semibold tabular-nums">{totalMinutes} min</span> ·{' '}
          {t.common.transportNotIncluded}
        </p>
      </div>

      {/* Progressive Discount Table */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        {[
          { count: 2, pct: '10%' },
          { count: 3, pct: '15%' },
          { count: 4, pct: '20%' },
        ].map((tier) => {
          const unlocked = chosenLocations.length >= tier.count;
          return (
            <div
              key={tier.count}
              className={`py-2 px-1 border ${
                unlocked
                  ? 'border-[#087A42] bg-[#087A42]/10 text-[#087A42] font-semibold'
                  : 'border-[#242421]/15 text-[#242421]/60'
              }`}
            >
              {tier.count} {language === 'fr' ? 'sites' : 'sites'}: -{tier.pct}
            </div>
          );
        })}
      </div>

      {/* Dates */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
          {t.common.selectDate} & {t.common.selectTime}
        </label>
        <div className="space-y-2">
          {STADIUM_DATES.map((slot) => {
            const disabled = slot.status !== 'confirmed';
            const active = slot.id === selectedSlotId;
            return (
              <button
                key={slot.id}
                type="button"
                disabled={disabled}
                onClick={() => setSelectedSlotId(slot.id)}
                className={`w-full px-3.5 py-2.5 border text-left flex items-center justify-between text-sm transition-colors ${
                  disabled
                    ? 'border-[#242421]/10 bg-[#F4F0E7]/40 text-[#242421]/40 cursor-not-allowed'
                    : active
                      ? 'border-[#087A42] bg-[#087A42]/10 text-[#242421] cursor-pointer'
                      : 'border-[#242421]/20 hover:border-[#242421] cursor-pointer'
                }`}
              >
                <span className="inline-flex items-center gap-2 font-mono tabular-nums">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {slot.date} · {slot.time}
                </span>
                <span className="text-xs font-medium">
                  {disabled ? t.statusLabels.unavailable : t.statusLabels.confirmed}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Participants */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70">
          {t.common.participants}
        </span>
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
            {participants}
          </span>
          <button
            type="button"
            aria-label="Increase participants"
            onClick={() => setParticipants((p) => Math.min(10, p + 1))}
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Breakdown */}
      <div className="pt-4 border-t border-[#242421]/12 space-y-2 text-sm">
        <div className="flex items-center justify-between text-[#242421]/75">
          <span>
            {t.common.subtotal} ({formatMad(basePerPerson)} × {participants})
          </span>
          <span className="tabular-nums">{formatMad(subtotal)}</span>
        </div>
        {totalDiscount > 0 && (
          <div className="flex items-center justify-between text-[#087A42] font-medium">
            <span>
              {t.common.discount} ({Math.round(discountRate * 100)}%)
            </span>
            <span className="tabular-nums">-{formatMad(totalDiscount)}</span>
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
      slug="stadium-training-visits"
      kicker={
        language === 'fr'
          ? 'CATÉGORIE 02 · STADES & CENTRES'
          : 'CATEGORY 02 · ARENAS & TRAINING GROUNDS'
      }
      title={language === 'fr' ? 'STADES & CENTRES D’ENTRAÎNEMENT' : 'STADIUM & TRAINING VISITS'}
      description={
        language === 'fr'
          ? 'Choisissez librement les enceintes que vous souhaitez visiter à Casablanca. Chaque visite est obligatoirement guidée. Combinez plusieurs sites pour bénéficier de tarifs dégressifs.'
          : 'Select the specific stadiums and training grounds you want to visit rather than a fixed club track. Every visit is guided, with progressive savings when combining venues.'
      }
      heroImage={IMAGES.stadiumPanorama}
      heroAlt={
        language === 'fr'
          ? 'Stade Mohammed V à Casablanca au crépuscule'
          : 'Stade Mohammed V in Casablanca at dusk'
      }
      durationText={`${totalMinutes} min (${chosenLocations.length} ${language === 'fr' ? 'site(s)' : 'site(s)'})`}
      meetingText={loc(chosenLocations[0].name)}
      priceHeadline={language === 'fr' ? '100 – 140 MAD / site (-20% dès 4)' : '100 – 140 MAD / site (up to -20%)'}
      included={
        language === 'fr'
          ? [
              'Accompagnement par un guide spécialisé RojoVerde sur chaque site choisi',
              'Droits d’entrée dans les zones publiques autorisées',
              'Remise progressive automatique dès 2 sites combinés',
            ]
          : [
              'Dedicated bilingual RojoVerde football guide at every chosen location',
              'Permitted visitor entry coordination',
              'Automatic multi-location discount (10%, 15%, or 20%)',
            ]
      }
      excluded={
        language === 'fr'
          ? [
              'Transport entre les différents stades et centres (NON inclus)',
              'Accès garanti aux vestiaires, pelouses ou séances d’équipe première',
              'Repas et boissons',
            ]
          : [
              'Transport between stadiums and complexes (NOT included)',
              'Guaranteed access to locker rooms, pitches, or closed training',
              'Food and refreshments',
            ]
      }
      practicalNotes={
        language === 'fr'
          ? [
              'Le transport n’est pas inclus : nous recommandons un taxi rouge officiel ou VTC entre les sites.',
              'Les zones restreintes (vestiaires, tunnel, pelouses pro) ne sont jamais garanties et dépendent de la sécurité des clubs.',
              'Pour plusieurs sites réservés ensemble, les créneaux sont enchaînés dans l’ordre géographique optimal.',
            ]
          : [
              'Transport is NOT included. Our guide meets you at the first site and coordinates timing between venues.',
              'Restricted access areas (dressing rooms, pitchside, first-team pitches) are never guaranteed and depend on club schedules.',
              'Combining 2+ locations schedules visits sequentially on the same day.',
            ]
      }
      cancellationText={
        language === 'fr'
          ? 'Annulation gratuite jusqu’à 48h avant la visite. Si un site ferme exceptionnellement pour raisons sportives, le site concerné est remboursé intégralement (politique indicative).'
          : 'Free cancellation up to 48 hours prior. If a venue closes unexpectedly due to club operations, that venue share is refunded in full (placeholder policy).'
      }
      stickyPanel={stickyPanel}
    >
      {/* Important Disclaimer Banner */}
      <div className="bg-[#FFFFFF] border border-[#D62832]/35 p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#D62832] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm text-[#242421]/85">
          <p className="font-semibold text-[#242421]">
            {language === 'fr'
              ? 'Accès guidé uniquement · Transport non inclus · Zones restreintes non garanties'
              : 'Guided Visits Only · Transport NOT Included · Restricted Access Never Guaranteed'}
          </p>
          <p className="text-xs text-[#242421]/75 leading-relaxed">
            {language === 'fr'
              ? 'L’entrée aux zones réservées aux joueurs ou aux terrains d’entraînement reste strictement soumise aux calendriers des clubs et aux contrôles de sécurité le jour J.'
              : 'Access to player-only tunnels, dressing rooms, and training pitches depends strictly on club operational schedules and matchday security.'}
          </p>
        </div>
      </div>

      {/* Location Selector Grid */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'CHOISISSEZ VOS SITES' : 'CHOOSE YOUR LOCATIONS'}
          </h2>
          <p className="text-sm text-[#242421]/70">
            {language === 'fr'
              ? 'Sélectionnez un ou plusieurs sites ci-dessous pour calculer votre tarif dégressif.'
              : 'Select one or several venues below to calculate your bundle discount dynamically.'}
          </p>
        </div>

        <div className="space-y-4">
          {STADIUM_LOCATIONS.map((locItem) => {
            const checked = selectedIds.includes(locItem.id);
            return (
              <button
                key={locItem.id}
                type="button"
                onClick={() => toggleLocation(locItem.id)}
                className={`w-full text-left bg-[#FFFFFF] border p-6 transition-colors cursor-pointer ${
                  checked
                    ? 'border-[#087A42] bg-[#087A42]/[0.03]'
                    : 'border-[#242421]/15 hover:border-[#242421]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-1 text-[#087A42]">
                      {checked ? (
                        <CheckSquare className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Square className="w-5 h-5 text-[#242421]/40" aria-hidden="true" />
                      )}
                    </span>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#242421]/60">
                        {loc(locItem.district)} · {loc(locItem.affiliationNote)}
                      </p>
                      <h3 className="font-display text-2xl uppercase text-[#242421]">
                        {loc(locItem.name)}
                      </h3>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-[#242421] tabular-nums">
                      {formatMad(locItem.price)}
                    </p>
                    <p className="text-xs text-[#242421]/60 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {locItem.durationMinutes} min
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-[#242421]/80 leading-relaxed pl-8">
                  {loc(locItem.description)}
                </p>

                <ul className="mt-3 space-y-1 text-xs text-[#242421]/70 pl-8">
                  {locItem.highlights[language].map((h, idx) => (
                    <li key={idx}>• {h}</li>
                  ))}
                </ul>

                <p className="mt-3 text-xs font-medium text-[#D62832] pl-8">
                  {loc(locItem.accessCaveat)}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </ExperienceDetailShell>
  );
}
