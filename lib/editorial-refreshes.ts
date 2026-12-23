// Actual substantive editorial refreshes. Keep publication dates unchanged.
// This registry is shared by Article dateModified and sitemap lastModified.
const editorialRefreshDates: Readonly<Record<string, string>> = {
  'de/ki-fuer-kmu-schweiz-leitfaden-2026': '2026-12-19',
  'fr/claude-security-securite-pme-suisses': '2026-12-15',
  'fr/ia-restauration-pme-suisses': '2026-12-15',
  'en/ia-restauration-pme-suisses': '2026-12-15',
  'it/ia-restauration-pme-suisses': '2026-12-15',
  'en/gestion-securisee-appareils-mobiles-pme-suisse': '2026-12-15',
  'it/impact-innovation-puces-ai-pme-suisses': '2026-12-15',
  'de/claude-security-securite-pme-suisses': '2026-12-15',
  'de/ia-restauration-pme-suisses': '2026-12-15',
  'fr/innovation-cheque-innosuisse-guide': '2026-12-10',
  'fr/accompagnement-pme-ia-marketing-suisse-2026': '2026-12-10',
  'fr/strategie-ia-pme-suisse-2026': '2026-12-10',
  'de/prozessautomatisierung-kmu-schweiz-guide-2026': '2026-12-20',
  'en/ai-consultant-lugano-ticino-guide-2026': '2026-12-09',
  'de/it-trends-kmu-schweiz-2026': '2026-12-09',
  'en/agence-ia-pme-suisse-comparatif': '2026-12-09',
  'de/ai-tools-fuer-kmu-schweiz-vergleich-2026': '2026-12-09',
  'en/outils-ia-gratuits': '2026-12-09',
  'en/outils-ia-pme-suisses': '2026-12-09',
  'en/digital-health-accelerator-switzerland': '2026-12-09',
  'en/medtech-accelerator-switzerland-guide': '2026-12-09',
  'fr/ia-fiduciaire-comptable-suisse-guide-2026': '2026-11-15',
  'de/ia-subventions-aides-digitalisation-pme-suisse-2026': '2026-11-23',
  'fr/ia-subventions-aides-digitalisation-pme-suisse-2026': '2026-11-15',
  'fr/agence-seo-suisse-romande-ia': '2026-11-15',
};

export function getEditorialRefreshDate(locale: string, slug: string): string | undefined {
  return editorialRefreshDates[`${locale}/${slug}`];
}
