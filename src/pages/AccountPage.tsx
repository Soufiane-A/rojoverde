import React, { useState } from 'react';
import { Calendar, CheckCircle2, FileText, LogOut, MapPin, Receipt, User } from 'lucide-react';
import { StatusIndicator } from '../components/StatusIndicator';
import { useApp } from '../context/AppContext';
import { formatMad } from '../utils/currency';

export function AccountPage() {
  const {
    language,
    t,
    loc,
    user,
    signInDemo,
    signInCustom,
    createAccount,
    continueAsGuest,
    signOut,
    updateProfile,
    bookings,
    navigate,
  } = useApp();

  const [authTab, setAuthTab] = useState<'signin' | 'create' | 'guest'>('signin');
  const [dashTab, setDashTab] = useState<'bookings' | 'receipts' | 'profile'>('bookings');

  // Auth form fields
  const [signInEmail, setSignInEmail] = useState('nadia.elfassi@example.com');
  const [signInName, setSignInName] = useState('Nadia El Fassi');
  const [createName, setCreateName] = useState('');
  const [createEmail, setCreateEmail] = useState('');
  const [createCity, setCreateCity] = useState('');

  // Profile editor fields
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileCity, setProfileCity] = useState(user.city);
  const [profileSavedMsg, setProfileSavedMsg] = useState(false);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInCustom(signInName, signInEmail);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createName.trim() || !createEmail.trim()) return;
    createAccount(createName, createEmail, createCity);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: profileName,
      email: profileEmail,
      phone: profilePhone,
      city: profileCity,
    });
    setProfileSavedMsg(true);
    setTimeout(() => setProfileSavedMsg(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Header */}
      <div className="pb-8 border-b border-[#242421]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
            {t.account.demoNotice}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl uppercase text-[#242421]">
            {t.account.title}
          </h1>
          <p className="text-sm sm:text-base text-[#242421]/75">{t.account.subtitle}</p>
        </div>

        {user.mode !== 'signed-out' && (
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#242421]/25 bg-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:border-[#D62832] hover:text-[#D62832] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.account.signOutBtn}</span>
          </button>
        )}
      </div>

      {/* SIGNED OUT: Sign In / Create Account / Continue as Guest */}
      {user.mode === 'signed-out' ? (
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6">
            {/* Tabs */}
            <div className="grid grid-cols-3 border border-[#242421]/20 bg-[#F4F0E7]/50 p-1">
              <button
                type="button"
                onClick={() => setAuthTab('signin')}
                className={`py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  authTab === 'signin'
                    ? 'bg-[#242421] text-[#FFFFFF]'
                    : 'text-[#242421]/70 hover:text-[#242421]'
                }`}
              >
                {t.account.signInTab}
              </button>
              <button
                type="button"
                onClick={() => setAuthTab('create')}
                className={`py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  authTab === 'create'
                    ? 'bg-[#242421] text-[#FFFFFF]'
                    : 'text-[#242421]/70 hover:text-[#242421]'
                }`}
              >
                {t.account.createTab}
              </button>
              <button
                type="button"
                onClick={() => setAuthTab('guest')}
                className={`py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  authTab === 'guest'
                    ? 'bg-[#242421] text-[#FFFFFF]'
                    : 'text-[#242421]/70 hover:text-[#242421]'
                }`}
              >
                {t.account.guestTab}
              </button>
            </div>

            {authTab === 'signin' && (
              <form onSubmit={handleSignInSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={signInName}
                    onChange={(e) => setSignInName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
                  >
                    {t.account.signInBtn}
                  </button>
                  <button
                    type="button"
                    onClick={signInDemo}
                    className="px-6 py-3 border border-[#087A42] text-[#087A42] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42]/10 transition-colors cursor-pointer"
                  >
                    {t.account.quickDemoBtn}
                  </button>
                </div>
              </form>
            )}

            {authTab === 'create' && (
              <form onSubmit={handleCreateSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={createName}
                    onChange={(e) => setCreateName(e.target.value)}
                    placeholder="Yassine Benali"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={createEmail}
                    onChange={(e) => setCreateEmail(e.target.value)}
                    placeholder="yassine@example.com"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.country}
                  </label>
                  <input
                    type="text"
                    value={createCity}
                    onChange={(e) => setCreateCity(e.target.value)}
                    placeholder="London / Casablanca"
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#087A42] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#242421] transition-colors cursor-pointer"
                >
                  {t.account.createBtn}
                </button>
              </form>
            )}

            {authTab === 'guest' && (
              <div className="space-y-4">
                <p className="text-sm text-[#242421]/80 leading-relaxed">
                  {language === 'fr'
                    ? 'Les comptes sont optionnels sur RojoVerde. Vous pouvez continuer en tant qu’invité pour consulter vos réservations d’essai de cette session ou réserver directement.'
                    : 'Accounts are completely optional on RojoVerde. Continue as a guest to browse your session reservations or proceed directly to booking.'}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={continueAsGuest}
                    className="px-6 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
                  >
                    {t.account.continueGuestBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'book' })}
                    className="px-6 py-3 border border-[#242421] text-[#242421] text-xs font-semibold uppercase tracking-wider hover:bg-[#F4F0E7] transition-colors cursor-pointer"
                  >
                    {t.nav.book}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right info card */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-4">
            <h2 className="font-display text-2xl uppercase text-[#242421]">
              {language === 'fr' ? 'APERÇU DU TABLEAU DE BORD' : 'DASHBOARD PREVIEW'}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#242421]/75">
              <li>• {t.account.dashboardTabs.bookings}</li>
              <li>• {t.account.statusLabel} (Confirmed / Pending / Unavailable)</li>
              <li>• {t.account.dashboardTabs.receipts}</li>
              <li>• {t.account.dashboardTabs.profile}</li>
            </ul>
            <button
              type="button"
              onClick={signInDemo}
              className="w-full py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
            >
              {t.account.quickDemoBtn}
            </button>
          </div>
        </div>
      ) : (
        /* SIGNED IN OR GUEST DASHBOARD */
        <div className="pt-8 space-y-8">
          {/* Customer Identity & Tab Bar */}
          <div className="bg-[#FFFFFF] border border-[#242421]/15 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#242421] text-[#F4F0E7] flex items-center justify-center font-display text-xl">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-base text-[#242421]">{user.name}</p>
                <p className="text-xs text-[#242421]/65">
                  {user.email} ·{' '}
                  {user.mode === 'guest'
                    ? language === 'fr'
                      ? 'Mode Invité'
                      : 'Guest Session'
                    : user.city}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'bookings', label: t.account.dashboardTabs.bookings, icon: FileText },
                  { id: 'receipts', label: t.account.dashboardTabs.receipts, icon: Receipt },
                  { id: 'profile', label: t.account.dashboardTabs.profile, icon: User },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = dashTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDashTab(tab.id)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#242421] text-[#FFFFFF] border-[#242421]'
                        : 'bg-[#F4F0E7]/50 text-[#242421] border-[#242421]/20 hover:border-[#242421]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: MY BOOKINGS & STATUS */}
          {dashTab === 'bookings' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#242421]/15 p-8 text-center text-sm text-[#242421]/70">
                  {t.account.noBookings}
                </div>
              ) : (
                bookings.map((bk) => (
                  <article
                    key={bk.id}
                    className="bg-[#FFFFFF] border border-[#242421]/15 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    <div className="lg:col-span-7 space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono font-semibold text-[#242421] tabular-nums">
                          {bk.reference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <StatusIndicator status={bk.status} />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#242421]">
                        {loc(bk.title)}
                      </h3>
                      <p className="text-sm text-[#242421]/75">{loc(bk.subtitle)}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#242421]/70 pt-1">
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Calendar className="w-3.5 h-3.5" /> {bk.date} · {bk.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {loc(bk.meetingPoint)}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 lg:text-right space-y-2 border-t lg:border-t-0 lg:border-l border-[#242421]/10 pt-4 lg:pt-0 lg:pl-6">
                      <p className="text-xs text-[#242421]/60 uppercase font-semibold">
                        {bk.participants} {t.common.participants}
                      </p>
                      <p className="text-2xl font-bold text-[#242421] tabular-nums">
                        {formatMad(bk.totalPaid)}
                      </p>
                      <p className="text-xs text-[#242421]/65">{bk.paymentMethodLabel}</p>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {/* TAB 2: PAYMENT RECEIPTS */}
          {dashTab === 'receipts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-[#FFFFFF] border border-[#242421]/15 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#242421]/12">
                    <div>
                      <p className="text-xs font-mono uppercase text-[#242421]/60">
                        {t.account.receiptNumber} #{bk.reference}
                      </p>
                      <p className="text-sm font-semibold text-[#242421] mt-0.5">
                        {loc(bk.title)}
                      </p>
                    </div>
                    <span className="font-mono text-lg font-bold tabular-nums text-[#087A42]">
                      {formatMad(bk.totalPaid)}
                    </span>
                  </div>

                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#242421]/60">{t.account.paidOn}</dt>
                      <dd className="font-mono tabular-nums">{bk.createdAt}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#242421]/60">{t.account.paymentMethod}</dt>
                      <dd>{bk.paymentMethodLabel}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#242421]/60">{t.common.participants}</dt>
                      <dd className="tabular-nums">{bk.participants}</dd>
                    </div>
                    {bk.discountApplied > 0 && (
                      <div className="flex justify-between text-[#087A42]">
                        <dt>{t.common.discount}</dt>
                        <dd className="tabular-nums">-{formatMad(bk.discountApplied)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-[#242421]/10">
                      <dt className="text-[#242421]/60">{t.account.statusLabel}</dt>
                      <dd>
                        <StatusIndicator status={bk.status} />
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: MY PROFILE */}
          {dashTab === 'profile' && (
            <form
              onSubmit={handleProfileSave}
              className="bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 max-w-2xl space-y-5"
            >
              <h2 className="font-display text-3xl uppercase text-[#242421]">
                {t.account.dashboardTabs.profile}
              </h2>

              {profileSavedMsg && (
                <div className="p-3 bg-[#087A42]/10 border border-[#087A42]/30 text-xs font-medium text-[#087A42] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t.account.profileSaved}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.fullName}
                  </label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.email}
                  </label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.phone}
                  </label>
                  <input
                    type="tel"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {t.bookingFlow.country}
                  </label>
                  <input
                    type="text"
                    value={profileCity}
                    onChange={(e) => setProfileCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
              >
                {t.account.saveProfile}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
