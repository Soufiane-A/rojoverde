import { useState } from 'react';
import { Bus, Calendar, Clock, MapPin, Minus, Plus } from 'lucide-react';
import { ExperienceDetailShell } from '../../components/ExperienceDetailShell';
import { useApp } from '../../context/AppContext';
import { CITY_TOURS } from '../../data/experiences';
import { IMAGES } from '../../data/images';
import { formatMad } from '../../utils/currency';

export function CityToursPage() {
  const { language, t, loc, startBookingFromExperience } = useApp();
  const [selectedTourId, setSelectedTourId] = useState<string>(CITY_TOURS[0].id);
  const activeTour = CITY_TOURS.find((c) => c.id === selectedTourId) || CITY_TOURS[0];

  const confirmedDates = activeTour.dates.filter((d) => d.status === 'confirmed');
  const [selectedDateId, setSelectedDateId] = useState<string>(confirmedDates[0].id);
  const [participants, setParticipants] = useState<number>(2);

  const handleSelectTour = (tourId: string) => {
    setSelectedTourId(tourId);
    const nextTour = CITY_TOURS.find((c) => c.id === tourId) || CITY_TOURS[0];
    const firstConfirmed = nextTour.dates.find((d) => d.status === 'confirmed');
    if (firstConfirmed) setSelectedDateId(firstConfirmed.id);
  };

  const activeSlot =
    activeTour.dates.find((d) => d.id === selectedDateId && d.status === 'confirmed') ||
    confirmedDates[0];

  const maxAllowed = Math.max(1, activeSlot.spotsLeft || 8);
  const effectiveParticipants = Math.min(participants, maxAllowed);
  const totalPrice = activeTour.pricePerPerson * effectiveParticipants;

  const handleBook = () => {
    startBookingFromExperience({
      category: 'city-tours',
      title: activeTour.title,
      subtitle: {
        en: `Fixed Guided Itinerary (${activeTour.duration.en}) · Transport Included`,
        fr: `Itinéraire Fixe Guidé (${activeTour.duration.fr}) · Transport Inclus`,
      },
      date: activeSlot.date,
      time: activeSlot.time,
      participants: effectiveParticipants,
      unitPrice: activeTour.pricePerPerson,
      discountAmount: 0,
      addOnAmount: 0,
      totalPrice,
      status: 'confirmed',
      meetingPoint: activeTour.meetingPoint,
      detailsSummary: {
        en: `${loc(activeTour.title)} · Departure ${activeTour.departureTime} · ${loc(activeTour.meetingPoint)}`,
        fr: `${loc(activeTour.title)} · Départ ${activeTour.departureTime} · ${loc(activeTour.meetingPoint)}`,
      },
      transportIncluded: true,
    });
  };

  const stickyPanel = (
    <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-5">
      <div className="pb-4 border-b border-[#242421]/12 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#087A42]">
          {t.common.transportIncluded}
        </p>
        <h3 className="font-display text-2xl uppercase text-[#242421]">
          {loc(activeTour.title)}
        </h3>
        <p className="text-xs text-[#242421]/70">
          {loc(activeTour.duration)} · {language === 'fr' ? 'Départ' : 'Departure'}{' '}
          {activeTour.departureTime}
        </p>
      </div>

      {/* Dates */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
          {t.common.selectDate}
        </label>
        <div className="space-y-2">
          {activeTour.dates.map((slot) => {
            const disabled = slot.status !== 'confirmed';
            const active = slot.id === activeSlot.id;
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

      {/* Totals */}
      <div className="pt-4 border-t border-[#242421]/12 space-y-2 text-sm">
        <div className="flex items-center justify-between text-[#242421]/75">
          <span>
            {formatMad(activeTour.pricePerPerson)} × {effectiveParticipants}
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
        className="w-full py-3.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors cursor-pointer"
      >
        {t.common.continueToBooking}
      </button>
    </div>
  );

  return (
    <ExperienceDetailShell
      slug="city-tours"
      kicker={
        language === 'fr'
          ? 'CATÉGORIE 04 · CIRCUITS CULTURELS FIXES'
          : 'CATEGORY 04 · GUIDED URBAN ITINERARIES'
      }
      title={language === 'fr' ? 'CIRCUITS FOOTBALL EN VILLE' : 'GUIDED FOOTBALL CITY TOURS'}
      description={
        language === 'fr'
          ? 'Trois itinéraires fixes conçus par RojoVerde pour comprendre Casablanca par son histoire footballistique, son architecture et ses quartiers. Transport privé inclus entre toutes les étapes.'
          : 'Three fixed editorial itineraries curated by RojoVerde connecting Casablanca’s football roots, Art Deco boulevards, and neighborhood life. Private transport is included throughout.'
      }
      heroImage={IMAGES.neighborhoodPitch}
      heroAlt={
        language === 'fr'
          ? 'Rue casablancaise et terrain de football de quartier au coucher du soleil'
          : 'Casablanca street football neighborhood pitch at sunset'
      }
      durationText={loc(activeTour.duration)}
      meetingText={loc(activeTour.meetingPoint)}
      priceHeadline={`${formatMad(activeTour.pricePerPerson)} / ${language === 'fr' ? 'pers.' : 'person'}`}
      included={
        language === 'fr'
          ? [
              'Guide culturel bilingue RojoVerde pendant toute la durée du circuit',
              'Transport privé climatisé entre toutes les étapes de l’itinéraire',
              'Pause café ou thé en cours de parcours',
            ]
          : [
              'Bilingual RojoVerde cultural guide for the entire itinerary',
              'Private air-conditioned vehicle transport between all tour stops',
              'Mid-tour café or mint tea break',
            ]
      }
      excluded={
        language === 'fr'
          ? [
              'Prise en charge et dépose à l’hôtel (départ depuis le point central indiqué)',
              'Entrée intérieure dans les stades ou musées fermés',
              'Pourboires et dépenses personnelles',
            ]
          : [
              'Hotel pickup/drop-off (tours depart from the stated central landmark)',
              'Interior stadium entry or closed club facilities',
              'Gratuities and personal purchases',
            ]
      }
      practicalNotes={
        language === 'fr'
          ? [
              'Les parcours sont fixes et ne sont pas personnalisables à la carte afin de garantir le respect des horaires.',
              'Merci de porter des chaussures confortables pour les segments à pied dans Derb Sultan ou l’Ancienne Médina.',
              'Chaque groupe est limité à 10 participants maximum.',
            ]
          : [
              'Itineraries are fixed RojoVerde routes (not custom routes) to ensure reliable timing across Casablanca traffic.',
              'Wear comfortable walking shoes for pedestrian segments in Derb Sultan and the Old Medina.',
              'Each departure is capped at 10 guests.',
            ]
      }
      cancellationText={
        language === 'fr'
          ? 'Annulation gratuite jusqu’à 48 heures avant le départ du circuit (politique indicative).'
          : 'Free cancellation up to 48 hours prior to tour departure (placeholder policy).'
      }
      stickyPanel={stickyPanel}
    >
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-3xl uppercase text-[#242421]">
            {language === 'fr' ? 'TROIS ITINÉRAIRES FIXES' : 'THREE FIXED ITINERARIES'}
          </h2>
          <p className="text-sm text-[#242421]/70">
            {language === 'fr'
              ? 'Sélectionnez le parcours qui correspond le mieux à vos centres d’intérêt.'
              : 'Choose one of our curated fixed routes below to inspect its stops and available dates.'}
          </p>
        </div>

        <div className="space-y-5">
          {CITY_TOURS.map((tour, idx) => {
            const selected = tour.id === activeTour.id;
            return (
              <div
                key={tour.id}
                className={`bg-[#FFFFFF] border p-6 space-y-5 transition-colors ${
                  selected ? 'border-[#242421]' : 'border-[#242421]/15'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#087A42]">
                      <span className="font-mono">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Bus className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.common.transportIncluded}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl uppercase text-[#242421]">
                      {loc(tour.title)}
                    </h3>
                    <p className="text-sm text-[#242421]/70">{loc(tour.subtitle)}</p>
                  </div>

                  <div className="text-right space-y-2">
                    <p className="text-xl font-bold text-[#242421] tabular-nums">
                      {formatMad(tour.pricePerPerson)}{' '}
                      <span className="text-xs font-normal text-[#242421]/60">
                        / {language === 'fr' ? 'pers.' : 'guest'}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectTour(tour.id)}
                      className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#242421] text-[#FFFFFF] border-[#242421]'
                          : 'bg-[#F4F0E7] text-[#242421] border-[#242421]/25 hover:border-[#242421]'
                      }`}
                    >
                      {selected
                        ? language === 'fr'
                          ? 'Itinéraire Sélectionné'
                          : 'Selected Itinerary'
                        : language === 'fr'
                          ? 'Choisir cet Itinéraire'
                          : 'Select Itinerary'}
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#242421]/80 leading-relaxed">
                  {loc(tour.description)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#242421]/10 text-xs">
                  <div>
                    <span className="text-[#242421]/55 uppercase font-semibold block">
                      {t.common.duration}
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#242421]">
                      <Clock className="w-3.5 h-3.5" /> {loc(tour.duration)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#242421]/55 uppercase font-semibold block">
                      {language === 'fr' ? 'Départ' : 'Departure'}
                    </span>
                    <span className="mt-0.5 font-mono font-semibold text-[#242421]">
                      {tour.departureTime}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#242421]/55 uppercase font-semibold block">
                      {t.common.meetingPoint}
                    </span>
                    <span className="mt-0.5 inline-flex items-start gap-1 font-medium text-[#242421]">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {loc(tour.meetingPoint)}
                    </span>
                  </div>
                </div>

                {/* Fixed Stops */}
                <div className="bg-[#F4F0E7]/65 p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70">
                    {language === 'fr' ? 'Étapes de l’Itinéraire' : 'Itinerary Stops'}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#242421]/85">
                    {tour.stops[language].map((stop, sIdx) => (
                      <li key={sIdx}>{stop}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ExperienceDetailShell>
  );
}
