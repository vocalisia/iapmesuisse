import type { MetadataRoute } from 'next';
import { automationLocaleRevisionDate } from '@/lib/automation-locales/revision';
import { getBlogPosts } from '@/lib/markdown';
import { getEditorialRefreshDate } from '@/lib/editorial-refreshes';
import { CANTONS } from '@/lib/cantons';
import { VILLES } from '@/lib/villes';
import { isPublicPricingSlug } from '@/lib/structured-data';
import { isNoindexArticle } from '@/lib/news-noindex';

const locales = ['fr', 'de', 'en', 'it'];
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://iapmesuisse.ch';
// `lastModified` must describe a content change, not the time the sitemap is rendered.
// A moving timestamp makes every URL look newly updated on each deployment and obscures
// the crawl signal for genuinely changed pages.
const siteStructureLastModified = new Date('2026-09-13T00:00:00.000Z');
// Real content-change dates for non-blog pages, keyed by `locale + path`.
// Only pages whose content actually changed are listed; everything else keeps the structure date.
const pageRefreshDates: Readonly<Record<string, string>> = {
  'de/ki-beratung-kmu-schweiz': '2026-12-09',
  'en/agence-ia-suisse': '2026-12-09',
  'de/cantons/zurich': '2026-12-10',
  'de/services/marketing-ia': '2026-12-10',
  'fr': '2026-12-10',
};

function getPageLastModified(locale: string, path: string): Date {
  const refreshed = pageRefreshDates[`${locale}${path}`];
  return refreshed ? new Date(`${refreshed}T00:00:00.000Z`) : siteStructureLastModified;
}

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

const excludedBlogSlugsByLocale: Record<string, Set<string>> = {
  de: new Set(['formation-ia-pme-suisse', 'ia-pme-valais-sion']),
  en: new Set(['formation-ia-pme-suisse', 'ia-pme-valais-sion']),
  it: new Set(['formation-ia-pme-suisse', 'ia-pme-valais-sion']),
};

const highIntentPages = new Set([
  '',
  '/services',
  '/services/generation-leads',
  '/services/marketing-ia',
  '/services/prise-de-rdv',
  '/formation-ia-pme',
  '/automatisation-ia-pme-suisse',
  '/agence-ia-suisse',
  '/ki-beratung-kmu-schweiz',
  '/chatbot-ia-entreprise-suisse',
  '/consulting',
  '/outils-ia',
  '/quiz/maturite-ia',
]);

const lowIntentPages = new Set([
  '/mentions-legales',
  '/politique-confidentialite',
  '/cgv',
  '/jeux-ia',
  '/jeux-ia/devine-ia',
  '/jeux-ia/prompt-master',
]);

const gscOpportunityBlogSlugs = new Set([
  'strategie-ia-pme-suisse-2026',
  'agence-ia-pme-suisse-comparatif',
  'formation-ia-pme-suisse',
  'ai-training-workshop-swiss-companies-2026',
  'outils-ia-ecosysteme-pme-suisse-2026',
  'outils-ia-pme-suisses',
  'ai-tools-fuer-kmu-schweiz-vergleich-2026',
  'ai-competitive-advantage-swiss-sme-2026',
  'transformation-digitale-ia-pme-romandes-etudes-cas-strategies-2026',
  'ai-consultant-lugano-ticino-guide-2026',
  'ia-assurance-courtage-suisse-guide-2026',
  'ai-consulting-sme-switzerland-guide-2026',
  'process-automation-sme-switzerland-2026',
  'automatisation-service-client-ia-suisse',
  'automatisation-processus-ia-guide-pratique-pme-suisses',
  'etudes-cas-pme-romandes-ia',
  'ki-beratung-kmu-schweiz-leitfaden-2026',
  'prozessautomatisierung-kmu-schweiz-guide-2026',
  'ki-marketing-beratung-kmu-schweiz-2026',
  'ki-workshop-schulung-unternehmen-schweiz-2026',
  'consulente-ia-lugano-ticino-guida-2026',
  'consulenza-ia-pmi-svizzera-guida-2026',
  'financer-projet-ia-pme-suisse-aides-guide-pilier-2026',
  'ki-weiterbildung-kmu-fuehrungskraefte-leitfaden-2026',
]);

function getPageChangeFrequency(page: string): ChangeFrequency {
  if (page === '' || page === '/blog') return 'weekly';
  if (highIntentPages.has(page)) return 'weekly';
  if (lowIntentPages.has(page)) return 'yearly';
  return 'monthly';
}

function getPagePriority(page: string) {
  if (page === '') return 1;
  if (highIntentPages.has(page)) return 0.95;
  if (page === '/blog') return 0.9;
  if (lowIntentPages.has(page)) return 0.35;
  if (page.startsWith('/ressources')) return 0.75;
  return 0.8;
}

function getBlogChangeFrequency(slug: string): ChangeFrequency {
  return gscOpportunityBlogSlugs.has(slug) ? 'weekly' : 'monthly';
}

function getBlogPriority(slug: string) {
  return gscOpportunityBlogSlugs.has(slug) ? 0.78 : 0.6;
}

const pages = [
  '',
  '/services',
  '/services/generation-leads',
  '/services/marketing-ia',
  '/services/prise-de-rdv',
  '/a-propos',
  '/blog',
  '/contact',
  '/cantons',
  '/villes',
  '/ressources',
  '/ressources/checklist-nlpd-ai-act',
  '/mentions-legales',
  '/politique-confidentialite',
  '/cgv',
  '/formation-ia-pme',
  '/automatisation-ia-pme-suisse',
  '/agence-ia-suisse',
  '/ki-beratung-kmu-schweiz',
  '/chatbot-ia-entreprise-suisse',
  '/consulting',
  '/newsletter',
  '/evenements-ia',
  '/outils-ia',
  '/temoignages',
  '/faq',
  '/partenaires',
  '/jeux-ia',
  '/jeux-ia/devine-ia',
  '/jeux-ia/prompt-master',
  '/quiz/maturite-ia',
  '/quiz/quel-outil-ia',
  '/quiz/test-connaissances',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: page === '/automatisation-ia-pme-suisse' ? new Date(automationLocaleRevisionDate+'T00:00:00.000Z') : getPageLastModified(locale, page),
        changeFrequency: getPageChangeFrequency(page),
        priority: getPagePriority(page),
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}${page}`])
          ),
        },
      });
    }
  }

  // Build per-locale slug sets to avoid declaring phantom URLs in sitemap.
  const localeSlugs: Record<string, Set<string>> = {};
  for (const locale of locales) {
    localeSlugs[locale] = new Set(
      getBlogPosts(locale)
        .map((p) => p.slug)
        .filter((slug) => !excludedBlogSlugsByLocale[locale]?.has(slug))
        .filter((slug) => !isPublicPricingSlug(slug))
    );
  }

  // Canton pages (9 cantons × 4 locales)
  for (const canton of CANTONS) {
    for (const locale of locales) {
      const isGscCantonOpportunity = canton.slug === 'zurich' && locale === 'de';
      entries.push({
        url: `${baseUrl}/${locale}/cantons/${canton.slug}`,
        lastModified: getPageLastModified(locale, `/cantons/${canton.slug}`),
        changeFrequency: isGscCantonOpportunity ? 'weekly' : 'monthly',
        priority: isGscCantonOpportunity ? 0.82 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/cantons/${canton.slug}`])
          ),
        },
      });
    }
  }

  // City pages (5 cities × 4 locales)
  for (const ville of VILLES) {
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}/villes/${ville.slug}`,
        lastModified: siteStructureLastModified,
        changeFrequency: 'monthly',
        priority: 0.75,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/villes/${ville.slug}`])
          ),
        },
      });
    }
  }

  for (const locale of locales) {
    for (const post of getBlogPosts(locale)) {
      const slug = post.slug;
      if (!localeSlugs[locale].has(slug)) continue;
      if (isNoindexArticle(locale, slug)) continue;
      // Only declare hreflang alternates for locales where the article actually exists.
      const availableLanguages = locales.filter((l) => localeSlugs[l].has(slug) && !isNoindexArticle(l, slug));
      const modifiedDate = getEditorialRefreshDate(locale, slug) ?? post.date;
      const articleLastModified = modifiedDate ? new Date(modifiedDate) : siteStructureLastModified;
      entries.push({
        url: `${baseUrl}/${locale}/blog/${slug}`,
        lastModified: Number.isNaN(articleLastModified.getTime())
          ? siteStructureLastModified
          : articleLastModified,
        changeFrequency: getBlogChangeFrequency(slug),
        priority: getBlogPriority(slug),
        alternates: {
          languages: Object.fromEntries(
            availableLanguages.map((l) => [l, `${baseUrl}/${l}/blog/${slug}`])
          ),
        },
      });
    }
  }

  return entries;
}
