import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { PitchLineDivider } from '../components/PitchLineDivider';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';

export function AboutPage() {
  const { language, navigate } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 space-y-16">
      {/* Editorial Lead */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#087A42]">
            {language === 'fr' ? 'À PROPOS DE ROJOVERDE' : 'ABOUT ROJOVERDE EXPERIENCES'}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase text-[#242421] leading-[0.94]">
            {language === 'fr'
              ? 'NEUTRE ENTRE LE ROUGE ET LE VERT. FIDÈLE À CASABLANCA.'
              : 'NEUTRAL BETWEEN RED AND GREEN. ROOTED IN CASABLANCA.'}
          </h1>
          <p className="text-base sm:text-lg text-[#242421]/80 leading-relaxed max-w-xl">
            {language === 'fr'
              ? 'RojoVerde Experiences est né d’une conviction simple : pour comprendre Casablanca, il faut marcher dans ses quartiers footballistiques, écouter les deux côtés de la ville et vivre le jeu avec respect.'
              : 'RojoVerde Experiences was created around a simple belief: to understand Casablanca, you have to walk its football neighborhoods, listen to both sides of the city, and experience the game respectfully.'}
          </p>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.supportersMosaic}
            alt={
              language === 'fr'
                ? 'Supporters casablancais devant un café historique'
                : 'Casablanca football supporters outside a historic café'
            }
            className="aspect-[4/3] border border-[#242421]/12"
          />
        </div>
      </div>

      <PitchLineDivider />

      {/* Three Editorial Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#FFFFFF] border border-[#242421]/12 p-7 space-y-3">
          <span className="text-xs font-mono font-bold text-[#087A42]">01</span>
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? 'Égalité Totale' : 'Balanced Dual Identity'}
          </h2>
          <p className="text-sm text-[#242421]/75 leading-relaxed">
            {language === 'fr'
              ? 'Nous ne sommes ni un site officiel du Raja ni un site officiel du Wydad. Nous collaborons avec des supporters, historiens et hôtes des deux clubs.'
              : 'We are not an official club portal for Raja or Wydad. Our guides, stories, and supporter hosts celebrate both institutions on equal footing.'}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#242421]/12 p-7 space-y-3">
          <span className="text-xs font-mono font-bold text-[#D62832]">02</span>
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? 'Transparence Absolue' : 'Verified Confirmations Only'}
          </h2>
          <p className="text-sm text-[#242421]/75 leading-relaxed">
            {language === 'fr'
              ? 'Nous n’inventons jamais de calendriers ni de promesses d’accès restreints. Musées fermés ou visites conditionnelles sont signalés clairement.'
              : 'We never invent schedules or guarantee restricted locker-room access. Unavailable museums or unconfirmed post-match meetings remain transparently locked.'}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#242421]/12 p-7 space-y-3">
          <span className="text-xs font-mono font-bold text-[#242421]">03</span>
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? 'Culture & Architecture' : 'Editorial Travel Depth'}
          </h2>
          <p className="text-sm text-[#242421]/75 leading-relaxed">
            {language === 'fr'
              ? 'Au-delà des 90 minutes, chaque parcours relie patrimoine Art Déco, cafés populaires, musique de tribune et vie de quartier.'
              : 'Beyond 90 minutes on the pitch, every itinerary connects Art Deco landmarks, neighborhood cafés, chant poetry, and Casablanca’s coastal rhythm.'}
          </p>
        </div>
      </div>

      <div className="bg-[#242421] text-[#F4F0E7] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl uppercase">
            {language === 'fr'
              ? 'PRÊT À EXPLORER CASABLANCA ?'
              : 'READY TO EXPLORE CASABLANCA?'}
          </h2>
          <p className="text-sm text-[#F4F0E7]/75">
            {language === 'fr'
              ? 'Parcourez nos cinq catégories d’expériences ou contactez notre équipe locale.'
              : 'Browse our five curated experience categories or reach out to our Casablanca team.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ name: 'experiences' })}
            className="px-6 py-3.5 bg-[#087A42] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider hover:bg-[#D62832] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{language === 'fr' ? 'Voir les Expériences' : 'Explore Experiences'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
