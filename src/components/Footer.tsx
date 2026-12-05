import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXPERIENCE_CATEGORIES } from '../data/experiences';

export function Footer() {
  const { t, loc, navigate } = useApp();

  return (
    <footer className="bg-[#242421] text-[#F4F0E7] border-t-4 border-[#087A42] relative">
      {/* Subtle dual green/red split top strip */}
      <div className="h-1 w-full flex" aria-hidden="true">
        <div className="w-1/2 bg-[#087A42]" />
        <div className="w-1/2 bg-[#D62832]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F4F0E7]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-3xl tracking-wider uppercase">
              <span className="text-[#D62832]">ROJO</span>
              <span className="text-[#087A42]">VERDE</span>{' '}
              <span className="text-[#F4F0E7]">EXPERIENCES</span>
            </div>
            <p className="text-sm text-[#F4F0E7]/75 max-w-sm leading-relaxed">
              {t.footer.manifesto}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#F4F0E7]/60 pt-2">
              {t.footer.cityLine}
            </p>
          </div>

          {/* Experiences Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F0E7]/50">
              {t.footer.exploreHeading}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {EXPERIENCE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                    className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors text-left cursor-pointer"
                  >
                    {loc(cat.title)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F0E7]/50">
              {t.footer.companyHeading}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'about' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.footer.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'contact' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.footer.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'faq' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.footer.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'account' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.nav.account}
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Social */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F0E7]/50">
              {t.footer.policiesHeading}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'terms' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'cancellation' })}
                  className="text-[#F4F0E7]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {t.footer.cancellation}
                </button>
              </li>
            </ul>

            <div className="pt-4 flex flex-col gap-2 text-xs text-[#F4F0E7]/70">
              <a
                href="#social-instagram"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ name: 'contact' });
                }}
                className="inline-flex items-center gap-1 hover:text-[#FFFFFF] transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#social-youtube"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ name: 'contact' });
                }}
                className="inline-flex items-center gap-1 hover:text-[#FFFFFF] transition-colors"
              >
                <span>YouTube Journal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4F0E7]/60">
          <p>{t.footer.copyright}</p>
          <p>Raja (#087A42) · Wydad (#D62832) · Casablanca</p>
        </div>
      </div>
    </footer>
  );
}
