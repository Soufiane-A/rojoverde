import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageRoute } from '../types';

export function Navbar() {
  const { language, setLanguage, t, route, navigate, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (next: PageRoute) => {
    setMobileOpen(false);
    navigate(next);
  };

  const isExperiencesActive =
    route.name === 'experiences' || route.name === 'experience';

  return (
    <header className="sticky top-0 z-40 bg-[#F4F0E7]/95 backdrop-blur-sm border-b border-[#242421]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'home' })}
          className="flex items-center gap-2 font-display text-2xl tracking-wider uppercase whitespace-nowrap shrink-0 text-[#242421] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087A42] cursor-pointer"
          aria-label="RojoVerde Experiences Home"
        >
          <span className="inline-flex h-5 w-1.5 overflow-hidden" aria-hidden="true">
            <span className="w-full h-1/2 bg-[#D62832]" />
          </span>
          <span>
            <span className="text-[#D62832]">ROJO</span>
            <span className="text-[#087A42]">VERDE</span>
          </span>
          <span className="inline-flex h-5 w-1.5 overflow-hidden" aria-hidden="true">
            <span className="w-full h-full bg-[#087A42]" />
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#242421]/80"
        >
          <button
            type="button"
            onClick={() => handleNav({ name: 'home' })}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              route.name === 'home'
                ? 'text-[#242421] border-[#242421]'
                : 'border-transparent hover:text-[#242421] hover:border-[#242421]/30'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'experiences' })}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              isExperiencesActive
                ? 'text-[#242421] border-[#087A42]'
                : 'border-transparent hover:text-[#242421] hover:border-[#242421]/30'
            }`}
          >
            {t.nav.experiences}
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'about' })}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              route.name === 'about'
                ? 'text-[#242421] border-[#242421]'
                : 'border-transparent hover:text-[#242421] hover:border-[#242421]/30'
            }`}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'contact' })}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
              route.name === 'contact'
                ? 'text-[#242421] border-[#D62832]'
                : 'border-transparent hover:text-[#242421] hover:border-[#242421]/30'
            }`}
          >
            {t.nav.contact}
          </button>
        </nav>

        {/* Zone 3: Language, Account & Primary Booking Action */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center border border-[#242421]/20 bg-[#FFFFFF]"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-[#242421] text-[#FFFFFF]'
                  : 'text-[#242421]/70 hover:text-[#242421]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-2.5 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'fr'
                  ? 'bg-[#242421] text-[#FFFFFF]'
                  : 'text-[#242421]/70 hover:text-[#242421]'
              }`}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav({ name: 'account' })}
            className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              route.name === 'account'
                ? 'text-[#087A42]'
                : 'text-[#242421]/80 hover:text-[#242421]'
            }`}
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{user.mode === 'signed-in' ? user.name.split(' ')[0] : t.nav.account}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ name: 'book' })}
            className="px-4 py-2.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.book}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <div className="inline-flex items-center border border-[#242421]/20 bg-[#FFFFFF]">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                language === 'en' ? 'bg-[#242421] text-[#FFFFFF]' : 'text-[#242421]/70'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                language === 'fr' ? 'bg-[#242421] text-[#FFFFFF]' : 'text-[#242421]/70'
              }`}
            >
              FR
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            className="w-11 h-11 inline-flex items-center justify-center border border-[#242421]/20 bg-[#FFFFFF] text-[#242421] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F0E7] border-t border-[#242421]/15 px-4 py-5 space-y-2">
          <button
            type="button"
            onClick={() => handleNav({ name: 'home' })}
            className="w-full min-h-[44px] flex items-center justify-between px-3 text-left text-base font-medium text-[#242421] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <span>{t.nav.home}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'experiences' })}
            className="w-full min-h-[44px] flex items-center justify-between px-3 text-left text-base font-medium text-[#242421] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <span>{t.nav.experiences}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'about' })}
            className="w-full min-h-[44px] flex items-center justify-between px-3 text-left text-base font-medium text-[#242421] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <span>{t.nav.about}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'contact' })}
            className="w-full min-h-[44px] flex items-center justify-between px-3 text-left text-base font-medium text-[#242421] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <span>{t.nav.contact}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav({ name: 'account' })}
            className="w-full min-h-[44px] flex items-center gap-2 px-3 text-left text-base font-medium text-[#242421] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>{t.nav.account}</span>
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav({ name: 'book' })}
              className="w-full min-h-[44px] bg-[#242421] text-[#FFFFFF] text-sm font-semibold uppercase tracking-wider hover:bg-[#087A42] transition-colors cursor-pointer"
            >
              {t.nav.book}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
