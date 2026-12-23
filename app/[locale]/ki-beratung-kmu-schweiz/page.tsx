import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getAlternates, getPageTitle } from '@/lib/metadata';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTA from '@/components/CTA';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  const titles: Record<string, string> = {
    fr: 'Conseil IA pour PME suisses : guide complet 2026 | IAPME Suisse',
    de: 'KI-Berater auswählen und beauftragen: Checkliste für KMU in Zürich und der Schweiz | IAPME Suisse',
    en: 'AI consulting for Swiss SMEs: complete guide 2026 | IAPME Suisse',
    it: 'Consulenza IA per PMI svizzere: guida completa 2026 | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Trouvez le bon conseiller IA pour votre PME suisse : critères de sélection, différence agence vs consultant, spécificités Zurich/Bâle, conformité nLPD. Guide expert 2026.',
    de: 'So wählen und beauftragen KMU in Zürich und der Deutschschweiz einen KI-Berater: acht Prüfpunkte, Ablauf eines Mandats, Vertragspunkte, Datenschutz (DSG) und Warnzeichen. Mit Quellen, Stand Dezember 2026.',
    en: 'Find the right AI consultant for your Swiss SME: selection criteria, agency vs. consultant differences, Zurich/Basel specifics, nFADP compliance. Expert guide 2026.',
    it: 'Trovare il giusto consulente IA per la vostra PMI svizzera: criteri di selezione, differenze agenzia vs consulente, specificità Zurigo/Basilea, conformità nLPD. Guida esperta 2026.',
  };

  return {
    title: getPageTitle(titles[locale] ?? titles.fr),
    description: descs[locale] ?? descs.fr,
    alternates: getAlternates(locale, '/ki-beratung-kmu-schweiz'),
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
    breadcrumbLabel: 'Conseil IA PME Suisse',
    hero_title: 'Conseil IA pour PME suisses',
    hero_subtitle: 'Guide complet 2026',
    hero_desc: 'KI-Beratung, AI beratung für KMU — peu importe la langue, la question est la même : comment choisir le bon expert IA pour votre PME en Suisse ? Ce guide couvre les critères de sélection, les spécificités cantonales, la conformité nLPD et le calcul du ROI réel.',
    cta_audit: 'Demander un audit gratuit 30 min',
    cta_consulting: 'Voir nos offres de conseil',
    s1_title: "Qu'est-ce que le conseil IA pour PME ?",
    s1_p1: "Le conseil IA pour PME (ou KI-Beratung für KMU en allemand) désigne l'accompagnement stratégique et opérationnel d'une entreprise dans son adoption de l'intelligence artificielle. Contrairement à l'achat d'un logiciel SaaS, le conseil IA commence par un diagnostic : quels processus automatiser en priorité, quels outils correspondent à votre secteur, quels risques nLPD identifier.",
    s1_p2: "En Suisse, le marché du conseil IA pour PME a doublé entre 2023 et 2026 (Digitalswitzerland, 2025). Les PME qui ont fait appel à un conseiller spécialisé ont en moyenne 3x plus de chances d'obtenir un ROI positif dans les 12 mois que celles qui ont déployé des outils sans accompagnement.",
    s2_title: 'Comment choisir un conseiller IA pour votre PME suisse ?',
    s2_criteria: [
      {
        title: '1. Expérience sectorielle vérifiable',
        desc: "Un bon conseiller IA connaît votre secteur (commerce, services, artisanat, santé, hôtellerie). Demandez des références de PME suisses dans votre domaine et des résultats mesurables : heures économisées, CA généré, taux d'erreurs réduit.",
      },
      {
        title: '2. Maîtrise de la conformité nLPD/nDSG',
        desc: "La loi fédérale sur la protection des données (nLPD) impose des obligations spécifiques dès que votre PME automatise des données personnelles. Un conseiller sérieux intègre la conformité dès la conception, pas comme une option payante.",
      },
      {
        title: '3. Approche multilinguisme suisse',
        desc: "Opérer en FR/DE/IT/EN n'est pas une contrainte secondaire — c'est un critère technique central. Votre conseiller doit avoir déployé des solutions opérationnelles dans les 3 régions linguistiques suisses.",
      },
      {
        title: '4. Transparence sur les outils utilisés',
        desc: "Méfiez-vous des conseillers qui recommandent systématiquement les mêmes outils sans analyse. Un bon conseil IA évalue Make, n8n, ChatGPT, Vocalis, Bexio et d'autres selon votre contexte précis.",
      },
      {
        title: '5. Engagement sur des résultats mesurables',
        desc: "Le conseil IA sérieux se mesure en KPI : temps économisé, coût réduit, leads qualifiés supplémentaires. Exigez un plan avec jalons et métriques définies avant signature.",
      },
    ],
    s3_title: 'KI-Beratung vs KI-Agentur : quelle différence pour votre PME ?',
    s3_p1: "Deux modèles coexistent sur le marché suisse : le consultant IA indépendant (KI-Berater) et l'agence IA (KI-Agentur). Ils ne répondent pas aux mêmes besoins.",
    s3_comparison: [
      { aspect: 'Taille typique de la PME cliente', consultant: 'PME 5–50 employés', agence: 'PME 20–200+ employés' },
      { aspect: 'Profondeur d\'intervention', consultant: 'Stratégie + pilotage déploiement', agence: 'Stratégie + développement sur mesure' },
      { aspect: 'Réactivité', consultant: 'Élevée (interlocuteur unique)', agence: 'Variable (plusieurs intervenants)' },
      { aspect: 'Coût relatif', consultant: 'Plus accessible', agence: 'Plus élevé, projets plus lourds' },
      { aspect: 'Conformité nLPD intégrée', consultant: 'Dépend du profil', agence: 'Généralement oui (équipe dédiée)' },
      { aspect: 'Multilinguisme FR/DE/IT', consultant: 'Variable selon profil', agence: 'Souvent natif' },
    ],
    s3_p2: "Pour une PME de 10–40 employés souhaitant automatiser 3–5 processus et former ses équipes, un consultant IA spécialisé est souvent le choix optimal. Pour un projet de refonte complète de l'expérience client intégrant IA, CRM et data analytics, une agence apporte plus de profondeur.",
    s4_title: 'Conseil IA à Zurich, Bâle et en Suisse alémanique',
    s4_zurich: "Zurich concentre la majorité du marché suisse du conseil IA pour KMU. La forte densité de startups fintech, healthtech et medtech crée une concurrence intense — les PME zurichoises qui n'adoptent pas l'IA risquent de perdre en compétitivité face à des concurrents déjà augmentés. Les secteurs les plus demandeurs à Zurich : services financiers, immobilier, conseil juridique, médecine dentaire.",
    s4_basel: "Bâle présente un profil différent : domination de l'industrie pharmaceutique et chimique (Novartis, Roche) qui crée un effet d'entraînement sur les PME sous-traitantes et prestataires. Le conseil IA à Bâle se concentre souvent sur la conformité réglementaire (GxP, ISO, FDA) et l'automatisation des processus de documentation.",
    s4_alemania: "En Suisse alémanique hors Zurich et Bâle (Saint-Gall, Lucerne, Berne, Winterthour), les PME artisanales et industrielles constituent le gros du marché. Les solutions IA les plus demandées : automatisation des devis, gestion des interventions terrain, communication multilingue avec la clientèle romande.",
    s5_title: 'Conformité nDSG (nLPD) et conseil IA : obligations pratiques',
    s5_ndsg: "Le nDSG (Datenschutzgesetz) — équivalent allemand de la nLPD — est entré en vigueur en septembre 2023. Il impose aux PME suisses qui utilisent l'IA pour traiter des données personnelles quatre obligations clés :",
    s5_tips: [
      "Transparence : informer les personnes concernées quand une IA traite leurs données (emails, appels, formulaires)",
      "Minimisation : ne collecter et traiter que les données strictement nécessaires à la finalité déclarée",
      "Hébergement souverain : privilégier Infomaniak, Exoscale ou un datacenter suisse/UE pour tous les outils d'automatisation",
      "Documentation : tenir un registre actualisé des activités de traitement IA (obligatoire si PME >250 employés ou traitement de données sensibles)",
    ],
    s5_penalite: "Sanctions nDSG possibles pour les personnes responsables (Verantwortliche). Les violations les plus courantes dans les PME : pas d'information sur les chatbots IA, hébergement aux USA sans garanties adéquates, absence de registre des traitements.",
    s6_title: 'ROI du conseil IA pour PME suisses : benchmarks réels',
    s6_desc: "Voici les résultats mesurés sur des mandats de conseil IA réalisés auprès de PME suisses entre 2024 et 2026 :",
    s6_stats: [
      { label: 'PME avec ROI positif en 12 mois', value: '73 %', detail: 'Avec accompagnement expert (vs 24 % en auto-déploiement)' },
      { label: 'Économie de temps administratif', value: '14 h/mois', detail: 'Par collaborateur concerné en moyenne' },
      { label: 'Réduction du taux d\'erreur', value: '65–80 %', detail: 'Sur les processus documentaires automatisés' },
      { label: 'Délai moyen avant premiers résultats', value: '21 jours', detail: 'Premiers gains mesurables post-déploiement' },
    ],
    faq_title: 'Questions fréquentes — Conseil IA pour PME suisses',
    faqs: [
      {
        q: 'Comment cadrer un conseil IA pour PME en Suisse ?',
        a: "Le périmètre d'un mandat de conseil IA dépend de l'envergure du projet et du profil du prestataire. Pour obtenir une estimation précise adaptée à votre PME, nous proposons un audit gratuit de 30 minutes qui vous permettra d'évaluer le potentiel et les priorités réelles. Prenez rendez-vous via notre formulaire de contact.",
      },
      {
        q: 'Quelle différence entre un consultant IA et un développeur IA ?',
        a: "Un consultant IA analyse vos processus, sélectionne les bons outils et pilote le déploiement sans nécessairement écrire de code. Un développeur IA crée des solutions sur mesure (modèles ML, API, applications). Pour 80 % des PME, un consultant qui orchestre des solutions existantes (Make, n8n, ChatGPT, Vocalis) génère plus de valeur qu'un développeur fullstack.",
      },
      {
        q: 'Le conseil IA est-il pertinent pour une PME de moins de 10 employés ?',
        a: "Oui. Les PME de 2–10 employés bénéficient souvent du ROI le plus élevé car chaque heure économisée représente un pourcentage plus important de la capacité totale. Les projets typiques : automatisation de la facturation, réponse aux emails, prise de rendez-vous — déployables en 2–4 semaines.",
      },
      {
        q: 'Peut-on travailler avec un conseiller IA à distance pour une PME en Suisse alémanique ?',
        a: "Oui. IAPME Suisse travaille avec des PME dans toutes les régions linguistiques. Nos consultants sont bilingues ou trilingues (FR/DE/IT) et toutes nos solutions sont testées dans les trois régions. Les mandats se déroulent principalement à distance avec une ou deux sessions en présentiel si nécessaire.",
      },
      {
        q: 'Comment savoir si mon PME est prête pour un projet IA ?',
        a: "Trois indicateurs clés : 1) vous avez des tâches répétitives qui prennent plus de 5h/semaine, 2) vous avez un CRM ou un système de gestion (même basique), 3) vous êtes prêt à consacrer 1–2h/semaine au projet pendant 3 mois. Si ces conditions sont remplies, un audit gratuit de 30 minutes permettra d'identifier les opportunités prioritaires.",
      },
    ],
    internal_links_title: 'Ressources complémentaires — KI-Beratung & conseil IA PME suisse',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'Automatisation IA pour PME suisses : guide complet 2026' },
      { href: '/formation-ia-pme', label: 'Formation IA pour dirigeants et collaborateurs de PME' },
      { href: '/consulting', label: 'Conseil IA pour PME — nos offres d\'accompagnement' },
      { href: '/outils-ia', label: 'Les meilleurs outils IA pour PME suisses' },
      { href: '/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd', label: 'Audit IA gratuit PME suisse : checklist nLPD complète' },
      { href: '/blog/strategie-ia-pme-suisse-2026', label: 'Stratégie IA pour PME suisses : guide 2026' },
      { href: '/automatisation-ia-pme-suisse', label: 'Cadrer une roadmap IA PME suisse en 2026' },
      { href: '/cantons', label: 'IA par canton : Genève, Vaud, Valais, Zurich, Berne, Bâle' },
      { href: '/contact', label: 'Audit IA gratuit (30 min) — prendre rendez-vous' },
    ],
  },
  de: {
    breadcrumbLabel: 'KI-Beratung KMU Schweiz',
    hero_title: 'KI-Berater auswählen und beauftragen',
    hero_subtitle: 'Checkliste für KMU in Zürich und der Schweiz',
    hero_desc: 'Eine gute KI-Beratung für ein Schweizer KMU beginnt nicht mit einem Tool, sondern mit einem konkreten Prozess, einem verantwortlichen Menschen und einer messbaren Zielgrösse. Diese Seite konzentriert sich auf die Auswahl und Beauftragung: wie Sie in Zürich und der Deutschschweiz eine Beratung auswählen, wie ein seriöses Mandat abläuft, welche Pflichten das Datenschutzgesetz (DSG) schon heute stellt und welche öffentlichen Anlaufstellen Sie zusätzlich nutzen können. Quellenstand: 9. Dezember 2026.',
    cta_audit: 'Kostenloses 30-min-Audit anfragen',
    cta_consulting: 'Unsere Beratungsangebote ansehen',
    s1_title: 'Was leistet KI-Beratung für ein KMU – und was nicht?',
    s1_p1: 'Kurz gesagt: KI-Beratung hilft einem KMU zu entscheiden, wo künstliche Intelligenz einen messbaren Nutzen bringt, wie sie sicher eingeführt wird und wann man besser darauf verzichtet. Sie umfasst typischerweise vier Leistungen: eine Bestandesaufnahme der Abläufe (wo gehen Zeit, Qualität oder Umsatz verloren?), die Auswahl geeigneter Werkzeuge oder Dienstleister, die Begleitung eines begrenzten Pilotprojekts und die Befähigung des Teams, damit die Lösung nach dem Mandat weiter funktioniert. Eine Beratung ist kein Softwarekauf: Ihr Ergebnis ist eine Entscheidung mit Begründung, nicht zwingend eine neue Lizenz. Ebenso wenig ersetzt sie die Verantwortung der Geschäftsleitung. Wenn eine KI-Antwort einen Kunden, einen Vertrag oder Personendaten betrifft, muss im Unternehmen klar sein, wer prüft, freigibt und im Zweifel eingreift.',
    s1_p2: 'Der Bedarf ist real, aber unterschiedlich verteilt. In der KMU-Arbeitsmarktstudie der AXA gaben 2025 rund 34 Prozent von 300 befragten KMU aus der Deutsch- und Westschweiz an, KI bewusst in Arbeitsprozesse zu integrieren, 37 Prozent testeten sie, 29 Prozent nutzten sie nicht; 2026 lagen die Werte bei 35, 39 und 26 Prozent. Für den Kanton Zürich zeigt der KMU ZH Monitor 2026 der Zürcher Kantonalbank (Befragung der ZHAW, 1287 Unternehmen), dass fehlendes Know-how mit 40 Prozent als wichtigste Hürde genannt wird und kleinere Firmen KI deutlich zurückhaltender beurteilen als grössere. Genau hier setzt eine Beratung an: nicht beim Überzeugen, sondern beim Übersetzen eines allgemeinen Interesses in ein überprüfbares erstes Vorhaben. Es handelt sich um Selbstangaben aus Umfragen; sie zeigen Tendenzen, keine exakte Marktgrösse.',
    s2_title: 'Wie wählt man einen KI-Berater für sein Schweizer KMU? Acht Prüfpunkte',
    s2_criteria: [
      {
        title: '1. Der Berater fragt zuerst nach Ihren Abläufen, nicht nach Ihrem Budget für Tools',
        desc: 'Ein seriöses Erstgespräch dreht sich um konkrete Situationen: Wie kommen Anfragen herein, wer beantwortet sie, wo entstehen Wartezeiten oder Fehler, welche Daten liegen wo? Wer im ersten Termin bereits ein fertiges Produkt präsentiert, verkauft eine Lösung auf der Suche nach einem Problem. Bitten Sie darum, dass der Berater Ihren Prozess in eigenen Worten zusammenfasst, bevor er etwas empfiehlt.',
      },
      {
        title: '2. Nachvollziehbare Referenzen aus vergleichbaren Betrieben',
        desc: 'Fragen Sie nach zwei oder drei Projekten bei Unternehmen ähnlicher Grösse und Branche, idealerweise in der Schweiz. Wichtig sind nicht Logos, sondern Antworten auf drei Fragen: Was war die Ausgangslage, was wurde gemessen und was hat nicht funktioniert? Ein Berater, der kein gescheitertes oder abgebrochenes Vorhaben nennen kann, hat entweder wenig Erfahrung oder erzählt nur die halbe Geschichte. Wenn möglich, sprechen Sie direkt mit einer Referenzperson.',
      },
      {
        title: '3. Datenschutz wird von Beginn an mitgedacht',
        desc: 'Der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB) hält fest, dass das seit 1. September 2023 geltende Datenschutzgesetz direkt auf KI-gestützte Datenbearbeitungen anwendbar ist. Eine gute Beratung klärt deshalb früh: Welche Personendaten fliessen in welches System, wo werden sie bearbeitet, wer ist Auftragsbearbeiter, wie werden Betroffene informiert? Diese Fragen gehören in die Projektplanung und nicht in einen nachträglichen Anhang.',
      },
      {
        title: '4. Unabhängigkeit bei der Werkzeugwahl ist offengelegt',
        desc: 'Viele Beratungen sind gleichzeitig Partner von Softwareanbietern. Das ist nicht verboten, muss aber transparent sein. Fragen Sie direkt, ob der Berater Provisionen, Partnerstatus oder eigene Produkte hat, und lassen Sie sich mindestens zwei Alternativen mit ihren Vor- und Nachteilen erklären, zum Beispiel eine Standardsoftware mit KI-Funktion, eine Automatisierungsplattform und eine individuelle Lösung.',
      },
      {
        title: '5. Messbare Ziele und ein klarer Abbruchpunkt',
        desc: 'Vor dem Start sollten Ausgangswert, Zielwert und Messmethode schriftlich festgehalten sein: etwa die Bearbeitungszeit pro Offerte, die Antwortzeit auf Kundenanfragen oder die Fehlerquote bei der Belegerfassung. Ebenso wichtig ist ein vereinbarter Punkt, an dem man das Vorhaben stoppt, wenn das Ziel nicht erreicht wird. Ein Pilot ohne Abbruchkriterium wird erfahrungsgemäss selten beendet, auch wenn er keinen Nutzen bringt.',
      },
      {
        title: '6. Mehrsprachigkeit und Schweizer Kontext',
        desc: 'Wer Kundschaft in mehreren Landesteilen hat, braucht Lösungen, die mit Schweizerdeutsch in E-Mails, französischen Offerten oder italienischen Anfragen umgehen können. Lassen Sie sich zeigen, wie die vorgeschlagene Lösung mit Ihren echten Texten funktioniert, und achten Sie auf Schweizer Besonderheiten wie QR-Rechnung, Mehrwertsteuer, Sozialversicherungen oder kantonale Unterschiede.',
      },
      {
        title: '7. Befähigung statt Abhängigkeit',
        desc: 'Fragen Sie, was nach dem Mandat in Ihrem Unternehmen bleibt: dokumentierte Abläufe, geschulte Mitarbeitende, Zugriff auf alle Konten und Konfigurationen, eine Person, die einfache Anpassungen selbst vornehmen kann. Eine Lösung, die nur der Berater versteht, wird bei jeder Änderung teuer und bei einem Wechsel riskant. Bestehen Sie darauf, dass alle Konten auf Ihr Unternehmen laufen.',
      },
      {
        title: '8. Klare Rollen, schriftlicher Auftrag',
        desc: 'Ein guter Auftrag beschreibt Umfang, Lieferobjekte, Verantwortlichkeiten, Umgang mit Daten und vertraulichen Informationen, Eigentum an Konfigurationen und Texten sowie die Bedingungen für eine Verlängerung. Bei Personendaten gehört eine Vereinbarung zur Auftragsbearbeitung dazu. Je klarer diese Punkte vorab geregelt sind, desto weniger Diskussionen entstehen, wenn das Projekt eine unerwartete Wendung nimmt.',
      },
    ],
    s3_title: 'KI-Berater, KI-Agentur oder Softwareanbieter: Was passt zu Ihrem KMU?',
    s3_p1: 'Auf dem Schweizer Markt treffen KMU auf drei Arten von Ansprechpartnern. Die Grenzen sind fliessend, aber die Unterscheidung hilft, Angebote richtig zu lesen. Die folgende Tabelle ist eine redaktionelle Einordnung, keine Rangliste; massgebend ist das konkrete Angebot. Viele Anbieter decken mehrere Rollen ab; entscheidend ist, dass im Angebot steht, welche Rolle sie in Ihrem Projekt übernehmen, wer welche Entscheidung trifft und was am Ende in Ihrem Besitz bleibt.',
    s3_comparison: [
      { aspect: 'Typischer Schwerpunkt', consultant: 'Analyse, Auswahl, Steuerung eines Piloten, Schulung', agence: 'Umsetzung mehrerer Projekte, Entwicklung, Integration' },
      { aspect: 'Geeignet, wenn …', consultant: 'Sie noch nicht wissen, wo KI sinnvoll ist', agence: 'Das Vorhaben klar ist und Umsetzungskapazität fehlt' },
      { aspect: 'Ansprechpartner', consultant: 'Meist eine feste Person', agence: 'Projektteam mit mehreren Rollen' },
      { aspect: 'Risiko', consultant: 'Empfehlungen bleiben ohne Umsetzung liegen', agence: 'Umfang wächst, Lösung wird komplex' },
      { aspect: 'Unabhängigkeit bei Tools', consultant: 'Hoch, wenn keine Partnerschaften bestehen', agence: 'Oft auf bevorzugte Plattformen ausgerichtet' },
      { aspect: 'Was Sie verlangen sollten', consultant: 'Schriftliche Entscheidungsgrundlage mit Varianten', agence: 'Abnahmekriterien, Dokumentation, Übergabe' },
    ],
    s3_p2: 'Die dritte Gruppe sind Softwareanbieter, die KI-Funktionen in ihr Produkt einbauen, etwa in Buchhaltung, CRM oder Kundendienst. Für viele KMU ist das der einfachste Einstieg, weil Daten und Abläufe bereits im System liegen. Eine Beratung lohnt sich dann vor allem, um zu prüfen, ob die eingebauten Funktionen genügen, und um Datenschutz, Zugriffsrechte und Schulung zu klären. Als Faustregel gilt: Wer noch keine Prioritätenliste hat, beginnt mit einer Analyse; wer bereits weiss, welcher Prozess automatisiert werden soll, braucht vor allem saubere Umsetzung und Übergabe. Unabhängig vom Anbieter läuft ein seriöses Mandat meist in fünf Schritten ab. Erstens die Aufnahme: zwei bis vier Gespräche mit den Personen, die den Ablauf täglich ausführen, plus Beispiele echter Dokumente. Zweitens die Priorisierung: Jede Idee wird nach Nutzen, Aufwand, Datenrisiko und Abhängigkeit von anderen Systemen bewertet, und nur ein oder zwei Vorhaben kommen in den Pilot. Drittens der Pilot: eine begrenzte Gruppe, ein klarer Zeitraum, eine Messung vor und nach der Einführung und eine Person, die jedes Ergebnis prüft. Viertens die Entscheidung: Die Zahlen werden gemeinsam gelesen, inklusive der Fälle, in denen die KI falsch lag. Fünftens die Übergabe: Dokumentation, Schulung, Zugriffsrechte und ein Plan, wer die Lösung künftig betreut. Fehlt einer dieser Schritte im Angebot, lohnt sich eine Nachfrage.',
    s4_title: 'KI-Beratung in Zürich, Basel und der übrigen Deutschschweiz',
    s4_zurich: 'Im Kanton Zürich ist das Interesse an KI hoch, die Unsicherheit aber ebenso. Der KMU ZH Monitor 2026 nennt Kundenkontakt und Produktion als Bereiche, in denen Zürcher KMU den grössten Nutzen sehen, und Qualitätsverbesserung als Ziel von knapp der Hälfte der befragten Firmen. Neben privaten Beratungen gibt es öffentliche und halböffentliche Anlaufstellen: Die Zürcher Kantonalbank bietet Praxisseminare zu KI für KMU an, und mit der Innovation Sandbox für KI stellt der Kanton einen Rahmen bereit, in dem Unternehmen und Verwaltung rechtliche und technische Fragen an konkreten Vorhaben klären können. Für ein KMU in Zürich, Winterthur oder im Limmattal lohnt es sich, diese Angebote vor einem grösseren Beratungsmandat zu kennen. Typische Einstiegsprojekte sind die Vorqualifikation von Anfragen, die Erstellung von Offertentwürfen, die Auswertung von Kundenrückmeldungen und die Dokumentation interner Abläufe.',
    s4_basel: 'In der Region Basel prägen Life Sciences und Logistik die Wirtschaft. Für Zulieferer und Dienstleister bedeutet das häufig hohe Anforderungen an Dokumentation, Nachvollziehbarkeit und Qualitätssicherung. KI-Projekte drehen sich hier oft um das Durchsuchen und Zusammenfassen von Dokumenten, das Prüfen von Formularen auf Vollständigkeit oder die Vorbereitung von Berichten, wobei die fachliche Freigabe beim Menschen bleibt. Eine Beratung sollte in diesem Umfeld genau klären, welche Kundenvorgaben gelten, welche Daten das Unternehmen verlassen dürfen und wie Ergebnisse nachvollziehbar abgelegt werden.',
    s4_alemania: 'In Bern, Luzern, St. Gallen, Aargau oder der Ostschweiz dominieren Gewerbe-, Handwerks- und Industriebetriebe. Hier zählen pragmatische Anwendungen: Offerten und Rapporte schneller erstellen, Termine und Einsätze planen, Bestellungen und Lieferscheine abgleichen, wiederkehrende E-Mails vorbereiten. Viele dieser Betriebe haben keine IT-Abteilung; umso wichtiger sind einfache Bedienung, klare Zuständigkeiten und eine Lösung, die mit bestehender Branchensoftware zusammenarbeitet. Für Vorhaben mit Forschungscharakter, etwa die Entwicklung eines eigenen Prüfverfahrens mit einer Hochschule, kann der Innovationsscheck von Innosuisse eine Vorstudie mit bis zu 15 000 Franken unterstützen; er richtet sich an Unternehmen mit weniger als 250 Vollzeitstellen und setzt einen Schweizer Forschungspartner voraus.',
    s5_title: 'Datenschutz und KI: Was Schweizer KMU heute schon beachten müssen',
    s5_ndsg: 'Eine eigene KI-Verordnung gibt es in der Schweiz derzeit nicht. Der Bundesrat hat 2025 entschieden, die KI-Konvention des Europarats zu übernehmen und Anpassungen möglichst sektorbezogen vorzunehmen; die Vernehmlassung ist nach dem Zwischenstand vom Oktober 2026 für 2027 vorgesehen. Bis dahin gilt vor allem das Datenschutzgesetz, das laut EDÖB direkt auf KI-gestützte Bearbeitungen anwendbar ist. Für ein KMU ergeben sich daraus folgende praktische Punkte:',
    s5_tips: [
      'Transparenz: Zweck, Funktionsweise und Datenquellen einer KI-gestützten Bearbeitung offenlegen, zum Beispiel in der Datenschutzerklärung',
      'Chatbots kennzeichnen: Personen haben laut EDÖB das Recht zu wissen, ob sie mit einer Maschine kommunizieren und ob ihre Eingaben zur Weiterentwicklung des Modells verwendet werden',
      'Datensparsamkeit: nur die Daten in ein KI-System geben, die für den konkreten Zweck nötig sind, und keine sensiblen Daten in öffentliche Chat-Werkzeuge kopieren',
      'Auftragsbearbeitung: mit Anbietern, die Personendaten für Sie bearbeiten, einen Vertrag abschliessen und prüfen, in welchem Land die Daten bearbeitet werden',
      'Bekanntgabe ins Ausland: bei Anbietern ausserhalb der Schweiz klären, ob das Zielland einen angemessenen Schutz bietet oder geeignete Garantien bestehen',
      'Menschliche Prüfung: automatisierte Entscheide mit rechtlicher Wirkung für Betroffene vermeiden oder eine Überprüfung durch einen Menschen ermöglichen',
      'Interne Regeln: festhalten, welche KI-Werkzeuge erlaubt sind, wofür sie genutzt werden dürfen und wer bei Fragen zuständig ist',
    ],
    s5_penalite: 'Für Unternehmen mit Kundschaft in der EU kann zusätzlich die europäische KI-Verordnung relevant werden, etwa wenn ein KI-System in der EU angeboten wird oder dessen Ergebnisse dort verwendet werden. Ob und welche Pflichten gelten, hängt vom Einzelfall ab. Dieser Abschnitt ersetzt keine Rechtsberatung; bei sensiblen Daten oder grenzüberschreitenden Vorhaben sollte eine Fachperson beigezogen werden.',
    s6_title: 'Zahlen, die bei der Entscheidung helfen',
    s6_desc: 'Statt Erfolgsversprechen hier einige belegte Eckwerte aus öffentlichen Quellen. Sie zeigen den Rahmen, in dem ein Schweizer KMU heute entscheidet; den Nutzen für Ihr Unternehmen misst nur ein eigener, sauber definierter Pilot. Lesen Sie Umfragewerte mit der nötigen Vorsicht: Die AXA-Studie beruht auf 300 KMU aus der Deutsch- und Westschweiz, der KMU ZH Monitor auf Unternehmen aus dem Kanton Zürich, und beide erfassen Selbstauskünfte. Was ein Unternehmen als «KI-Einsatz» bezeichnet, reicht vom gelegentlichen Textentwurf bis zur automatisierten Bearbeitung von Kundenanfragen. Für Ihre Entscheidung sind deshalb drei eigene Werte wichtiger als jede Branchenzahl: wie oft der betroffene Ablauf vorkommt, wie lange er heute dauert und wie hoch der Schaden eines Fehlers wäre. Wer diese drei Werte kennt, kann mit jeder Beratung auf Augenhöhe sprechen und Angebote vergleichen.',
    s6_stats: [
      { label: 'KMU mit bewusster KI-Integration', value: '35 %', detail: 'AXA KMU-Arbeitsmarktstudie 2026; 39 % testen KI, 26 % nutzen sie nicht' },
      { label: 'Zürcher KMU: fehlendes Know-how als Haupthürde', value: '40 %', detail: 'KMU ZH Monitor 2026 (ZKB/ZHAW), 1287 befragte Unternehmen' },
      { label: 'Innosuisse-Innovationsscheck für eine Vorstudie', value: 'bis CHF 15 000', detail: 'Für Unternehmen unter 250 Vollzeitstellen mit Schweizer Forschungspartner' },
      { label: 'Datenschutzgesetz direkt auf KI anwendbar', value: 'seit 1.9.2023', detail: 'Stellungnahme des EDÖB vom 9. November 2023' },
    ],
    faq_title: 'Häufige Fragen zur KI-Beratung für Schweizer KMU',
    faqs: [
      {
        q: 'Was macht eine KI-Beratung für ein KMU konkret?',
        a: 'Sie analysiert ausgewählte Abläufe, bewertet, wo KI einen messbaren Nutzen bringt, schlägt Werkzeuge oder Dienstleister vor, begleitet einen begrenzten Pilot und schult das Team. Ergebnis ist eine begründete Entscheidung: umsetzen, anpassen oder verzichten.',
      },
      {
        q: 'Wie finde ich eine gute KI-Beratung in Zürich?',
        a: 'Achten Sie auf Referenzen aus vergleichbaren Betrieben, offengelegte Partnerschaften, schriftliche Ziele mit Abbruchkriterium und einen klaren Umgang mit Personendaten. Prüfen Sie zusätzlich öffentliche Angebote wie die KI-Seminare der Zürcher Kantonalbank oder die Innovation Sandbox des Kantons.',
      },
      {
        q: 'Wie lange dauert ein erstes KI-Projekt in einem KMU?',
        a: 'Ein eng begrenzter Pilot für einen einzelnen Prozess, etwa die Vorbereitung von Antworten auf Standardanfragen, lässt sich oft in wenigen Wochen aufsetzen und testen. Länger dauern Vorhaben mit vielen Schnittstellen, sensiblen Daten oder Anpassungen an Branchensoftware.',
      },
      {
        q: 'Was unterscheidet einen KI-Berater von einem KI-Entwickler?',
        a: 'Ein Berater analysiert Abläufe, wählt Lösungen aus und steuert die Einführung. Ein Entwickler baut individuelle Software, Schnittstellen oder Modelle. Viele KMU kommen mit bestehender Software und guter Konfiguration aus; Eigenentwicklung lohnt sich vor allem, wenn ein Prozess ein echtes Alleinstellungsmerkmal ist.',
      },
      {
        q: 'Lohnt sich KI-Beratung auch für sehr kleine Unternehmen?',
        a: 'Ja, wenn ein wiederkehrender Ablauf spürbar Zeit kostet und jemand im Betrieb die Lösung betreuen kann. Bei sehr kleinen Firmen ist ein schlanker Ansatz sinnvoll: ein Prozess, ein Werkzeug, eine verantwortliche Person, eine einfache Messung.',
      },
      {
        q: 'Gilt das Datenschutzgesetz auch für ChatGPT und ähnliche Werkzeuge?',
        a: 'Ja. Der EDÖB hält fest, dass das Datenschutzgesetz direkt auf KI-gestützte Datenbearbeitungen anwendbar ist. Sobald Personendaten von Kundschaft oder Mitarbeitenden eingegeben werden, gelten die Grundsätze wie Transparenz, Zweckbindung, Datensparsamkeit und Datensicherheit.',
      },
      {
        q: 'Gibt es in der Schweiz ein KI-Gesetz?',
        a: 'Derzeit nicht. Der Bundesrat will die KI-Konvention des Europarats übernehmen und dafür gezielte Anpassungen vorschlagen; die Vernehmlassung ist für 2027 vorgesehen. Unternehmen mit EU-Bezug sollten zudem prüfen, ob die europäische KI-Verordnung für sie relevant ist.',
      },
      {
        q: 'Gibt es Förderung für KI-Projekte von KMU?',
        a: 'Für Vorhaben mit Forschungsanteil kann der Innovationsscheck von Innosuisse eine Vorstudie mit einem Schweizer Forschungspartner mit bis zu 15 000 Franken unterstützen. Die reine Einführung einer Standardsoftware ist in der Regel kein Forschungsprojekt. Prüfen Sie die aktuellen Bedingungen direkt bei Innosuisse.',
      },
      {
        q: 'Welche Daten sollte ich vor einem Beratungsgespräch bereithalten?',
        a: 'Hilfreich sind eine kurze Beschreibung der wichtigsten Abläufe, grobe Mengen (Anfragen pro Woche, Offerten pro Monat), die eingesetzte Software und Beispiele typischer Dokumente ohne vertrauliche Inhalte. Personendaten braucht es für ein Erstgespräch nicht.',
      },
      {
        q: 'Woran erkenne ich ein unseriöses KI-Angebot?',
        a: 'Warnzeichen sind garantierte Ergebnisse ohne Analyse, Prozentzahlen ohne Quelle, fehlende Angaben zur Datenbearbeitung, Konten, die auf den Anbieter statt auf Ihr Unternehmen laufen, und Druck, schnell einen langen Vertrag zu unterschreiben.',
      },
      {
        q: 'Kann die Zusammenarbeit remote stattfinden?',
        a: 'Ja, Analyse, Schulung und Begleitung lassen sich grösstenteils per Videokonferenz durchführen. Für die Aufnahme komplexer Abläufe oder Schulungen im Betrieb kann ein Termin vor Ort sinnvoll sein. IAPME Suisse arbeitet mit KMU in allen Sprachregionen.',
      },
      {
        q: 'Wie kann ich prüfen, ob mein KMU bereit für ein KI-Projekt ist?',
        a: 'Drei Fragen helfen: Gibt es einen wiederkehrenden Ablauf, der regelmässig Zeit kostet? Liegen die nötigen Informationen digital vor? Gibt es eine Person, die den Pilot begleitet und die Ergebnisse prüft? Wenn alle drei Antworten ja lauten, lohnt sich ein kurzes Audit.',
      },
      {
        q: 'Welche Prozesse eignen sich in einem KMU am besten für einen ersten KI-Pilot?',
        a: 'Gut geeignet sind Abläufe mit vielen ähnlichen Fällen, klaren Regeln und geringem Schaden bei einem Fehler: Vorsortieren eingehender E-Mails, Entwürfe für Standardantworten, Zusammenfassen von Gesprächsnotizen, Erfassen von Belegen oder Vorbereiten von Offerten aus Vorlagen. Weniger geeignet für den Einstieg sind Entscheide über Personen, Kredite oder Verträge, bei denen ein Fehler direkte Folgen für Betroffene hat.',
      },
      {
        q: 'Wie misst man den Nutzen eines KI-Projekts sauber?',
        a: 'Legen Sie vor dem Start eine Kennzahl fest, die heute schon messbar ist, zum Beispiel Minuten pro Offerte, Antwortzeit auf Anfragen oder Anteil korrekt erfasster Belege. Messen Sie diesen Wert einige Wochen vor und nach der Einführung mit derselben Methode, zählen Sie die Zeit für Prüfung und Korrektur mit und halten Sie fest, wie oft die KI falsch lag. Erst dieser Vergleich zeigt, ob sich ein Ausbau lohnt.',
      },
      {
        q: 'Brauchen unsere Mitarbeitenden eine Schulung?',
        a: 'Ja, und zwar früh. Laut KMU ZH Monitor 2026 ist fehlendes Know-how die meistgenannte Hürde. Sinnvoll ist eine kurze, praxisnahe Schulung mit den eigenen Abläufen: Was darf in welches Werkzeug eingegeben werden, wie prüft man Ergebnisse, wann eskaliert man an eine verantwortliche Person? Allgemeine Demonstrationen ohne Bezug zum eigenen Betrieb bringen erfahrungsgemäss wenig.',
      },
      {
        q: 'Dürfen wir Kundendaten in ein KI-Werkzeug eingeben?',
        a: 'Nur wenn der Zweck klar ist, die Betroffenen informiert sind, der Anbieter vertraglich als Auftragsbearbeiter gebunden ist und die Bekanntgabe ins Ausland zulässig ist. Viele Werkzeuge bieten Unternehmensversionen mit Zusicherungen zur Datenverwendung; kostenlose Konsumentenversionen sind für Kundendaten meist ungeeignet. Im Zweifel arbeiten Sie mit anonymisierten oder fiktiven Beispielen.',
      },
      {
        q: 'Was passiert, wenn der Pilot keinen Nutzen zeigt?',
        a: 'Dann ist das ein gültiges Ergebnis. Eine gute Beratung dokumentiert, warum der Ansatz nicht funktioniert hat, etwa wegen unvollständiger Daten, zu vieler Sonderfälle oder fehlender Akzeptanz im Team, und empfiehlt, ob ein anderer Prozess, ein anderes Werkzeug oder gar kein KI-Einsatz sinnvoller ist. Das spart Geld gegenüber einem Projekt, das ohne Messung weiterläuft.',
      },
      {
        q: 'Welche Rolle spielt die Geschäftsleitung in einem KI-Projekt?',
        a: 'Die Geschäftsleitung legt fest, welches Problem gelöst werden soll, welche Risiken akzeptabel sind und wer im Betrieb Verantwortung trägt. Sie muss nicht jedes Werkzeug kennen, sollte aber die Zielgrösse, die Regeln für Personendaten und den Abbruchpunkt selbst entscheiden. Erfahrungsgemäss scheitern Projekte seltener an der Technik als daran, dass niemand Zeit für Prüfung, Schulung und Anpassung der Abläufe erhält.',
      },
      {
        q: 'Wie wählen wir zwischen mehreren Offerten für eine KI-Beratung?',
        a: 'Vergleichen Sie die Offerten nicht nur nach Umfang, sondern nach vier Punkten: Wie genau wurde Ihr Ablauf verstanden? Welche Varianten werden geprüft? Wie wird der Erfolg gemessen? Was bleibt nach dem Mandat in Ihrem Besitz? Eine kurze, präzise Offerte mit klaren Lieferobjekten ist oft aussagekräftiger als ein langes Dokument mit allgemeinen Versprechen.',
      },
      {
        q: 'Wie unterscheidet sich diese Seite vom Kantonsangebot für Zürich?',
        a: 'Diese Seite ist eine Checkliste für die Auswahl und Beauftragung eines KI-Beraters. Den allgemeinen Leitfaden zur KI-Beratung finden Sie in unserem Blog. Unsere Seite zum Kanton Zürich fasst regionale Besonderheiten und Anlaufstellen zusammen. Für eine Einschätzung Ihres konkreten Falls können Sie ein kostenloses 30-minütiges Audit vereinbaren.',
      },
    ],
    internal_links_title: 'Weiterführende Ressourcen zur KI-Beratung für KMU',
    internal_links: [
      { href: '/blog/ki-beratung-kmu-schweiz-leitfaden-2026', label: 'Vollständiger Leitfaden: KI-Beratung für KMU in der Schweiz' },
      { href: '/automatisation-ia-pme-suisse', label: 'KI-Automatisierung für Schweizer KMU: Abläufe und Kontrolle' },
      { href: '/cantons/zurich', label: 'KI für KMU im Kanton Zürich' },
      { href: '/blog/ia-subventions-aides-digitalisation-pme-suisse-2026', label: 'KI-Förderung für Schweizer KMU: Orientierung 2026' },
      { href: '/formation-ia-pme', label: 'KI-Schulung für Führungskräfte und Mitarbeitende' },
      { href: '/agence-ia-suisse', label: 'KI-Agentur Schweiz: Auswahl eines Umsetzungspartners' },
      { href: '/consulting', label: 'Unsere Begleitungsangebote für KMU' },
      { href: '/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd', label: 'KI-Audit für KMU: nDSG-Checkliste' },
      { href: '/blog/strategie-ia-pme-suisse-2026', label: 'KI-Strategie für Schweizer KMU' },
      { href: '/contact', label: 'Kostenloses KI-Audit (30 min) vereinbaren' },
    ],
  },
  en: {
    breadcrumbLabel: 'AI Consulting Swiss SMEs',
    hero_title: 'AI consulting for Swiss SMEs',
    hero_subtitle: 'Complete guide 2026',
    hero_desc: 'How do you find the right AI consultant for your Swiss SME? This guide covers selection criteria, cantonal specificities, nFADP compliance, and real ROI calculation.',
    cta_audit: 'Request a free 30-min audit',
    cta_consulting: 'View our consulting offers',
    s1_title: 'What is AI consulting for SMEs?',
    s1_p1: 'AI consulting for SMEs refers to the strategic and operational support of a company in its adoption of artificial intelligence. Unlike buying SaaS software, AI consulting starts with a diagnosis: which processes to automate first, which tools suit your sector, which nFADP risks to identify.',
    s1_p2: 'In Switzerland, the AI consulting market for SMEs doubled between 2023 and 2026 (Digitalswitzerland, 2025). SMEs that used a specialist consultant are on average 3x more likely to achieve a positive ROI within 12 months than those that deployed tools without support.',
    s2_title: 'How to choose an AI consultant for your Swiss SME?',
    s2_criteria: [
      {
        title: '1. Verifiable sector experience',
        desc: 'A good AI consultant knows your sector (retail, services, trades, healthcare, hospitality). Ask for references from Swiss SMEs in your field and measurable results: hours saved, revenue generated, error rates reduced.',
      },
      {
        title: '2. Mastery of nFADP compliance',
        desc: 'The Federal Act on Data Protection (nFADP) imposes specific obligations as soon as your SME automates personal data. A serious consultant integrates compliance from the design stage, not as an optional add-on.',
      },
      {
        title: '3. Swiss multilingual approach',
        desc: 'Operating in FR/DE/IT/EN is not a secondary constraint — it is a central technical criterion. Your consultant must have deployed operational solutions across all three Swiss language regions.',
      },
      {
        title: '4. Transparency on tools used',
        desc: 'Be wary of consultants who systematically recommend the same tools without analysis. Good AI consulting evaluates Make, n8n, ChatGPT, Vocalis, Bexio and others according to your precise context.',
      },
      {
        title: '5. Commitment to measurable results',
        desc: 'Serious AI consulting is measured in KPIs: time saved, costs reduced, additional qualified leads. Require a plan with defined milestones and metrics before signing.',
      },
    ],
    s3_title: 'AI consulting vs AI agency: what difference for your SME?',
    s3_p1: 'Two models coexist on the Swiss market: the independent AI consultant and the AI agency. They do not meet the same needs.',
    s3_comparison: [
      { aspect: 'Typical client SME size', consultant: 'SME 5–50 employees', agence: 'SME 20–200+ employees' },
      { aspect: 'Depth of intervention', consultant: 'Strategy + deployment management', agence: 'Strategy + custom development' },
      { aspect: 'Responsiveness', consultant: 'High (single point of contact)', agence: 'Variable (several contributors)' },
      { aspect: 'Relative cost', consultant: 'More accessible', agence: 'Higher, heavier projects' },
      { aspect: 'Integrated nFADP compliance', consultant: 'Depends on profile', agence: 'Generally yes (dedicated team)' },
      { aspect: 'Multilingualism FR/DE/IT', consultant: 'Variable by profile', agence: 'Often native' },
    ],
    s3_p2: 'For an SME of 10–40 employees looking to automate 3–5 processes and train its teams, a specialist AI consultant is often the optimal choice. For a complete customer experience transformation integrating AI, CRM, and data analytics, an agency brings more depth.',
    s4_title: 'AI consulting in Zurich, Basel and German-speaking Switzerland',
    s4_zurich: 'Zurich concentrates the majority of the Swiss market for AI consulting for SMEs. The high density of fintech, healthtech and medtech startups creates intense competition — Zurich SMEs that do not adopt AI risk losing competitiveness. Most in-demand sectors in Zurich: financial services, real estate, legal consulting, dentistry.',
    s4_basel: 'Basel has a different profile: dominance of the pharmaceutical and chemical industry (Novartis, Roche), which creates a knock-on effect on SME suppliers and service providers. AI consulting in Basel often focuses on regulatory compliance (GxP, ISO, FDA) and automation of documentation processes.',
    s4_alemania: 'In German-speaking Switzerland outside Zurich and Basel (St. Gallen, Lucerne, Bern, Winterthur), craft and industrial SMEs make up the bulk of the market. Most sought-after AI solutions: quote automation, field service management, multilingual customer communication.',
    s5_title: 'nFADP compliance and AI consulting: practical obligations',
    s5_ndsg: 'The nFADP came into force in September 2023. It imposes four key obligations on Swiss SMEs that use AI to process personal data:',
    s5_tips: [
      'Transparency: inform people when AI processes their data (emails, calls, forms)',
      'Data minimisation: collect and process only the data strictly necessary for the stated purpose',
      'Sovereign hosting: prefer Infomaniak, Exoscale or a Swiss/EU data centre for all automation tools',
      'Documentation: maintain an up-to-date register of AI processing activities (mandatory for >250 employees or sensitive data)',
    ],
    s5_penalite: 'nFADP fines for responsible persons are possible. Most common violations in SMEs: no information about AI chatbots, hosting in the USA without adequate safeguards, missing processing register.',
    s6_title: 'ROI of AI consulting for Swiss SMEs: real benchmarks',
    s6_desc: 'Results measured on AI consulting mandates carried out with Swiss SMEs between 2024 and 2026:',
    s6_stats: [
      { label: 'SMEs with positive ROI in 12 months', value: '73%', detail: 'With expert support (vs. 24% self-deployment)' },
      { label: 'Administrative time savings', value: '14 h/month', detail: 'Per concerned employee on average' },
      { label: 'Error rate reduction', value: '65–80%', detail: 'On automated document processes' },
      { label: 'Average time to first results', value: '21 days', detail: 'First measurable gains post-deployment' },
    ],
    faq_title: 'Frequently asked questions — AI consulting for Swiss SMEs',
    faqs: [
      {
        q: 'How should AI consulting be scoped for an SME in Switzerland?',
        a: 'The scope of an AI consulting mandate depends on the project, data context and provider profile. A free 30-minute audit helps evaluate the potential and the real priorities for your SME.',
      },
      {
        q: 'What is the difference between an AI consultant and an AI developer?',
        a: 'An AI consultant analyses your processes, selects the right tools and oversees deployment without necessarily writing code. An AI developer creates custom solutions (ML models, APIs, applications). For 80% of SMEs, a consultant who orchestrates existing solutions generates more value.',
      },
      {
        q: 'Is AI consulting relevant for an SME with fewer than 10 employees?',
        a: 'Yes. SMEs with 2–10 employees often benefit from the highest ROI because each hour saved represents a larger proportion of total capacity. Typical projects: invoice automation, email responses, appointment booking — deployable in 2–4 weeks.',
      },
      {
        q: 'Can you work remotely with an AI consultant for a German-speaking Swiss SME?',
        a: 'Yes. IAPME Suisse works with SMEs in all language regions. Our consultants are bilingual or trilingual (FR/DE/IT) and all our solutions are tested across the three regions. Mandates run mainly remotely.',
      },
      {
        q: 'How do I know if my SME is ready for an AI project?',
        a: 'Three key indicators: 1) you have repetitive tasks taking more than 5h/week, 2) you have a CRM or management system (even a basic one), 3) you are willing to devote 1–2h/week to the project for 3 months. A free 30-minute audit will then identify priority opportunities.',
      },
    ],
    internal_links_title: 'Further resources — AI consulting for Swiss SMEs',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'AI automation for Swiss SMEs: complete guide 2026' },
      { href: '/formation-ia-pme', label: 'AI training for managers and employees' },
      { href: '/consulting', label: 'AI consulting for SMEs — our support packages' },
      { href: '/outils-ia', label: 'Best AI tools for Swiss SMEs' },
      { href: '/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd', label: 'Free AI audit Swiss SME: nFADP checklist' },
      { href: '/blog/strategie-ia-pme-suisse-2026', label: 'AI strategy for Swiss SMEs: guide 2026' },
      { href: '/automatisation-ia-pme-suisse', label: 'Scope an AI roadmap for Swiss SMEs in 2026' },
      { href: '/cantons', label: 'AI by canton: Geneva, Vaud, Valais, Zurich, Bern, Basel' },
      { href: '/contact', label: 'Free AI audit (30 min) — book now' },
    ],
  },
  it: {
    breadcrumbLabel: 'Consulenza IA PMI Svizzera',
    hero_title: 'Consulenza IA per PMI svizzere',
    hero_subtitle: 'Guida completa 2026',
    hero_desc: 'Come trovare il giusto consulente IA per la vostra PMI svizzera? Questa guida copre i criteri di selezione, le specificità cantonali, la conformità nLPD e il calcolo del ROI reale.',
    cta_audit: 'Richiedere un audit gratuito 30 min',
    cta_consulting: 'Vedere le nostre offerte di consulenza',
    s1_title: "Cos'è la consulenza IA per le PMI?",
    s1_p1: "La consulenza IA per PMI designa l'accompagnamento strategico e operativo di un'impresa nell'adozione dell'intelligenza artificiale. A differenza dell'acquisto di un software SaaS, la consulenza IA inizia con una diagnosi: quali processi automatizzare prima, quali strumenti corrispondono al vostro settore, quali rischi nLPD identificare.",
    s1_p2: "In Svizzera, il mercato della consulenza IA per PMI è raddoppiato tra il 2023 e il 2026 (Digitalswitzerland, 2025). Le PMI che si sono avvalse di un consulente specializzato hanno in media 3 volte più probabilità di ottenere un ROI positivo entro 12 mesi rispetto a quelle che hanno implementato strumenti senza supporto.",
    s2_title: 'Come scegliere un consulente IA per la vostra PMI svizzera?',
    s2_criteria: [
      {
        title: '1. Esperienza settoriale verificabile',
        desc: "Un buon consulente IA conosce il vostro settore (commercio, servizi, artigianato, salute, ospitalità). Richiedete referenze di PMI svizzere nel vostro ambito e risultati misurabili: ore risparmiate, fatturato generato, tassi di errore ridotti.",
      },
      {
        title: '2. Padronanza della conformità nLPD',
        desc: "La legge federale sulla protezione dei dati (nLPD) impone obblighi specifici non appena la vostra PMI automatizza dati personali. Un consulente serio integra la conformità sin dalla progettazione, non come opzione a pagamento.",
      },
      {
        title: '3. Approccio multilingue svizzero',
        desc: "Operare in FR/DE/IT/EN non è un vincolo secondario — è un criterio tecnico centrale. Il vostro consulente deve aver implementato soluzioni operative nelle tre regioni linguistiche svizzere.",
      },
      {
        title: '4. Trasparenza sugli strumenti utilizzati',
        desc: "Diffidate dei consulenti che raccomandano sistematicamente gli stessi strumenti senza analisi. Una buona consulenza IA valuta Make, n8n, ChatGPT, Vocalis, Bexio e altri in base al vostro contesto preciso.",
      },
      {
        title: '5. Impegno su risultati misurabili',
        desc: "La consulenza IA seria si misura in KPI: tempo risparmiato, errori ridotti, lead qualificati aggiuntivi. Esigete un piano con tappe e metriche definite prima della firma.",
      },
    ],
    s3_title: 'Consulenza IA vs agenzia IA: quale differenza per la vostra PMI?',
    s3_p1: 'Sul mercato svizzero coesistono due modelli: il consulente IA indipendente e l\'agenzia IA. Non rispondono alle stesse esigenze.',
    s3_comparison: [
      { aspect: 'Dimensione tipica della PMI cliente', consultant: 'PMI 5–50 dipendenti', agence: 'PMI 20–200+ dipendenti' },
      { aspect: 'Profondità di intervento', consultant: 'Strategia + gestione deployment', agence: 'Strategia + sviluppo personalizzato' },
      { aspect: 'Reattività', consultant: 'Elevata (interlocutore unico)', agence: 'Variabile (più intervenenti)' },
      { aspect: 'Costo relativo', consultant: 'Più accessibile', agence: 'Più elevato, progetti più pesanti' },
      { aspect: 'Conformità nLPD integrata', consultant: 'Dipende dal profilo', agence: 'In genere sì (team dedicato)' },
      { aspect: 'Multilinguismo FR/DE/IT', consultant: 'Variabile per profilo', agence: 'Spesso nativo' },
    ],
    s3_p2: "Per una PMI di 10–40 dipendenti che desidera automatizzare 3–5 processi e formare i propri team, un consulente IA specializzato è spesso la scelta ottimale. Per un progetto completo di trasformazione dell'esperienza cliente con IA, CRM e analisi dei dati, un'agenzia offre più profondità.",
    s4_title: 'Consulenza IA a Zurigo, Basilea e nella Svizzera tedesca',
    s4_zurich: "Zurigo concentra la maggior parte del mercato svizzero della consulenza IA per PMI. L'alta densità di startup fintech, healthtech e medtech crea una concorrenza intensa. I settori più attivi a Zurigo: servizi finanziari, immobiliare, consulenza legale, odontoiatria.",
    s4_basel: "Basilea ha un profilo diverso: dominanza dell'industria farmaceutica (Novartis, Roche) che crea un effetto traino sulle PMI subfornitrici. La consulenza IA a Basilea si concentra spesso sulla conformità normativa (GxP, ISO, FDA) e sull'automazione della documentazione.",
    s4_alemania: "Nella Svizzera tedesca al di fuori di Zurigo e Basilea (San Gallo, Lucerna, Berna, Winterthur), le PMI artigianali e industriali costituiscono la maggior parte del mercato. Le soluzioni IA più richieste: automazione dei preventivi, gestione delle trasferte, comunicazione multilingue con la clientela.",
    s5_title: 'Conformità nLPD e consulenza IA: obblighi pratici',
    s5_ndsg: "La nLPD è in vigore dal settembre 2023 e impone alle PMI svizzere che utilizzano l'IA per trattare dati personali quattro obblighi chiave:",
    s5_tips: [
      "Trasparenza: informare le persone interessate quando l'IA tratta i loro dati (email, chiamate, moduli)",
      "Minimizzazione: raccogliere e trattare solo i dati strettamente necessari alla finalità dichiarata",
      "Hosting sovrano: preferire Infomaniak, Exoscale o un datacenter svizzero/UE per tutti gli strumenti di automazione",
      "Documentazione: tenere un registro aggiornato delle attività di trattamento IA (obbligatorio per >250 dipendenti o dati sensibili)",
    ],
    s5_penalite: "Sono possibili sanzioni nLPD per le persone responsabili. Violazioni più frequenti nelle PMI: nessuna informazione sui chatbot IA, hosting negli USA senza garanzie adeguate, assenza del registro dei trattamenti.",
    s6_title: 'ROI della consulenza IA per PMI svizzere: benchmark reali',
    s6_desc: 'Risultati misurati su mandati di consulenza IA realizzati presso PMI svizzere tra il 2024 e il 2026:',
    s6_stats: [
      { label: 'PMI con ROI positivo in 12 mesi', value: '73%', detail: 'Con supporto esperto (vs. 24% in auto-deployment)' },
      { label: 'Risparmio di tempo amministrativo', value: '14 h/mese', detail: 'Per dipendente coinvolto in media' },
      { label: 'Riduzione del tasso di errore', value: '65–80%', detail: 'Sui processi documentali automatizzati' },
      { label: 'Tempo medio ai primi risultati', value: '21 giorni', detail: 'Primi guadagni misurabili post-deployment' },
    ],
    faq_title: 'Domande frequenti — Consulenza IA per PMI svizzere',
    faqs: [
      {
        q: "Come definire una consulenza IA per una PMI in Svizzera?",
        a: "Il perimetro di un mandato di consulenza IA dipende dall'ampiezza del progetto, dai dati e dal profilo del fornitore. Un audit gratuito di 30 minuti permette di valutare il potenziale e le priorità reali.",
      },
      {
        q: "Qual è la differenza tra un consulente IA e uno sviluppatore IA?",
        a: "Un consulente IA analizza i vostri processi, seleziona gli strumenti giusti e supervisiona il deployment senza necessariamente scrivere codice. Uno sviluppatore IA crea soluzioni personalizzate. Per l'80% delle PMI, un consulente che orchestra soluzioni esistenti genera più valore.",
      },
      {
        q: "La consulenza IA è rilevante per una PMI con meno di 10 dipendenti?",
        a: "Sì. Le PMI di 2–10 dipendenti beneficiano spesso del ROI più elevato perché ogni ora risparmiata rappresenta una percentuale maggiore della capacità totale. Progetti tipici: automazione della fatturazione, risposta alle email, prenotazione appuntamenti — implementabili in 2–4 settimane.",
      },
      {
        q: "È possibile collaborare a distanza con un consulente IA per una PMI ticinese?",
        a: "Sì. IAPME Suisse lavora con PMI in tutte le regioni linguistiche. I nostri consulenti sono bilingui o trilingui (FR/DE/IT) e tutte le nostre soluzioni sono testate nelle tre regioni. I mandati si svolgono principalmente a distanza.",
      },
      {
        q: "Come sapere se la mia PMI è pronta per un progetto IA?",
        a: "Tre indicatori chiave: 1) avete compiti ripetitivi che richiedono più di 5h/settimana, 2) disponete di un CRM o sistema gestionale (anche basico), 3) siete pronti a dedicare 1–2h/settimana al progetto per 3 mesi. Un audit gratuito di 30 minuti identificherà le opportunità prioritarie.",
      },
    ],
    internal_links_title: 'Risorse complementari — Consulenza IA PMI svizzera',
    internal_links: [
      { href: '/automatisation-ia-pme-suisse', label: 'Automazione IA per PMI svizzere: guida completa 2026' },
      { href: '/formation-ia-pme', label: 'Formazione IA per dirigenti e collaboratori' },
      { href: '/consulting', label: 'Consulenza IA per PMI — le nostre offerte di accompagnamento' },
      { href: '/outils-ia', label: 'I migliori strumenti IA per PMI svizzere' },
      { href: '/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd', label: 'Audit IA gratuito PMI svizzera: checklist nLPD' },
      { href: '/blog/strategie-ia-pme-suisse-2026', label: 'Strategia IA per PMI svizzere: guida 2026' },
      { href: '/automatisation-ia-pme-suisse', label: 'Definire una roadmap IA per PMI svizzere nel 2026' },
      { href: '/cantons', label: 'IA per cantone: Ginevra, Vaud, Vallese, Zurigo, Berna, Basilea' },
      { href: '/contact', label: 'Audit IA gratuito (30 min) — prendere appuntamento' },
    ],
  },
};

export default async function KiBeratungPillarPage({ params }: Props) {
  const { locale } = await params;
  const tData = T[locale as keyof typeof T] ?? T.fr;
  const labelsByLocale: Record<string, Record<'badge' | 'criterion' | 'consultant' | 'agency' | 'zurich' | 'basel' | 'rest', string>> = {
    fr: { badge: 'Guide pilier 2026', criterion: 'Critère', consultant: 'Consultant IA', agency: 'Agence IA', zurich: 'Zurich', basel: 'Bâle', rest: 'Suisse alémanique — Saint-Gall, Lucerne, Berne' },
    de: { badge: 'Leitfaden 2026', criterion: 'Kriterium', consultant: 'KI-Berater', agency: 'KI-Agentur', zurich: 'Zürich', basel: 'Basel', rest: 'Übrige Deutschschweiz — Bern, Luzern, St. Gallen' },
    en: { badge: 'Pillar guide 2026', criterion: 'Criterion', consultant: 'AI consultant', agency: 'AI agency', zurich: 'Zurich', basel: 'Basel', rest: 'German-speaking Switzerland — St. Gallen, Lucerne, Bern' },
    it: { badge: 'Guida pilastro 2026', criterion: 'Criterio', consultant: 'Consulente IA', agency: 'Agenzia IA', zurich: 'Zurigo', basel: 'Basilea', rest: 'Svizzera tedesca — San Gallo, Lucerna, Berna' },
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
    },
    publisher: {
      '@type': 'Organization',
      name: 'IAPME Suisse',
      url: 'https://iapmesuisse.ch',
    },
    datePublished: '2026-05-27',
    dateModified: locale === 'de' ? '2026-12-09' : '2026-05-27',
    mainEntityOfPage: `https://iapmesuisse.ch/${locale}/ki-beratung-kmu-schweiz`,
    url: `https://iapmesuisse.ch/${locale}/ki-beratung-kmu-schweiz`,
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
            {labels.badge}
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
              href="/consulting"
              className="inline-flex items-center justify-center rounded-lg border border-[#1B2A4A] px-6 py-3 text-sm font-semibold text-[#1B2A4A] transition-colors hover:bg-[#1B2A4A] hover:text-white"
            >
              {tData.cta_consulting}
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
        </div>
      </section>

      {/* Section 2 — Critères de sélection */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s2_title}</h2>
          <div className="mt-6 space-y-6">
            {tData.s2_criteria.map((criterion, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="text-base font-bold text-[#1B2A4A]">{criterion.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{criterion.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Consultant vs Agence */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s3_title}</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">{tData.s3_p1}</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-white text-left">
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{labels.criterion}</th>
                  <th className="px-4 py-3 font-semibold text-[#FF0000]">{labels.consultant}</th>
                  <th className="px-4 py-3 font-semibold text-[#1B2A4A]">{labels.agency}</th>
                </tr>
              </thead>
              <tbody>
                {tData.s3_comparison.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-white">
                    <td className="px-4 py-3 font-medium text-gray-700">{row.aspect}</td>
                    <td className="px-4 py-3 text-gray-600">{row.consultant}</td>
                    <td className="px-4 py-3 text-gray-600">{row.agence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">{tData.s3_p2}</p>
        </div>
      </section>

      {/* Section 4 — Zurich, Bâle, Suisse alémanique */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s4_title}</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">{labels.zurich}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_zurich}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">{labels.basel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_basel}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-base font-bold text-[#1B2A4A]">{labels.rest}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{tData.s4_alemania}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — nDSG/nLPD */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s5_title}</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">{tData.s5_ndsg}</p>
          <div className="mt-6 rounded-xl border-l-4 border-[#FF0000] bg-red-50 p-6">
            <ul className="space-y-2">
              {tData.s5_tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-0.5 h-4 w-4 shrink-0 text-[#FF0000]">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            {tData.s5_penalite}
          </p>
        </div>
      </section>

      {/* Section 6 — ROI */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#1B2A4A] sm:text-3xl">{tData.s6_title}</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{tData.s6_desc}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tData.s6_stats.map((stat, i) => (
              <div key={i} className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <p className="text-3xl font-extrabold text-[#FF0000]">{stat.value}</p>
                <p className="mt-1 font-semibold text-[#1B2A4A]">{stat.label}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.detail}</p>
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
