import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { useApp } from '../context/AppContext';
import { EXPERIENCE_CATEGORIES } from '../data/experiences';
import { formatMad } from '../utils/currency';

export function ExperiencesIndexPage() {
  const { language, t, loc, navigate } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-10 border-b border-[#242421]/15 space-y-4 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
          {language === 'fr'
            ? 'TOUTES LES EXPÉRIENCES · CASABLANCA'
            : 'ALL EXPERIENCES · CASABLANCA'}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl uppercase text-[#242421] leading-[0.95]">
          {t.categoriesSection.headline}
        </h1>
        <p className="text-base sm:text-lg text-[#242421]/80 leading-relaxed">
          {t.categoriesSection.intro}
        </p>
      </div>

      <div className="divide-y divide-[#242421]/15">
        {EXPERIENCE_CATEGORIES.map((cat) => (
          <article
            key={cat.slug}
            className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                className="w-full block overflow-hidden border border-[#242421]/12 cursor-pointer"
              >
                <MediaFrame
                  src={cat.image}
                  alt={loc(cat.imageAlt)}
                  className="aspect-[16/10]"
                  imgClassName="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#242421]/65">
                <span className="font-mono tabular-nums font-semibold text-[#242421]">
                  {cat.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>{loc(cat.statusNote)}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl uppercase text-[#242421]">
                {loc(cat.title)}
              </h2>

              <p className="text-base text-[#242421]/80 leading-relaxed max-w-2xl">
                {loc(cat.shortDesc)}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="text-base font-semibold text-[#242421] tabular-nums">
                  {t.categoriesSection.fromLabel} {formatMad(cat.startingPrice)}{' '}
                  <span className="text-xs font-normal text-[#242421]/60">
                    {t.common.perPerson}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                  className="px-5 py-3 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#087A42] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t.categoriesSection.exploreLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
