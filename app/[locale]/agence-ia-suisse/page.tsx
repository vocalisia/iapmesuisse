import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getAlternates, getPageTitle } from '@/lib/metadata';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTA from '@/components/CTA';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  const titles: Record<string, string> = {
    fr: 'Agence IA pour PME suisses : choisir le bon partenaire 2026 | IAPME Suisse',
    de: 'KI-Agentur für Schweizer KMU: den richtigen Partner wählen 2026 | IAPME Suisse',
    en: 'Choosing an AI agency in Switzerland: implementation-partner checklist for SMEs | IAPME Suisse',
    it: 'Agenzia IA per PMI svizzere: scegliere il partner giusto nel 2026 | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Agence IA pour PME suisses : critères de sélection, focus Lausanne/Genève, secteurs couverts, différence agence vs consultant. Guide expert pour choisir votre partenaire IA en Suisse en 2026.',
    de: 'KI-Agentur für Schweizer KMU: Auswahlkriterien, Fokus Lausanne/Genf, abgedeckte Branchen, Unterschied Agentur vs. Berater. Expertenratgeber zur Wahl Ihres KI-Partners in der Schweiz 2026.',
    en: 'How Swiss SMEs choose and hire an AI agency: eight checks before signing, agency vs consultant, delivery steps, data protection (FADP) and warning signs. Sources checked December 2026.',
    it: 'Agenzia IA per PMI svizzere: criteri di selezione, focus Losanna/Ginevra, settori coperti, differenza agenzia vs consulente. Guida esperta per scegliere il vostro partner IA in Svizzera nel 2026.',
  };

  return {
    title: getPageTitle(titles[locale] ?? titles.fr),
    description: descs[locale] ?? descs.fr,
    alternates: getAlternates(locale, '/agence-ia-suisse'),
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

const T = {
  fr: {
    breadcrumbLabel: 'Agence IA Suisse',
    hero_title: 'Agence IA pour PME suisses',
    hero_subtitle: 'Choisir le bon partenaire en 2026',
    hero_desc: "Le marché des agences IA en Suisse a explosé en 2024–2026. Résultat : il est difficile de distinguer les vraies expertises des offres marketing. Ce guide vous donne les 5 critères décisifs, le comparatif agence vs consultant, et un focus sur les marchés de Lausanne et Genève.",
    cta_audit: 'Demander un audit gratuit 30 min',
    cta_services: 'Voir nos services IA',
    s1_title: "Qu'est-ce qu'une agence IA pour PME ?",
    s1_p1: "Une agence IA pour PME est une structure qui combine conseil stratégique, intégration technique et production de contenu ou d'automatisations basées sur l'intelligence artificielle. Contrairement à un consultant indépendant, une agence dispose d'équipes pluridisciplinaires : consultants, développeurs, data analysts, experts conformité.",
    s1_p2: "En Suisse, on distingue trois catégories d'agences IA pour PME : les agences full-service (stratégie + déploiement + formation), les agences spécialisées par secteur (fintech, healthtech, tourisme, fiduciaire) et les agences marketing IA (contenu, publicité, SEO assistés par IA). Chacune répond à des besoins différents.",
    s1_p3: "Un chiffre clé : 67 % des PME romandes ayant travaillé avec une agence IA déclarent avoir atteint leurs objectifs d'automatisation en moins de 6 mois (enquête Digitalswitzerland 2025), contre 31 % pour les PME en auto-déploiement.",
    s2_title: '5 critères pour choisir votre agence IA en Suisse',
    s2_criteria: [
      {
        num: '01',
        title: 'Références vérifiables dans votre secteur',
        desc: "Demandez des études de cas avec résultats chiffrés (économies réalisées, heures gagnées, leads générés). Une agence IA sérieuse n'hésite pas à vous mettre en contact avec ses clients actuels. Méfiez-vous des portfolios avec uniquement des logos sans résultats.",
        icon: '📋',
      },
      {
        num: '02',
        title: 'Maîtrise native du marché suisse',
        desc: "Le marché suisse impose des contraintes spécifiques : multilinguisme FR/DE/IT/EN, conformité nLPD (loi fédérale sur la protection des données), culture d'entreprise suisse alémanique vs romande. Une agence qui n'opère pas nativement en Suisse ne peut pas délivrer les mêmes résultats.",
        icon: '🇨🇭',
      },
      {
        num: '03',
        title: 'Transparence sur les outils et fournisseurs',
        desc: "L'agence utilise-t-elle des outils SaaS tiers (OpenAI, Make, HubSpot) ou développe-t-elle des solutions propriétaires ? Héberge-t-elle les données en Suisse ? Les deux approches sont valides selon les besoins, mais la transparence est non-négociable.",
        icon: '🔍',
      },
      {
        num: '04',
        title: 'Plan de formation et de transfert de compétences',
        desc: "Une bonne agence IA ne crée pas de dépendance — elle transfère les compétences à vos équipes. Vérifiez que le mandat inclut des sessions de formation et de la documentation pour que vos collaborateurs puissent gérer et faire évoluer les outils IA de façon autonome.",
        icon: '🎓',
      },
      {
        num: '05',
        title: "Mode d'engagement aligné avec vos résultats",
        desc: "Audit, accompagnement ou déploiement progressif : le bon format dépend de vos objectifs, de vos données et de vos équipes. Exigez toujours des livrables définis, des jalons mesurables et une clause de sortie claire.",
        icon: '📊',
      },
    ],
    s3_title: 'Agence IA vs consultant IA indépendant : lequel choisir pour votre PME ?',
    s3_p1: "La question n'est pas \"qui est meilleur ?\" mais \"quel modèle correspond à votre projet ?\"",
    s3_comparison: [
      { aspect: 'Taille projet', agence: 'Projets complexes multi-processus', consultant: 'Projets ciblés 2–5 processus' },
      { aspect: 'Interlocuteurs', agence: 'Équipe dédiée (chef de projet + experts)', consultant: 'Interlocuteur unique, très disponible' },
      { aspect: 'Délai de mise en route', agence: '4–8 semaines (onboarding, brief)', consultant: '1–2 semaines (démarrage rapide)' },
      { aspect: 'Profondeur technique', agence: 'Développement sur mesure possible', consultant: 'Intégration d\'outils existants' },
      { aspect: 'Formation équipes', agence: 'Structurée, documentée', consultant: 'Informelle, au fil des sessions' },
      { aspect: 'Idéal pour', agence: 'PME 25–200 emp., transformation digitale globale', consultant: 'PME 5–40 emp., gains rapides' },
    ],
    s3_p2: "Pour une PME romande ou zurichoise de 10–30 employés cherchant à automatiser 3–5 processus et à former ses équipes, IAPME Suisse propose un modèle hybride : l'expertise d'une agence IA avec la réactivité et la proximité d'un consultant dédié.",
    s4_title: 'Focus Lausanne et Genève : le marché des agences IA en Suisse romande',
    s4_lausanne: "Lausanne est devenue un hub IA de référence en Europe francophone, grâce à l'EPFL, à son écosystème de startups deeptech et à la présence de multinationales. Les PME lausannoises opèrent dans un marché où la concurrence est forte — hôtellerie de luxe, medtech, finance privée, logistique. Les agences IA actives à Lausanne se spécialisent souvent dans ces verticales avec des solutions orientées données et conformité.",
    s4_geneve: "Genève concentre les sièges de grandes organisations internationales (ONU, OMS, CICR) qui créent un effet d'entraînement sur l'écosystème PME local. Les PME genevoises opèrent dans un contexte très international (anglais requis), avec des exigences de confidentialité élevées (finance privée, juridique, diplomatique). Les agences IA à Genève doivent maîtriser la conformité RGPD + nLPD simultanément.",
    s4_romande: "Au-delà de Lausanne et Genève, les PME du Valais, de Fribourg, de Neuchâtel et du Jura constituent un marché souvent sous-estimé avec un fort potentiel. Les secteurs les plus actifs : tourisme (Valais, Jura), agroalimentaire (Fribourg), industrie de précision (Neuchâtel, Arc jurassien).",
    s5_title: 'Secteurs couverts par les agences IA pour PME suisses',
    s5_sectors: [
      {
        sector: 'Commerce & retail',
        icon: '🛍',
        services: [
          'Personnalisation IA des offres et recommandations produits',
          'Chatbot e-commerce multilingue (FR/DE/IT/EN)',
          'Prévision des ventes et optimisation des stocks',
          'Marketing automation et email IA',
        ],
      },
      {
        sector: 'Hôtellerie & tourisme',
        icon: '🏔',
        services: [
          'Chatbot réservations multilingue 24h/24',
          'Revenue management automatisé',
          'Gestion des avis clients par IA',
          'Personnalisation des séjours',
        ],
      },
      {
        sector: 'Fiduciaires & services professionnels',
        icon: '📊',
        services: [
          'OCR et saisie comptable automatisée',
          'Génération automatique de rapports',
          'Veille réglementaire IA',
          'Classification et archivage de documents',
        ],
      },
      {
        sector: 'Artisanat & construction',
        icon: '🏗',
        services: [
          'Génération automatique de devis',
          'Chatbot IA pour qualification prospects',
          'Planification chantier assistée par IA',
          'Réponse automatique aux appels d\'offres publics',
        ],
      },
      {
        sector: 'Santé & médecine',
        icon: '🏥',
        services: [
          'Agent vocal IA pour prise de rendez-vous',
          'Rappels patients automatisés',
          'Transcription médicale automatique',
          'Gestion des dossiers par IA',
        ],
      },
      {
        sector: 'Marketing & communication',
        icon: '📢',
        services: [
          'Génération de contenu IA multilingue',
          'SEO automatisé et optimisation continue',
          'Publicité IA (Google, Meta, LinkedIn)',
          'Analyse concurrentielle automatisée',
        ],
      },
    ],
    faq_title: 'Questions fréquentes — Agence IA pour PME suisses',
    faqs: [
      {
        q: 'Quelle est la différence entre une agence IA et une agence de marketing digital classique ?',
        a: "Une agence de marketing digital classique utilise des outils standardisés (Google Ads, SEO, social media). Une agence IA intègre l'intelligence artificielle dans ses processus : automatisation des campagnes, génération de contenu par LLM, analyse prédictive des audiences, personnalisation en temps réel. La frontière tend à s'estomper — mais vérifiez toujours que l'IA est native dans la prestation, pas juste un argument marketing.",
      },
      {
        q: 'Une agence IA suisse est-elle toujours plus pertinente qu\'une agence étrangère ?',
        a: "Pas nécessairement. Les agences locales livrent souvent plus vite sur le marché suisse grâce au multilinguisme natif, au réseau local et à la conformité nLPD intégrée. Pour cadrer votre situation, demandez notre audit gratuit.",
      },
      {
        q: 'Combien de temps dure un mandat d\'agence IA pour une PME suisse ?',
        a: "Un mandat type pour une PME suisse s'étend sur 6 à 18 mois : 1–2 mois de diagnostic et configuration, 2–4 mois de déploiement et formation, puis une phase de maintenance et d'optimisation continue. Les premiers résultats mesurables apparaissent généralement dans les 30 à 60 premiers jours.",
      },
      {
        q: 'L\'agence IA assure-t-elle la conformité nLPD de ses déploiements ?',
        a: "C'est un critère de sélection critique. Exigez que la conformité nLPD soit intégrée dès la conception (privacy by design), pas ajoutée en fin de projet. IAPME Suisse intègre systématiquement : hébergement suisse/UE, registre des traitements, clause de sous-traitance nLPD-compatible, information des utilisateurs finals.",
      },
      {
        q: 'Peut-on travailler avec une agence IA suisse si ma PME est à Zürich ou en Suisse alémanique ?',
        a: "Oui. IAPME Suisse opère dans les 4 régions linguistiques. Nos mandats sont conduits en français, allemand ou italien selon la préférence du client. Toutes nos solutions sont testées et validées sur les trois marchés linguistiques suisses. Pour les PME zurichoises, nous proposons également des séances en présentiel.",
      },
    ],
    internal_links_title: 'Ressources complémentaires — Agence IA & marketing IA en Suisse',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'Automatisation IA pour PME suisses : guide complet 2026' },
      { href: '/consulting', label: 'Conseil IA pour PME — nos offres d\'accompagnement' },
      { href: '/services', label: 'Services IA pour PME suisses' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'Comparatif agences IA pour PME suisses 2026' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'Agence IA pour PME suisse : guide de sélection complet' },
      { href: '/contact', label: 'Audit gratuit 30 min — demander un rendez-vous' },
    ],
  },
  de: {
    breadcrumbLabel: 'KI-Agentur Schweiz',
    hero_title: 'KI-Agentur für Schweizer KMU',
    hero_subtitle: 'Den richtigen Partner wählen 2026',
    hero_desc: 'Der Markt der KI-Agenturen in der Schweiz ist 2024–2026 explodiert. Dieser Leitfaden gibt Ihnen die 5 entscheidenden Kriterien, einen Agentur-vs.-Berater-Vergleich und einen Fokus auf die Märkte Lausanne und Genf.',
    cta_audit: 'Kostenloses 30-min-Audit anfragen',
    cta_services: 'Unsere KI-Services ansehen',
    s1_title: 'Was ist eine KI-Agentur für KMU?',
    s1_p1: 'Eine KI-Agentur für KMU ist eine Struktur, die strategische Beratung, technische Integration und Produktion von IA-basierten Inhalten oder Automatisierungen kombiniert. Im Gegensatz zu einem unabhängigen Berater verfügt eine Agentur über multidisziplinäre Teams: Berater, Entwickler, Datenanalysten, Compliance-Experten.',
    s1_p2: 'In der Schweiz unterscheidet man drei Kategorien von KI-Agenturen für KMU: Full-Service-Agenturen (Strategie + Deployment + Schulung), branchenspezialisierte Agenturen (Fintech, Healthtech, Tourismus, Treuhand) und KI-Marketingagenturen (KI-gestützte Inhalte, Werbung, SEO). Jede deckt unterschiedliche Bedürfnisse ab.',
    s1_p3: 'Eine Schlüsselzahl: 67 % der Westschweizer KMU, die mit einer KI-Agentur zusammengearbeitet haben, geben an, ihre Automatisierungsziele in weniger als 6 Monaten erreicht zu haben (Digitalswitzerland-Umfrage 2025), gegenüber 31 % bei selbst deployenden KMU.',
    s2_title: '5 Kriterien für die Wahl Ihrer KI-Agentur in der Schweiz',
    s2_criteria: [
      {
        num: '01',
        title: 'Verifizierbare Referenzen in Ihrer Branche',
        desc: 'Verlangen Sie Fallstudien mit konkreten Ergebnissen (realisierte Einsparungen, gewonnene Stunden, generierte Leads). Eine seriöse KI-Agentur zögert nicht, Sie mit aktuellen Kunden in Kontakt zu bringen. Misstrauen Sie Portfolios mit nur Logos ohne Ergebnisse.',
        icon: '📋',
      },
      {
        num: '02',
        title: 'Native Beherrschung des Schweizer Marktes',
        desc: 'Der Schweizer Markt stellt spezifische Anforderungen: Mehrsprachigkeit FR/DE/IT/EN, nDSG-Konformität, Schweizer Unternehmenskultur (Deutschschweiz vs. Westschweiz). Eine Agentur, die nicht nativ in der Schweiz operiert, kann nicht dieselben Ergebnisse liefern.',
        icon: '🇨🇭',
      },
      {
        num: '03',
        title: 'Transparenz bei Tools und Anbietern',
        desc: 'Nutzt die Agentur SaaS-Tools von Drittanbietern (OpenAI, Make, HubSpot) oder entwickelt sie proprietäre Lösungen? Hostet sie Daten in der Schweiz? Beide Ansätze sind je nach Bedarf valide, aber Transparenz ist nicht verhandelbar.',
        icon: '🔍',
      },
      {
        num: '04',
        title: 'Schulungs- und Wissenstransferplan',
        desc: 'Eine gute KI-Agentur schafft keine Abhängigkeit — sie überträgt Kompetenzen an Ihre Teams. Stellen Sie sicher, dass das Mandat Schulungssessions und Dokumentation enthält, damit Ihre Mitarbeitenden die KI-Tools eigenständig verwalten und weiterentwickeln können.',
        icon: '🎓',
      },
      {
        num: '05',
        title: 'Ergebnisgebundener Projektumfang',
        desc: 'Klären Sie vor dem Start messbare Ergebnisse, Liefergegenstände, Verantwortlichkeiten und Ausstiegsklauseln. Ein KMU sollte keine KI-Mission starten, ohne klare Meilensteine, Governance und Erfolgskriterien.',
        icon: '📊',
      },
    ],
    s3_title: 'KI-Agentur vs. unabhängiger KI-Berater: Was für Ihr KMU wählen?',
    s3_p1: 'Die Frage lautet nicht "wer ist besser?", sondern "welches Modell passt zu Ihrem Projekt?"',
    s3_comparison: [
      { aspect: 'Projektgröße', agence: 'Komplexe Multi-Prozess-Projekte', consultant: 'Gezielte Projekte, 2–5 Prozesse' },
      { aspect: 'Ansprechpartner', agence: 'Dediziertes Team (PM + Experten)', consultant: 'Einziger Ansprechpartner, sehr verfügbar' },
      { aspect: 'Anlaufzeit', agence: '4–8 Wochen (Onboarding, Briefing)', consultant: '1–2 Wochen (Schnellstart)' },
      { aspect: 'Technische Tiefe', agence: 'Individualentwicklung möglich', consultant: 'Integration bestehender Tools' },
      { aspect: 'Team-Schulung', agence: 'Strukturiert, dokumentiert', consultant: 'Informell, laufend' },
      { aspect: 'Ideal für', agence: 'KMU 25–200 MA, gesamte digitale Transformation', consultant: 'KMU 5–40 MA, schnelle Gewinne' },
    ],
    s3_p2: 'Für ein Westschweizer oder Zürcher KMU mit 10–30 Mitarbeitenden, das 3–5 Prozesse automatisieren und Teams schulen möchte, bietet IAPME Suisse ein hybrides Modell: die Expertise einer KI-Agentur mit der Reaktionsfähigkeit und Nähe eines dedizierten Beraters.',
    s4_title: 'Fokus Lausanne und Genf: KI-Agenturen in der Westschweiz',
    s4_lausanne: 'Lausanne hat sich zu einem KI-Hub in der frankophonen Welt entwickelt, dank EPFL, seinem Deeptech-Startup-Ökosystem und der Präsenz multinationaler Unternehmen. Lausanner KMU operieren in einem wettbewerbsintensiven Markt — Luxushotellerie, Medtech, Privatfinanz, Logistik.',
    s4_geneve: 'Genf beherbergt die Sitze großer internationaler Organisationen (UNO, WHO, IKRK), die einen Sogeffekt auf das lokale KMU-Ökosystem erzeugen. Genfer KMU arbeiten in einem sehr internationalen Kontext mit hohen Vertraulichkeitsanforderungen (Privatfinanz, Recht, Diplomatie).',
    s4_romande: 'Über Lausanne und Genf hinaus bilden KMU aus dem Wallis, Freiburg, Neuenburg und dem Jura einen oft unterschätzten Markt mit hohem Potenzial. Aktivste Branchen: Tourismus (Wallis, Jura), Lebensmittel (Freiburg), Präzisionsindustrie (Neuenburg, Jurabogen).',
    s5_title: 'Von KI-Agenturen betreute Branchen in Schweizer KMU',
    s5_sectors: [
      {
        sector: 'Handel & Retail',
        icon: '🛍',
        services: [
          'KI-Personalisierung von Angeboten und Produktempfehlungen',
          'Mehrsprachiger E-Commerce-Chatbot (FR/DE/IT/EN)',
          'Umsatzprognose und Bestandsoptimierung',
          'Marketing-Automation und KI-E-Mail',
        ],
      },
      {
        sector: 'Hotellerie & Tourismus',
        icon: '🏔',
        services: [
          'Mehrsprachiger Buchungs-Chatbot 24h/24',
          'Automatisiertes Revenue Management',
          'KI-gestützte Kundenbewertungsverwaltung',
          'Aufenthalts-Personalisierung',
        ],
      },
      {
        sector: 'Treuhand & professionelle Dienstleistungen',
        icon: '📊',
        services: [
          'OCR und automatisierte Buchungseingabe',
          'Automatische Berichtsgenerierung',
          'KI-gestützte Regulierungsbeobachtung',
          'Dokumentenklassifizierung und -archivierung',
        ],
      },
      {
        sector: 'Handwerk & Bau',
        icon: '🏗',
        services: [
          'Automatische Offertgenerierung',
          'KI-Chatbot zur Interessentenqualifizierung',
          'KI-gestützte Baustellenplanung',
          'Automatische Antwort auf öffentliche Ausschreibungen',
        ],
      },
      {
        sector: 'Gesundheit & Medizin',
        icon: '🏥',
        services: [
          'KI-Sprachagent für Terminvereinbarungen',
          'Automatisierte Patientenerinnerungen',
          'Automatische medizinische Transkription',
          'KI-gestützte Aktenverwaltung',
        ],
      },
      {
        sector: 'Marketing & Kommunikation',
        icon: '📢',
        services: [
          'Mehrsprachige KI-Inhaltsgenerierung',
          'Automatisiertes SEO und kontinuierliche Optimierung',
          'KI-Werbung (Google, Meta, LinkedIn)',
          'Automatisierte Wettbewerbsanalyse',
        ],
      },
    ],
    faq_title: 'Häufige Fragen — KI-Agentur für Schweizer KMU',
    faqs: [
      {
        q: 'Was unterscheidet eine KI-Agentur von einer klassischen Digitalmarketing-Agentur?',
        a: 'Eine klassische Digitalmarketing-Agentur nutzt standardisierte Tools (Google Ads, SEO, Social Media). Eine KI-Agentur integriert künstliche Intelligenz nativ in ihre Prozesse: Kampagnenautomatisierung, LLM-Inhaltsgenerierung, prädiktive Zielgruppenanalyse, Echtzeit-Personalisierung.',
      },
      {
        q: 'Warum mit einer Schweizer KI-Agentur statt mit einem ausländischen Anbieter arbeiten?',
        a: 'Lokale Agenturen liefern auf dem Schweizer Markt schneller belastbare Ergebnisse: native Mehrsprachigkeit, lokales Netzwerk, integrierte nDSG-Konformität und bessere Abstimmung mit internen KMU-Prozessen. Für eine klare Einschätzung fordern Sie unser kostenloses Audit an.',
      },
      {
        q: 'Wie lange dauert ein KI-Agentur-Mandat für ein Schweizer KMU?',
        a: 'Ein typisches KMU-Mandat erstreckt sich über 6 bis 18 Monate: 1–2 Monate Diagnose und Konfiguration, 2–4 Monate Deployment und Schulung, dann eine Phase kontinuierlicher Wartung und Optimierung. Erste messbare Ergebnisse erscheinen in der Regel innerhalb der ersten 30 bis 60 Tage.',
      },
      {
        q: 'Gewährleistet die KI-Agentur die nDSG-Konformität ihrer Deployments?',
        a: 'Das ist ein kritisches Auswahlkriterium. Bestehen Sie darauf, dass die nDSG-Konformität von Anfang an integriert ist (Privacy by Design), nicht am Ende des Projekts hinzugefügt wird. IAPME Suisse integriert systematisch: Schweizer/EU-Hosting, Verarbeitungsverzeichnis, nDSG-konforme Unterauftragsklausel.',
      },
      {
        q: 'Kann man mit einer Westschweizer KI-Agentur arbeiten, wenn mein KMU in Zürich ist?',
        a: 'Ja. IAPME Suisse operiert in allen 4 Sprachregionen. Unsere Mandate werden je nach Kundenpräferenz auf Französisch, Deutsch oder Italienisch geführt. Alle unsere Lösungen werden auf den drei Schweizer Sprachmärkten getestet und validiert.',
      },
    ],
    internal_links_title: 'Weiterführende Ressourcen — KI-Agentur & KI-Marketing Schweiz',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'KI-Automatisierung für Schweizer KMU: vollständiger Leitfaden 2026' },
      { href: '/consulting', label: 'KI-Beratung für KMU — unsere Begleitungsangebote' },
      { href: '/services', label: 'KI-Services für Schweizer KMU' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'Vergleich KI-Agenturen für Schweizer KMU 2026' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'KI-Agentur für Schweizer KMU: vollständiger Auswahlratgeber' },
      { href: '/contact', label: 'Kostenloses Audit 30 min — Termin anfragen' },
    ],
  },
  en: {
    breadcrumbLabel: 'AI Agency Switzerland',
    hero_title: 'Choosing an AI agency in Switzerland',
    hero_subtitle: 'An implementation-partner checklist for SMEs',
    hero_desc: 'This page is for Swiss SMEs that already know which process they want to improve and now need someone to build, integrate and hand over the solution. It explains how AI agencies differ from consultants and software vendors, the eight points to check before signing, how a sound delivery mandate runs, and what Swiss data protection law already requires. Sources checked on 9 December 2026.',
    cta_audit: 'Request a free 30-min audit',
    cta_services: 'View our AI services',
    s1_title: 'What does an AI agency actually deliver?',
    s1_p1: 'In short: an AI agency turns a defined business need into a working system. Typical deliverables are a configured tool or automation, the connections to your existing software (CRM, accounting, e-mail, telephony), prompt and rule sets tested on your real documents, a documented handover and training for the people who will run it. A consultant mainly helps you decide what to do; an agency is hired to do it. Many firms offer both, so the useful question is which role a provider will take in your project and what you will own at the end.',
    s1_p2: 'Demand is growing but uneven. In AXA’s SME labour-market study, about 34% of 300 SMEs from German- and French-speaking Switzerland said in 2025 that they deliberately integrate AI into work processes, 37% were testing it and 29% were not using it; in 2026 the shares were 35%, 39% and 26%. In the canton of Zurich, the 2026 KMU ZH Monitor by Zürcher Kantonalbank (survey by ZHAW, 1,287 companies) found that missing know-how is the most frequently cited obstacle, named by 40% of firms. These are self-reported survey results: they show direction, not the size of the market.',
    s1_p3: 'For an SME this means two things. First, the bottleneck is rarely the technology itself but the time and skills needed to adapt processes around it, which is why handover and training matter as much as the build. Second, an agency is most useful once the problem is clear. If you are still deciding where AI could help, start with our guide to AI consulting for Swiss SMEs, linked below, and come back to this checklist when you are ready to commission work. Before contacting agencies, it helps to write down three numbers for the process you want to improve: how often it occurs per week or month, how long it takes today, and what a mistake costs in time, money or customer trust. These figures let you judge whether a proposal is proportionate, give the agency a baseline to measure against, and make it easier to compare offers that describe similar work in very different ways.',
    s2_title: 'Eight points to check before hiring an AI agency',
    s2_criteria: [
      {
        num: '01',
        title: 'A written problem statement before any proposal',
        desc: 'A serious agency restates your process, volumes and constraints in writing before it quotes. If the first meeting ends with a ready-made product demo and no questions about how work flows today, you are being sold a solution in search of a problem. Ask for the problem statement and check that it matches reality.',
        icon: '📋',
      },
      {
        num: '02',
        title: 'References you can verify',
        desc: 'Ask for two or three comparable projects, ideally with Swiss SMEs, and for the contact details of at least one client. Look for the starting situation, the metric that was measured and what did not work. Portfolios made of logos and percentages without context are not evidence.',
        icon: '🔎',
      },
      {
        num: '03',
        title: 'Data protection designed in, not bolted on',
        desc: 'The Federal Data Protection and Information Commissioner (FDPIC) has stated that the Data Protection Act in force since 1 September 2023 applies directly to AI-supported data processing. The agency should map which personal data go into which system, where they are processed, which processor agreements are needed and how people are informed.',
        icon: '🛡',
      },
      {
        num: '04',
        title: 'Disclosed vendor relationships',
        desc: 'Agencies are often partners of platforms they recommend. That is acceptable if it is transparent. Ask about commissions, partner status and in-house products, and ask to see at least one alternative approach with its trade-offs, for example a built-in feature of your existing software versus a separate automation platform.',
        icon: '🔍',
      },
      {
        num: '05',
        title: 'Acceptance criteria and a stop point',
        desc: 'The contract should define what “done” means: the baseline, the target, how it is measured and on which test cases. Equally important is an agreed point at which the project is stopped or redesigned if the target is not met. Without it, pilots tend to drift on without delivering value.',
        icon: '📏',
      },
      {
        num: '06',
        title: 'You own the accounts and configurations',
        desc: 'All tool accounts, API keys, workflows, prompts and documentation should belong to your company, not to the agency. Ask how you would continue if the relationship ended tomorrow. A system that only the agency can operate becomes expensive to change and risky to leave.',
        icon: '🔑',
      },
      {
        num: '07',
        title: 'Training and handover are deliverables',
        desc: 'Handover should be a line item with a date: documented processes, a named internal owner, training on your own cases and a short guide on what may and may not be entered into each tool. The 2026 Zurich survey points to know-how as the main obstacle, so this is where many projects succeed or fail.',
        icon: '🎓',
      },
      {
        num: '08',
        title: 'Swiss context and languages tested on real material',
        desc: 'If you serve customers in several language regions, ask the agency to test the solution on your own German, French or Italian e-mails, quotes and forms, including Swiss German phrasing and Swiss specifics such as QR-bills or VAT. Generic demos in English say little about performance on your documents.',
        icon: '🇨🇭',
      },
    ],
    s3_title: 'AI agency, AI consultant or software vendor: which partner fits?',
    s3_p1: 'The question is not who is better, but which role your project needs. The table below is an editorial guide, not a ranking; the actual offer is what counts. Many providers cover several roles, so ask which one they will take for you.',
    s3_comparison: [
      { aspect: 'Main focus', agence: 'Building and integrating solutions', consultant: 'Analysis, prioritisation, steering a pilot' },
      { aspect: 'Best when', agence: 'The process to improve is already clear', consultant: 'You do not yet know where AI fits' },
      { aspect: 'Typical team', agence: 'Project lead plus specialists', consultant: 'Usually one fixed contact' },
      { aspect: 'Main risk', agence: 'Scope grows, solution becomes complex', consultant: 'Recommendations are never implemented' },
      { aspect: 'Independence on tools', agence: 'Often oriented to preferred platforms', consultant: 'High if no vendor partnerships' },
      { aspect: 'What to demand', agence: 'Acceptance criteria, documentation, handover', consultant: 'Written decision paper with options' },
    ],
    s3_p2: 'A third option is the software vendor that adds AI features to a product you already use, such as accounting, CRM or helpdesk software. For many SMEs this is the simplest start because data and workflows are already in place; an agency then adds value mainly by configuring, connecting and training. A sound delivery mandate usually runs in five steps: discovery with the people who do the work, a written scope with acceptance criteria, a limited pilot measured against a baseline, a go/no-go decision that also looks at the cases where the AI was wrong, and a handover with documentation and an internal owner. If a proposal skips one of these steps, ask why. Two further points are often overlooked. First, the pilot group should include people who will actually use the system daily, not only managers, because their feedback reveals edge cases that test data miss. Second, the go/no-go decision should be taken on the measured results and an honest review of errors, not on how impressive the demo looked. Agencies that welcome this discipline tend to be the ones whose projects are still running a year later.',
    s4_title: 'Working with an AI agency in French-speaking Switzerland',
    s4_lausanne: 'The Lausanne area combines a strong research base around EPFL with many service, medtech, hospitality and logistics SMEs. For these firms, typical first projects are request triage, drafting standard replies, summarising documents and preparing quotes from templates. When a project has a genuine research component, for example developing a new inspection or analysis method with a university, Innosuisse’s innovation cheque can fund a preliminary study by a Swiss research partner with up to CHF 15,000 for organisations with fewer than 250 full-time employees. Rolling out existing software, by contrast, is usually not research and is not covered. Before a larger agency mandate, it is worth checking whether a shorter diagnostic, internal training or a built-in feature of software you already pay for would solve most of the problem: a good agency will tell you when that is the case.',
    s4_geneve: 'In Geneva, many SMEs work in international, confidential environments such as wealth management, legal services, trading and services to international organisations. Agencies working here should be explicit about where data are processed, which subcontractors are involved and how client confidentiality obligations are met. Expect to discuss data flows abroad early: the Data Protection Act requires an adequate level of protection in the destination country or appropriate safeguards. For firms bound by professional secrecy, such as lawyers, fiduciaries or medical practices, the agency should also explain how access by its own staff and subcontractors is limited and logged, and whether a fully local or Swiss-hosted setup is possible for the most sensitive data. Asking for a simple data-flow diagram at proposal stage is a quick way to see whether these questions have been thought through.',
    s4_romande: 'In Valais, Fribourg, Neuchâtel and the Jura arc, tourism, food production and precision industry dominate. Many firms have no IT department, so simplicity, clear ownership and compatibility with existing sector software matter more than technical sophistication. Ask the agency to show how the solution will be maintained by your own staff after handover, and keep the first project small enough to measure within a few weeks. In practice, the most robust first projects in these regions share three features: the process happens many times a week, the information already exists in digital form, and one person in the company has the time and authority to review outputs during the pilot. When one of these is missing, the right first step is often to fix the underlying process or data rather than to add AI on top of it.',
    s5_title: 'Typical agency projects by sector',
    s5_sectors: [
      {
        sector: 'Retail & commerce',
        icon: '🛍',
        services: [
          'Product information and description drafting',
          'Multilingual customer-service assistant with human escalation',
          'Order and stock exception alerts',
          'Segmented e-mail campaigns with review before sending',
        ],
      },
      {
        sector: 'Hospitality & tourism',
        icon: '🏔',
        services: [
          'Multilingual answers to booking questions',
          'Review monitoring and reply drafts',
          'Guest information summaries for staff',
          'Seasonal content preparation',
        ],
      },
      {
        sector: 'Accounting & professional services',
        icon: '📊',
        services: [
          'Document capture and classification',
          'Draft reports and client letters for review',
          'Regulatory change monitoring',
          'Searchable internal knowledge base',
        ],
      },
      {
        sector: 'Trades & construction',
        icon: '🏗',
        services: [
          'Quote drafts from templates and site notes',
          'Lead qualification before a call-back',
          'Job and site planning support',
          'Tender document summaries',
        ],
      },
      {
        sector: 'Healthcare practices',
        icon: '🏥',
        services: [
          'Appointment requests and reminders',
          'Administrative correspondence drafts',
          'Transcription support with professional review',
          'Strict separation of sensitive health data',
        ],
      },
      {
        sector: 'Marketing & communications',
        icon: '📢',
        services: [
          'Multilingual content drafts with editorial review',
          'Search and content performance analysis',
          'Campaign variant preparation',
          'Competitor content monitoring',
        ],
      },
    ],
    faq_title: 'Frequently asked questions — choosing an AI agency in Switzerland',
    faqs: [
      {
        q: 'What is an AI agency?',
        a: 'A provider that builds, integrates and hands over AI-based solutions for a defined business need: configured tools, automations, connections to existing software, tested prompts and training. It differs from a consultant, whose main output is a decision on what to do.',
      },
      {
        q: 'When should an SME hire an agency rather than a consultant?',
        a: 'When the process to improve is clear and what is missing is capacity to build and integrate. If you are still unsure where AI could help, start with an analysis; our guide to AI consulting for Swiss SMEs explains that step.',
      },
      {
        q: 'How do I compare proposals from several AI agencies?',
        a: 'Compare how precisely each one understood your process, which options it considered, how success will be measured, what you will own at the end and how handover is organised. A short, precise proposal with clear deliverables often says more than a long one with general promises.',
      },
      {
        q: 'Does Swiss data protection law apply to AI projects?',
        a: 'Yes. The FDPIC states that the Data Protection Act applies directly to AI-supported processing. Transparency, purpose limitation, data minimisation, security, processor agreements and rules on transfers abroad all apply as soon as personal data are involved.',
      },
      {
        q: 'Does Switzerland have an AI law?',
        a: 'Not yet. The Federal Council decided in 2025 to adopt the Council of Europe convention on AI with targeted, largely sector-specific amendments; according to its October 2026 update, the consultation is planned for 2027. Firms serving EU customers should also check whether the EU AI Act applies to them.',
      },
      {
        q: 'How long does a first agency project take?',
        a: 'A narrowly scoped pilot on one process, such as drafting replies to standard requests, can often be set up and tested within a few weeks. Projects with many integrations, sensitive data or changes to sector software take longer.',
      },
      {
        q: 'Who should own the accounts and configurations?',
        a: 'Your company. Tool accounts, API keys, workflows, prompts and documentation should be registered to you, so that you can continue with another provider or in-house if needed.',
      },
      {
        q: 'Can customer data be entered into AI tools?',
        a: 'Only if the purpose is clear, the people concerned are informed, the provider is bound by a processor agreement and any transfer abroad is permitted. Business versions of tools usually offer commitments on data use; free consumer versions are generally unsuitable for customer data.',
      },
      {
        q: 'What are warning signs in an AI agency offer?',
        a: 'Guaranteed results without analysis, percentages without sources, no information on data processing, accounts registered to the agency, no acceptance criteria and pressure to sign a long contract quickly.',
      },
      {
        q: 'Is there public funding for AI projects?',
        a: 'For projects with a research component, Innosuisse’s innovation cheque can fund a preliminary study with a Swiss research partner with up to CHF 15,000. Rolling out standard software is usually not research. Check current conditions directly with Innosuisse.',
      },
      {
        q: 'How do we measure whether the project worked?',
        a: 'Pick a metric you can already measure, such as minutes per quote or response time to requests, measure it before and after with the same method, count the time spent checking and correcting outputs, and record how often the AI was wrong.',
      },
      {
        q: 'What if the pilot shows no benefit?',
        a: 'That is a valid outcome. A good agency documents why, for example incomplete data, too many exceptions or low adoption, and recommends a different process, a different tool or no AI at all, instead of extending an unmeasured project.',
      },
      {
        q: 'Can an agency based in French-speaking Switzerland serve a company in Zurich?',
        a: 'Yes, most analysis, delivery and training can be done remotely, with on-site sessions where processes are complex. Check that the team works in the languages of your staff and customers. IAPME Suisse works with SMEs in all language regions.',
      },
      {
        q: 'Which processes are best suited to a first agency project?',
        a: 'Processes with many similar cases, clear rules and limited harm if an error occurs: sorting incoming e-mails, drafting standard replies, summarising notes, capturing documents or preparing quotes from templates. Decisions about people, credit or contracts, where a mistake directly affects someone, are better left for later and always need human review.',
      },
      {
        q: 'What should be in the contract with an AI agency?',
        a: 'Scope and deliverables, acceptance criteria and test cases, responsibilities on both sides, handling of personal and confidential data, a processor agreement where needed, ownership of accounts, configurations and texts, documentation and training obligations, support after go-live and the conditions for ending or extending the mandate.',
      },
      {
        q: 'How much of our time will the project need?',
        a: 'More than many SMEs expect. Plan for the people who do the work to join discovery sessions, provide example documents, test outputs during the pilot and attend training. A named internal owner with a few hours a week for the duration of the pilot is usually the difference between a tool that is used and one that is quietly abandoned.',
      },
      {
        q: 'Should we build a custom AI solution or use standard software?',
        a: 'For most SMEs, configuring standard software and connecting existing tools covers the need at lower risk. Custom development makes sense mainly when the process is a genuine competitive advantage, when no standard tool handles your data or language mix, or when integration requirements are unusual. Ask the agency to justify any custom build against a standard alternative.',
      },
      {
        q: 'How do we keep the solution working after handover?',
        a: 'Assign an internal owner, keep the documentation current, review a sample of outputs regularly, record errors and changes to the underlying process, and agree with the agency how updates to models or connected software will be handled. AI tools change frequently, so a short quarterly review is a sensible minimum.',
      },
      {
        q: 'Is this page the same as your AI consulting guide?',
        a: 'No. This page is a checklist for choosing and hiring an implementation partner. Our guide to AI consulting for Swiss SMEs covers the earlier step of deciding where AI can help. Both link to each other so you can move between them.',
      },
      {
        q: 'How should we prepare before the first meeting with an AI agency?',
        a: 'Write a one-page brief: the process you want to improve, how often it occurs, how long it takes today, which software and documents are involved, who will own the result internally and what a good outcome would look like in numbers. Add two or three anonymised example documents. You do not need to share personal data at this stage. A clear brief shortens discovery, makes proposals comparable and quickly shows which agencies listen carefully and which simply present their standard offer.',
      },
      {
        q: 'Do AI agencies use our data to train their models?',
        a: 'They should not without your explicit agreement. Ask which models and services the solution relies on, whether your inputs may be used to improve those models, how long data are retained and where. Get the answers in writing and check that they match the provider terms of the tools used.',
      },
      {
        q: 'Do our employees need training?',
        a: 'Yes, and early. Practical training on your own cases covers what may be entered into which tool, how to check outputs and when to escalate. Generic demonstrations rarely change day-to-day work.',
      },
    ],
    internal_links_title: 'Further resources — AI consulting and delivery in Switzerland',
    internal_links: [
      { href: '/blog/ai-consulting-sme-switzerland-guide-2026', label: 'AI consulting for Swiss SMEs: the complete guide' },
      { href: '/automatisation-ia-pme-suisse', label: 'AI automation for Swiss SMEs: workflows and controls' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'AI agencies for Swiss SMEs: comparison' },
      { href: '/consulting', label: 'Our support packages for SMEs' },
      { href: '/services', label: 'AI services for Swiss SMEs' },
      { href: '/contact', label: 'Free 30-min audit — book an appointment' },
    ],
  },
  it: {
    breadcrumbLabel: 'Agenzia IA Svizzera',
    hero_title: 'Agenzia IA per PMI svizzere',
    hero_subtitle: 'Scegliere il partner giusto nel 2026',
    hero_desc: "Il mercato delle agenzie IA in Svizzera è esploso nel 2024–2026. Questa guida vi fornisce i 5 criteri decisivi, un confronto agenzia vs consulente e un focus sui mercati di Losanna e Ginevra.",
    cta_audit: 'Richiedere un audit gratuito 30 min',
    cta_services: 'Vedere i nostri servizi IA',
    s1_title: "Cos'è un'agenzia IA per PMI?",
    s1_p1: "Un'agenzia IA per PMI è una struttura che combina consulenza strategica, integrazione tecnica e produzione di contenuti o automazioni basate sull'intelligenza artificiale. A differenza di un consulente indipendente, un'agenzia dispone di team pluridisciplinari: consulenti, sviluppatori, analisti di dati, esperti di conformità.",
    s1_p2: "In Svizzera si distinguono tre categorie di agenzie IA per PMI: agenzie full-service (strategia + deployment + formazione), agenzie specializzate per settore (fintech, healthtech, turismo, fiduciaria) e agenzie marketing IA (contenuti, pubblicità, SEO assistiti da IA). Ciascuna risponde a esigenze diverse.",
    s1_p3: "Un dato chiave: il 67% delle PMI della Svizzera romanda che hanno collaborato con un'agenzia IA dichiarano di aver raggiunto i loro obiettivi di automazione in meno di 6 mesi (indagine Digitalswitzerland 2025), contro il 31% per le PMI in auto-deployment.",
    s2_title: '5 criteri per scegliere la vostra agenzia IA in Svizzera',
    s2_criteria: [
      {
        num: '01',
        title: 'Referenze verificabili nel vostro settore',
        desc: "Richiedete studi di caso con risultati quantificati (risparmi realizzati, ore guadagnate, lead generati). Un'agenzia IA seria non esita a mettervi in contatto con i suoi clienti attuali. Diffidate dei portfolio con soli loghi senza risultati.",
        icon: '📋',
      },
      {
        num: '02',
        title: 'Padronanza nativa del mercato svizzero',
        desc: "Il mercato svizzero impone vincoli specifici: multilinguismo FR/DE/IT/EN, conformità nLPD, cultura aziendale svizzera tedesca vs romanda. Un'agenzia che non opera nativamente in Svizzera non può fornire gli stessi risultati.",
        icon: '🇨🇭',
      },
      {
        num: '03',
        title: 'Trasparenza sugli strumenti e i fornitori',
        desc: "L'agenzia utilizza strumenti SaaS di terze parti (OpenAI, Make, HubSpot) o sviluppa soluzioni proprietarie? Ospita i dati in Svizzera? Entrambi gli approcci sono validi in base alle esigenze, ma la trasparenza è non negoziabile.",
        icon: '🔍',
      },
      {
        num: '04',
        title: 'Piano di formazione e trasferimento di competenze',
        desc: "Una buona agenzia IA non crea dipendenza — trasferisce le competenze ai vostri team. Verificate che il mandato includa sessioni di formazione e documentazione affinché i vostri collaboratori possano gestire e far evolvere gli strumenti IA in modo autonomo.",
        icon: '🎓',
      },
      {
        num: '05',
        title: 'Perimetro di progetto allineato ai risultati',
        desc: "Prima di iniziare, chiarite risultati misurabili, deliverable, responsabilità e clausole di uscita. Una PMI non dovrebbe avviare una missione IA senza milestone, governance e criteri di successo chiari.",
        icon: '📊',
      },
    ],
    s3_title: "Agenzia IA vs consulente IA indipendente: quale scegliere per la vostra PMI?",
    s3_p1: 'La domanda non è "chi è migliore?" ma "quale modello corrisponde al vostro progetto?"',
    s3_comparison: [
      { aspect: 'Portata del progetto', agence: 'Progetti complessi multi-processo', consultant: 'Progetti mirati, 2–5 processi' },
      { aspect: 'Interlocutori', agence: 'Team dedicato (PM + esperti)', consultant: 'Interlocutore unico, molto disponibile' },
      { aspect: 'Tempo di avvio', agence: '4–8 settimane (onboarding, brief)', consultant: '1–2 settimane (avvio rapido)' },
      { aspect: 'Profondità tecnica', agence: 'Sviluppo personalizzato possibile', consultant: 'Integrazione di strumenti esistenti' },
      { aspect: 'Formazione team', agence: 'Strutturata, documentata', consultant: 'Informale, progressiva' },
      { aspect: 'Ideale per', agence: 'PMI 25–200 dip., trasformazione digitale globale', consultant: 'PMI 5–40 dip., guadagni rapidi' },
    ],
    s3_p2: "Per una PMI della Svizzera romanda o zurighese di 10–30 dipendenti che desidera automatizzare 3–5 processi e formare i propri team, IAPME Suisse propone un modello ibrido: l'expertise di un'agenzia IA con la reattività e la prossimità di un consulente dedicato.",
    s4_title: "Focus Losanna e Ginevra: il mercato delle agenzie IA in Svizzera romanda",
    s4_lausanne: "Losanna è diventata un hub IA di riferimento nel mondo francofono, grazie all'EPFL, al suo ecosistema di startup deeptech e alla presenza di multinazionali. Le PMI losannesi operano in un mercato altamente competitivo — ospitalità di lusso, medtech, finanza privata, logistica.",
    s4_geneve: "Ginevra concentra le sedi delle grandi organizzazioni internazionali (ONU, OMS, CICR) che creano un effetto traino sull'ecosistema PMI locale. Le PMI ginevrini operano in un contesto molto internazionale con elevate esigenze di riservatezza (finanza privata, diritto, diplomazia).",
    s4_romande: "Al di là di Losanna e Ginevra, le PMI del Vallese, Friburgo, Neuchâtel e Giura rappresentano un mercato spesso sottovalutato con forte potenziale. Settori più attivi: turismo (Vallese, Giura), agroalimentare (Friburgo), industria di precisione (Neuchâtel, Arco giurassiano).",
    s5_title: 'Settori coperti dalle agenzie IA per PMI svizzere',
    s5_sectors: [
      {
        sector: 'Commercio & retail',
        icon: '🛍',
        services: [
          'Personalizzazione IA di offerte e raccomandazioni prodotto',
          'Chatbot e-commerce multilingue (FR/DE/IT/EN)',
          'Previsione delle vendite e ottimizzazione delle scorte',
          'Marketing automation ed email IA',
        ],
      },
      {
        sector: 'Ospitalità & turismo',
        icon: '🏔',
        services: [
          'Chatbot prenotazioni multilingue 24h/24',
          'Revenue management automatizzato',
          'Gestione recensioni clienti tramite IA',
          'Personalizzazione dei soggiorni',
        ],
      },
      {
        sector: 'Fiduciaria & servizi professionali',
        icon: '📊',
        services: [
          'OCR e inserimento contabile automatizzato',
          'Generazione automatica di report',
          'Monitoraggio normativo tramite IA',
          'Classificazione e archiviazione documenti',
        ],
      },
      {
        sector: 'Artigianato & costruzione',
        icon: '🏗',
        services: [
          'Generazione automatica di preventivi',
          'Chatbot IA per qualificazione prospect',
          'Pianificazione cantieri assistita da IA',
          'Risposta automatica a bandi pubblici',
        ],
      },
      {
        sector: 'Salute & medicina',
        icon: '🏥',
        services: [
          'Agente vocale IA per prenotazione appuntamenti',
          'Promemoria pazienti automatizzati',
          'Trascrizione medica automatica',
          'Gestione cartelle cliniche tramite IA',
        ],
      },
      {
        sector: 'Marketing & comunicazione',
        icon: '📢',
        services: [
          'Generazione di contenuti IA multilingue',
          'SEO automatizzato e ottimizzazione continua',
          'Pubblicità IA (Google, Meta, LinkedIn)',
          'Analisi competitiva automatizzata',
        ],
      },
    ],
    faq_title: 'Domande frequenti — Agenzia IA per PMI svizzere',
    faqs: [
      {
        q: "Qual è la differenza tra un'agenzia IA e un'agenzia di marketing digitale classica?",
        a: "Un'agenzia di marketing digitale classica usa strumenti standardizzati (Google Ads, SEO, social media). Un'agenzia IA integra nativamente l'intelligenza artificiale nei suoi processi: automazione delle campagne, generazione di contenuti LLM, analisi predittiva dei pubblici, personalizzazione in tempo reale.",
      },
      {
        q: "Un'agenzia IA svizzera è necessariamente più cara di una straniera?",
        a: "Non necessariamente. Le agenzie locali forniscono spesso risultati più rapidi sul mercato svizzero: multilinguismo nativo, rete locale e conformità nLPD integrata. Per definire il vostro caso, richiedete il nostro audit gratuito.",
      },
      {
        q: "Quanto dura un mandato di agenzia IA per una PMI svizzera?",
        a: "Un mandato tipico per una PMI svizzera si estende su 6-18 mesi: 1–2 mesi di diagnosi e configurazione, 2–4 mesi di deployment e formazione, poi una fase di manutenzione e ottimizzazione continua. I primi risultati misurabili compaiono generalmente entro i primi 30–60 giorni.",
      },
      {
        q: "L'agenzia IA garantisce la conformità nLPD dei suoi deployment?",
        a: "È un criterio di selezione critico. Esigete che la conformità nLPD sia integrata sin dalla progettazione (privacy by design), non aggiunta alla fine del progetto. IAPME Suisse integra sistematicamente: hosting svizzero/UE, registro dei trattamenti, clausola di subappalto compatibile con la nLPD.",
      },
      {
        q: "È possibile collaborare con un'agenzia IA della Svizzera romanda se la mia PMI è a Zurigo?",
        a: "Sì. IAPME Suisse opera in tutte e 4 le regioni linguistiche. I nostri mandati vengono condotti in francese, tedesco o italiano in base alla preferenza del cliente. Tutte le nostre soluzioni sono testate e validate sui tre mercati linguistici svizzeri.",
      },
    ],
    internal_links_title: 'Risorse complementari — Agenzia IA & marketing IA in Svizzera',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'Automazione IA per PMI svizzere: guida completa 2026' },
      { href: '/consulting', label: 'Consulenza IA per PMI — le nostre offerte di accompagnamento' },
      { href: '/services', label: 'Servizi IA per PMI svizzere' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'Confronto agenzie IA per PMI svizzere 2026' },
      { href: '/blog/agence-ia-pme-suisse-comparatif', label: 'Agenzia IA per PMI svizzera: guida di selezione completa' },
      { href: '/contact', label: 'Audit gratuito 30 min — prendere appuntamento' },
    ],
  },
};

export default async function AgenceIASuissePillarPage({ params }: Props) {
  const { locale } = await params;
  const tData = T[locale as keyof typeof T] ?? T.fr;
  const labelsByLocale: Record<string, Record<'criterion' | 'agency' | 'consultant' | 'lausanne' | 'geneva', string>> = {
    fr: { criterion: 'Critère', agency: 'Agence IA', consultant: 'Consultant IA', lausanne: 'Lausanne', geneva: 'Genève' },
    de: { criterion: 'Kriterium', agency: 'KI-Agentur', consultant: 'KI-Berater', lausanne: 'Lausanne', geneva: 'Genf' },
    en: { criterion: 'Criterion', agency: 'AI agency', consultant: 'AI consultant', lausanne: 'Lausanne', geneva: 'Geneva' },
    it: { criterion: 'Criterio', agency: 'Agenzia IA', consultant: 'Consulente IA', lausanne: 'Losanna', geneva: 'Ginevra' },
  };
  const labels = labelsByLocale[locale] ?? labelsByLocale.fr;
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tHome = await getTranslations({ locale, namespace: 'home' });

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: tData.hero_title,
    description: tData.hero_desc,
    author: {
      '@type': 'Person',
      name: 'Laurent Duplat',
      jobTitle: 'Consultant IA & Transformation digitale PME',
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
    datePublished: '2026-05-27',
    dateModified: locale === 'en' ? '2026-12-09' : '2026-05-29',
    mainEntityOfPage: `https://iapmesuisse.ch/${locale}/agence-ia-suisse`,
    url: `https://iapmesuisse.ch/${locale}/agence-ia-suisse`,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
            Guide pilier 2026
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1B2A4A] sm:text-5xl">
            {tData.hero_title}
            <span className="mt-2 block text-2xl font-semibold text-[#FF0000] sm:text-3xl">
              {tData.hero_subtitle}
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{tData.hero_desc}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#FF0000] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
            >
              {tData.cta_audit}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border border-[#1B2A4A] px-6 py-3 text-sm font-semibold text-[#1B2A4A] transition-colors hover:bg-[#1B2A4A] hover:text-white"
            >
              {tData.cta_services}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1 — Définition */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s1_title}</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">{tData.s1_p1}</p>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{tData.s1_p2}</p>
          <p className="mt-3 rounded-xl border-l-4 border-[#FF0000] bg-red-50 p-4 text-sm font-medium leading-relaxed text-gray-700">
            {tData.s1_p3}
          </p>
        </div>
      </section>

      {/* Section 2 — 5 critères */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s2_title}</h2>
          <div className="mt-6 space-y-4">
            {tData.s2_criteria.map((criterion, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1B2A4A] text-sm font-bold text-white">
                  {criterion.num}
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-[#1B2A4A]">
                    {criterion.icon} {criterion.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{criterion.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Agence vs Consultant */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s3_title}</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">{tData.s3_p1}</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-white text-left">
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{labels.criterion}</th>
                  <th className="px-4 py-3 font-semibold text-[#FF0000]">{labels.agency}</th>
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{labels.consultant}</th>
                </tr>
              </thead>
              <tbody>
                {tData.s3_comparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-white">
                    <td className="px-4 py-3 font-medium text-gray-700">{row.aspect}</td>
                    <td className="px-4 py-3 text-gray-600">{row.agence}</td>
                    <td className="px-4 py-3 text-gray-600">{row.consultant}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">{tData.s3_p2}</p>
        </div>
      </section>

      {/* Section 4 — Focus géographique */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s4_title}</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">{labels.lausanne}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_lausanne}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">{labels.geneva}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_geneve}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">Valais, Fribourg, Neuchâtel, Jura</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_romande}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Secteurs */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s5_title}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {tData.s5_sectors.map((sector, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-white p-6">
                <p className="text-2xl">{sector.icon}</p>
                <h3 className="mt-2 text-base font-bold text-[#1B2A4A]">{sector.sector}</h3>
                <ul className="mt-3 space-y-1.5">
                  {sector.services.map((service, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 text-[#FF0000]">→</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.faq_title}</h2>
          <div className="mt-6 space-y-4">
            {tData.faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <p className="font-semibold text-[#1B2A4A]">{faq.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maillage interne */}
      <section className="bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-lg font-bold text-[#1B2A4A]">{tData.internal_links_title}</h2>
          <ul className="mt-4 space-y-2">
            {tData.internal_links.map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href as '/consulting'}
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
