// Editorial long-form guides appended to selected template pages (text only, existing styles).
export type GuideSection = { h2: string; paragraphs: string[]; bullets?: string[] };
export type GuideFaq = { q: string; a: string };
export type LocalGuide = { sections: GuideSection[]; faqTitle: string; faq: GuideFaq[]; sources: string[]; sourcesTitle?: string };

const zurichDe: LocalGuide = {
  sections: [
    {
      h2: 'KI für KMU im Kanton Zürich: die Kurzantwort',
      paragraphs: [
        'Ein KMU im Kanton Zürich startet mit KI am besten bei einem Prozess, der jede Woche messbar Zeit kostet: Offerten, E-Mail-Anfragen, Belegerfassung, Protokolle oder interne Wissenssuche. Zuerst wird der heutige Aufwand gemessen, dann folgt ein Pilot mit Unternehmenskonten, klaren Datenregeln und menschlicher Kontrolle. Erst nach der Auswertung wird ausgeweitet.',
        'Zürich bietet dafür gute Voraussetzungen: ein dichtes Netz an Hochschulen wie ETH Zürich, Universität Zürich und ZHAW, viele spezialisierte IT-Dienstleister und Rechenzentren der grossen Cloud-Anbieter in der Region. Die Herausforderung liegt selten in der Technik, sondern in Auswahl, Datenschutz und Einführung im Team.',
      ],
    },
    {
      h2: 'Wo KI in Zürcher KMU heute konkret hilft',
      paragraphs: [
        'Die Wirtschaft im Kanton Zürich ist breit aufgestellt: Finanzdienstleistungen und Versicherungen, Informatik und Software, Life Sciences, Handel und Logistik, Bau, Gastronomie und zahlreiche Unternehmensdienstleistungen. Entsprechend unterschiedlich sind die sinnvollen Einsatzfelder.',
      ],
      bullets: [
        'Treuhand, Beratung und Recht: Belegerkennung, Zusammenfassung von Dokumenten, Entwürfe für Korrespondenz – mit Prüfung durch Fachpersonen und klaren Regeln zum Berufsgeheimnis.',
        'Handel und E-Commerce: Produkttexte in Deutsch, Französisch und Englisch, Vorsortierung von Kundenanfragen, Abgleich zwischen Shop, Lager und Buchhaltung.',
        'Handwerk und Bau: Rapporte per Diktat, Offertentwürfe aus Vorlagen, automatische Weiterleitung von Anfragen in die Auftragssoftware.',
        'Finanznahe Dienstleister: Vorbereitung von Kundengesprächen, Checklisten für Onboarding-Dokumente, interne Richtliniensuche – im Rahmen der Erwartungen der FINMA an KI-Governance (Aufsichtsmitteilung 08/2024), wenn Kunden beaufsichtigt sind.',
        'Gesundheit: Terminorganisation und Dokumentationshilfen; Patientendaten nur in Lösungen mit vertraglichen Garantien, Abrechnung seit 1. Januar 2026 nach TARDOC.',
      ],
    },
    {
      h2: 'Datenschutz und Recht: was Zürcher KMU beachten müssen',
      paragraphs: [
        'Für die Bearbeitung von Personendaten mit KI gilt das revidierte Datenschutzgesetz (nDSG), in Kraft seit dem 1. September 2023. Der EDÖB hat bestätigt, dass es direkt auf KI-gestützte Bearbeitungen anwendbar ist. In der Praxis bedeutet das: Betroffene informieren, bei hohem Risiko eine Datenschutz-Folgenabschätzung durchführen, Auftragsbearbeiter vertraglich einbinden und bei Übermittlungen ins Ausland ein angemessenes Schutzniveau sicherstellen.',
        'Unternehmen mit weniger als 250 Mitarbeitenden sind grundsätzlich von der Pflicht zum Verzeichnis der Bearbeitungstätigkeiten befreit, ausser sie bearbeiten in grossem Umfang besonders schützenswerte Daten oder betreiben Profiling mit hohem Risiko. Wer Kundinnen und Kunden in der EU bedient, sollte zusätzlich prüfen, ob der EU AI Act oder die DSGVO greifen – etwa bei einem Chatbot für Personen in der EU.',
      ],
    },
    {
      h2: 'Unterstützung und Förderung im Raum Zürich',
      paragraphs: [
        'Die Standortförderung des Kantons Zürich informiert Unternehmen über Ansiedlung, Innovation und Netzwerke. Für forschungsnahe Vorhaben ist Innosuisse die wichtigste Anlaufstelle: KMU können mit einem Innovationscheck von bis zu CHF 15 000 eine Vorstudie bei einer Forschungspartnerin finanzieren, etwa an einer Zürcher Hochschule. Für grössere Vorhaben gibt es Innovationsprojekte mit Umsetzungspartner sowie Coaching für Start-ups.',
        'Bedingungen, Fristen und Instrumente ändern sich. Prüfen Sie diese vor Projektstart direkt bei den Stellen, denn rückwirkende Förderung ist in der Regel ausgeschlossen.',
      ],
    },
    {
      h2: 'So läuft ein KI-Projekt für ein Zürcher KMU ab',
      paragraphs: [
        'Ein bewährter Ablauf in vier Schritten hält Aufwand und Risiko klein:',
      ],
      bullets: [
        'Analyse: die fünf aufwendigsten Routineprozesse benennen und den heutigen Aufwand messen.',
        'Auswahl: einen Prozess mit hohem Nutzen und geringem Datenrisiko wählen, Datenklassen und Nutzungsregeln festlegen.',
        'Pilot: eine kleine Gruppe arbeitet zwei bis sechs Wochen mit Unternehmenskonten; jede Ausgabe nach aussen wird geprüft.',
        'Auswertung: Zeit, Korrekturen und Akzeptanz mit der Ausgangsmessung vergleichen und entscheiden – ausweiten, anpassen oder stoppen.',
      ],
    },
    {
      h2: 'Typische Fehler – und wie Sie sie vermeiden',
      paragraphs: [],
      bullets: [
        'Mit dem Tool statt mit dem Problem beginnen.',
        'Geschäftsdaten in privaten Gratis-Konten verarbeiten.',
        'Berechtigungen in Laufwerken nicht aufräumen, bevor ein KI-Assistent darauf zugreift.',
        'Keine Ausgangsmessung – und damit kein Nachweis des Nutzens.',
        'Keine verantwortliche Person im Unternehmen, die Vorlagen, Zugänge und Qualität betreut.',
      ],
    },
  ],
  faqTitle: 'Häufige Fragen zur KI-Beratung in Zürich',
  faq: [
    {
      q: 'Wie beginnt ein KMU in Zürich mit KI?',
      a: 'Der Einstieg mit uns ist ein kostenloses Audit von 30 Minuten. Danach hängt der Aufwand von Prozess, Datenlage und gewünschter Begleitung ab und wird individuell besprochen.',
    },
    {
      q: 'Arbeiten Sie vor Ort in Zürich oder remote?',
      a: 'Beides ist möglich. Analyse und Schulungen können vor Ort im Kanton Zürich oder per Videocall stattfinden, auf Deutsch, Französisch, Italienisch oder Englisch.',
    },
    {
      q: 'Müssen unsere Daten in der Schweiz bleiben?',
      a: 'Das nDSG verlangt nicht zwingend Hosting in der Schweiz, aber ein angemessenes Schutzniveau bei Übermittlungen ins Ausland. Bei Berufs- oder Bankgeheimnis und sensiblen Daten ist Hosting in der Schweiz oder der EU oft die praktische Voraussetzung.',
    },
    {
      q: 'Welche KI-Tools eignen sich für Zürcher KMU?',
      a: 'Das hängt von Ihren bestehenden Systemen ab. Firmen mit Microsoft 365 starten oft mit Copilot, für Dokumente und Analysen werden Claude oder ChatGPT in Unternehmenskonten genutzt, für Abläufe zwischen Systemen Plattformen wie n8n oder Make.',
    },
  ],
  sources: [
    'Bundesgesetz über den Datenschutz (nDSG), Fedlex',
    'EDÖB: Anwendbarkeit des Datenschutzgesetzes auf KI',
    'FINMA-Aufsichtsmitteilung 08/2024',
    'Innosuisse: Innovationscheck und Innovationsprojekte',
    'Standortförderung Kanton Zürich',
  ],
};

const marketingDe: LocalGuide = {
  sections: [
    {
      h2: 'KI im Marketing für Schweizer KMU: die Kurzantwort',
      paragraphs: [
        'KI hilft KMU im Marketing vor allem bei drei Dingen: Inhalte schneller entwerfen, wiederkehrende Abläufe automatisieren und Daten besser auswerten. Sie ersetzt weder Strategie noch Fachwissen über Ihre Kundschaft. Der sinnvolle Start ist ein Kanal, der heute viel Zeit kostet – etwa Newsletter, Social Media oder Produkttexte – mit klaren Vorlagen, Freigaben und einer Messung vor und nach dem Einsatz.',
      ],
    },
    {
      h2: 'Wo KI im Marketing wirklich Zeit spart',
      paragraphs: [],
      bullets: [
        'Texte: Entwürfe für Blogartikel, Produktbeschreibungen, Newsletter und Social-Media-Beiträge in Deutsch, Französisch und Italienisch – mit Prüfung durch eine sprachkundige Person.',
        'Bilder und Layouts: Varianten von Visuals und Formaten aus einer Vorlage; Lizenzbedingungen für generierte Bilder beachten.',
        'E-Mail-Marketing: Segmentierung, Betreffzeilen-Varianten und Versandzeitpunkte testen – nur mit gültiger Einwilligung bzw. zulässiger Grundlage für den Versand.',
        'SEO: Themenrecherche, Gliederungen und Überarbeitung bestehender Inhalte; Fakten, Zahlen und Quellen immer selbst prüfen.',
        'Werbung: Anzeigentexte und Zielgruppen-Varianten; die automatischen Optimierungen der Werbeplattformen regelmässig kontrollieren.',
        'Auswertung: Zusammenfassungen von Kampagnendaten und Kundenfeedback, damit Entscheidungen schneller vorbereitet werden.',
      ],
    },
    {
      h2: 'Recht und Datenschutz im KI-Marketing',
      paragraphs: [
        'Werbung muss wahr und nicht irreführend sein – unabhängig davon, ob ein Mensch oder eine KI den Text geschrieben hat. Das Bundesgesetz gegen den unlauteren Wettbewerb (UWG) gilt auch für KI-generierte Aussagen. Prüfen Sie deshalb jede Leistungs- oder Vergleichsaussage vor der Veröffentlichung.',
        'Für Massenwerbung per E-Mail verlangt das UWG grundsätzlich die vorgängige Einwilligung der Empfängerinnen und Empfänger, eine korrekte Absenderangabe und eine einfache Abmeldemöglichkeit; für bestehende Kundinnen und Kunden gibt es eine Ausnahme für ähnliche eigene Produkte. Werden Personendaten für Personalisierung oder Segmentierung mit KI-Tools bearbeitet, gilt zudem das nDSG: Informationspflicht in der Datenschutzerklärung, Auftragsbearbeitungsverträge und ein angemessenes Schutzniveau bei Übermittlungen ins Ausland.',
      ],
    },
    {
      h2: 'Vorgehen in vier Schritten',
      paragraphs: [],
      bullets: [
        'Ausgangslage messen: Wie viele Stunden pro Woche fliessen heute in den gewählten Kanal, und wie entwickeln sich Reichweite, Klicks und Anfragen?',
        'Vorlagen und Tonalität festlegen: Markenstimme, Glossar, verbotene Aussagen, Freigabeprozess.',
        'Pilot über vier bis acht Wochen: KI-Entwürfe, menschliche Prüfung, gleiche Kennzahlen wie vorher.',
        'Auswerten und entscheiden: Zeitaufwand, Qualität und Ergebnisse vergleichen, dann ausweiten oder anpassen.',
      ],
    },
    {
      h2: 'Typische Fehler im KI-Marketing',
      paragraphs: [],
      bullets: [
        'Ungeprüfte Inhalte veröffentlichen – inklusive erfundener Zahlen oder Quellen.',
        'Massenhaft austauschbare Texte produzieren, die weder Leserinnen noch Suchmaschinen weiterhelfen.',
        'Kundendaten in private Gratis-Konten kopieren.',
        'Keine einheitliche Markenstimme über alle Kanäle.',
        'Erfolg nur an der Menge der Inhalte messen statt an Anfragen und Umsatzbeiträgen.',
      ],
    },
  ],
  faqTitle: 'Häufige Fragen zu KI im Marketing',
  faq: [
    {
      q: 'Erkennt Google KI-generierte Inhalte und straft sie ab?',
      a: 'Google bewertet nach eigenen Angaben die Qualität und Hilfsbereitschaft von Inhalten, nicht die Art der Erstellung. Inhalte, die vor allem zur Manipulation von Rankings massenhaft erstellt werden, verstossen jedoch gegen die Richtlinien. Entscheidend sind Fachwissen, Richtigkeit und echter Nutzen.',
    },
    {
      q: 'Müssen KI-generierte Werbetexte gekennzeichnet werden?',
      a: 'In der Schweiz gibt es dafür derzeit keine allgemeine Kennzeichnungspflicht. Die Inhalte müssen aber wahr und nicht irreführend sein. Bei Chatbots und täuschend echten Bildern oder Stimmen ist Transparenz gegenüber dem Publikum empfehlenswert; für Personen in der EU gelten Transparenzpflichten des AI Act.',
    },
    {
      q: 'Welche Tools eignen sich für den Start?',
      a: 'Ein KI-Assistent im Unternehmenskonto für Texte, ein Design-Tool für Visuals und die KI-Funktionen Ihres bestehenden Newsletter- oder CRM-Systems reichen für die meisten KMU zum Start.',
    },
    {
      q: 'Wie schnell sieht man Ergebnisse?',
      a: 'Zeitersparnis bei Entwürfen zeigt sich oft schon im Pilot. Wirkungen auf Reichweite, Anfragen oder Rankings brauchen länger und sollten über mehrere Wochen mit denselben Kennzahlen gemessen werden.',
    },
  ],
  sources: [
    'Bundesgesetz gegen den unlauteren Wettbewerb (UWG), Fedlex',
    'Bundesgesetz über den Datenschutz (nDSG), Fedlex',
    'Google Search Central: Hinweise zu KI-generierten Inhalten',
    'Verordnung (EU) 2024/1689 (AI Act)',
  ],
};

const homeFr: LocalGuide = {
  sections: [
    {
      h2: "L'IA pour les PME suisses : par où commencer ?",
      paragraphs: [
        "Une PME suisse tire le plus de valeur de l'intelligence artificielle en partant d'un processus précis qui coûte du temps chaque semaine : offres, réponses aux e-mails, saisie des pièces comptables, procès-verbaux ou recherche d'informations internes. On mesure d'abord le temps passé aujourd'hui, puis on teste un outil avec un petit groupe, des comptes professionnels et des règles claires sur les données. On décide ensuite d'étendre, d'ajuster ou d'arrêter, sur la base de la mesure.",
        "IA PME Suisse accompagne les petites et moyennes entreprises de Suisse romande, de Suisse alémanique et du Tessin dans cette démarche : audit gratuit de 30 minutes, formation des équipes, intégration d'outils comme Microsoft Copilot, ChatGPT ou Claude, et automatisation de processus, en français, en allemand, en italien et en anglais.",
      ],
    },
    {
      h2: "Les usages de l'IA qui fonctionnent dans les PME",
      paragraphs: [],
      bullets: [
        "Administration : tri des e-mails, réponses types, classement de documents, recherche dans les dossiers internes.",
        "Comptabilité et fiduciaire : reconnaissance des pièces et des QR-factures, préparation des écritures validées par une personne qualifiée.",
        "Vente et service client : qualification des demandes, brouillons d'offres, assistant de chat ou téléphonique avec transfert vers un collaborateur.",
        "Marketing : textes en plusieurs langues, visuels, newsletters et contenus pour le référencement, toujours relus avant publication.",
        "Métiers de terrain : rapports dictés sur le téléphone, offres à partir de modèles, transmission automatique des demandes.",
      ],
    },
    {
      h2: "Protection des données : ce que la nLPD impose",
      paragraphs: [
        "La loi fédérale sur la protection des données révisée (nLPD) s'applique depuis le 1er septembre 2023, et le Préposé fédéral (PFPDT) a confirmé qu'elle s'applique directement aux traitements assistés par l'IA. Concrètement : informer les personnes concernées, réaliser une analyse d'impact en cas de risque élevé, encadrer les sous-traitants par contrat et garantir un niveau de protection adéquat en cas de transfert à l'étranger. Les entreprises de moins de 250 collaborateurs sont en principe dispensées de registre des activités de traitement, sauf traitement à grande échelle de données sensibles ou profilage à risque élevé.",
        "Si vous servez des clients dans l'Union européenne, le règlement européen sur l'IA (AI Act) et le RGPD peuvent aussi s'appliquer, par exemple pour un chatbot utilisé par des personnes dans l'UE.",
      ],
    },
    {
      h2: "Comment se déroule un accompagnement",
      paragraphs: [],
      bullets: [
        "Audit gratuit : 30 minutes pour identifier les processus les plus chronophages et les risques liés aux données.",
        "Choix d'un pilote : un processus utile et peu risqué, avec une mesure de départ.",
        "Mise en place : outils, règles d'utilisation, modèles et formation de l'équipe.",
        "Bilan : comparaison avec la mesure de départ, puis décision d'étendre ou d'ajuster.",
      ],
    },
    {
      h2: "Guides pour aller plus loin",
      paragraphs: [
        "Nos guides détaillent l'automatisation par l'IA pour les PME suisses, le choix d'une agence ou d'un consultant, les outils adaptés au contexte suisse, les obligations de la nLPD et les aides publiques comme le chèque d'innovation d'Innosuisse. Ils sont disponibles dans le blog, en français, en allemand, en italien et en anglais.",
      ],
    },
  ],
  faqTitle: '',
  faq: [],
  sourcesTitle: 'Sources',
  sources: [
    'Loi fédérale sur la protection des données (nLPD), Fedlex',
    "PFPDT : applicabilité de la LPD à l'intelligence artificielle",
    "Règlement (UE) 2024/1689 sur l'intelligence artificielle",
    "Innosuisse : chèque d'innovation et projets d'innovation",
  ],
};

const GUIDES: Record<string, LocalGuide> = {
  'de/cantons/zurich': zurichDe,
  'de/services/marketing-ia': marketingDe,
  'fr/home': homeFr,
};

export function getLocalGuide(key: string): LocalGuide | undefined {
  return GUIDES[key];
}
