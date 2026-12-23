import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getAlternates } from '@/lib/metadata';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTA from '@/components/CTA';
import Image from 'next/image';

import { automationContent as T, automationUi as UI } from '@/lib/automation-locales';
import { automationLocaleRevisionDate } from '@/lib/automation-locales/revision';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  const titles: Record<string, string> = {
    fr: 'Automatisation IA pour PME suisses | IAPME Suisse',
    de: 'KI-Automatisierung für Schweizer KMU: vollständiger Leitfaden 2026 | IAPME Suisse',
    en: 'AI automation for Swiss SMEs: complete guide 2026 | IAPME Suisse',
    it: 'Automazione IA per PMI svizzere: guida completa 2026 | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Automatisation IA pour PME suisses : qualification de demandes, relances, rendez-vous, documents et veille commerciale. Méthode, garde-fous et conformité nLPD.',
    de: 'KI-Automatisierung für Schweizer KMU: konkrete Abläufe, menschliche Kontrolle und nDSG-Rahmen.',
    en: 'AI automation for Swiss SMEs: practical workflows, human oversight and nFADP considerations.',
    it: 'Automazione IA per PMI svizzere: flussi pratici, controllo umano e aspetti nLPD.',
  };

  return {
    title: { absolute: titles[locale] ?? titles.fr },
    description: descs[locale] ?? descs.fr,
    alternates: getAlternates(locale, '/automatisation-ia-pme-suisse'),
    openGraph: {
      title: titles[locale] ?? titles.fr,
      description: descs[locale] ?? descs.fr,
      type: 'article',
      locale,
      images: [
        {
          url: 'https://iapmesuisse.ch/images/iapmesuisse-home-consultation-20260908.png',
          width: 1200,
          height: 630,
          alt: 'IAPME Suisse – IA pour PME suisses',
        },
      ],
    },
  };
}

const localizedInternalLinks: Record<string, Record<string, string>> = {
  de: {
    '/blog/ki-beratung-kmu-schweiz-guide-2026': '/blog/ki-beratung-kmu-schweiz-leitfaden-2026',
    '/blog/ia-generative-pme-suisses-guide-2026': '/blog/generative-ki-kmu-schweiz-guide-2026',
    '/blog/cloud-migration-pme-suisse-guide-2026': '/blog/cloud-migration-kmu-schweiz-guide-2026',
  },
  en: {
    '/blog/ki-beratung-kmu-schweiz-guide-2026': '/blog/ai-consulting-sme-switzerland-guide-2026',
    '/blog/ia-generative-pme-suisses-guide-2026': '/blog/generative-ai-swiss-sme-guide-2026',
    '/blog/cloud-migration-pme-suisse-guide-2026': '/blog/cloud-migration-swiss-sme-guide-2026',
  },
  it: {
    '/blog/ki-beratung-kmu-schweiz-guide-2026': '/blog/consulenza-ia-pmi-svizzera-guida-2026',
    '/blog/ia-generative-pme-suisses-guide-2026': '/blog/ia-generativa-pmi-svizzera-guida-2026',
    '/blog/cloud-migration-pme-suisse-guide-2026': '/blog/migrazione-cloud-pmi-svizzera-guida-2026',
  },
};

function resolveInternalLink(locale: string, href: string) {
  return localizedInternalLinks[locale]?.[href] ?? href;
}

export default async function AutomatisationPillarPage({ params }: Props) {
  const { locale } = await params;
  const tData = T[locale as keyof typeof T] ?? T.fr;
  const uiData = UI[locale as keyof typeof UI] ?? UI.fr;
  const pageUrl = `https://iapmesuisse.ch/${locale}/automatisation-ia-pme-suisse`;
  const documentLanguage = ({ fr: 'fr-CH', de: 'de-CH', en: 'en-CH', it: 'it-CH' } as Record<string,string>)[locale] ?? 'fr-CH';
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tHome = await getTranslations({ locale, namespace: 'home' });

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: tData.hero_title,
    inLanguage: documentLanguage,
    description: tData.hero_desc,
    author: {
      '@type': 'Person',
      name: 'Laurent Duplat',
      jobTitle: uiData.author_role,
      sameAs: [
        'https://www.linkedin.com/in/vocalisia/',
        'https://x.com/VocalisAi',
      ],
    },
    publisher: {
      '@type': 'Organization',
      name: 'IAPME Suisse',
      url: 'https://iapmesuisse.ch',
    },
    datePublished: '2026-05-08',
    dateModified: automationLocaleRevisionDate,
    mainEntityOfPage: pageUrl,
    url: pageUrl,
    citation: [uiData.study_url, uiData.regulator_url],
    image: 'https://iapmesuisse.ch/images/iapmesuisse-automatisation-ia-pme-pilier-20260912.png',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: documentLanguage,
    mainEntity: tData.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumbs */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: t('home'), href: '/' },
            { label: tData.breadcrumbLabel },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="bg-white px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF0000]">
            {uiData.guide_label}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1B2A4A] sm:text-5xl">
            {tData.hero_title}
            <span className="mt-2 block text-2xl font-semibold text-[#FF0000] sm:text-3xl">
              {tData.hero_subtitle}
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {tData.hero_desc}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#FF0000] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
            >
              {tData.cta_audit}
            </Link>
            <Link
              href="/consulting"
              className="inline-flex items-center justify-center rounded-lg border border-[#1B2A4A] px-6 py-3 text-sm font-semibold text-[#1B2A4A] transition-colors hover:bg-[#1B2A4A] hover:text-white"
            >
              {tData.cta_consulting}
            </Link>
          </div>
          <figure className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
            <Image
              src="/images/iapmesuisse-automatisation-ia-pme-pilier-20260912.png"
              alt={uiData.image_alt}
              width={1672}
              height={940}
              className="h-auto w-full object-cover"
              priority
            />
            <figcaption className="px-4 py-3 text-xs leading-relaxed text-gray-600">
              {uiData.image_caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Section 1 — Définition */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s1_title}</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">{tData.s1_p1}</p>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{tData.s1_p2}</p>
        </div>
      </section>

      {/* Section 2 — Outils */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s2_title}</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left">
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{uiData.tool}</th>
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{uiData.main_use}</th>
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{uiData.deployment}</th>
                </tr>
              </thead>
              <tbody>
                {tData.s2_tools.map((tool, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-[#1B2A4A]">
                      {tool.name}
                      {tool.star && (
                        <span className="ml-2 rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-700">
                          {uiData.data_law}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{tool.use}</td>
                    <td className="px-4 py-3 text-gray-600">{tool.deployment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-gray-500">
              {tData.s2_star}
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 — Mesure */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s3_title}</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{tData.s3_desc}</p>

          {/* Stats grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tData.s3_stats.map((stat, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-white p-6">
                <p className="text-3xl font-extrabold text-[#FF0000]">{stat.value}</p>
                <p className="mt-1 font-semibold text-[#1B2A4A]">{stat.label}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.detail}</p>
              </div>
            ))}
          </div>

          {/* Cadre de mesure */}
          <div className="mt-10 rounded-2xl bg-[#1B2A4A] p-8 text-white">
            <h3 className="text-xl font-bold">{tData.s3_calc_title}</h3>
            <p className="mt-2 text-sm text-gray-300">{tData.s3_calc_desc}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-sm font-semibold text-gray-200">{uiData.scope_label}</p>
                <p className="mt-1 text-lg font-bold">{uiData.scope_title}</p>
                <p className="text-xs text-gray-400">{uiData.scope_detail}</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-sm font-semibold text-gray-200">{uiData.control_label}</p>
                <p className="mt-1 text-lg font-bold">{uiData.control_title}</p>
                <p className="text-xs text-gray-400">{uiData.control_detail}</p>
              </div>
              <div className="rounded-lg bg-[#FF0000]/80 p-4">
                <p className="text-sm font-semibold text-white">{uiData.decision_label}</p>
                <p className="mt-1 text-lg font-bold">{uiData.decision_title}</p>
                <p className="text-xs text-red-200">{uiData.decision_detail}</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              {uiData.measurement_note}{' '}
              <Link href="/blog/roi-intelligence-artificielle-pme-suisse" className="underline hover:text-white">
                {uiData.roi_link}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Section 4 — Spécificités suisses */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s4_title}</h2>

          <div className="mt-6 rounded-xl border-l-4 border-[#FF0000] bg-red-50 p-6">
            <h3 className="text-lg font-bold text-[#1B2A4A]">{tData.s4_nlpd_title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_nlpd}</p>
            <ul className="mt-4 space-y-2">
              {tData.s4_nlpd_tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-0.5 h-4 w-4 shrink-0 text-[#FF0000]">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-lg font-bold text-[#1B2A4A]">{tData.s4_multi_title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_multi}</p>
          </div>
        </div>
      </section>

      {/* Section 5 — Cas d'usage sectoriels */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s5_title}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {tData.s5_cases.map((c, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-white p-6">
                <p className="text-2xl">{c.icon}</p>
                <h3 className="mt-2 text-base font-bold text-[#1B2A4A]">{c.sector}</h3>
                <ul className="mt-3 space-y-1.5">
                  {c.uses.map((u, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 text-[#FF0000]">→</span>
                      {u}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-semibold text-green-700">{c.roi}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 text-sm leading-relaxed text-gray-700">
            <h3 className="font-bold text-[#1B2A4A]">{uiData.trust_title}</h3>
            <p className="mt-2">
              {uiData.trust_body}
            </p>
            <p className="mt-3 text-xs text-gray-500">
              {uiData.context_label}{' '}
              <a href={uiData.study_url} className="text-[#FF0000] hover:underline" rel="noreferrer">{uiData.study_label}</a>{' '}
              {uiData.study_summary}{' '}
              <a href={uiData.regulator_url} className="text-[#FF0000] hover:underline" rel="noreferrer">{uiData.regulator_label}</a>.{' '}
              {uiData.further_guidance}{' '}
              <Link href="/blog/nlpd-ia-obligations-pme" className="text-[#FF0000] hover:underline">{uiData.data_guide_link}</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6 — Roadmap 90 jours */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s6_title}</h2>
          <div className="mt-6 space-y-6">
            {tData.s6_phases.map((phase, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF0000] text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF0000]">{phase.phase}</p>
                    <h3 className="mt-0.5 text-lg font-bold text-[#1B2A4A]">{phase.title}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {phase.steps.map((step, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF0000]" />
                          {step}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs font-medium text-gray-500">
                      {uiData.deliverable_label} {phase.deliverable}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.faq_title}</h2>
          <div className="mt-6 space-y-4">
            {tData.faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-white p-6">
                <p className="font-semibold text-[#1B2A4A]">{faq.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maillage interne */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-lg font-bold text-[#1B2A4A]">{tData.internal_links_title}</h2>
          <ul className="mt-4 space-y-2">
            {tData.internal_links.map((link, i) => (
              <li key={i}>
                <Link
                  href={resolveInternalLink(locale, link.href) as '/consulting'}
                  className="flex items-center gap-2 text-sm text-[#FF0000] hover:underline"
                >
                  <span>→</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA final */}
      <CTA
        title={tHome('cta_title')}
        description={tHome('cta_description')}
        buttonText={tHome('cta_button')}
        href="/contact"
      />
    </>
  );
}
