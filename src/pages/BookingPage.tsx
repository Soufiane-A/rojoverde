import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';
import {
  CITY_TOURS,
  EXPERIENCE_CATEGORIES,
  MUSEUM_LISTINGS,
  STADIUM_DATES,
  STADIUM_LOCATIONS,
  SUPPORTER_SESSIONS,
  VIP_FIXTURES,
} from '../data/experiences';
import { BookingDraft, BookingRecord, ExperienceSlug } from '../types';
import { formatMad } from '../utils/currency';

type FlowStep = 'select' | 'details' | 'payment' | 'confirmed';

export function BookingPage({ initialSlug }: { initialSlug?: ExperienceSlug }) {
  const {
    language,
    t,
    loc,
    bookingDraft,
    setBookingDraft,
    user,
    addBooking,
    navigate,
  } = useApp();

  const [step, setStep] = useState<FlowStep>(bookingDraft ? 'details' : 'select');
  const [selectedCategory, setSelectedCategory] = useState<ExperienceSlug>(
    initialSlug || bookingDraft?.category || 'club-museums'
  );

  // Visitor details state (pre-filled if signed in)
  const [fullName, setFullName] = useState(
    user.mode === 'signed-in' ? user.name : ''
  );
  const [email, setEmail] = useState(
    user.mode === 'signed-in' ? user.email : ''
  );
  const [phone, setPhone] = useState(
    user.mode === 'signed-in' ? user.phone : ''
  );
  const [country, setCountry] = useState('Morocco');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  // Demo checkout state
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'cmi'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvc, setCardCvc] = useState('842');
  const [cardHolder, setCardHolder] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  // Quick-builder states when starting directly from /book
  const [museumFormat, setMuseumFormat] = useState<'guided' | 'self-guided'>('guided');
  const [museumDateIdx, setMuseumDateIdx] = useState(0);
  const [stadiumIds, setStadiumIds] = useState<string[]>(['stade-mohammed-v']);
  const [stadiumDateIdx, setStadiumDateIdx] = useState(0);
  const [supporterSessId, setSupporterSessId] = useState(SUPPORTER_SESSIONS[0].id);
  const [supporterExtended, setSupporterExtended] = useState(false);
  const [cityTourId, setCityTourId] = useState(CITY_TOURS[0].id);
  const [cityTourDateIdx, setCityTourDateIdx] = useState(0);
  const [vipFixtureId, setVipFixtureId] = useState(VIP_FIXTURES[0].id);
  const [vipTier, setVipTier] = useState<'standard' | 'players'>('standard');
  const [quickParticipants, setQuickParticipants] = useState(2);

  const buildDraftFromQuickBuilder = (): BookingDraft => {
    if (selectedCategory === 'club-museums') {
      const wydad = MUSEUM_LISTINGS[1];
      const confirmedSlots = wydad.dates.filter((d) => d.status === 'confirmed');
      const slot = confirmedSlots[museumDateIdx] || confirmedSlots[0];
      const unit = museumFormat === 'guided' ? wydad.priceGuided : wydad.priceSelfGuided;
      return {
        category: 'club-museums',
        title: wydad.name,
        subtitle: {
          en: museumFormat === 'guided' ? 'Guided Format (75m)' : 'Self-Guided Format (45m)',
          fr: museumFormat === 'guided' ? 'Visite Guidée (75 min)' : 'Visite Libre (45 min)',
        },
        date: slot.date,
        time: slot.time,
        participants: quickParticipants,
        unitPrice: unit,
        discountAmount: 0,
        addOnAmount: 0,
        totalPrice: unit * quickParticipants,
        status: 'confirmed',
        meetingPoint: wydad.location,
        detailsSummary: {
          en: `${wydad.name.en} · ${museumFormat === 'guided' ? 'Guided' : 'Self-Guided'}`,
          fr: `${wydad.name.fr} · ${museumFormat === 'guided' ? 'Guidée' : 'Libre'}`,
        },
        transportIncluded: false,
      };
    }

    if (selectedCategory === 'stadium-training-visits') {
      const chosen = STADIUM_LOCATIONS.filter((l) => stadiumIds.includes(l.id));
      const confirmed = STADIUM_DATES.filter((d) => d.status === 'confirmed');
      const slot = confirmed[stadiumDateIdx] || confirmed[0];
      const base = chosen.reduce((s, l) => s + l.price, 0);
      const rate =
        chosen.length >= 4 ? 0.2 : chosen.length === 3 ? 0.15 : chosen.length === 2 ? 0.1 : 0;
      const discPerPerson = Math.round(base * rate);
      return {
        category: 'stadium-training-visits',
        title: {
          en: `Guided Stadium & Complex Visit (${chosen.length} sites)`,
          fr: `Visite Guidée Stades & Centres (${chosen.length} sites)`,
        },
        subtitle: {
          en: chosen.map((l) => l.name.en).join(', '),
          fr: chosen.map((l) => l.name.fr).join(', '),
        },
        date: slot.date,
        time: slot.time,
        participants: quickParticipants,
        unitPrice: base,
        discountAmount: discPerPerson * quickParticipants,
        addOnAmount: 0,
        totalPrice: (base - discPerPerson) * quickParticipants,
        status: 'confirmed',
        meetingPoint: chosen[0].name,
        detailsSummary: {
          en: `${chosen.map((l) => l.name.en).join(', ')} · Transport NOT Included`,
          fr: `${chosen.map((l) => l.name.fr).join(', ')} · Transport NON Inclus`,
        },
        transportIncluded: false,
      };
    }

    if (selectedCategory === 'meet-the-supporters') {
      const sess =
        SUPPORTER_SESSIONS.find((s) => s.id === supporterSessId && s.status === 'confirmed') ||
        SUPPORTER_SESSIONS[0];
      const count = Math.min(quickParticipants, sess.spotsRemaining);
      const addOn = supporterExtended ? sess.extendedAddOnPrice * count : 0;
      return {
        category: 'meet-the-supporters',
        title: sess.title,
        subtitle: {
          en: supporterExtended
            ? 'Dual-Host Session + Extended 1-Supporter Walk'
            : 'Dual-Host Group Session (Raja + Wydad)',
          fr: supporterExtended
            ? 'Session Duo + Option Prolongée 1 Supporter'
            : 'Session Groupe Duo (Raja + Wydad)',
        },
        date: sess.date,
        time: sess.time,
        participants: count,
        unitPrice: sess.pricePerPerson,
        discountAmount: 0,
        addOnAmount: addOn,
        totalPrice: sess.pricePerPerson * count + addOn,
        status: 'confirmed',
        meetingPoint: sess.meetingPoint,
        detailsSummary: {
          en: `${sess.meetingPoint.en} · ${sess.hosts[0].name} & ${sess.hosts[1].name}`,
          fr: `${sess.meetingPoint.fr} · ${sess.hosts[0].name} & ${sess.hosts[1].name}`,
        },
        transportIncluded: false,
      };
    }

    if (selectedCategory === 'city-tours') {
      const tour = CITY_TOURS.find((c) => c.id === cityTourId) || CITY_TOURS[0];
      const confirmed = tour.dates.filter((d) => d.status === 'confirmed');
      const slot = confirmed[cityTourDateIdx] || confirmed[0];
      return {
        category: 'city-tours',
        title: tour.title,
        subtitle: {
          en: `Fixed Route (${tour.duration.en}) · Transport Included`,
          fr: `Itinéraire Fixe (${tour.duration.fr}) · Transport Inclus`,
        },
        date: slot.date,
        time: slot.time,
        participants: quickParticipants,
        unitPrice: tour.pricePerPerson,
        discountAmount: 0,
        addOnAmount: 0,
        totalPrice: tour.pricePerPerson * quickParticipants,
        status: 'confirmed',
        meetingPoint: tour.meetingPoint,
        detailsSummary: {
          en: `${tour.title.en} · ${tour.meetingPoint.en}`,
          fr: `${tour.title.fr} · ${tour.meetingPoint.fr}`,
        },
        transportIncluded: true,
      };
    }

    // VIP Matchday
    const fixture = VIP_FIXTURES.find((f) => f.id === vipFixtureId) || VIP_FIXTURES[0];
    const allowPlayers = vipTier === 'players' && fixture.playersPackageConfirmed;
    const unit = allowPlayers ? fixture.playersPackagePrice : fixture.standardPrice;
    const clubName = fixture.club === 'raja' ? 'Raja CA' : 'Wydad AC';
    return {
      category: 'vip-matchday',
      title: {
        en: `VIP Matchday — ${clubName} vs ${fixture.opponent}`,
        fr: `Jour de Match VIP — ${clubName} vs ${fixture.opponent}`,
      },
      subtitle: {
        en: allowPlayers ? 'VIP Matchday + Players' : 'VIP Matchday Standard',
        fr: allowPlayers ? 'Jour de Match VIP + Joueurs' : 'Jour de Match VIP Standard',
      },
      date: fixture.date,
      time: '11:30',
      participants: Math.min(quickParticipants, fixture.spotsLeft),
      unitPrice: unit,
      discountAmount: 0,
      addOnAmount: 0,
      totalPrice: unit * Math.min(quickParticipants, fixture.spotsLeft),
      status: 'confirmed',
      meetingPoint: {
        en: 'RojoVerde Lounge, Quartier Gautier',
        fr: 'Salon RojoVerde, Quartier Gautier',
      },
      detailsSummary: {
        en: `${clubName} vs ${fixture.opponent} · ${fixture.venue}`,
        fr: `${clubName} vs ${fixture.opponent} · ${fixture.venue}`,
      },
      transportIncluded: true,
    };
  };

  const activeDraft = bookingDraft || buildDraftFromQuickBuilder();

  const handleConfirmQuickSelection = () => {
    const built = buildDraftFromQuickBuilder();
    setBookingDraft(built);
    setStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!fullName.trim() || !emailValid || phone.trim().length < 6) {
      setFormError(t.bookingFlow.validationError);
      return;
    }
    setFormError('');
    if (!bookingDraft) {
      setBookingDraft(activeDraft);
    }
    setCardHolder(fullName.trim());
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `RV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const methodText =
      paymentMethod === 'card'
        ? 'Visa •••• 4242 (Demo)'
        : paymentMethod === 'cmi'
          ? 'CMI Morocco Card (Demo)'
          : 'Apple Pay (Demo)';

    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      reference: ref,
      createdAt: new Date().toISOString().slice(0, 10),
      category: activeDraft.category,
      title: activeDraft.title,
      subtitle: activeDraft.subtitle,
      date: activeDraft.date,
      time: activeDraft.time,
      participants: activeDraft.participants,
      totalPaid: activeDraft.totalPrice,
      discountApplied: activeDraft.discountAmount,
      status: activeDraft.category === 'vip-matchday' ? 'pending' : 'confirmed',
      customerName: fullName.trim() || 'Guest Traveler',
      customerEmail: email.trim() || 'guest@example.com',
      meetingPoint: activeDraft.meetingPoint,
      paymentMethodLabel: methodText,
    };

    addBooking(record);
    setConfirmedRecord(record);
    setStep('confirmed');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Header & Progress Stepper */}
      <div className="pb-8 border-b border-[#242421]/15 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
            {language === 'fr' ? 'RÉSERVATION ROJOVERDE' : 'ROJOVERDE BOOKING FLOW'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl uppercase text-[#242421]">
            {t.bookingFlow.pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#242421]/75">
            {t.bookingFlow.pageSubtitle}
          </p>
        </div>

        {/* Clean Step Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold uppercase tracking-wider">
          {[
            { key: 'select', label: t.bookingFlow.steps.experience },
            { key: 'details', label: t.bookingFlow.steps.details },
            { key: 'payment', label: t.bookingFlow.steps.payment },
            { key: 'confirmed', label: t.bookingFlow.steps.confirmed },
          ].map((item) => {
            const active = step === item.key;
            return (
              <div
                key={item.key}
                className={`py-2.5 px-3 border ${
                  active
                    ? 'bg-[#242421] text-[#FFFFFF] border-[#242421]'
                    : 'bg-[#FFFFFF] text-[#242421]/55 border-[#242421]/15'
                }`}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          {/* STEP 1: EXPERIENCE QUICK CONFIGURATOR */}
          {step === 'select' && (
            <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-3xl uppercase text-[#242421]">
                  {t.bookingFlow.chooseCategory}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {EXPERIENCE_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setBookingDraft(null);
                        }}
                        className={`p-3.5 border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                            : 'border-[#242421]/20 bg-[#F4F0E7]/45 text-[#242421] hover:border-[#242421]'
                        }`}
                      >
                        <span className="text-[11px] font-mono opacity-75 block">
                          {cat.index}
                        </span>
                        <span className="text-sm font-semibold block mt-0.5">
                          {loc(cat.title)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Options by Category */}
              <div className="pt-4 border-t border-[#242421]/12 space-y-5">
                {selectedCategory === 'club-museums' && (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-[#D62832]/8 border border-[#D62832]/25 text-xs text-[#242421]/85">
                      <strong>Raja Museum:</strong> {t.statusLabels.unavailable}.{' '}
                      {language === 'fr'
                        ? 'Seul le Musée du Wydad dispose de créneaux confirmés.'
                        : 'Only Wydad Museum currently has confirmed open slots.'}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {(['guided', 'self-guided'] as const).map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setMuseumFormat(fmt)}
                          className={`p-3 border text-left text-xs cursor-pointer ${
                            museumFormat === fmt
                              ? 'border-[#087A42] bg-[#087A42]/10 font-semibold'
                              : 'border-[#242421]/20'
                          }`}
                        >
                          <span className="uppercase block">
                            {fmt === 'guided'
                              ? language === 'fr'
                                ? 'Visite Guidée'
                                : 'Guided'
                              : language === 'fr'
                                ? 'Visite Libre'
                                : 'Self-Guided'}
                          </span>
                          <span className="tabular-nums text-sm font-bold">
                            {formatMad(fmt === 'guided' ? 100 : 50)}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                        {t.common.selectDate}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {MUSEUM_LISTINGS[1].dates
                          .filter((d) => d.status === 'confirmed')
                          .map((d, idx) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => setMuseumDateIdx(idx)}
                              className={`p-2.5 border text-xs font-mono tabular-nums cursor-pointer ${
                                museumDateIdx === idx
                                  ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                                  : 'border-[#242421]/20'
                              }`}
                            >
                              {d.date} · {d.time}
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedCategory === 'stadium-training-visits' && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#242421]/75">
                      {language === 'fr'
                        ? 'Combinez 2+ sites pour -10%, 3 pour -15%, 4 pour -20%. Transport non inclus.'
                        : 'Combine 2+ sites for 10% off, 3 for 15% off, 4 for 20% off. Transport NOT included.'}
                    </p>
                    <div className="space-y-2">
                      {STADIUM_LOCATIONS.map((locItem) => {
                        const checked = stadiumIds.includes(locItem.id);
                        return (
                          <button
                            key={locItem.id}
                            type="button"
                            onClick={() =>
                              setStadiumIds((prev) =>
                                prev.includes(locItem.id)
                                  ? prev.length > 1
                                    ? prev.filter((x) => x !== locItem.id)
                                    : prev
                                  : [...prev, locItem.id]
                              )
                            }
                            className={`w-full p-3 border text-left flex items-center justify-between text-xs cursor-pointer ${
                              checked
                                ? 'border-[#087A42] bg-[#087A42]/10 font-semibold'
                                : 'border-[#242421]/20'
                            }`}
                          >
                            <span>{loc(locItem.name)}</span>
                            <span className="tabular-nums">{formatMad(locItem.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {STADIUM_DATES.filter((d) => d.status === 'confirmed').map((d, idx) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setStadiumDateIdx(idx)}
                          className={`p-2.5 border text-xs font-mono tabular-nums cursor-pointer ${
                            stadiumDateIdx === idx
                              ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                              : 'border-[#242421]/20'
                          }`}
                        >
                          {d.date} · {d.time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCategory === 'meet-the-supporters' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {SUPPORTER_SESSIONS.map((s) => {
                        const full = s.status !== 'confirmed';
                        return (
                          <button
                            key={s.id}
                            type="button"
                            disabled={full}
                            onClick={() => setSupporterSessId(s.id)}
                            className={`w-full p-3 border text-left text-xs flex items-center justify-between ${
                              full
                                ? 'border-[#242421]/10 opacity-45 cursor-not-allowed'
                                : supporterSessId === s.id
                                  ? 'border-[#087A42] bg-[#087A42]/10 font-semibold cursor-pointer'
                                  : 'border-[#242421]/20 cursor-pointer'
                            }`}
                          >
                            <span>
                              {loc(s.title)} ({s.date} · {s.time})
                            </span>
                            <span>
                              {full ? t.common.fullSession : formatMad(s.pricePerPerson)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={supporterExtended}
                        onChange={(e) => setSupporterExtended(e.target.checked)}
                        className="w-4 h-4 accent-[#087A42]"
                      />
                      <span>
                        {language === 'fr'
                          ? 'Ajouter option prolongée avec 1 supporter (+100 MAD/pers.)'
                          : 'Add optional extended 1-supporter experience (+100 MAD/person)'}
                      </span>
                    </label>
                  </div>
                )}

                {selectedCategory === 'city-tours' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {CITY_TOURS.map((tour) => (
                        <button
                          key={tour.id}
                          type="button"
                          onClick={() => {
                            setCityTourId(tour.id);
                            setCityTourDateIdx(0);
                          }}
                          className={`w-full p-3 border text-left text-xs flex items-center justify-between cursor-pointer ${
                            cityTourId === tour.id
                              ? 'border-[#087A42] bg-[#087A42]/10 font-semibold'
                              : 'border-[#242421]/20'
                          }`}
                        >
                          <span>
                            {loc(tour.title)} ({loc(tour.duration)})
                          </span>
                          <span className="tabular-nums">{formatMad(tour.pricePerPerson)}</span>
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(CITY_TOURS.find((c) => c.id === cityTourId) || CITY_TOURS[0]).dates
                        .filter((d) => d.status === 'confirmed')
                        .map((d, idx) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setCityTourDateIdx(idx)}
                            className={`p-2.5 border text-xs font-mono tabular-nums cursor-pointer ${
                              cityTourDateIdx === idx
                                ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                                : 'border-[#242421]/20'
                            }`}
                          >
                            {d.date} · {d.time}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {selectedCategory === 'vip-matchday' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {VIP_FIXTURES.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => {
                            setVipFixtureId(f.id);
                            if (!f.playersPackageConfirmed) setVipTier('standard');
                          }}
                          className={`w-full p-3 border text-left text-xs flex items-center justify-between cursor-pointer ${
                            vipFixtureId === f.id
                              ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                              : 'border-[#242421]/20'
                          }`}
                        >
                          <span>
                            {f.club === 'raja' ? 'Raja CA' : 'Wydad AC'} vs {f.opponent} ({f.date})
                          </span>
                          <span className="tabular-nums">{formatMad(f.standardPrice)}+</span>
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setVipTier('standard')}
                        className={`p-3 border text-left text-xs cursor-pointer ${
                          vipTier === 'standard'
                            ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                            : 'border-[#242421]/20'
                        }`}
                      >
                        <span className="font-bold block">VIP Matchday</span>
                        <span className="tabular-nums">{formatMad(950)}</span>
                      </button>
                      {(VIP_FIXTURES.find((f) => f.id === vipFixtureId) || VIP_FIXTURES[0])
                        .playersPackageConfirmed && (
                        <button
                          type="button"
                          onClick={() => setVipTier('players')}
                          className={`p-3 border text-left text-xs cursor-pointer ${
                            vipTier === 'players'
                              ? 'border-[#D62832] bg-[#D62832] text-[#FFFFFF]'
                              : 'border-[#242421]/20'
                          }`}
                        >
                          <span className="font-bold block">VIP Matchday + Players</span>
                          <span className="tabular-nums">{formatMad(1450)}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Participants */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70">
                    {t.common.participants}
                  </span>
                  <div className="inline-flex items-center border border-[#242421]/25">
                    <button
                      type="button"
                      onClick={() => setQuickParticipants((p) => Math.max(1, p - 1))}
                      className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {quickParticipants}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickParticipants((p) => Math.min(8, p + 1))}
                      className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F4F0E7] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmQuickSelection}
                className="w-full py-3.5 bg-[#087A42] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#242421] transition-colors cursor-pointer"
              >
                {t.common.continueToBooking}
              </button>
            </div>
          )}

          {/* STEP 2: VISITOR DETAILS */}
          {step === 'details' && (
            <form
              onSubmit={handleDetailsSubmit}
              className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-3xl uppercase text-[#242421]">
                  {t.bookingFlow.visitorDetails}
                </h2>
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="text-xs font-semibold uppercase tracking-wider text-[#087A42] hover:underline cursor-pointer"
                >
                  {t.bookingFlow.editSelection}
                </button>
              </div>

              {formError && (
                <div className="p-3.5 bg-[#D62832]/10 border border-[#D62832]/30 text-xs font-medium text-[#D62832] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                    {t.bookingFlow.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nadia El Fassi"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm focus:outline-none focus:border-[#087A42]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                    {t.bookingFlow.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="traveler@example.com"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm focus:outline-none focus:border-[#087A42]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                    {t.bookingFlow.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 61 00 42 18"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm focus:outline-none focus:border-[#087A42]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                    {t.bookingFlow.country}
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm focus:outline-none focus:border-[#087A42]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                  {t.bookingFlow.specialNotes}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm focus:outline-none focus:border-[#087A42]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors cursor-pointer"
              >
                {t.bookingFlow.proceedToPayment}
              </button>
            </form>
          )}

          {/* STEP 3: PAYMENT DEMONSTRATION SCREEN */}
          {step === 'payment' && (
            <form
              onSubmit={handlePaymentSubmit}
              className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6"
            >
              {/* Explicit Demonstration Warning */}
              <div className="p-4 bg-[#242421] text-[#F4F0E7] space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D62832]">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.bookingFlow.demoBannerTitle}</span>
                </div>
                <p className="text-xs text-[#F4F0E7]/85 leading-relaxed">
                  {t.bookingFlow.demoBannerText}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl uppercase text-[#242421]">
                  {t.bookingFlow.paymentMethod}
                </h2>
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase text-[#242421]/70 hover:text-[#242421] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{language === 'fr' ? 'Retour' : 'Back'}</span>
                </button>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Card (Demo)' },
                  { id: 'cmi', label: 'CMI Morocco (Demo)' },
                  { id: 'apple', label: 'Apple Pay (Demo)' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as 'card' | 'apple' | 'cmi')}
                    className={`py-2.5 px-2 border text-xs font-semibold transition-colors cursor-pointer ${
                      paymentMethod === pm.id
                        ? 'border-[#242421] bg-[#242421] text-[#FFFFFF]'
                        : 'border-[#242421]/20 bg-[#F4F0E7]/40 text-[#242421]'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {paymentMethod !== 'apple' ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                      {t.bookingFlow.cardholder}
                    </label>
                    <input
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                      {t.bookingFlow.cardNumber}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm font-mono tabular-nums pr-10"
                      />
                      <CreditCard className="w-4 h-4 text-[#242421]/45 absolute right-3.5 top-3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                        {t.bookingFlow.expiry}
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm font-mono tabular-nums"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/75 block">
                        {t.bookingFlow.cvc}
                      </label>
                      <input
                        type="text"
                        required
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm font-mono tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-[#F4F0E7]/70 border border-[#242421]/15 text-xs text-[#242421]/80">
                  {language === 'fr'
                    ? 'Aperçu Apple Pay (Démonstration) : aucune fenêtre bancaire externe ne sera ouverte.'
                    : 'Apple Pay demonstration preview: clicking below simulates instant authorization without external billing.'}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-[#087A42] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#242421] transition-colors cursor-pointer"
              >
                {t.bookingFlow.payDemoButton} · {formatMad(activeDraft.totalPrice)}
              </button>
            </form>
          )}

          {/* STEP 4: CONFIRMATION */}
          {step === 'confirmed' && confirmedRecord && (
            <div className="bg-[#FFFFFF] border border-[#087A42] p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#087A42] shrink-0 mt-1" />
                <div className="space-y-1">
                  <h2 className="font-display text-3xl sm:text-4xl uppercase text-[#242421]">
                    {t.bookingFlow.confirmedHeading}
                  </h2>
                  <p className="text-sm text-[#242421]/75">
                    {t.bookingFlow.confirmedSubheading}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#F4F0E7]/70 border border-[#242421]/12 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-semibold text-[#242421]/60">
                    {t.bookingFlow.referenceLabel}
                  </span>
                  <span className="font-mono font-bold text-[#242421] tabular-nums">
                    {confirmedRecord.reference}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-semibold text-[#242421]/60">
                    {t.account.statusLabel}
                  </span>
                  <StatusIndicator status={confirmedRecord.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-semibold text-[#242421]/60">
                    {t.account.paymentMethod}
                  </span>
                  <span className="text-xs font-medium">{confirmedRecord.paymentMethodLabel}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#242421]/12 font-bold">
                  <span>{t.common.total}</span>
                  <span className="tabular-nums text-lg">{formatMad(confirmedRecord.totalPaid)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'account' })}
                  className="px-6 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
                >
                  {t.bookingFlow.viewInAccount}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'experiences' })}
                  className="px-6 py-3 border border-[#242421] text-[#242421] text-xs font-semibold uppercase tracking-wider hover:bg-[#F4F0E7] transition-colors cursor-pointer"
                >
                  {t.bookingFlow.bookAnother}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-5">
            <div className="pb-4 border-b border-[#242421]/12 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#242421]/60">
                {t.bookingFlow.selectedSummary}
              </p>
              <h3 className="font-display text-2xl uppercase text-[#242421]">
                {loc(activeDraft.title)}
              </h3>
              <p className="text-xs text-[#242421]/75">{loc(activeDraft.subtitle)}</p>
            </div>

            <div className="space-y-3 text-xs text-[#242421]/80">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#087A42] shrink-0" />
                <span className="font-mono tabular-nums">
                  {activeDraft.date} · {activeDraft.time}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D62832] shrink-0 mt-0.5" />
                <span>{loc(activeDraft.meetingPoint)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#242421]/70 shrink-0" />
                <span className="tabular-nums">
                  {activeDraft.participants} {t.common.participants}
                </span>
              </div>
              <p className="pt-1 font-medium text-[#242421]">
                {activeDraft.transportIncluded
                  ? t.common.transportIncluded
                  : t.common.transportNotIncluded}
              </p>
            </div>

            <div className="pt-4 border-t border-[#242421]/12 space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#242421]/75">
                <span>
                  {t.common.subtotal} ({formatMad(activeDraft.unitPrice)} × {activeDraft.participants})
                </span>
                <span className="tabular-nums">
                  {formatMad(activeDraft.unitPrice * activeDraft.participants)}
                </span>
              </div>
              {activeDraft.addOnAmount > 0 && (
                <div className="flex items-center justify-between text-[#242421]/75">
                  <span>{t.common.addOns}</span>
                  <span className="tabular-nums">+{formatMad(activeDraft.addOnAmount)}</span>
                </div>
              )}
              {activeDraft.discountAmount > 0 && (
                <div className="flex items-center justify-between text-[#087A42] font-medium">
                  <span>{t.common.discount}</span>
                  <span className="tabular-nums">-{formatMad(activeDraft.discountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-lg font-bold text-[#242421] pt-2 border-t border-[#242421]/10">
                <span>{t.common.total}</span>
                <span className="tabular-nums text-2xl">{formatMad(activeDraft.totalPrice)}</span>
              </div>
              <p className="text-[11px] text-[#242421]/60">{t.common.currencyNote}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
