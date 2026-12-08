'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

const NEEDS = [{id:'audit',label:'Faire le point avec un audit IA'},{id:'integration',label:'Automatiser une tâche ou relier mes outils'},{id:'formation',label:'Former mon équipe'},{id:'strategie',label:'Structurer mon projet IA'}];

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('41') && digits.length >= 3) {
    const local = digits.slice(2);
    const parts = [local.slice(0, 2), local.slice(2, 5), local.slice(5, 7), local.slice(7, 9)].filter(Boolean);
    return '+41 ' + parts.join(' ');
  }
  if (digits.startsWith('0') && digits.length > 1) {
    const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)].filter(Boolean);
    return parts.join(' ');
  }
  return raw;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 13;
}

export default function ContactForm() {
  const t = useTranslations('contact');
  const sending = useRef(false);
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [selectedNeed, setSelectedNeed] = useState('');
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const needField = useRef<HTMLSelectElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const previousStep = useRef(0);
  useEffect(() => {const value = new URLSearchParams(window.location.search).get('besoin');if(NEEDS.some(item => item.id === value)) setSelectedNeed(value!);}, []);
  useEffect(() => {if(previousStep.current !== step){previousStep.current = step;stepHeading.current?.focus();stepHeading.current?.scrollIntoView({block:'start'});}}, [step]);
  function advance(){if(!needField.current?.reportValidity() || !messageField.current?.reportValidity()) return;if(!messageField.current.value.trim()){messageField.current.focus();return;}setStep(1);}


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    website: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    if (name === 'phone') {
      const formatted = formatPhone(value);
      setFormData((prev) => ({ ...prev, phone: formatted }));
      setPhoneError(formatted.length > 3 && !isValidPhone(formatted) ? 'Format invalide — ex: +41 79 123 45 67' : '');
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    if(locale === 'fr' && step === 0){advance();return;}
    if(locale === 'fr' && (!NEEDS.some(item => item.id === selectedNeed) || !formData.message.trim())){setStep(0);return;}
    if (!isValidPhone(formData.phone)) {
      setPhoneError('Numéro requis — ex: +41 79 123 45 67');
      return;
    }
    setError('');
    sending.current = true;
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          website: formData.website,
          message: locale === 'fr' ? `Besoin : ${NEEDS.find(item => item.id === selectedNeed)?.label}\n\n${formData.message}` : formData.message,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success !== true) {
        throw new Error(data.error || 'Votre envoi n’a pas été confirmé.');
      }

      setSubmitted(true);
      try {
        if (window.localStorage.getItem('cookie-consent') === 'accepted') {
          const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
          analyticsWindow.gtag?.('event', 'generate_lead', {
            form_id: 'contact',
            method: 'contact_form',
          });
        }
      } catch {
        // Analytics must never interrupt an accepted contact request.
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      sending.current = false;
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <svg
          className="mx-auto h-12 w-12 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="mt-4 text-lg font-semibold text-green-800">
          {t('form.success')}
        </p>
      </div>
    );
  }

  if (locale === 'fr') {
    const inputClass = 'mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-offset-4 focus:border-[#1B2A4A] focus:outline-2 focus:outline-[#1B2A4A]';
    const need = NEEDS.find(item => item.id === selectedNeed);
    return (
      <form id="votre-projet" onSubmit={handleSubmit} className="scroll-mt-32 space-y-6" aria-labelledby="contact-step-title">
        <ol aria-label="Étapes de votre demande" className="flex gap-5 border-b border-slate-200 pb-5 text-sm">
          <li aria-current={step === 0 ? 'step' : undefined} className={step === 0 ? 'font-semibold text-[#1B2A4A]' : 'text-slate-500'}>1. Votre projet</li>
          <li aria-current={step === 1 ? 'step' : undefined} className={step === 1 ? 'font-semibold text-[#1B2A4A]' : 'text-slate-500'}>2. Vos coordonnées</li>
        </ol>
        <div>
          <h2 id="contact-step-title" ref={stepHeading} tabIndex={-1} className="scroll-mt-32 text-2xl font-semibold tracking-tight text-[#1B2A4A] outline-none">{step === 0 ? 'Parlez-nous de votre projet' : 'Comment pouvons-nous vous joindre ?'}</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{step === 0 ? 'Quelques phrases suffisent. Inutile de connaître les outils ou le vocabulaire de l’IA.' : 'Vérifiez votre projet, puis indiquez vos coordonnées pour poursuivre l’échange.'}</p>
        </div>
        {step === 0 ? <>
          <div><label htmlFor="contact-need" className="font-medium text-[#1B2A4A]">Votre besoin <span className="text-slate-500">(requis)</span></label><select id="contact-need" ref={needField} required value={selectedNeed} onChange={e => setSelectedNeed(e.target.value)} className={inputClass}><option value="">Choisir un besoin</option>{NEEDS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div>
          <div><label htmlFor="message" className="font-medium text-[#1B2A4A]">Que souhaitez-vous améliorer ? <span className="text-slate-500">(requis)</span></label><textarea ref={messageField} id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} placeholder="Ex. Nous passons beaucoup de temps à répondre aux mêmes demandes clients. Nous utilisons Outlook et un CRM." className={inputClass} /><p className="mt-2 text-sm leading-relaxed text-slate-500">Votre activité, une tâche à améliorer et vos outils actuels, si vous les connaissez. Évitez les données confidentielles.</p></div>
          <button type="button" onClick={advance} className="min-h-12 w-full rounded-xl bg-[#1B2A4A] px-5 py-3 font-semibold text-white hover:bg-[#2a3f6e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2A4A]">Continuer vers mes coordonnées →</button>
          <p className="text-sm text-slate-500">Cette étape n’envoie aucune demande.</p>
        </> : <>
          <section aria-label="Récapitulatif de votre projet" className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="font-semibold text-[#1B2A4A]">Votre projet</h3><p className="mt-2 font-medium text-slate-800">{need?.label}</p><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600">{formData.message}</p><button type="button" onClick={() => setStep(0)} className="mt-3 min-h-11 text-sm font-semibold text-[#1B2A4A] underline underline-offset-4">Modifier mon projet</button>
          </section>
          <div><label htmlFor="name" className="font-medium">Nom et prénom <span className="text-slate-500">(requis)</span></label><input id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} className={inputClass} /></div>
          <div><label htmlFor="email" className="font-medium">Adresse e-mail <span className="text-slate-500">(requis)</span></label><input id="email" type="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} className={inputClass} /></div>
          <div><label htmlFor="phone" className="font-medium">Téléphone <span className="text-slate-500">(requis)</span></label><input id="phone" type="tel" name="phone" autoComplete="tel" required value={formData.phone} onChange={handleChange} placeholder="+41 79 123 45 67" aria-invalid={Boolean(phoneError)} aria-describedby={phoneError ? 'contact-phone-error' : undefined} className={inputClass} />{phoneError && <p id="contact-phone-error" role="alert" className="mt-2 text-sm text-red-700">{phoneError}</p>}</div>
          <details className="rounded-xl border border-slate-200 p-4"><summary className="min-h-11 cursor-pointer font-medium text-[#1B2A4A]">Ajouter mon entreprise et mon site <span className="font-normal text-slate-500">(facultatif)</span></summary><div className="mt-4 space-y-5"><div><label htmlFor="company">Entreprise</label><input id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} className={inputClass} /></div><div><label htmlFor="website">Site web</label><input id="website" type="url" name="website" autoComplete="url" value={formData.website} onChange={handleChange} placeholder="https://votre-entreprise.ch" className={inputClass} /></div></div></details>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800">{error}</p>}
          <button type="submit" disabled={loading} className="min-h-12 w-full rounded-xl bg-[#CC0000] px-5 py-3 font-semibold text-white hover:bg-[#a80000] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CC0000]">{loading ? 'Envoi de votre demande…' : 'Envoyer ma demande'}</button>
          <p className="text-sm leading-relaxed text-slate-500">Vos coordonnées servent à vous répondre au sujet de ce projet.</p>
        </>}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-sm font-medium text-[#1B2A4A]"
        >
          {t('form.name')}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder={t('form.name_placeholder')}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-medium text-[#1B2A4A]"
        >
          {t('form.email')}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder={t('form.email_placeholder')}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20"
        />
      </div>

      {/* Phone + Company */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-[#1B2A4A]">
            Téléphone <span className="text-[#FF0000]">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+41 79 123 45 67"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-gray-900 transition-colors focus:outline-none focus:ring-2 ${phoneError ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : 'border-gray-300 focus:border-[#FF0000] focus:ring-[#FF0000]/20'}`}
          />
          {phoneError && <p className="mt-1 text-xs text-red-500">{phoneError}</p>}
        </div>
        <div>
          <label htmlFor="company" className="mb-1 block text-sm font-medium text-[#1B2A4A]">
            {t('form.company')}
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder={t('form.company_placeholder')}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20"
          />
        </div>
      </div>

      {/* Website */}
      <div>
        <label htmlFor="website" className="mb-1 block text-sm font-medium text-[#1B2A4A]">
          Site web de votre entreprise
        </label>
        <input
          type="url"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://votre-entreprise.ch"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-1 block text-sm font-medium text-[#1B2A4A]"
        >
          {t('form.message')}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={t('form.message_placeholder')}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-[#FF0000]/20"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-red-700 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? '...' : t('form.submit')}
      </button>
    </form>
  );
}
