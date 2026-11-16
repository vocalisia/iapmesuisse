// Actual substantive editorial refreshes. Keep publication dates unchanged.
// This registry is shared by Article dateModified and sitemap lastModified.
const editorialRefreshDates: Readonly<Record<string, string>> = {
  'fr/ia-fiduciaire-comptable-suisse-guide-2026': '2026-11-15',
  'fr/ia-subventions-aides-digitalisation-pme-suisse-2026': '2026-11-15',
  'fr/agence-seo-suisse-romande-ia': '2026-11-15',
};

export function getEditorialRefreshDate(locale: string, slug: string): string | undefined {
  return editorialRefreshDates[`${locale}/${slug}`];
}
