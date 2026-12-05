import React from 'react';
import { ArrowLeft, Check, Clock, MapPin, Minus } from 'lucide-react';
import { MediaFrame } from './MediaFrame';
import { useApp } from '../context/AppContext';
import { EXPERIENCE_FAQS } from '../data/experiences';
import { ExperienceSlug } from '../types';

interface ExperienceDetailShellProps {
  slug: ExperienceSlug;
  kicker: string;
  title: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  durationText: string;
  meetingText: string;
  priceHeadline: string;
  included: string[];
  excluded: string[];
  practicalNotes: string[];
  cancellationText: string;
  children: React.ReactNode;
  stickyPanel: React.ReactNode;
}

export function ExperienceDetailShell({
  slug,
  kicker,
  title,
  description,
  heroImage,
  heroAlt,
  durationText,
  meetingText,
  priceHeadline,
  included,
  excluded,
  practicalNotes,
  cancellationText,
  children,
  stickyPanel,
}: ExperienceDetailShellProps) {
  const { language, t, loc, navigate } = useApp();
  const faqs = EXPERIENCE_FAQS[slug];

  return (
    <div className="pb-20">
      {/* Top Breadcrumb + Editorial Hero */}
      <section className="bg-[#FFFFFF] border-b border-[#242421]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <button
            type="button"
            onClick={() => navigate({ name: 'experiences' })}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#242421]/70 hover:text-[#242421] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.backToExperiences}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087A42]">
                  {kicker}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase text-[#242421] leading-[0.94]">
                  {title}
                </h1>
                <p className="text-base text-[#242421]/80 leading-relaxed max-w-xl">
                  {description}
                </p>
              </div>

              {/* Practical quick facts strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#242421]/15 text-xs">
                <div>
                  <span className="flex items-center gap-1.5 text-[#242421]/60 uppercase tracking-wider font-semibold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.common.duration}
                  </span>
                  <p className="mt-1 font-medium text-[#242421]">{durationText}</p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-[#242421]/60 uppercase tracking-wider font-semibold">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.common.meetingPoint}
                  </span>
                  <p className="mt-1 font-medium text-[#242421]">{meetingText}</p>
                </div>
                <div>
                  <span className="text-[#242421]/60 uppercase tracking-wider font-semibold block">
                    {language === 'fr' ? 'Tarif indicatif' : 'Pricing'}
                  </span>
                  <p className="mt-1 font-semibold text-[#242421] tabular-nums">{priceHeadline}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={heroImage}
                alt={heroAlt}
                className="h-full min-h-[260px] aspect-[16/10] border border-[#242421]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content + Sticky Booking Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Interactive Configurator & Editorial Details */}
          <div className="lg:col-span-7 space-y-12">
            {children}

            {/* Included & Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#242421]/15">
              <div className="bg-[#FFFFFF] border border-[#242421]/12 p-6 space-y-4">
                <h3 className="font-display text-2xl uppercase text-[#087A42]">
                  {t.common.included}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#242421]/80">
                  {included.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#087A42] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFFFFF] border border-[#242421]/12 p-6 space-y-4">
                <h3 className="font-display text-2xl uppercase text-[#D62832]">
                  {t.common.excluded}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#242421]/80">
                  {excluded.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Minus className="w-4 h-4 text-[#D62832] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Practical Information & Cancellation */}
            <div className="space-y-6 pt-8 border-t border-[#242421]/15">
              <div>
                <h3 className="font-display text-2xl uppercase text-[#242421] mb-3">
                  {t.common.practicalInfo}
                </h3>
                <ul className="space-y-2 text-sm text-[#242421]/80 leading-relaxed list-disc pl-5">
                  {practicalNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFFFFF] border border-[#242421]/12 p-6 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl uppercase text-[#242421]">
                    {t.common.cancellationSummary}
                  </h3>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'cancellation' })}
                    className="text-xs font-semibold uppercase tracking-wider text-[#087A42] hover:underline cursor-pointer"
                  >
                    {language === 'fr' ? 'Voir politique complète' : 'Full Policy'}
                  </button>
                </div>
                <p className="text-sm text-[#242421]/75 leading-relaxed">{cancellationText}</p>
              </div>
            </div>

            {/* Category FAQ */}
            <div className="pt-8 border-t border-[#242421]/15 space-y-4">
              <h3 className="font-display text-2xl uppercase text-[#242421]">
                {t.common.faqTitle}
              </h3>
              <div className="divide-y divide-[#242421]/12 border border-[#242421]/12 bg-[#FFFFFF]">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 space-y-2">
                    <h4 className="text-sm font-semibold text-[#242421]">{loc(faq.q)}</h4>
                    <p className="text-sm text-[#242421]/75 leading-relaxed">{loc(faq.a)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Desktop Booking Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">{stickyPanel}</aside>
        </div>
      </section>
    </div>
  );
}
