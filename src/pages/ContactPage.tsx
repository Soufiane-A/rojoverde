import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ContactPage() {
  const { language } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Experience Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="pb-10 border-b border-[#242421]/15 space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D62832]">
          {language === 'fr' ? 'NOUS CONTACTER' : 'GET IN TOUCH'}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl uppercase text-[#242421]">
          {language === 'fr' ? 'CONTACT CASABLANCA' : 'CONTACT ROJOVERDE'}
        </h1>
        <p className="text-base text-[#242421]/75">
          {language === 'fr'
            ? 'Une question sur une visite privée, les disponibilités des musées ou un groupe ? Écrivez à notre bureau de Casablanca.'
            : 'Questions about group inquiries, confirmed matchday hospitality, or museum status? Write to our Casablanca desk.'}
        </p>
      </div>

      <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 space-y-4">
              <div className="flex items-center gap-2 text-[#087A42]">
                <CheckCircle2 className="w-6 h-6" />
                <h2 className="font-display text-3xl uppercase text-[#242421]">
                  {language === 'fr' ? 'MESSAGE ENVOYÉ (DÉMO)' : 'INQUIRY RECEIVED (DEMO)'}
                </h2>
              </div>
              <p className="text-sm text-[#242421]/75 leading-relaxed">
                {language === 'fr'
                  ? `Merci ${name}. Votre message concernant « ${subject} » a bien été enregistré dans cette démonstration.`
                  : `Thank you, ${name}. Your note regarding "${subject}" has been recorded in this frontend demonstration.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-5 py-2.5 border border-[#242421] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                {language === 'fr' ? 'Envoyer un autre message' : 'Send Another Note'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {language === 'fr' ? 'Nom complet' : 'Full Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                    {language === 'fr' ? 'Adresse e-mail' : 'Email Address'} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                  {language === 'fr' ? 'Sujet' : 'Topic'}
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                >
                  <option value="Experience Inquiry">
                    {language === 'fr' ? 'Demande sur une expérience' : 'Experience Inquiry'}
                  </option>
                  <option value="VIP Matchday">VIP Matchday</option>
                  <option value="Group & Media">
                    {language === 'fr' ? 'Groupe & Presse' : 'Private Groups & Press'}
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#242421]/70 block">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#242421]/25 bg-[#F4F0E7]/35 text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 bg-[#242421] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#087A42] transition-colors cursor-pointer"
              >
                {language === 'fr' ? 'Envoyer le Message' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        {/* Placeholder Casablanca Contact Info */}
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#242421]/15 p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl uppercase text-[#242421]">
            {language === 'fr' ? 'BUREAU DE CASABLANCA (EXEMPLE)' : 'CASABLANCA DESK (PLACEHOLDER)'}
          </h2>
          <div className="space-y-4 text-sm text-[#242421]/80">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#087A42] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#242421]">Quartier Gautier</p>
                <p>18 Rue Jean Jaurès (Placeholder Office), Casablanca 20250, Morocco</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#D62832] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#242421]">Email</p>
                <p className="font-mono text-xs">hello@rojoverde-example.ma</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#242421] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#242421]">
                  {language === 'fr' ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                </p>
                <p className="font-mono text-xs">+212 5 22 00 00 00 (Placeholder)</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-[#242421]/60 pt-4 border-t border-[#242421]/10">
            {language === 'fr'
              ? 'Horaires indicatifs : Lundi – Samedi, 09h30 – 18h30 (GMT+1).'
              : 'Desk hours: Monday – Saturday, 09:30 – 18:30 (GMT+1).'}
          </p>
        </div>
      </div>
    </div>
  );
}
