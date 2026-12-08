import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getAlternates } from '@/lib/metadata';
import ServiceCard from '@/components/ServiceCard';
import ClientJourney from '@/components/ClientJourney';
import CTA from '@/components/CTA';
import TrustRewiews from '@/components/TrustRewiews';
import Image from 'next/image';
import { buildHomeFaqSchema } from '@/lib/structured-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata.home' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: getAlternates(locale),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const tHero = await getTranslations({ locale, namespace: 'hero' });
  const tHome = await getTranslations({ locale, namespace: 'home' });
  const tServices = await getTranslations({ locale, namespace: 'services' });
  const tFormation = await getTranslations({ locale, namespace: 'formation' });
  const homeFaqSchema = buildHomeFaqSchema(locale);

  const testimonialsRaw = tFormation.raw('testimonials') as
    | { quote: string; name: string; role: string; company: string }[]
    | undefined;
  const testimonials = Array.isArray(testimonialsRaw) ? testimonialsRaw.slice(0, 3) : [];

  const whyItems = [
    { icon: '\u26A1', titleKey: 0 },
    { icon: '\uD83C\uDFAF', titleKey: 1 },
    { icon: '\uD83D\uDCA1', titleKey: 2 },
  ];

  const serviceCards = [
    {
      key: 'audit',
      icon: '\uD83D\uDD0D',
    },
    {
      key: 'training',
      icon: '\uD83D\uDCDA',
    },
    {
      key: 'integration',
      icon: '\uD83D\uDD27',
    },
    {
      key: 'strategy',
      icon: '\uD83D\uDCC8',
    },
  ] as const;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1B2A4A] px-4 py-16 sm:px-6 sm:py-28 lg:px-8">
        <Image
          src="/images/iapmesuisse-home-consultation-20260908.png"
          alt=""
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-white [hyphens:auto] sm:text-5xl lg:text-6xl">
            {tHero('title')}
          </h1>
          <p className="text-pretty mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-xl">
            {tHero('subtitle')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:bg-accent-dark hover:shadow-xl sm:w-auto sm:px-8"
            >
              {tHero('cta')}
            </Link>
            <Link
              href="/services"
              className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-white hover:text-primary sm:w-auto sm:px-8"
            >
              {tHero('secondary_cta')}
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              Conformité nLPD & AI Act
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              Service en 4 langues (FR · DE · IT · EN)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              Basé à Sion · Suisse romande, alémanique & Tessin
            </span>
          </div>
        </div>
      </section>

      {locale === 'fr' && <ClientJourney />}

      {/* Why AI Section */}
      <section className="bg-gray-light px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {tHome('why_title')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              {tHome('why_description')}
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 text-3xl">
                  {item.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold text-primary">
                  {tHome(`why_items.${item.titleKey}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {tHome(`why_items.${item.titleKey}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {tHome('services_title')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              {tServices('subtitle')}
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((card) => {
              const featuresRaw = tServices.raw(`${card.key}.features`);
              const features: string[] = Array.isArray(featuresRaw) ? featuresRaw : [];
              return (
                <ServiceCard
                  key={card.key}
                  title={tServices(`${card.key}.title`)}
                  description={tServices(`${card.key}.description`)}
                  icon={card.icon}
                  features={features}
                  ctaText={tServices('cta')}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {tHome('stats.title')}
          </h2>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-extrabold text-accent sm:text-5xl">
                  {tHome(`stats.items.${idx}.value`)}
                </div>
                <div className="mt-2 text-sm font-medium text-gray-300 sm:text-base">
                  {tHome(`stats.items.${idx}.label`)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {tFormation('testimonials_title')}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((tst, idx) => (
                <figure
                  key={idx}
                  className="flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex text-accent" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg key={s} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-gray-700">
                    &laquo; {tst.quote} &raquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-gray-200 pt-4">
                    <div className="text-sm font-bold text-primary">{tst.name}</div>
                    <div className="text-xs text-gray-600">{tst.role}</div>
                    <div className="text-xs text-gray-500">{tst.company}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Avis clients vérifiés (trustrewiews.ch) */}
      <section className="bg-gray-light px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold text-primary sm:text-3xl">{tHome('reviews_title')}</h2>
          <p className="mt-3 text-gray-700">{tHome('reviews_description')}</p>
          <div className="mt-8">
            <TrustRewiews siteKey="iapmesuisse-ch" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTA
        title={tHome('cta_title')}
        description={tHome('cta_description')}
        buttonText={tHome('cta_button')}
        href="/contact"
      />
    </>
  );
}
