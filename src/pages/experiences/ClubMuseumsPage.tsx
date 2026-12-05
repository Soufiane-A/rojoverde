import { useState } from 'react';
import { AlertTriangle, Calendar, Clock, Lock, Minus, Plus } from 'lucide-react';
import { ExperienceDetailShell } from '../../components/ExperienceDetailShell';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useApp } from '../../context/AppContext';
import { MUSEUM_LISTINGS } from '../../data/experiences';
import { IMAGES } from '../../data/images';
import { formatMad } from '../../utils/currency';

export function ClubMuseumsPage() {
  const { language, t, loc, startBookingFromExperience } = useApp();
  const raja = MUSEUM_LISTINGS[0];
  const wydad = MUSEUM_LISTINGS[1];

  const [selectedMuseumId, setSelectedMuseumId] = useState<'raja-museum' | 'wydad-museum'>('wydad-museum');
  const [format, setFormat] = useState<'guided' | 'self-guided'>('guided');
  const confirmedDates = wydad.dates.filter((d) => d.status === 'confirmed');
  const [selectedDateId, setSelectedDateId] = useState<string>(confirmedDates[0].id);
  const [participants, setParticipants] = useState<number>(2);

  const selectedMuseum = selectedMuseumId === 'raja-museum' ? raja : wydad;
  const isRajaUnavailable = selectedMuseum.status === 'unavailable';
  const activeSlot = wydad.dates.find((d) => d.id === selectedDateId) || confirmedDates[0];

  const unitPrice =
    format === 'guided' ? selectedMuseum.priceGuided : selectedMuseum.priceSelfGuided;
  const totalPrice = unitPrice * participants;

  const handleBook = () => {
    if (isRajaUnavailable || activeSlot.status !== 'confirmed') return;
    startBookingFromExperience({
      category: 'club-museums',
      title: selectedMuseum.name,
      subtitle: {
        en: format === 'guided' ? 'Guided Museum Format (75m)' : 'Self-Guided Museum Format (45m)',
        fr: format === 'guided' ? 'Visite Guidée (75 min)' : 'Visite Libre (45 min)',
      },
      date: activeSlot.date,
      time: activeSlot.time,
      participants,
      unitPrice,
      discountAmount: 0,
      addOnAmount: 0,
      totalPrice,
      status: 'confirmed',
      meetingPoint: selectedMuseum.location,
      detailsSummary: {
        en: `${loc(selectedMuseum.name)} · ${format === 'guided' ? 'Guided' : 'Self-guided'}`,
        fr: `${loc(selectedMuseum.name)} · ${format === 'guided' ? 'Visite guidée' : 'Visite libre'}`,
      },
      transportIncluded: false,
    });
  };

  const stickyPanel = (
    <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#242421]/12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#242421]/60">
            {language === 'fr' ? 'Configuration Musée' : 'Museum Reservation'}
          </p>
          <h3 className="font-display text-2xl uppercase text-[#242421] mt-1">
            {loc(selectedMuseum.name)}
          </h3>
        </div>
        <StatusIndicator status={selectedMuseum.status} />
      </div>

      {isRajaUnavailable ? (
        <div className="p-4 bg-[#D62832]/8 border border-[#D62832]/30 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D62832]">
            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.common.bookingUnavailable}</span>
          </div>
          <p className="text-sm text-[#242421]/80 leading-relaxed">
            {loc(raja.statusNote)}
          </p>
          <button
            type="button"
            onClick={() => setSelectedMuseumId('wydad-museum')}
            className="text-xs font-semibold uppercase tracking-wider text-[#087A42] hover:underline cursor-pointer"
          >
            {language === 'fr'
              ? 'Voir le Musée du Wydad (Disponible)'
              : 'Switch to Wydad Museum (Confirmed Available)'}
          </button>
        </div>
      ) : (
        <>
          {/* Format */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
              {language === 'fr' ? 'Format de Visite' : 'Visit Format'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat('guided')}
                className={`p-3 border text-left transition-colors cursor-pointer ${
                  format === 'guided'
                    ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                    : 'border-[#242421]/20 bg-[#F4F0E7]/40 text-[#242421] hover:border-[#242421]'
                }`}
              >
                <span className="block text-xs font-semibold uppercase">
                  {language === 'fr' ? 'Guidée' : 'Guided'}
                </span>
                <span className="block text-sm font-bold tabular-nums mt-0.5">
                  {formatMad(selectedMuseum.priceGuided)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFormat('self-guided')}
                className={`p-3 border text-left transition-colors cursor-pointer ${
                  format === 'self-guided'
                    ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                    : 'border-[#242421]/20 bg-[#F4F0E7]/40 text-[#242421] hover:border-[#242421]'
                }`}
              >
                <span className="block text-xs font-semibold uppercase">
                  {language === 'fr' ? 'Visite Libre' : 'Self-Guided'}
                </span>
                <span className="block text-sm font-bold tabular-nums mt-0.5">
                  {formatMad(selectedMuseum.priceSelfGuided)}
                </span>
              </button>
            </div>
          </div>

          {/* Date & Time */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
              {t.common.selectDate} & {t.common.selectTime}
            </label>
            <div className="space-y-2">
              {wydad.dates.map((slot) => {
                const disabled = slot.status !== 'confirmed';
                const active = slot.id === selectedDateId;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedDateId(slot.id)}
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
                      {disabled
                        ? t.statusLabels.unavailable
                        : `${slot.spotsLeft} ${t.common.spotsLeft}`}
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
                onClick={() => setParticipants((p) => Math.min(8, p + 1))}
                className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="pt-4 border-t border-[#242421]/12 space-y-2">
            <div className="flex items-center justify-between text-sm text-[#242421]/75">
              <span>
                {formatMad(unitPrice)} × {participants}
              </span>
              <span className="tabular-nums font-medium">{formatMad(totalPrice)}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold text-[#242421]">
              <span>{t.common.total}</span>
              <span className="tabular-nums text-xl">{formatMad(totalPrice)}</span>
            </div>
            <p className="text-[11px] text-[#242421]/60">{t.common.currencyNote}</p>
          </div>

          <button
            type="button"
            onClick={handleBook}
            className="w-full py-3.5 bg-[#087A42] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#242421] transition-colors cursor-pointer"
          >
            {t.common.continueToBooking}
          </button>
        </>
      )}
    </div>
  );

  return (
    <ExperienceDetailShell
      slug="club-museums"
      kicker={language === 'fr' ? 'CATÉGORIE 01 · ARCHIVES DES CLUBS' : 'CATEGORY 01 · CLUB ARCHIVES'}
      title={language === 'fr' ? 'MUSÉES DES CLUBS' : 'CLUB MUSEUMS'}
      description={
        language === 'fr'
          ? 'Deux musées indépendants au cœur du patrimoine footballistique de Casablanca. Les réservations ne sont ouvertes que lorsque les disponibilités sont officiellement confirmées par le club.'
          : 'Two distinct club heritage spaces preserving Casablanca’s silverware, archival shirts, and derby memory. Bookings open strictly when club access is confirmed.'
      }
      heroImage={IMAGES.museumArchive}
      heroAlt={
        language === 'fr'
          ? 'Intérieur de musée du football à Casablanca avec maillots vert et rouge'
          : 'Casablanca football heritage museum with green and red vintage shirts'
      }
      durationText={language === 'fr' ? '45 – 75 minutes' : '45 – 75 minutes'}
      meetingText={language === 'fr' ? 'Oasis ou Maârif selon le club' : 'Oasis or Maârif by club'}
      priceHeadline={language === 'fr' ? '50 – 100 MAD / pers.' : '50 – 100 MAD / person'}
      included={
        language === 'fr'
          ? [
              'Billet d’entrée officiel au musée sélectionné',
              'Médiation bilingue français/anglais (format guidé)',
              'Carnet audio et notes historiques (format libre)',
            ]
          : [
              'Official museum admission ticket for selected slot',
              'Bilingual football historian guide (Guided format)',
              'Printed & audio heritage notes (Self-guided format)',
            ]
      }
      excluded={
        language === 'fr'
          ? [
              'Transport jusqu’au complexe du club',
              'Accès aux terrains d’entraînement ou vestiaires',
              'Achats en boutique officielle',
            ]
          : [
              'Transport to and from the club complex',
              'Access to first-team training pitches or locker rooms',
              'Official club store merchandise',
            ]
      }
      practicalNotes={
        language === 'fr'
          ? [
              'Le Musée du Raja est actuellement fermé pour renouvellement d’exposition : la réservation est volontairement désactivée.',
              'Le Musée du Wydad affiche uniquement ses créneaux officiellement confirmés.',
              'Merci d’arriver 15 minutes avant l’horaire avec une pièce d’identité.',
            ]
          : [
              'The Raja Museum is currently marked unavailable while exhibition rotation takes place; booking remains disabled.',
              'The Wydad Museum displays confirmed visiting slots only.',
              'Please arrive 15 minutes prior to your slot with valid photo ID.',
            ]
      }
      cancellationText={
        language === 'fr'
          ? 'Annulation sans frais jusqu’à 48 heures avant le créneau confirmé (politique indicative modifiable).'
          : 'Free cancellation up to 48 hours before your confirmed museum slot (editable placeholder policy).'
      }
      stickyPanel={stickyPanel}
    >
      {/* Two Separate Museum Listings */}
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'SÉLECTIONNER UN MUSÉE' : 'SELECT A CLUB MUSEUM'}
          </h2>
          <p className="text-sm text-[#242421]/70">{t.common.confirmedOnlyNote}</p>
        </div>

        <div className="space-y-6">
          {MUSEUM_LISTINGS.map((museum) => {
            const isSelected = selectedMuseumId === museum.id;
            const unavailable = museum.status === 'unavailable';
            const accentBorder =
              museum.clubAffiliation === 'raja' ? 'border-[#087A42]/35' : 'border-[#D62832]/35';

            return (
              <div
                key={museum.id}
                className={`bg-[#FFFFFF] border p-6 space-y-5 transition-colors ${
                  isSelected ? 'border-[#242421]' : accentBorder
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <StatusIndicator status={museum.status} />
                    <h3 className="font-display text-3xl uppercase text-[#242421]">
                      {loc(museum.name)}
                    </h3>
                    <p className="text-xs font-medium text-[#242421]/65">{loc(museum.location)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedMuseumId(museum.id)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#242421] text-[#FFFFFF] border-[#242421]'
                        : 'bg-[#F4F0E7] text-[#242421] border-[#242421]/25 hover:border-[#242421]'
                    }`}
                  >
                    {unavailable
                      ? language === 'fr'
                        ? 'Voir le Statut'
                        : 'Inspect Status'
                      : isSelected
                        ? language === 'fr'
                          ? 'Sélectionné'
                          : 'Selected'
                        : language === 'fr'
                          ? 'Choisir ce Musée'
                          : 'Select Museum'}
                  </button>
                </div>

                <p className="text-sm text-[#242421]/80 leading-relaxed">{loc(museum.summary)}</p>

                {unavailable && (
                  <div className="flex items-start gap-2.5 p-3.5 bg-[#D62832]/8 border border-[#D62832]/25 text-xs text-[#242421]/85">
                    <AlertTriangle className="w-4 h-4 text-[#D62832] shrink-0 mt-0.5" />
                    <span>{loc(museum.statusNote)}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#242421]/10 text-sm">
                  <div className="p-3 bg-[#F4F0E7]/60">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#242421]/60 block">
                      {language === 'fr' ? 'Format Guidé' : 'Guided Format'}
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-xs text-[#242421]/75 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {loc(museum.durationGuided)}
                      </span>
                      <span className="font-bold tabular-nums">{formatMad(museum.priceGuided)}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#F4F0E7]/60">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#242421]/60 block">
                      {language === 'fr' ? 'Format Libre' : 'Self-Guided Format'}
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-xs text-[#242421]/75 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {loc(museum.durationSelfGuided)}
                      </span>
                      <span className="font-bold tabular-nums">{formatMad(museum.priceSelfGuided)}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-[#242421]/75 pt-1">
                  {museum.highlights[language].map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </ExperienceDetailShell>
  );
}
