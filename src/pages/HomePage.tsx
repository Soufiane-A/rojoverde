import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { PitchLineDivider } from '../components/PitchLineDivider';
import { useApp } from '../context/AppContext';
import { EXPERIENCE_CATEGORIES } from '../data/experiences';
import { IMAGES } from '../data/images';
import { formatMad } from '../utils/currency';

export function HomePage() {
  const { t, loc, navigate } = useApp();

  const scrollToStory = () => {
    const el = document.getElementById('casablanca-story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate({ name: 'about' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION WITH ARTISTIC PHOTOGRAPHIC COLLAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-12 lg:pb-24">
        {/* Editorial Kicker */}
        <div className="flex items-center gap-3 pb-6 border-b border-[#242421]/15">
          <span className="w-3 h-3 bg-[#D62832] inline-block shrink-0" aria-hidden="true" />
          <span className="w-3 h-3 bg-[#087A42] inline-block shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#242421]/75">
            {t.hero.label}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 lg:pt-12 items-start">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-5 space-y-7">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.94] uppercase text-[#242421]">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#242421]/80 leading-relaxed max-w-md">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate({ name: 'experiences' })}
                className="px-6 py-3.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToStory}
                className="px-6 py-3.5 border border-[#242421] text-[#242421] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            {/* Editorial Issue Index Note */}
            <div className="pt-6 border-t border-[#242421]/15 grid grid-cols-2 gap-6 text-xs">
              <div>
                <p className="font-semibold uppercase tracking-widest text-[#087A42]">
                  01 · Raja Heritage
                </p>
                <p className="mt-1 text-[#242421]/70">Derb Sultan · Oasis · Virage Sud</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-widest text-[#D62832]">
                  02 · Wydad Heritage
                </p>
                <p className="mt-1 text-[#242421]/70">Old Medina · Benjelloun · Curva Nord</p>
              </div>
            </div>
          </div>

          {/* Right Artistic Editorial Photographic Collage */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
              {/* Top-left large stadium panorama */}
              <div className="col-span-12 sm:col-span-8">
                <MediaFrame
                  src={IMAGES.stadiumPanorama}
                  alt={t.hero.collageCaptions.stadium}
                  className="aspect-[16/10] border border-[#242421]/10"
                />
                <p className="mt-1.5 text-[11px] font-medium text-[#242421]/65 tracking-wide">
                  01 / {t.hero.collageCaptions.stadium}
                </p>
              </div>

              {/* Right tall portrait: Supporters celebrating */}
              <div className="col-span-6 sm:col-span-4 sm:row-span-2 flex flex-col">
                <MediaFrame
                  src={IMAGES.supportersMosaic}
                  alt={t.hero.collageCaptions.supporters}
                  className="aspect-[3/4] sm:flex-1 border border-[#242421]/10"
                />
                <p className="mt-1.5 text-[11px] font-medium text-[#242421]/65 tracking-wide">
                  02 / {t.hero.collageCaptions.supporters}
                </p>
              </div>

              {/* Bottom-left: Street neighborhood pitch */}
              <div className="col-span-6 sm:col-span-4">
                <MediaFrame
                  src={IMAGES.neighborhoodPitch}
                  alt={t.hero.collageCaptions.neighborhood}
                  className="aspect-[4/3] border border-[#242421]/10"
                />
                <p className="mt-1.5 text-[11px] font-medium text-[#242421]/65 tracking-wide">
                  03 / {t.hero.collageCaptions.neighborhood}
                </p>
              </div>

              {/* Bottom-middle: Café supporters sharing tea */}
              <div className="col-span-12 sm:col-span-4">
                <MediaFrame
                  src={IMAGES.cafeTeaSupporters}
                  alt={t.hero.collageCaptions.tea}
                  className="aspect-[4/3] border border-[#242421]/10"
                />
                <p className="mt-1.5 text-[11px] font-medium text-[#242421]/65 tracking-wide">
                  04 / {t.hero.collageCaptions.tea}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE EXPERIENCE CATEGORIES */}
      <section className="bg-[#FFFFFF] border-y border-[#242421]/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#242421]/15">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
                {t.categoriesSection.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase text-[#242421] leading-none">
                {t.categoriesSection.headline}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#242421]/75 max-w-md leading-relaxed">
              {t.categoriesSection.intro}
            </p>
          </div>

          {/* Asymmetric 2 + 3 Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10">
            {EXPERIENCE_CATEGORIES.map((cat, idx) => {
              const isLeadRow = idx < 2;
              return (
                <article
                  key={cat.slug}
                  className={`${
                    isLeadRow ? 'md:col-span-6' : 'md:col-span-4'
                  } group flex flex-col justify-between border border-[#242421]/12 bg-[#F4F0E7]/45 hover:bg-[#F4F0E7] transition-colors`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                      className="w-full text-left block overflow-hidden cursor-pointer"
                    >
                      <MediaFrame
                        src={cat.image}
                        alt={loc(cat.imageAlt)}
                        className={isLeadRow ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                        imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </button>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#242421]/65 font-medium">
                        <span className="font-mono tabular-nums">{cat.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{loc(cat.statusNote)}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#242421] leading-tight">
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                          className="text-left hover:text-[#087A42] transition-colors cursor-pointer"
                        >
                          {loc(cat.title)}
                        </button>
                      </h3>

                      <p className="text-sm text-[#242421]/75 leading-relaxed">
                        {loc(cat.shortDesc)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#242421]/10 flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#242421] tabular-nums">
                      {t.categoriesSection.fromLabel} {formatMad(cat.startingPrice)}
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate({ name: 'experience', slug: cat.slug })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#242421] group-hover:text-[#D62832] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.categoriesSection.exploreLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED EXPERIENCE: VIP MATCHDAY */}
      <section className="bg-[#242421] text-[#F4F0E7] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7">
              <MediaFrame
                src={IMAGES.derbyChoreo}
                alt={t.featuredVip.headline}
                className="h-full min-h-[280px] aspect-[16/9] lg:aspect-auto border border-[#F4F0E7]/15"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D62832]">
                  {t.featuredVip.kicker}
                </p>
                <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] text-[#FFFFFF]">
                  {t.featuredVip.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#F4F0E7]/80 leading-relaxed">
                  {t.featuredVip.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-[#F4F0E7]/15">
                  {t.featuredVip.highlights.map((item, i) => (
                    <li key={i} className="text-sm text-[#F4F0E7]/85 flex items-start gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 mt-2 shrink-0 ${
                          i % 2 === 0 ? 'bg-[#087A42]' : 'bg-[#D62832]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'experience', slug: 'vip-matchday' })}
                  className="px-6 py-3.5 bg-[#D62832] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t.featuredVip.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <p className="text-xs text-[#F4F0E7]/60 leading-relaxed">
                  {t.featuredVip.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CASABLANCA STORY SECTION */}
      <section
        id="casablanca-story"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#242421]/65">
              {t.storySection.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase text-[#242421] leading-[0.95]">
              {t.storySection.headline}
            </h2>

            <PitchLineDivider className="my-6" />

            <div className="space-y-4 text-base text-[#242421]/80 leading-relaxed max-w-prose">
              <p>{t.storySection.p1}</p>
              <p>{t.storySection.p2}</p>
            </div>

            {/* Equal representation of Green & Red */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 bg-[#FFFFFF] border border-[#087A42]/30">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087A42]">
                  {t.storySection.rajaLabel}
                </p>
                <p className="mt-2 text-sm text-[#242421]/75 leading-relaxed">
                  {t.storySection.rajaDesc}
                </p>
              </div>
              <div className="p-5 bg-[#FFFFFF] border border-[#D62832]/30">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D62832]">
                  {t.storySection.wydadLabel}
                </p>
                <p className="mt-2 text-sm text-[#242421]/75 leading-relaxed">
                  {t.storySection.wydadDesc}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate({ name: 'about' })}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#242421] border-b border-[#242421] pb-1 hover:text-[#087A42] hover:border-[#087A42] transition-colors cursor-pointer"
              >
                <span>{t.storySection.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-start">
            <div className="col-span-12">
              <MediaFrame
                src={IMAGES.cafeTeaSupporters}
                alt={t.hero.collageCaptions.tea}
                className="aspect-[4/3] border border-[#242421]/10"
              />
            </div>
            <div className="col-span-7">
              <MediaFrame
                src={IMAGES.neighborhoodPitch}
                alt={t.hero.collageCaptions.neighborhood}
                className="aspect-[4/3] border border-[#242421]/10"
              />
            </div>
            <div className="col-span-5 bg-[#FFFFFF] border border-[#242421]/12 p-5 flex flex-col justify-between aspect-[4/3]">
              <span className="text-xs font-mono uppercase tracking-widest text-[#242421]/50">
                CASABLANCA · 1937 / 1949
              </span>
              <p className="font-display text-xl sm:text-2xl uppercase leading-tight text-[#242421]">
                {t.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
