import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin();

// Résumés d'actualité recopiés, retirés le 23/12/2026 : leurs adresses renvoient vers le blog.
const RETIRED_FR_NEWS = [
  'andreas-bockli-swiss-post-digital-government-lavenir-de-ladm-2026-09-17',
  'andreas-bockli-swiss-post-digital-government-lavenir-de-ladm-2026-09-18',
  'andreas-bockli-swiss-post-digital-government-lavenir-de-ladm',
  'apple-pencil-neues-modell-im-kommenden-jahr',
  'apple-presente-ses-nouveaux-mac-mini-et-mac-studio-tailles-p',
  'apple-watch-neue-details-zu-series-12-und-ultra-4',
  'avec-muse-meta-ouvre-ses-capacites-agentiques-au-grand-publi',
  'bamboo-confluence-co-atlassian-schliet-100-sicherheitslucken',
  'china-droht-usa-im-streit-um-humanoide-roboter',
  'claude-code-erhalt-zugriff-auf-iphone-simulator',
  'cloudflare-eigene-oauth-apps-jetzt-fur-alle-entwickler',
  'corelink-le-mpc-defend-le-bilan-de-son-projet-a-16-millions-',
  'des-garde-fous-pour-les-mineurs-un-cap-pour-lia-les-priorite',
  'die-bilder-der-woche-32-farbwirbel-und-grafische-momentaufna',
  'die-natur-der-dinge-die-galeriebilder-der-woche-33',
  'dritte-entwickler-beta-von-ios-27-das-ist-neu',
  'dystopie-abstraktion-und-stille-details-die-bilder-der-woche',
  'gamescom-spiele-fur-alle-indie-highlights-auf-der-gamescom',
  'girocard-mit-rekordzahlen-kontaktlos-boomt',
  'gitlab-192-kotlin-feiert-geburtstag-unity-cli',
  'google-kappt-tenor-zugang-apps-mussen-gif-suche-ersetzen',
  'google-reduziert-preis-fur-ai-plus-abo-und-verdoppelt-speich',
  'heise-angebot-ix-workshop-claude-code-in-der-praxis-effizien',
  'heise-angebot-ix-workshop-keycloak-der-fundierte-einstieg-in',
  'heise-angebot-ix-workshop-linux-server-absichern-effektiv-un',
  'heise-angebot-ix-workshop-nach-dem-einbruch-digital-forensic',
  'heise-angebot-ix-workshop-passwortlose-authentifizierung-mit',
  'heise-angebot-ix-workshop-spurensicherung-nach-m365-angriff-',
  'heise-angebot-mit-dem-ipad-produktiv-notizen-pages-erinnerun',
  'heise-angebot-security-deep-dive-zweiteiliges-webinar-zu-kub',
  'heise-erstellen-und-verwenden-von-annotations-in-java-teil-1',
  'heise-graph-trifft-lakehouse-praxisbericht-zur-analytischen-',
  'heise-ki-ohne-cloud-so-nutzen-sie-amd-lemonade-auf-ryzen-pro',
  'heise-ki-verrat-die-stimmung-im-horbuch-schon-vor-dem-reinho',
  'heise-mdm-aus-der-cloud-so-funktioniert-der-umstieg-auf-micr',
  'heise-smart-tag-von-rossmann-im-test-airtag-alternative-mit-',
  'huawei-ict-day-2026-une-infrastructure-numerique-pour-un-ave',
  'ibm-et-lockheed-martin-creent-un-hub-quantique-a-lepfz',
  'ifa-modulares-notebook-vero-acer-eifert-framework-nach-lasst',
  'ipados-watchos-macos-tvos-diese-gerate-fallen-aus-den-27er-v',
  'irankrieg-und-berliner-sparplane-losen-solarboom-aus',
  'irans-vizeprasident-erklart-internetsperren-fur-gescheitert',
  'la-start-up-romande-giottoai-deploie-une-version-cloud-gratu',
  'lancement-de-muse-image-un-modele-visuel-agentique-signe-met',
  'le-bechtle-it-forum-celebre-ses-dix-ans-autour-de-lia-de-la-',
  'le-conseil-federal-donne-son-feu-vert-aux-essais-de-vote-ele',
  'linux-72-neuer-kernel-bringt-performance-optimierung',
  'macbook-air-verfugbarkeitsprobleme-bei-apples-beliebtem-note',
  'microsoft-compte-remplacer-les-applications-par-des-agents-i',
  'microsoft-copilot-va-faire-son-entree-au-cycle-dorientation-',
  'microsoft-patchday-neuer-rekord-mit-622-gefixten-schwachstel',
  'mojo-wird-open-source-python-ahnliche-sprache-fur-cpus-und-g',
  'mortal-shell-2-angespielt-ostereier-suche-im-soulslike-forma',
  'nasa-raumt-bodenstation-bei-madrid-wegen-waldbrand',
  'neuer-sw-film-drohnen-jagd-und-adobes-ki-offensive-news-der-',
  'ovhcloud-investit-jusqua-200-millions-deuros-dans-ses-propre',
  'preise-fur-dienste-apple-zieht-preise-an-deutschland-betroff',
  'range-rover-electric-luxus-suv-kommt-mit-800-volt-technik-un',
  'schweizer-rustungsunternehmen-ruag-zahlt-losegeld-an-cyberga',
  'software-testing-autismus-im-software-testing-bereich',
  'stefanini-technology-et-linsead-etendent-leur-partenariat',
  'studie-gewinn-je-auto-sinkt-deutlich',
  'tap-to-share-google-macht-teilen-von-inhalten-zwischen-andro',
  'top-10-die-beste-warmebildkamera-furs-handy',
  'trust-valley-etend-son-programme-pour-les-pme-a-la-suisse-al',
  'video-das-passiert-mit-social-media-accounts-nach-dem-tod',
  'video-warum-ihr-keine-glasfaser-braucht',
  'vw-einigung-hoffnung-an-der-borse-sorge-an-den-standorten',
  'zuge-von-hamburg-nach-berlin-rollen-nach-sanierung-wieder',
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      // www → non-www: consolide l'autorité SEO (évite duplicate content)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.iapmesuisse.ch' }],
        destination: 'https://iapmesuisse.ch/:path*',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/quiz',
        destination: '/:locale/quiz/maturite-ia',
        permanent: true,
      },
      // Cannibalisation: piliers fusionnés dans le pilier canonique de même langue et intention
      {
        source: '/en/blog/ai-consulting-switzerland-buyers-guide-2026',
        destination: '/en/blog/ai-consulting-sme-switzerland-guide-2026',
        permanent: true,
      },
      {
        source: '/md/en/blog/ai-consulting-switzerland-buyers-guide-2026.md',
        destination: '/md/en/blog/ai-consulting-sme-switzerland-guide-2026.md',
        permanent: true,
      },
      {
        source: '/de/blog/ki-beratung-zuerich-kmu-entscheidungsleitfaden-2026',
        destination: '/de/blog/ki-beratung-kmu-schweiz-leitfaden-2026',
        permanent: true,
      },
      {
        source: '/md/de/blog/ki-beratung-zuerich-kmu-entscheidungsleitfaden-2026.md',
        destination: '/md/de/blog/ki-beratung-kmu-schweiz-leitfaden-2026.md',
        permanent: true,
      },
      // Cannibalisation: consolide Valais/Sion vers slug canonique
      {
        source: '/fr/blog/ia-pme-valais-sion',
        destination: '/fr/blog/ia-pme-valais-sion-2026',
        permanent: true,
      },
      {
        source: '/fr/blog/ia-pme-valais-sion-2026-04-14',
        destination: '/fr/blog/ia-pme-valais-sion-2026',
        permanent: true,
      },
      {
        source: '/:locale(de|en|it)/blog/ia-pme-valais-sion',
        destination: '/:locale/villes/sion',
        permanent: true,
      },
      {
        source: '/:locale(de|en|it)/blog/ia-pme-valais-sion-2026',
        destination: '/:locale/villes/sion',
        permanent: true,
      },
      {
        source: '/:locale(de|en|it)/blog/ia-pme-valais-sion-2026-04-14',
        destination: '/:locale/villes/sion',
        permanent: true,
      },
      // Cannibalisation: consolide formation IA PME
      {
        source: '/fr/blog/formation-ia-pme-suisse',
        destination: '/fr/blog/formation-ia-pme-suisse-2026',
        permanent: true,
      },
      {
        source: '/:locale(de|en|it)/blog/formation-ia-pme-suisse',
        destination: '/:locale/formation-ia-pme',
        permanent: true,
      },
      {
        source: '/:locale(de|en|it)/blog/formation-ia-pme-suisse-2026',
        destination: '/:locale/formation-ia-pme',
        permanent: true,
      },
      // Nettoyage crawl: anciens contenus de cadrage commercial vont directement vers contact
      {
        source: '/:locale(fr|de|en|it)/blog/budget-ia-pme-suisse',
        destination: '/:locale/contact',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/prix-formation-ia-pme-suisse-comparatif-cantons-chf',
        destination: '/:locale/contact',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/agents-ia-sur-mesure-pme-romandes-chf',
        destination: '/:locale/contact',
        permanent: true,
      },
      // Cannibalisation: consolide ROI IA PME
      {
        source: '/:locale(fr|de|en|it)/blog/roi-intelligence-artificielle-pme-transformation-digitale',
        destination: '/:locale/blog/roi-intelligence-artificielle-pme-suisse',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/aio-llm-citation-pme-suisse',
        destination: '/:locale/blog/citations-moteurs-ia-pme-suisse',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/google-2026-seo-aio-pme-suisse',
        destination: '/:locale/blog/google-2026-seo-moteurs-ia-pme-suisse',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/schema-article-faq-howto-aio-suisse',
        destination: '/:locale/blog/schema-article-faq-howto-suisse',
        permanent: true,
      },
      {
        source: '/:locale(fr|de|en|it)/blog/seo-suisse-french-aio-2026',
        destination: '/:locale/blog/seo-suisse-francophone-moteurs-ia-2026',
        permanent: true,
      },
      ...RETIRED_FR_NEWS.flatMap((slug) => [
        { source: `/fr/blog/${slug}`, destination: '/fr/blog', permanent: true },
        { source: `/md/fr/blog/${slug}.md`, destination: '/md/fr/blog.md', permanent: true },
      ]),
    ];
  },
};

export default withNextIntl(nextConfig);
