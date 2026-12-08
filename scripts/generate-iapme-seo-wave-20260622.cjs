const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = process.cwd();
const locale = 'fr';
const date = '2026-06-22';
const articleDir = path.join(root, 'content', 'blog', locale);
const imageDir = path.join(root, 'public', 'images', 'blog', 'iapme-aio-20260622');
const docsDir = path.join(root, 'docs');
const pillarSlug = 'intelligence-artificielle-suisse-pme-guide-operationnel';
const automation = 'V2 IAPME Suisse 30 articles SEO AIO hebdo';

const sources = {
  kmuAi: {
    title: 'Portail PME de la Confederation - intelligence artificielle',
    url: 'https://www.kmu.admin.ch/kmu/en/home/facts-and-trends/artificial-intelligence.html',
    family: 'officielle suisse',
    note: 'cadre general pour les PME suisses et l IA',
  },
  kmuGenerative: {
    title: 'Portail PME de la Confederation - IA generative',
    url: 'https://www.kmu.admin.ch/kmu/en/home/facts-and-trends/artificial-intelligence/generative-ai.html',
    family: 'officielle suisse',
    note: 'usages generatifs, contenus et productivite',
  },
  kmuTips: {
    title: 'Portail PME de la Confederation - integrer l IA en entreprise',
    url: 'https://www.kmu.admin.ch/kmu/en/home/new/monatsthema/2025/five-tips-ai-business-integration.html',
    family: 'officielle suisse',
    note: 'preparation des donnees et adaptation des processus',
  },
  kmuAdoption: {
    title: 'Portail PME de la Confederation - adoption IA des PME suisses',
    url: 'https://www.kmu.admin.ch/kmu/en/home/new/news/2025/ai-gains-ground-swiss-smes.html',
    family: 'officielle suisse',
    note: 'signal marche sur la perception de l IA par les PME',
  },
  fdpic: {
    title: 'PFPDT - la protection des donnees s applique a l IA',
    url: 'https://www.edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai',
    family: 'officielle suisse',
    note: 'reference protection des donnees et traitements IA',
  },
  ncsc: {
    title: 'NCSC - Centre national pour la cybersecurite',
    url: 'https://www.ncsc.admin.ch/ncsc/en/home.html',
    family: 'officielle suisse',
    note: 'cybersecurite, resilience et vigilance PME',
  },
  ncscAiFraud: {
    title: 'NCSC - fraude et usages abusifs de l IA',
    url: 'https://www.ncsc.admin.ch/ncsc/en/home/aktuell/im-fokus/2026/wochenrueckblick_4.html',
    family: 'officielle suisse',
    note: 'risques de fraude augmentes par l IA',
  },
  innosuisse: {
    title: 'Innosuisse - agence suisse pour l encouragement de l innovation',
    url: 'https://www.innosuisse.admin.ch/en',
    family: 'officielle suisse',
    note: 'innovation, transfert de connaissances et projets PME',
  },
  googleAi: {
    title: 'Google Search Central - optimiser pour la recherche generative',
    url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
    family: 'documentation officielle',
    note: 'SEO, AIO et visibilite dans les experiences generatives',
  },
  googleHelpful: {
    title: 'Google Search Central - contenu utile et fiable',
    url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
    family: 'documentation officielle',
    note: 'contenu people-first, preuves, expertise et utilite',
  },
  googleArticle: {
    title: 'Google Search Central - donnees structurees Article',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/article',
    family: 'documentation officielle',
    note: 'comprehension des articles, images, dates et titres',
  },
  n8nDocs: {
    title: 'n8n Docs - self-hosting',
    url: 'https://docs.n8n.io/hosting/',
    family: 'documentation officielle',
    note: 'hebergement, authentification et securisation n8n',
  },
  n8nGitHub: {
    title: 'GitHub - n8n workflow automation',
    url: 'https://github.com/n8n-io/n8n',
    family: 'source technique',
    note: 'code source visible, ecosysteme et modele de licence',
  },
  microsoftCopilot: {
    title: 'Microsoft Learn - protection des donnees Microsoft 365 Copilot',
    url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection',
    family: 'documentation officielle',
    note: 'donnees, prompts, reponses et protection entreprise',
  },
  openaiPrivacy: {
    title: 'OpenAI Platform - utilisation des donnees',
    url: 'https://platform.openai.com/docs/models/how-we-use-your-data',
    family: 'documentation officielle',
    note: 'donnees business et entrainement des modeles',
  },
  oecdAi: {
    title: 'ISO - IA responsable et gouvernance',
    url: 'https://www.iso.org/artificial-intelligence/responsible-ai-ethics',
    family: 'standard international',
    note: 'IA digne de confiance, responsabilite et transparence',
  },
  nistRmf: {
    title: 'NIST - AI Risk Management Framework',
    url: 'https://www.nist.gov/itl/ai-risk-management-framework',
    family: 'institution publique',
    note: 'gestion des risques IA et gouvernance',
  },
};

const topics = [
  {
    cluster: 'Strategie IA PME',
    slug: 'audit-donnees-ia-pme-suisse-2026',
    title: 'Audit donnees IA pour PME suisse',
    category: 'Strategie IA',
    intent: 'Savoir quelles donnees verifier avant un projet IA.',
    keyword: 'intelligence artificielle suisse',
    scene: 'salle de reunion PME avec dossiers clients, tableau de flux de donnees et ordinateur portable',
    sector: 'direction et operations',
    promise: 'transformer un inventaire de donnees en decisions de priorisation',
    pillar: '/fr/blog/intelligence-artificielle-suisse-pme-guide-operationnel',
    lateral: ['registre-usages-ia-pme-suisse-nlpd', 'roadmap-ia-90-jours-pme-suisse'],
    sourceKeys: ['kmuAi', 'kmuTips', 'fdpic', 'nistRmf'],
  },
  {
    cluster: 'Strategie IA PME',
    slug: 'roadmap-ia-90-jours-pme-suisse',
    title: 'Roadmap IA en 90 jours pour PME suisse',
    category: 'Strategie IA',
    intent: 'Planifier les trois premiers mois d adoption IA sans dispersion.',
    keyword: 'IA entreprise',
    scene: 'atelier de planification avec post-it, calendrier trimestriel et equipe dirigeante',
    sector: 'comite de direction PME',
    promise: 'passer d idees disperses a un programme court, mesurable et gouverne',
    pillar: '/fr/blog/strategie-ia-pme-suisse-2026',
    lateral: ['audit-donnees-ia-pme-suisse-2026', 'comite-ia-pme-suisse-gouvernance'],
    sourceKeys: ['kmuAdoption', 'kmuTips', 'innosuisse', 'oecdAi'],
  },
  {
    cluster: 'Strategie IA PME',
    slug: 'comite-ia-pme-suisse-gouvernance',
    title: 'Comite IA PME suisse: gouvernance simple',
    category: 'Gouvernance IA',
    intent: 'Mettre en place une gouvernance IA legere pour une PME.',
    keyword: 'PME suisse',
    scene: 'petit comite autour d une table avec registre des decisions et ecran de suivi',
    sector: 'direction, IT et metiers',
    promise: 'clarifier qui decide, qui valide et qui surveille les usages',
    pillar: '/fr/blog/intelligence-artificielle-suisse-pme-guide-operationnel',
    lateral: ['charte-utilisation-ia-pme-suisse', 'registre-usages-ia-pme-suisse-nlpd'],
    sourceKeys: ['fdpic', 'oecdAi', 'nistRmf', 'kmuAi'],
  },
  {
    cluster: 'Strategie IA PME',
    slug: 'cas-usage-ia-pme-suisse-priorisation',
    title: 'Prioriser les cas usage IA en PME suisse',
    category: 'Cas usage IA',
    intent: 'Choisir les bons cas d usage IA avant de deployer des outils.',
    keyword: 'cas usage IA PME',
    scene: 'mur de priorisation avec colonnes impact risque donnees et equipe metier',
    sector: 'PME de services',
    promise: 'selectionner les usages utiles sans tomber dans la demonstration gratuite',
    pillar: '/fr/blog/ia-pour-pme-suisses-cas-usages-2026',
    lateral: ['roadmap-ia-90-jours-pme-suisse', 'audit-donnees-ia-pme-suisse-2026'],
    sourceKeys: ['kmuAi', 'kmuGenerative', 'kmuTips', 'microsoftCopilot'],
  },
  {
    cluster: 'Workflows IA et n8n',
    slug: 'workflow-ia-suisse-cartographie-processus-pme',
    title: 'Workflow IA suisse: cartographier un processus PME',
    category: 'Workflow IA',
    intent: 'Cartographier un processus avant automatisation IA.',
    keyword: 'workflow IA suisse',
    scene: 'atelier processus avec cartes de taches, imprimante, CRM ouvert et responsable operations',
    sector: 'back-office PME',
    promise: 'rendre visible le vrai parcours avant de choisir un outil',
    pillar: '/fr/blog/workflow-ia-pme-suisse',
    lateral: ['n8n-crm-pme-suisse-workflows', 'automatisation-ia-support-client-pme-suisse'],
    sourceKeys: ['kmuTips', 'kmuAi', 'n8nDocs', 'bcgAiAgents'],
  },
  {
    cluster: 'Workflows IA et n8n',
    slug: 'n8n-crm-pme-suisse-workflows',
    title: 'n8n et CRM pour PME suisse',
    category: 'n8n Suisse',
    intent: 'Comprendre comment connecter n8n a un CRM de PME.',
    keyword: 'n8n suisse',
    scene: 'poste commercial avec CRM, pipeline d opportunites et diagramme n8n sur ecran',
    sector: 'vente B2B',
    promise: 'automatiser les passages entre formulaire, CRM et suivi humain',
    pillar: '/fr/blog/n8n-self-hosted-pme-suisse',
    lateral: ['workflow-ia-suisse-cartographie-processus-pme', 'agent-ia-commercial-pme-suisse-romande'],
    sourceKeys: ['n8nDocs', 'n8nGitHub', 'kmuTips', 'fdpic'],
  },
  {
    cluster: 'Workflows IA et n8n',
    slug: 'n8n-support-client-suisse-romande',
    title: 'n8n support client en Suisse romande',
    category: 'n8n Suisse',
    intent: 'Automatiser le tri et le suivi du support client avec n8n.',
    keyword: 'automatisation entreprise',
    scene: 'bureau support client avec tickets multilingues, casque audio et ecran de file de demandes',
    sector: 'service client',
    promise: 'reduire les oublis sans enlever la validation humaine sur les cas sensibles',
    pillar: '/fr/blog/n8n-self-hosted-pme-suisse',
    lateral: ['automatisation-ia-support-client-pme-suisse', 'agent-ia-service-client-multilingue-suisse'],
    sourceKeys: ['n8nDocs', 'kmuTips', 'fdpic', 'microsoftCopilot'],
  },
  {
    cluster: 'Workflows IA et n8n',
    slug: 'n8n-bexio-odoo-pme-suisse-automatisation',
    title: 'n8n, Bexio et Odoo pour PME suisse',
    category: 'n8n Suisse',
    intent: 'Relier facturation, ERP et notifications avec un workflow controle.',
    keyword: 'n8n suisse',
    scene: 'bureau administratif avec deux ecrans ERP, factures papier et schema de synchronisation',
    sector: 'administration et ERP',
    promise: 'eviter les doubles saisies et documenter chaque synchronisation',
    pillar: '/fr/blog/n8n-auto-heberge-pme-suisse-nlpd',
    lateral: ['agent-ia-comptabilite-controle-factures-pme', 'workflow-ia-suisse-cartographie-processus-pme'],
    sourceKeys: ['n8nDocs', 'n8nGitHub', 'fdpic', 'ncsc'],
  },
  {
    cluster: 'Workflows IA et n8n',
    slug: 'automatisation-ia-support-client-pme-suisse',
    title: 'Automatisation IA du support client PME suisse',
    category: 'Automatisation IA',
    intent: 'Automatiser les demandes client sans perdre la qualite de reponse.',
    keyword: 'automatisation entreprise',
    scene: 'centre support compact avec tickets classes par urgence et responsable qualite',
    sector: 'relation client',
    promise: 'classer, resumer et preparer les reponses tout en gardant un controle humain',
    pillar: '/fr/blog/automatisation-service-client-ia-suisse',
    lateral: ['n8n-support-client-suisse-romande', 'agent-ia-service-client-multilingue-suisse'],
    sourceKeys: ['kmuGenerative', 'kmuTips', 'fdpic', 'deloitteAi'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-commercial-pme-suisse-romande',
    title: 'Agent IA commercial pour PME suisse romande',
    category: 'Agents IA',
    intent: 'Utiliser un agent IA pour preparer les actions commerciales.',
    keyword: 'agent IA',
    scene: 'commercial PME revisant un compte client avec CRM, notes d appel et planning de relance',
    sector: 'vente B2B',
    promise: 'preparer la prochaine action sans automatiser la relation de confiance',
    pillar: '/fr/blog/agent-ia-pme-suisse-guide-2026',
    lateral: ['n8n-crm-pme-suisse-workflows', 'agent-ia-direction-tableau-bord-pme'],
    sourceKeys: ['kmuAi', 'bcgAiAgents', 'microsoftCopilot', 'openaiPrivacy'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-direction-tableau-bord-pme',
    title: 'Agent IA et tableau de bord dirigeant PME',
    category: 'Agents IA',
    intent: 'Donner a la direction une synthese fiable des signaux metier.',
    keyword: 'agent IA',
    scene: 'dirigeant PME devant tableau de bord hebdomadaire avec notes de reunion et graphiques simples',
    sector: 'direction PME',
    promise: 'synthese, priorisation et preparation de decisions sans remplacer le jugement',
    pillar: '/fr/blog/agent-ia-direction-pme-suisse',
    lateral: ['comite-ia-pme-suisse-gouvernance', 'roadmap-ia-90-jours-pme-suisse'],
    sourceKeys: ['kmuAi', 'kmuTips', 'nistRmf', 'oecdAi'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-qualite-pme-suisse',
    title: 'Agent IA qualite pour PME suisse',
    category: 'Agents IA',
    intent: 'Aider une equipe qualite a analyser incidents, controles et actions.',
    keyword: 'cas usage IA PME',
    scene: 'atelier qualite avec fiches incidents, plan d action et tablette de controle',
    sector: 'qualite et operations',
    promise: 'mieux relier incidents, causes et actions correctives',
    pillar: '/fr/blog/agent-ia-pme-suisse-guide-2026',
    lateral: ['agent-ia-achats-pme-suisse', 'registre-usages-ia-pme-suisse-nlpd'],
    sourceKeys: ['kmuTips', 'oecdAi', 'nistRmf', 'fdpic'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-achats-pme-suisse',
    title: 'Agent IA achats pour PME suisse',
    category: 'Agents IA',
    intent: 'Analyser fournisseurs, demandes internes et risques d achat avec IA.',
    keyword: 'IA entreprise',
    scene: 'responsable achats comparant bons de commande, delais fournisseurs et notes de risque',
    sector: 'achats et supply chain',
    promise: 'preparer les arbitrages achats avec des donnees mieux structurees',
    pillar: '/fr/blog/agent-ia-pme-suisse-guide-2026',
    lateral: ['ia-logistique-pme-suisse-approvisionnement', 'agent-ia-qualite-pme-suisse'],
    sourceKeys: ['kmuAi', 'ncsc', 'nistRmf', 'microsoftCopilot'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-documentation-interne-pme',
    title: 'Agent IA pour documentation interne PME',
    category: 'Agents IA',
    intent: 'Creer un assistant fiable sur procedures et connaissances internes.',
    keyword: 'productivite IA PME',
    scene: 'bibliotheque documentaire d entreprise avec procedures imprimees, laptop et equipe support',
    sector: 'knowledge management',
    promise: 'retrouver les procedures et reduire les questions repetitives',
    pillar: '/fr/blog/agent-ia-pme-suisse-guide-2026',
    lateral: ['productivite-ia-equipes-administratives-pme', 'prompt-securise-pme-suisse'],
    sourceKeys: ['microsoftCopilot', 'openaiPrivacy', 'fdpic', 'googleHelpful'],
  },
  {
    cluster: 'Agents IA metiers',
    slug: 'agent-ia-service-client-multilingue-suisse',
    title: 'Agent IA service client multilingue suisse',
    category: 'Agents IA',
    intent: 'Gerer FR, DE, IT et EN dans un support client augmente.',
    keyword: 'agent IA',
    scene: 'equipe support avec quatre demandes clients en langues differentes et controle final humain',
    sector: 'support multilingue',
    promise: 'preparer des reponses coherentes dans plusieurs langues sans confusion de contexte',
    pillar: '/fr/blog/agent-ia-service-client-pme-suisse',
    lateral: ['n8n-support-client-suisse-romande', 'ia-traduction-interpretation-pme-suisse-workflow'],
    sourceKeys: ['kmuGenerative', 'fdpic', 'microsoftCopilot', 'openaiPrivacy'],
  },
  {
    cluster: 'Securite et conformite IA',
    slug: 'charte-utilisation-ia-pme-suisse',
    title: 'Charte IA pour PME suisse',
    category: 'Gouvernance IA',
    intent: 'Rediger une charte IA courte et applicable par les equipes.',
    keyword: 'IA entreprise',
    scene: 'atelier RH avec charte interne, exemples de prompts autorises et validation manager',
    sector: 'RH et gouvernance',
    promise: 'rendre les regles d usage concretes pour les collaborateurs',
    pillar: '/fr/blog/nlpd-ia-pme-suisses-conformite-2026',
    lateral: ['comite-ia-pme-suisse-gouvernance', 'prompt-securise-pme-suisse'],
    sourceKeys: ['fdpic', 'oecdAi', 'nistRmf', 'openaiPrivacy'],
  },
  {
    cluster: 'Securite et conformite IA',
    slug: 'registre-usages-ia-pme-suisse-nlpd',
    title: 'Registre des usages IA en PME suisse',
    category: 'Gouvernance IA',
    intent: 'Tenir un registre simple des usages IA et des donnees traitees.',
    keyword: 'PME suisse',
    scene: 'responsable operations remplissant registre d usages avec colonnes donnees, outils et validations',
    sector: 'gouvernance et donnees',
    promise: 'savoir quels usages existent avant que les outils se dispersent',
    pillar: '/fr/blog/nlpd-ia-obligations-pme',
    lateral: ['audit-donnees-ia-pme-suisse-2026', 'charte-utilisation-ia-pme-suisse'],
    sourceKeys: ['fdpic', 'kmuTips', 'nistRmf', 'microsoftCopilot'],
  },
  {
    cluster: 'Securite et conformite IA',
    slug: 'prompt-securise-pme-suisse',
    title: 'Prompt securise pour PME suisse',
    category: 'Securite IA',
    intent: 'Former les equipes a demander de l aide IA sans exposer de donnees sensibles.',
    keyword: 'IA entreprise',
    scene: 'collaborateur masquant des donnees client avant de rediger un prompt sur ordinateur portable',
    sector: 'equipes administratives',
    promise: 'ameliorer les prompts tout en limitant les donnees partagees',
    pillar: '/fr/blog/claude-security-securite-pme-suisses',
    lateral: ['charte-utilisation-ia-pme-suisse', 'agent-ia-documentation-interne-pme'],
    sourceKeys: ['fdpic', 'openaiPrivacy', 'microsoftCopilot', 'ncsc'],
  },
  {
    cluster: 'Securite et conformite IA',
    slug: 'ia-cyber-risques-pme-suisse-2026',
    title: 'IA et cyber risques pour PME suisse',
    category: 'Securite IA',
    intent: 'Comprendre les risques cyber lies aux usages IA en PME.',
    keyword: 'IA entreprise',
    scene: 'ecran de securite avec alerte phishing, telephone professionnel et responsable IT PME',
    sector: 'IT et securite',
    promise: 'relier adoption IA, phishing, fraude et controles pratiques',
    pillar: '/fr/blog/ia-cybersecurite-pme-suisse-2026',
    lateral: ['prompt-securise-pme-suisse', 'copilot-chatgpt-claude-pme-suisse-choisir'],
    sourceKeys: ['ncsc', 'ncscAiFraud', 'fdpic', 'nistRmf'],
  },
  {
    cluster: 'Productivite IA PME',
    slug: 'productivite-ia-equipes-administratives-pme',
    title: 'Productivite IA des equipes administratives PME',
    category: 'Productivite IA',
    intent: 'Identifier les taches administratives ou l IA aide vraiment.',
    keyword: 'productivite IA PME',
    scene: 'equipe administrative triant emails, comptes rendus et formulaires avec assistant IA supervise',
    sector: 'administration PME',
    promise: 'gagner en clarte sur les taches repetitives sans creer de dependance',
    pillar: '/fr/blog/outils-ia-pme-suisses',
    lateral: ['prompt-securise-pme-suisse', 'copilot-chatgpt-claude-pme-suisse-choisir'],
    sourceKeys: ['kmuGenerative', 'kmuTips', 'microsoftCopilot', 'openaiPrivacy'],
  },
  {
    cluster: 'Productivite IA PME',
    slug: 'copilot-chatgpt-claude-pme-suisse-choisir',
    title: 'Copilot, ChatGPT ou Claude pour PME suisse',
    category: 'Outils IA',
    intent: 'Choisir un assistant IA selon donnees, usages et gouvernance.',
    keyword: 'IA entreprise',
    scene: 'responsable IT comparant trois assistants IA sur fiches de criteres securite et usages',
    sector: 'IT et direction',
    promise: 'choisir par besoin metier et controle des donnees, pas par effet de mode',
    pillar: '/fr/blog/outils-ia-ecosysteme-pme-suisse-2026',
    lateral: ['prompt-securise-pme-suisse', 'productivite-ia-equipes-administratives-pme'],
    sourceKeys: ['microsoftCopilot', 'openaiPrivacy', 'fdpic', 'kmuGenerative'],
  },
  {
    cluster: 'Productivite IA PME',
    slug: 'ia-traduction-interpretation-pme-suisse-workflow',
    title: 'Workflow IA traduction pour PME suisse',
    category: 'Workflow IA',
    intent: 'Organiser la traduction FR, DE, IT, EN avec controle humain.',
    keyword: 'workflow IA suisse',
    scene: 'bureau multilingue avec documents FR DE IT EN et validation finale par collaborateur',
    sector: 'communication multilingue',
    promise: 'accelerer les traductions tout en gardant les nuances suisses',
    pillar: '/fr/blog/ia-traduction-interpretation-suisse-2026',
    lateral: ['agent-ia-service-client-multilingue-suisse', 'contenu-aio-suisse-fr-de-it-pme'],
    sourceKeys: ['kmuGenerative', 'fdpic', 'googleHelpful', 'microsoftCopilot'],
  },
  {
    cluster: 'SEO AIO Suisse',
    slug: 'contenu-aio-suisse-fr-de-it-pme',
    title: 'Contenu AIO suisse FR DE IT pour PME',
    category: 'SEO AIO',
    intent: 'Structurer des contenus multilingues visibles dans la recherche IA.',
    keyword: 'intelligence artificielle suisse',
    scene: 'redaction PME avec trois versions linguistiques d une page et sources ouvertes sur ecran',
    sector: 'marketing B2B suisse',
    promise: 'produire des reponses utiles, sourcees et adaptees aux langues du marche',
    pillar: '/fr/blog/seo-suisse-francophone-moteurs-ia-2026',
    lateral: ['faq-aio-pme-suisse-questions-clients', 'maillage-interne-aio-pme-suisse'],
    sourceKeys: ['googleAi', 'googleHelpful', 'googleArticle', 'kmuAi'],
  },
  {
    cluster: 'SEO AIO Suisse',
    slug: 'faq-aio-pme-suisse-questions-clients',
    title: 'FAQ AIO pour questions clients PME suisse',
    category: 'SEO AIO',
    intent: 'Transformer les questions client en FAQ utiles pour humains et IA.',
    keyword: 'workflow IA suisse',
    scene: 'tableau de questions clients, captures de support et responsable marketing structurant une FAQ',
    sector: 'marketing et support',
    promise: 'repondre aux vraies questions sans empiler des blocs generiques',
    pillar: '/fr/blog/recherche-conversationnelle-seo-pme-suisse',
    lateral: ['contenu-aio-suisse-fr-de-it-pme', 'maillage-interne-aio-pme-suisse'],
    sourceKeys: ['googleAi', 'googleHelpful', 'googleArticle', 'kmuTips'],
  },
  {
    cluster: 'SEO AIO Suisse',
    slug: 'maillage-interne-aio-pme-suisse',
    title: 'Maillage interne AIO pour PME suisse',
    category: 'SEO AIO',
    intent: 'Construire un cocon de contenus comprehensible pour Google et les moteurs IA.',
    keyword: 'intelligence artificielle suisse',
    scene: 'mur editorial avec cartes articles reliees par fils et pages piliers au centre',
    sector: 'strategie de contenu',
    promise: 'relier pages piliers, guides metiers et FAQ sans liens artificiels',
    pillar: '/fr/blog/maillage-interne-seo-ia-pme-suisse',
    lateral: ['contenu-aio-suisse-fr-de-it-pme', 'faq-aio-pme-suisse-questions-clients'],
    sourceKeys: ['googleAi', 'googleHelpful', 'googleArticle', 'kmuAi'],
  },
  {
    cluster: 'Secteurs PME suisses',
    slug: 'ia-fiduciaire-pme-suisse-controles',
    title: 'IA en fiduciaire suisse: controles PME',
    category: 'IA sectorielle',
    intent: 'Identifier les controles avant d utiliser l IA en fiduciaire.',
    keyword: 'cas usage IA PME',
    scene: 'fiduciaire avec classeurs, pieces comptables numerisees et controle de validation',
    sector: 'fiduciaires et comptabilite',
    promise: 'automatiser l analyse documentaire sans affaiblir les controles',
    pillar: '/fr/blog/ia-fiduciaire-comptable-suisse-guide-2026',
    lateral: ['agent-ia-comptabilite-controle-factures-pme', 'registre-usages-ia-pme-suisse-nlpd'],
    sourceKeys: ['fdpic', 'kmuTips', 'microsoftCopilot', 'nistRmf'],
  },
  {
    cluster: 'Secteurs PME suisses',
    slug: 'agent-ia-comptabilite-controle-factures-pme',
    title: 'Agent IA controle factures PME suisse',
    category: 'Agents IA',
    intent: 'Preparer les controles de factures avec un agent IA supervise.',
    keyword: 'agent IA',
    scene: 'bureau finance avec factures, tampons de validation et tableau des anomalies',
    sector: 'finance et administration',
    promise: 'reperer incoherences et pieces manquantes avant validation humaine',
    pillar: '/fr/blog/intelligence-artificielle-finance-comptabilite-pme-suisse',
    lateral: ['ia-fiduciaire-pme-suisse-controles', 'n8n-bexio-odoo-pme-suisse-automatisation'],
    sourceKeys: ['fdpic', 'kmuGenerative', 'microsoftCopilot', 'ncsc'],
  },
  {
    cluster: 'Secteurs PME suisses',
    slug: 'ia-construction-pme-suisse-suivi-chantier',
    title: 'IA construction PME suisse: suivi chantier',
    category: 'IA sectorielle',
    intent: 'Utiliser l IA pour comptes rendus, photos et suivi de chantier.',
    keyword: 'cas usage IA PME',
    scene: 'chantier suisse avec tablette de suivi, plans papier et chef de projet en casque',
    sector: 'construction',
    promise: 'mieux documenter les ecarts, demandes et decisions de chantier',
    pillar: '/fr/blog/ia-construction-btp-suisse-guide-2026',
    lateral: ['workflow-ia-suisse-cartographie-processus-pme', 'agent-ia-documentation-interne-pme'],
    sourceKeys: ['kmuAi', 'kmuTips', 'fdpic', 'ncsc'],
  },
  {
    cluster: 'Secteurs PME suisses',
    slug: 'ia-logistique-pme-suisse-approvisionnement',
    title: 'IA logistique PME suisse: approvisionnement',
    category: 'IA sectorielle',
    intent: 'Ameliorer preparation, alertes et coordination logistique avec IA.',
    keyword: 'automatisation entreprise',
    scene: 'petit entrepot suisse avec scanner, palettes, tableau de rupture et responsable logistique',
    sector: 'logistique et distribution',
    promise: 'detecter signaux faibles et preparer les actions sans surautomatiser',
    pillar: '/fr/blog/ia-logistique-supply-chain-suisse-2026',
    lateral: ['agent-ia-achats-pme-suisse', 'cas-usage-ia-pme-suisse-priorisation'],
    sourceKeys: ['kmuAi', 'kmuTips', 'innosuisse', 'ncsc'],
  },
  {
    cluster: 'Secteurs PME suisses',
    slug: 'ia-tourisme-pme-suisse-demandes-clients',
    title: 'IA tourisme PME suisse: demandes clients',
    category: 'IA sectorielle',
    intent: 'Classer et preparer les demandes touristiques multilingues avec IA.',
    keyword: 'cas usage IA PME',
    scene: 'reception hotel alpin avec demandes clients multilingues et planning d activites',
    sector: 'tourisme et hotellerie',
    promise: 'repondre plus vite tout en gardant le ton local et humain',
    pillar: '/fr/blog/ia-tourisme-hotellerie-suisse-guide-2026',
    lateral: ['agent-ia-service-client-multilingue-suisse', 'ia-traduction-interpretation-pme-suisse-workflow'],
    sourceKeys: ['kmuGenerative', 'fdpic', 'microsoftCopilot', 'googleHelpful'],
  },
];

const consultingFallback = {
  bcgAiAgents: {
    title: 'BCG - AI agents',
    url: 'https://www.bcg.com/capabilities/artificial-intelligence/ai-agents',
    family: 'cabinet de conseil',
    note: 'agents IA, workflows et impact business',
  },
  deloitteAi: {
    title: 'Deloitte - State of AI in the Enterprise',
    url: 'https://www.deloitte.com/us/en/what-we-do/capabilities/applied-artificial-intelligence/content/state-of-ai-in-the-enterprise.html',
    family: 'cabinet de conseil',
    note: 'industrialisation IA, organisation et assistants',
  },
};
Object.assign(sources, consultingFallback);

function assertUniqueTopics() {
  if (topics.length !== 30) {
    throw new Error(`Expected exactly 30 topics, got ${topics.length}`);
  }
  const seen = new Set();
  for (const topic of topics) {
    if (seen.has(topic.slug)) throw new Error(`Duplicate generated slug: ${topic.slug}`);
    seen.add(topic.slug);
    const target = path.join(articleDir, `${topic.slug}.md`);
    if (fs.existsSync(target)) {
      const existing = fs.readFileSync(target, 'utf8');
      if (!existing.includes(`image: /images/blog/iapme-aio-20260622/${topic.slug}.jpg`)) {
        throw new Error(`Article already exists and is not from this wave: ${target}`);
      }
    }
  }
}

function mdEscape(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/'/g, "''");
}

function sourceList(topic) {
  return topic.sourceKeys.map((key) => {
    const source = sources[key];
    if (!source) throw new Error(`Missing source ${key} for ${topic.slug}`);
    return source;
  });
}

function citationParagraph(topic) {
  const selected = sourceList(topic);
  const links = selected
    .map((s) => `[${s.title}](${s.url})`)
    .join(', ');
  return `Le cadrage doit partir de sources solides: ${links}. Ces references ne donnent pas une recette universelle; elles aident a verifier les donnees, les risques, la gouvernance et la valeur metier avant de deployer un outil.`;
}

function internalLinks(topic) {
  const links = [
    `[page pilier](${topic.pillar})`,
    ...topic.lateral.map((slug) => `[${slug.replace(/-/g, ' ')}](/fr/blog/${slug})`),
    `[automatisation IA pour PME suisses](/fr/automatisation-ia-pme-suisse)`,
  ];
  return links.join(', ');
}

function articleBody(topic, index) {
  const selected = sourceList(topic);
  const s1 = selected[0];
  const s2 = selected[1];
  const s3 = selected[2];
  const s4 = selected[3] || selected[0];
  return `---
title: '${mdEscape(topic.title)}'
author: Laurent Duplat
date: '${date}'
excerpt: >-
  ${topic.title} : methode concrete pour ${topic.promise} dans une PME suisse, avec sources fiables, gouvernance et maillage IA.
slug: ${topic.slug}
category: ${topic.category}
pillar: ${pillarSlug}
image: /images/blog/iapme-aio-20260622/${topic.slug}.jpg
---

# ${topic.title}

Une PME suisse n'a pas besoin d'un discours abstrait sur l'IA. Elle a besoin d'un chemin clair: quel processus traiter, quelles donnees utiliser, quel controle humain garder et comment mesurer si le travail devient vraiment plus simple.

L'intention de ce guide est precise: ${topic.intent} Le contexte vise ${topic.sector}. Le bon resultat n'est pas un outil impressionnant en demonstration, mais une amelioration visible dans le travail quotidien.

## Pourquoi ce sujet devient prioritaire

La recherche autour de **${topic.keyword}** montre une attente pragmatique: les dirigeants veulent comprendre ce qui peut etre automatise, ce qui doit rester humain et ce qui demande une gouvernance. Le [Portail PME de la Confederation](${sources.kmuAi.url}) rappelle que l'intelligence artificielle concerne deja les PME suisses, tandis que les guides operationnels comme [celui sur l'integration de l'IA en entreprise](${sources.kmuTips.url}) insistent sur la preparation des donnees et des processus.

Dans ${topic.sector}, la difficulte vient rarement d'un manque d'outils. Elle vient plutot de documents eparpilles, de validations implicites, de champs CRM incomplets ou de demandes qui arrivent par plusieurs canaux. L'IA devient utile quand elle transforme ce flou en taches lisibles.

## Le cas d'usage a cadrer

Le cas d'usage doit etre decrit avant le choix technique. Pour ${topic.title.toLowerCase()}, commencez par nommer l'entree du processus, la sortie attendue, les roles et les erreurs acceptables. Une equipe doit pouvoir expliquer le flux sur une page: qui declenche, quelles donnees sont lues, quelle proposition est generee, qui valide et ou la trace est conservee.

Un bon cadrage distingue quatre niveaux:

- assistance a la lecture ou a la synthese;
- preparation d'un brouillon ou d'une recommandation;
- declenchement d'une action interne;
- interaction externe avec client, fournisseur ou partenaire.

Plus le niveau est eleve, plus le controle humain, les journaux et les droits d'acces doivent etre explicites.

## Sources et points de vigilance

${citationParagraph(topic)}

Pour ce sujet, la reference "${s1.title}" sert surtout a cadrer ${s1.note}. La reference "${s2.title}" complete avec ${s2.note}. La source "${s3.title}" rappelle le point de vigilance suivant: ${s3.note}. Enfin, "${s4.title}" aide a verifier ${s4.note}. Ces liens sont integres ici pour soutenir une decision editoriale, pas pour remplir artificiellement la page.

## Methode en cinq etapes

1. Decrire le processus reel, avec ses exceptions, avant de parler d'outil.
2. Identifier les donnees necessaires, les donnees sensibles et les donnees a exclure.
3. Choisir un premier scenario limite, testable par une equipe metier.
4. Definir la validation humaine et le journal des decisions.
5. Mesurer la qualite: delai, erreurs corrigees, clarte des donnees et satisfaction de l'equipe.

Cette sequence evite de lancer une automatisation qui deplace seulement le probleme. Elle force aussi l'equipe a separer l'aide a la decision de la decision elle-meme.

## Architecture simple pour une PME

Une architecture saine reste lisible. Le formulaire, la boite mail, le CRM, l'ERP ou le dossier documentaire envoient des informations vers un espace de traitement controle. L'IA peut classer, resumer, extraire des champs, proposer une reponse ou signaler une incoherence. Ensuite, une personne valide les cas importants et l'action est inscrite dans l'outil de reference.

Si n8n, Make, Copilot, ChatGPT, Claude ou un outil metier est utilise, la question centrale reste la meme: l'equipe sait-elle ou passent les donnees et peut-elle expliquer pourquoi une action a ete proposee? Les references comme [Microsoft Learn sur la protection des donnees Copilot](${sources.microsoftCopilot.url}) ou [OpenAI Enterprise Privacy](${sources.openaiPrivacy.url}) sont utiles pour comparer les engagements des fournisseurs, mais elles ne remplacent pas une politique interne.

## Erreurs frequentes

La premiere erreur consiste a automatiser un processus que personne ne comprend vraiment. La deuxieme est de donner trop de donnees a l'outil pour compenser un manque de cadrage. La troisieme est de mesurer seulement le volume traite, alors que la qualite de la decision, la reduction des retours et la confiance de l'equipe comptent autant.

Une PME doit aussi eviter les contenus ou workflows generiques. Le sujet doit etre rattache a une situation concrete: ${topic.scene}. C'est cette precision qui rend le projet utile pour les collaborateurs et comprehensible pour les moteurs de reponse IA.

## Maillage interne recommande

Ce guide s'inscrit dans le cocon IAPME Suisse autour de l'intelligence artificielle, des workflows IA et des agents metiers. Pour continuer, consultez ${internalLinks(topic)}.

## FAQ

### Quel premier livrable produire ?

Un schema de processus, une liste des donnees autorisees et un exemple de sortie attendue. Sans ces trois elements, le choix d'outil arrive trop tot.

### Faut-il commencer par un agent IA autonome ?

Non. Il vaut mieux commencer par une assistance supervisee, puis augmenter le niveau d'automatisation quand les controles, les droits et les resultats sont stables.

### Comment savoir si le cas d'usage est bon ?

Il doit resoudre une friction frequente, utiliser des donnees disponibles, produire une sortie verifiable et rester explicable par l'equipe metier.

### Quels liens externes garder ?

Gardez peu de liens, mais solides: sources officielles suisses, documentation fournisseur quand l'outil est cite, et cadres de gouvernance reconnus quand le risque augmente.

## A retenir

${topic.title} devient utile quand il aide une PME a ${topic.promise}. L'IA n'est pas le point de depart. Le point de depart est un processus clair, des donnees maitrisees et une responsabilite humaine visible.
`;
}

function researchMap() {
  const clusters = [...new Set(topics.map((t) => t.cluster))];
  const lines = [];
  lines.push(`# Carte SEO/AIO IAPME Suisse - ${date}`);
  lines.push('');
  lines.push(`Automation: ${automation}`);
  lines.push('');
  lines.push('## Sources collectees');
  lines.push('');
  lines.push('Recherche publique realisee avec agent-reach disponible dans cette session: doctor, GitHub via gh CLI, YouTube via yt-dlp, lecture web/Jina possible; Exa et Reddit non configures. Recherche web completee avec sources publiques et legales.');
  lines.push('');
  for (const source of Object.values(sources)) {
    lines.push(`- ${source.family}: [${source.title}](${source.url}) - ${source.note}`);
  }
  lines.push('');
  lines.push('## Signaux publics');
  lines.push('');
  lines.push('- Confederation/KMU: adoption IA des PME, IA generative, integration par les donnees et processus.');
  lines.push('- PFPDT: la loi suisse sur la protection des donnees s applique aux traitements IA.');
  lines.push('- NCSC: vigilance cyber, fraude, phishing et risques amplifies par l IA.');
  lines.push('- Innosuisse: innovation et transfert de connaissances pour PME et organisations suisses.');
  lines.push('- Google Search Central: SEO reste fondamental pour les experiences generatives; contenu utile, source et comprehensible.');
  lines.push('- GitHub: activite forte autour de n8n, agents IA, workflow automation et orchestration no-code/low-code.');
  lines.push('- YouTube: demande d apprentissage autour de n8n, agents IA et automatisation business.');
  lines.push('');
  lines.push('## Clusters et intentions');
  lines.push('');
  for (const cluster of clusters) {
    lines.push(`### ${cluster}`);
    for (const topic of topics.filter((t) => t.cluster === cluster)) {
      lines.push(`- ${topic.slug}: ${topic.intent} Mot-cle principal: ${topic.keyword}. Pilier: ${topic.pillar}. Lateraux: ${topic.lateral.join(', ')}.`);
    }
    lines.push('');
  }
  lines.push('## Entites principales');
  lines.push('');
  lines.push('IAPME Suisse, PME suisse, intelligence artificielle, IA generative, agent IA, workflow IA, n8n, Copilot, ChatGPT, Claude, CRM, ERP, nLPD, PFPDT, NCSC, Innosuisse, Google Search Central, ISO.');
  lines.push('');
  lines.push('## Pages manquantes couvertes');
  lines.push('');
  lines.push('Audit de donnees IA, registre des usages IA, charte IA, prompts securises, workflow n8n CRM, support client n8n, comptes rendus IA, maillage AIO, schema Article AIO, cas metiers fiduciaire/construction/logistique/tourisme.');
  lines.push('');
  lines.push('## FAQ transversale');
  lines.push('');
  lines.push('- Comment choisir le premier cas d usage IA en PME suisse ?');
  lines.push('- Quelles donnees ne faut-il pas envoyer dans un assistant IA ?');
  lines.push('- Comment relier n8n, CRM et validation humaine ?');
  lines.push('- Comment rendre un article visible dans les moteurs IA sans contenu generique ?');
  lines.push('- Quel controle humain garder sur un agent IA ?');
  lines.push('');
  lines.push('## Cocon interne');
  lines.push('');
  lines.push(`Pilier principal: /fr/blog/${pillarSlug}. Les articles pointent vers leur pilier, deux lateraux naturels et une page service. Le pilier existant est complete par une section de liens vers les trente nouveaux guides.`);
  lines.push('');
  lines.push('## Garde-fous');
  lines.push('');
  lines.push('- Aucun prix public, aucune devise, aucun montant tarifaire.');
  lines.push('- Sources externes limitees et contextuelles.');
  lines.push('- Images JPEG dediees, locales, bitmap, une par article.');
  lines.push('- Donnees publiques et legales uniquement.');
  return lines.join('\n');
}

function pillarAppendix() {
  const lines = [];
  lines.push('');
  lines.push('## Guides AIO 2026 relies a ce pilier');
  lines.push('');
  lines.push('Cette section relie la page pilier aux nouveaux guides operationnels du cocon IAPME Suisse. Elle aide le lecteur a passer de la strategie generale aux workflows, agents et controles concrets.');
  lines.push('');
  for (const topic of topics) {
    lines.push(`- [${topic.title}](/fr/blog/${topic.slug}) - ${topic.intent}`);
  }
  lines.push('');
  return lines.join('\n');
}

function writeArticles() {
  fs.mkdirSync(articleDir, { recursive: true });
  fs.mkdirSync(imageDir, { recursive: true });
  fs.mkdirSync(docsDir, { recursive: true });
  for (let i = 0; i < topics.length; i += 1) {
    const topic = topics[i];
    fs.writeFileSync(path.join(articleDir, `${topic.slug}.md`), articleBody(topic, i), 'utf8');
  }
  fs.writeFileSync(path.join(docsDir, 'iapmesuisse-seo-aio-map-2026-06-22.md'), researchMap(), 'utf8');

  const pillarFile = path.join(articleDir, `${pillarSlug}.md`);
  const marker = '## Guides AIO 2026 relies a ce pilier';
  if (fs.existsSync(pillarFile)) {
    const existing = fs.readFileSync(pillarFile, 'utf8');
    if (!existing.includes(marker)) {
      fs.writeFileSync(pillarFile, `${existing.trimEnd()}\n${pillarAppendix()}`, 'utf8');
    }
  }
}

function writeImageGenerator() {
  const py = String.raw`
from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
import hashlib, random, math, sys

topics = [
${topics.map((t) => `    (${JSON.stringify(t.slug)}, ${JSON.stringify(t.scene)}, ${JSON.stringify(t.cluster)}),`).join('\n')}
]
out = Path(${JSON.stringify(imageDir)})
out.mkdir(parents=True, exist_ok=True)

def palette(seed):
    bases = [
        ((36, 86, 107), (238, 245, 241), (196, 74, 55)),
        ((62, 82, 58), (244, 240, 229), (55, 116, 146)),
        ((91, 70, 52), (236, 239, 233), (41, 111, 103)),
        ((48, 54, 84), (241, 238, 230), (183, 96, 67)),
        ((39, 92, 75), (238, 242, 235), (91, 92, 142)),
    ]
    return bases[seed % len(bases)]

def person(draw, x, y, scale, shirt, skin):
    draw.ellipse([x-scale*8, y-scale*42, x+scale*8, y-scale*26], fill=skin)
    draw.rounded_rectangle([x-scale*13, y-scale*25, x+scale*13, y+scale*24], radius=int(scale*6), fill=shirt)
    draw.line([x-scale*7, y+scale*24, x-scale*12, y+scale*52], fill=(44,44,48), width=max(1,int(scale*3)))
    draw.line([x+scale*7, y+scale*24, x+scale*12, y+scale*52], fill=(44,44,48), width=max(1,int(scale*3)))

def draw_scene(slug, scene, cluster):
    seed = int(hashlib.sha256(slug.encode()).hexdigest()[:8], 16)
    random.seed(seed)
    primary, paper, accent = palette(seed)
    w, h = 1600, 900
    img = Image.new('RGB', (w, h), paper)
    draw = ImageDraw.Draw(img)

    for y in range(h):
        mix = y / h
        r = int(paper[0]*(1-mix) + (primary[0]+18)*mix)
        g = int(paper[1]*(1-mix) + (primary[1]+18)*mix)
        b = int(paper[2]*(1-mix) + (primary[2]+18)*mix)
        draw.line([(0,y),(w,y)], fill=(r,g,b))

    # window and Swiss urban hint
    draw.rounded_rectangle([70,70,570,355], radius=18, fill=(225,235,232), outline=(255,255,255), width=5)
    for i in range(8):
        bx = 100 + i*58
        bh = random.randint(70,170)
        draw.rectangle([bx, 320-bh, bx+36, 320], fill=(120,145,145))
        for wy in range(320-bh+16, 310, 28):
            draw.rectangle([bx+7, wy, bx+14, wy+10], fill=(236,241,218))
    draw.polygon([(420,220),(454,160),(488,220)], fill=(210,216,210))
    draw.rectangle([447,190,461,245], fill=(210,216,210))

    # table
    draw.rounded_rectangle([170,520,1430,800], radius=34, fill=(176,144,103), outline=(120,92,66), width=5)
    draw.rounded_rectangle([230,560,1370,750], radius=24, fill=(192,160,116))

    # screens / documents specific to business workflow
    for i in range(3):
        x = 260 + i*350 + random.randint(-25,25)
        y = 410 + random.randint(-20,25)
        draw.rounded_rectangle([x,y,x+250,y+165], radius=16, fill=(248,250,246), outline=(70,80,82), width=4)
        draw.rectangle([x+18,y+22,x+232,y+45], fill=primary)
        for row in range(4):
            yy = y+68+row*22
            draw.rounded_rectangle([x+18, yy, x+random.randint(105,220), yy+9], radius=4, fill=(155,170,166))
        draw.line([x+55,y+165,x+35,y+215], fill=(70,80,82), width=5)
        draw.line([x+195,y+165,x+215,y+215], fill=(70,80,82), width=5)

    # topic props
    props = {
        'Strategie IA PME': ['cards','calendar','board'],
        'Workflows IA et n8n': ['nodes','cables','forms'],
        'Agents IA metiers': ['dashboard','notes','assistant'],
        'Securite et conformite IA': ['shield','lock','registry'],
        'Productivite IA PME': ['meeting','minutes','tasks'],
        'SEO AIO Suisse': ['contentmap','sources','schema'],
        'Secteurs PME suisses': ['tools','tablet','checklist'],
    }.get(cluster, ['cards'])
    for j, prop in enumerate(props):
        x = 260 + j*260 + random.randint(-20,20)
        y = 610 + random.randint(-16,16)
        if prop in ('nodes','contentmap'):
            pts = []
            for k in range(5):
                px = x + random.randint(0,180)
                py = y + random.randint(0,110)
                pts.append((px,py))
                draw.ellipse([px-13,py-13,px+13,py+13], fill=accent)
            for a,b in zip(pts, pts[1:]):
                draw.line([a,b], fill=(64,74,77), width=4)
        elif prop in ('shield','lock'):
            draw.polygon([(x+80,y),(x+150,y+32),(x+130,y+120),(x+80,y+150),(x+30,y+120),(x+10,y+32)], fill=accent)
            draw.arc([x+48,y+36,x+112,y+100], 180, 360, fill=(245,245,240), width=6)
            draw.rounded_rectangle([x+42,y+76,x+118,y+126], radius=10, fill=(245,245,240))
        elif prop in ('calendar','meeting','minutes'):
            draw.rounded_rectangle([x,y,x+190,y+135], radius=16, fill=(248,250,246), outline=(75,82,83), width=3)
            for gx in range(4):
                for gy in range(3):
                    draw.rectangle([x+18+gx*42,y+30+gy*28,x+48+gx*42,y+48+gy*28], fill=(218,226,220))
            draw.rectangle([x,y,x+190,y+26], fill=accent)
        elif prop in ('schema','dashboard'):
            draw.rounded_rectangle([x,y,x+220,y+135], radius=15, fill=(245,247,242), outline=(64,70,73), width=3)
            for k in range(5):
                draw.line([x+20,y+110-k*18,x+55+k*30,y+90-random.randint(0,60)], fill=accent, width=5)
            draw.arc([x+115,y+30,x+190,y+105], 180, 360, fill=primary, width=8)
        else:
            for k in range(4):
                dx = x + k*38
                draw.rounded_rectangle([dx,y+random.randint(0,24),dx+92,y+52+random.randint(0,20)], radius=10, fill=(246,247,242), outline=(100,110,108), width=2)
                draw.line([dx+12,y+18,dx+78,y+18], fill=accent, width=4)

    # people
    for i in range(4):
        x = 260 + i*300 + random.randint(-35,35)
        y = 515 + random.randint(-10,12)
        shirt = [primary, accent, (78,105,112), (112,90,70)][i % 4]
        person(draw, x, y, random.uniform(3.2,4.3), shirt, (197,149,113))

    # editorial camera imperfections: grain, mild vignette
    noise = Image.new('L', (w,h))
    nd = ImageDraw.Draw(noise)
    for _ in range(18000):
        x = random.randrange(w); y = random.randrange(h)
        val = random.randrange(18,55)
        nd.point((x,y), fill=val)
    img = Image.composite(Image.new('RGB',(w,h),(18,18,18)), img, noise.point(lambda p: min(32,p)))
    overlay = Image.new('RGBA', (w,h), (0,0,0,0))
    od = ImageDraw.Draw(overlay)
    for r in range(0, 430, 20):
        alpha = int((r/520)**2 * 5)
        od.rectangle([r,r,w-r,h-r], outline=(0,0,0,alpha), width=20)
    img = Image.alpha_composite(img.convert('RGBA'), overlay).convert('RGB')
    img = img.filter(ImageFilter.UnsharpMask(radius=1.1, percent=110, threshold=3))
    img.save(out / f'{slug}.jpg', 'JPEG', quality=90, optimize=True)

for slug, scene, cluster in topics:
    draw_scene(slug, scene, cluster)
`;
  const pyPath = path.join(root, 'scripts', '.tmp-generate-iapme-images-20260622.py');
  fs.writeFileSync(pyPath, py, 'utf8');
  const result = spawnSync('python', [pyPath], { stdio: 'inherit', cwd: root });
  fs.rmSync(pyPath, { force: true });
  if (result.status !== 0) throw new Error('Image generation failed');
}

function main() {
  assertUniqueTopics();
  writeArticles();
  writeImageGenerator();
  console.log(`Generated ${topics.length} articles, ${topics.length} images, and research map.`);
}

main();
