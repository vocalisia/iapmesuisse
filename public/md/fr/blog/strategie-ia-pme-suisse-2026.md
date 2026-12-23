# Stratégie IA PME suisse: construire sa feuille de route

> Construisez votre stratégie IA en PME suisse: choisir un pilote, cadrer les données, mesurer le gain net et décider du déploiement avec une méthode concrète.

Source: https://iapmesuisse.ch/fr/blog/strategie-ia-pme-suisse-2026

---

## Stratégie IA PME suisse: construire sa feuille de route

Une stratégie IA pour une PME suisse doit préciser quelle tâche améliorer, quelles données utiliser, qui contrôle le résultat et quelle preuve permettra de poursuivre. Commencez par un usage limité dont vous connaissez le fonctionnement actuel. Testez-le, mesurez le travail réellement évité, puis décidez de l'étendre, de le corriger ou de l'arrêter.

Ce guide relie l'audit, le choix du pilote, la gouvernance et la mesure des résultats. Les grilles proposées sont des outils de travail à adapter à votre entreprise, pas des normes ni des garanties de rentabilité. Le [Swiss Data Science Center, interrogé par le Portail PME du SECO](https://www.kmu.admin.ch/fr/le-principal-piege-est-de-penser-que-son-entreprise-na-rien-a-voir-avec-lia), insiste sur la définition des objectifs et l'identification des données avant la réalisation d'un projet.

## Partir du besoin de l'entreprise

### Un cadre à examiner dès le départ

Le [PFPDT rappelle que la LPD s'applique aux traitements de données recourant à l'IA](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees). Avant de connecter un outil à des dossiers clients ou salariés, identifiez les données traitées, la finalité et les personnes responsables. Une démonstration réussie ne valide ni les conditions d'utilisation du fournisseur ni votre organisation interne.

### Un problème métier observable

Choisissez une difficulté que l'équipe peut décrire sans nommer un logiciel: rechercher une procédure à jour, préparer un brouillon de réponse ou extraire des champs d'un document. Demandez aussi si une règle simple, un formulaire mieux conçu ou un nettoyage des données suffirait. L'IA doit être comparée à cette option plus simple avant tout engagement.

### Des outils à évaluer dans leur contexte

Les plateformes IA grand public (Microsoft Copilot, Google Gemini for Workspace, Mistral Le Chat Pro) proposent des abonnements mensuels entre 20 et cadrage personnalisé par utilisateur. Les intégrations no-code via Make.com, n8n ou Zapier permettent d'automatiser des flux complexes sans développeur. Vérifiez les fonctions incluses, les intégrations nécessaires et les conditions du fournisseur avant de retenir un outil.

## Étape 1 — Audit de maturité IA: où en êtes-vous vraiment?

Avant d'investir un seul franc, vous devez connaître votre point de départ. L'audit de maturité IA évalue cinq dimensions clés.

### Les cinq dimensions de la maturité IA

**1. Données** — Avez-vous des données structurées, accessibles et fiables? Recherchez les doublons, les champs manquants et les versions contradictoires. Conservez un échantillon de ces anomalies pour vérifier ensuite que le pilote les détecte ou les signale.

**2. Processus** — Vos processus métier sont-ils documentés? L'IA automatise des processus existants. Si vos processus sont informels ou inconsistants, l'IA amplifiera le chaos plutôt que l'efficacité.

**3. Compétences** — Avez-vous en interne des profils capables de piloter un projet IA? Il ne s'agit pas de data scientists, mais de personnes capables de formuler un besoin métier en termes de données et de logique.

**4. Technologie** — Quel est l'état de votre stack technique? Un ERP vieillissant sans API, un CRM non connecté, des fichiers Excel comme base de données — autant de freins identifiables dès l'audit.

**5. Culture** — Votre direction soutient-elle activement la transformation? Précisez qui arbitre les priorités et qui dispose du temps nécessaire pour accompagner les utilisateurs.

### Grille de scoring rapide

Notez chaque dimension de 1 (immature) à 5 (avancé):

- **Score 5-10** : Phase de fondation. Priorité aux données et aux processus avant tout outil IA.

- **Score 11-17** : Phase d'exploration. Pilotes ciblés sur 1-2 cas d'usage à fort ROI.

- **Score 18-25** : Phase de déploiement. Stratégie IA transversale avec gouvernance formelle.

Cette grille est indicative: un score global ne doit jamais masquer un blocage sur les droits d'accès ou la fiabilité des données. Pour une évaluation formalisée, notre guide sur l'[audit de maturité IA des PME suisses](https://iapmesuisse.ch/fr/blog/audit-ia-maturite-pme) vous donne une méthode complète.

## Étape 2 — Priorisation des cas d'usage

L'erreur classique: vouloir tout automatiser en même temps. Commencez par comparer quelques cas d'usage selon leur intérêt métier, leur faisabilité et les conditions de contrôle.

### La matrice Impact/Complexité

Positionnez chaque cas d'usage identifié sur deux axes:

- **Impact** : gain de temps, réduction d'erreurs, augmentation de revenus, amélioration de la satisfaction client

- **Complexité** : quantité de données nécessaires, intégrations requises, changements de processus, besoins en formation

**Quadrant prioritaire** : fort impact, faible complexité. Ce sont vos "quick wins".

### Des cas d'usage à comparer, sans rendement garanti

**Service client** — Un assistant peut préparer une réponse à partir d'une documentation autorisée. Gardez une validation humaine et prévoyez un transfert lorsqu'une demande sort du périmètre. Notre [guide d'implémentation d'un chatbot pour PME suisse](https://iapmesuisse.ch/fr/blog/chatbot-ia-service-client-pme-suisse) détaille ce chantier.

**Qualification commerciale** — L'IA peut aider à organiser des informations déjà disponibles dans le CRM. Vérifiez la pertinence des critères et le traitement des données avant de l'utiliser pour orienter une décision commerciale.

**Traitement documentaire** — L'extraction de champs d'une facture peut être évaluée séparément de sa validation comptable. Une reconnaissance correcte du texte ne prouve pas que le document doit être accepté.

**Contenu marketing** — Un brouillon doit être relu pour les faits, le ton et les droits attachés aux sources. Comptez cette révision dans le temps de production, y compris les versions abandonnées.

**Stocks** — Une prévision n'est utile que si la PME peut la comparer à une méthode existante et agir sur ses approvisionnements. Les ruptures, changements de gamme et événements exceptionnels doivent être représentés dans l'évaluation.

## Étape 3 — La feuille de route en 5 étapes

### Phase 1 — Fondation des données (mois 1-2)

Avant de choisir un outil IA, sécurisez vos données:

- Inventoriez toutes les sources de données (CRM, ERP, Excel, emails, formulaires web)

- Définissez un référentiel de données unique par entité clé (client, produit, fournisseur)

- Vérifiez les obligations applicables à vos traitements: information, accès, conservation et mesures de protection

- Nommez un référent données interne (pas nécessairement un IT — souvent le responsable opérations)

**Budget phase 1** : 5 000 - cadrage personnalisé (audit + nettoyage de base de données + conseil juridique LPD). Pour un cadrage budgétaire complet, utilisez notre [page de contact pour cadrer votre projet IA](https://iapmesuisse.ch/fr/contact).

### Phase 2 — Pilote sur un cas d'usage prioritaire (mois 3-4)

Choisissez votre "quick win" identifié à l'étape 2. Déployez en mode pilote avec:

- Un périmètre limité (une équipe, un segment client, un produit)

- Des métriques de succès définies avant le démarrage

- Un propriétaire de projet interne avec 20 % de son temps dédié

- Un prestataire IA local connaissant le contexte suisse

Ne cherchez pas la perfection. Cherchez la preuve que ça fonctionne dans votre environnement.

**Budget phase 2** : 8 000 - cadrage personnalisé selon complexité

### Phase 3 — Mesure et apprentissage (mois 5-6)

Analysez les résultats du pilote sans complaisance:

- Comparez aux KPIs définis en phase 2

- Documentez ce qui a fonctionné et ce qui a échoué

- Collectez les retours des équipes utilisatrices

- Évaluez le coût réel vs le coût estimé

Passez à la phase suivante seulement si les critères convenus sont atteints et les risques maîtrisés. Un retour estimé sur douze mois reste une projection: il ne remplace pas les résultats observés du pilote.

### Phase 4 — Déploiement et industrialisation (mois 7-12)

Étendez le cas d'usage validé aux seules équipes pour lesquelles les conditions restent vérifiées:

- Formalisez les processus IA dans vos procédures internes

- Intégrez les outils IA dans votre onboarding des nouveaux collaborateurs

- Établissez un comité de gouvernance IA mensuel (direction + référent données + opérations)

- Vérifiez la durée contractuelle, les possibilités de sortie et la récupération des données avant un engagement plus long

**Budget phase 4** : 15 000 - cadrage personnalisé (déploiement + formation + intégrations)

### Phase 5 — Stratégie IA continue (année 2 et au-delà)

L'IA n'est pas un projet. C'est une capacité organisationnelle permanente:

- Revue trimestrielle du portefeuille IA

- Veille technologique structurée (abonnement à Digitalswitzerland, SATW, newsletters sectorielles)

- Budget innovation IA: 3-5 % du budget IT annuel

- Plan de formation continue (voir section dédiée)

## Budget type pour une PME suisse de 20-100 collaborateurs

Les repères budgétaires ci-dessous ne remplacent pas un devis adapté au périmètre. Faites confirmer les hypothèses, les éléments inclus et les charges récurrentes avant de décider.

### Investissement initial (année 1)

| Poste | Budget bas | Budget haut |
| --- | --- | --- |
| Audit de maturité + conseil stratégique | cadrage personnalisé | cadrage personnalisé |
| Nettoyage et structuration des données | cadrage personnalisé | cadrage personnalisé |
| Conseil juridique LPD | cadrage personnalisé | cadrage personnalisé |
| Développement/intégration pilote IA | cadrage personnalisé | cadrage personnalisé |
| Formation équipes | cadrage personnalisé | cadrage personnalisé |
| Licences outils IA (12 mois) | cadrage personnalisé | cadrage personnalisé |
| Total année 1 | cadrage personnalisé | cadrage personnalisé |

### Coûts récurrents (année 2+)

- Licences outils IA: 2 000 - cadrage personnalisé selon le nombre d'utilisateurs

- Maintenance et optimisation: 5 000 - cadrage personnalisé

- Formation continue: 1 000 - cadrage personnalisé par collaborateur clé

### Vérifier les aides sans les compter comme acquises

Un financement envisagé ne doit pas être inscrit comme une recette certaine dans votre décision. Demandez à l'organisme concerné les conditions en vigueur, les dépenses admissibles, le calendrier et les règles de cumul. L'entretien du [Portail PME avec le SDSC](https://www.kmu.admin.ch/fr/le-principal-piege-est-de-penser-que-son-entreprise-na-rien-a-voir-avec-lia) évoque des accompagnements et partenariats cantonaux; cela ne signifie pas que chaque projet ou chaque entreprise est éligible. Évaluez également la faisabilité du pilote si aucune aide n'est obtenue.

## Gouvernance des données: le cadre juridique suisse

### LPD et IA: les points de vigilance

Le [PFPDT rappelle les exigences applicables aux systèmes d'IA](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees) : transparence sur le traitement et protection des personnes. Un risque élevé impose d'examiner l'analyse d'impact requise par la LPD. Faites vérifier les obligations propres à votre usage, notamment en cas de décision individuelle automatisée.

Pour préparer cette vérification, rassemblez la finalité du traitement, les données entrantes, leurs destinataires, les conditions de conservation et les possibilités de réutilisation par le fournisseur. Ce dossier facilite l'examen du projet; il ne constitue pas une attestation de conformité.

### La charte de gouvernance IA interne

Formalisez en interne:

- Quelles données peuvent alimenter des modèles IA (et lesquelles sont hors scope)

- Qui valide le déploiement d'un nouvel outil IA (processus d'approbation)

- Comment sont auditées les décisions automatisées à fort enjeu

- Quelle est la procédure en cas de biais détecté ou d'incident

Le [modèle de charte IA proposé par le canton de Genève](https://www.ge.ch/document/modele-charte-intelligence-artificielle-destination-entreprises) fournit un point de départ à adapter, avec un questionnaire sur les usages. Pour traduire ces règles en vérifications quotidiennes, consultez notre [checklist de gouvernance IA pour PME suisse](https://iapmesuisse.ch/fr/blog/checklist-gouvernance-ia-pme-suisse). Une charte signée ne remplace pas l'application réelle des règles.

## Formation des équipes: l'investissement souvent négligé

### Pourquoi la formation conditionne le ROI

La formation doit porter sur les tâches réellement confiées à l'outil: préparer les entrées, vérifier les résultats et signaler une erreur. Vérifiez l'autonomie sur des exemples métier plutôt que de considérer la présence à une séance comme une compétence acquise.

### Les niveaux de formation à prévoir

**Niveau 1 — Sensibilisation (tous les collaborateurs)** : 2-3 heures. Comprendre ce qu'est l'IA, ce qu'elle peut et ne peut pas faire, comment elle s'intègre dans leur quotidien. Objectif: lever les craintes et créer l'adhésion.

**Niveau 2 — Utilisation courante (utilisateurs IA)** : 1-2 jours. Maîtriser les outils déployés (prompting efficace, vérification des outputs, signalement des erreurs). Objectif: autonomie et qualité d'utilisation.

**Niveau 3 — Pilotage IA (référents métier)** : 3-5 jours. Identifier de nouveaux cas d'usage, mesurer la performance, piloter les prestataires. Objectif: co-pilotage de la stratégie IA avec la direction.

### Ressources disponibles en Suisse

- **HES-SO** (Haute École Spécialisée de Suisse occidentale): formations continues en IA appliquée, certifications reconnues

- **EPFL Extension School** : cours en ligne sur l'IA et le machine learning, accessibles sans bagage technique

- **Digitalswitzerland** : programmes de formation pour PME, souvent cofinancés

- **Swisscom Business** : offres de formation intégrées à leurs solutions cloud IA

## KPIs de suivi: ce qu'il faut mesurer

### KPIs stratégiques (tableau de bord direction)

- **ROI global IA** : (gains générés - coûts IA) / coûts IA × 100. À calculer sur des gains et coûts explicités, sans cible universelle

- **Taux d'adoption** : % de collaborateurs ciblés utilisant activement les outils IA au moins 3x/semaine. À interpréter selon la fréquence réelle des tâches

- **Nombre de cas d'usage en production** : indicateur de maturité. Ne mesure ni la qualité ni la valeur à lui seul

- **Satisfaction collaborateurs** : score NPS interne sur l'expérience IA. À comparer aux retours qualitatifs des utilisateurs

### KPIs opérationnels par cas d'usage

**Service client IA** :

- Taux de résolution automatique (sans escalade humaine)

- Temps de réponse moyen

- Score CSAT sur les interactions IA

**Prospection et sales automation** :

- Taux de conversion lead → opportunité

- Temps de cycle de vente moyen

- Coût d'acquisition client (CAC)

**Automatisation administrative** :

- Temps de traitement moyen par document

- Taux d'erreur de saisie résiduel

- ETP équivalent économisé

### Fréquence de revue

- **Mensuel** : KPIs opérationnels par cas d'usage (propriétaire de projet)

- **Trimestriel** : KPIs stratégiques (comité IA)

- **Annuel** : révision de la feuille de route IA (direction)

## Les erreurs à éviter

**Commencer par la technologie plutôt que par le besoin** — "Nous allons déployer ChatGPT" n'est pas une stratégie. "Nous allons réduire de 50 % le temps de traitement des demandes client" en est une.

**Sous-estimer le change management** — L'IA change les métiers. Impliquez les équipes concernées dès la phase d'audit, pas après le déploiement.

**Négliger la qualité des données** — Garbage in, garbage out. Une IA entraînée sur des données de mauvaise qualité produit des résultats de mauvaise qualité, souvent avec une confiance artificielle qui les rend dangereux.

**Ignorer la réglementation** — Déterminez les règles applicables au traitement, à l'usage et aux marchés concernés avec une personne compétente. Le [PFPDT rappelle que la LPD s'applique aux traitements de données recourant à l'IA](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees).

**Vouloir tout faire en interne** — Comparez les compétences disponibles, la fréquence des besoins et la capacité de maintenance. Une réalisation interne, externe ou mixte doit être choisie en fonction de ces contraintes.

## Une matrice pour sélectionner le pilote sans masquer les risques

La matrice suivante est une proposition de travail, pas une mesure de maturité certifiée. Réunissez la personne qui réalise la tâche, son responsable et le référent technique. Chaque ligne doit renvoyer à une observation: un dossier traité, un extrait de procédure, un échantillon de données ou un test d'accès. Une opinion sur le potentiel de l'IA ne suffit pas pour remplir une case.

| Critère | Question à documenter | Preuve attendue | Décision si la preuve manque |
| --- | --- | --- | --- |
| Besoin | Quelle difficulté précise veut-on réduire? | Exemples de dossiers et mesure initiale | Observer le processus avant le pilote |
| Données | Les informations nécessaires sont-elles utilisables? | Sources identifiées et accès autorisés | Résoudre l'accès ou réduire le périmètre |
| Contrôle | Qui peut repérer une réponse incorrecte? | Validateur nommé et règles de vérification | Garder le traitement manuel |
| Réversibilité | Comment reprendre sans l'outil? | Procédure de secours testée | Préparer la reprise avant toute extension |
| Capacité | Qui entretiendra le dispositif? | Responsable et disponibilité confirmés | Reporter ou simplifier le projet |
| Valeur | Quel résultat justifierait de poursuivre? | Critères écrits avant le test | Définir les critères avec le métier |

Ne calculez pas une moyenne pour compenser une donnée interdite par un gain potentiel élevé. Les critères de données, de contrôle et de reprise peuvent bloquer le lancement. Les autres critères servent à départager les projets encore admissibles. Si deux usages semblent équivalents, choisissez celui pour lequel le résultat se vérifie le plus simplement. Vous apprendrez davantage d'un petit test interprétable que d'un dispositif ambitieux dont personne ne sait expliquer les erreurs.

Conservez aussi une option sans IA dans la comparaison. Par exemple, ranger les procédures dans un répertoire fiable peut résoudre une partie du problème de recherche documentaire. Le pilote devra démontrer ce qu'il apporte en plus. Cette comparaison évite d'attribuer au modèle des gains provenant surtout du nettoyage préalable des documents.

### Exemple fictif: départager trois usages dans une entreprise de services

Imaginons une PME de maintenance qui hésite entre préparer des réponses clients, décider automatiquement des remises et retrouver des procédures techniques. Cet exemple est inventé pour montrer la méthode; il ne décrit pas un client ni un résultat observé.

Pour les réponses clients, la PME dispose de modèles approuvés mais les demandes contiennent parfois des informations confidentielles. Elle ne lance pas immédiatement un traitement de toute la boîte de réception. Elle peut d'abord tester des demandes fictives, dépourvues de données personnelles, et vérifier la qualité des brouillons avec le responsable du support.

Pour les remises, les règles commerciales changent et certaines exceptions ne sont pas documentées. Le premier chantier consiste à clarifier ces règles. Donner à un système la faculté d'accorder une remise avant ce travail rendrait les erreurs difficiles à comprendre. Ce cas est donc reporté, même si son intérêt commercial paraît élevé.

Pour les procédures techniques, la PME possède des documents validés mais certaines versions sont anciennes. Elle commence par identifier la version qui fait autorité. Un assistant de recherche peut ensuite proposer un passage et sa source, tandis que le technicien conserve la vérification de son applicabilité. La bonne décision dépend ici de la disponibilité de documents fiables, pas d'un classement abstrait des outils.

## Écrire la fiche de décision avant de construire

Une fiche courte permet au responsable métier, au prestataire et à la direction de parler du même projet. Elle doit rester compréhensible sans présentation orale. Faites-la relire par une personne qui n'a pas participé aux premières discussions: si elle ne peut pas expliquer ce qui sera testé et ce qui restera manuel, le périmètre est encore trop vague.

Décrivez d'abord le point de départ et le résultat attendu. « Préparer un brouillon à partir de procédures approuvées » est plus précis que « améliorer le service client ». Indiquez ce que le système reçoit, ce qu'il produit et ce qu'il n'a pas le droit de faire. L'envoi du message, la modification du dossier ou l'engagement commercial peuvent rester entièrement humains pendant le pilote.

Ajoutez la liste des exceptions connues. Dans une activité multilingue, une réponse correcte en français ne valide pas les versions allemande ou italienne. Dans une activité saisonnière, une semaine calme ne représente pas nécessairement les périodes de forte charge. Décrivez ces limites dans le compte rendu au lieu de les oublier lorsque les premiers chiffres semblent encourageants.

La fiche doit enfin fixer les conditions de décision: quelle qualité est requise, quelles erreurs imposent un arrêt, qui peut autoriser l'extension et à quelle date les résultats seront examinés. Les seuils doivent venir du métier et des conséquences possibles d'une erreur. Il n'existe pas de pourcentage de réussite valable pour toutes les tâches d'une PME.

### Répartir les responsabilités sans créer un comité inutile

Le responsable métier valide les résultats et explique les exceptions. Le référent technique contrôle les intégrations et sait désactiver le traitement. La personne chargée des données examine les usages autorisés avec les compétences nécessaires. La direction arbitre les moyens et les risques résiduels. Dans une petite structure, une personne peut tenir plusieurs rôles, mais chaque responsabilité doit être explicitement attribuée.

Prévoyez un remplaçant pour les décisions courantes. Un pilote dépendant d'une seule personne disponible le vendredi ne démontre pas une capacité de fonctionnement quotidien. Documentez aussi le canal de signalement d'une erreur: l'utilisateur doit pouvoir transmettre le contexte utile sans recopier des informations confidentielles dans un outil non autorisé.

## Mesurer le gain net plutôt que la vitesse du modèle

Chronométrez le travail complet: préparation des entrées, production, vérification, corrections et traitement des exceptions. Comparez des dossiers de difficulté comparable. Si le test assisté ne contient que les demandes faciles tandis que la mesure initiale couvre tous les cas, la comparaison favorisera artificiellement le nouvel outil.

Voici un second exemple fictif, uniquement pédagogique. Sur vingt dossiers comparables, le traitement habituel prend douze minutes par dossier. Le total initial est donc de 240 minutes. Avec l'assistant, la préparation et la vérification prennent sept minutes par dossier, soit 140 minutes. Cinq dossiers nécessitent ensuite huit minutes supplémentaires de reprise, soit 40 minutes. Le total assisté atteint 180 minutes et le gain net est de 60 minutes pour ce lot.

Ce calcul ne prouve pas une économie financière. Il reste à déterminer si l'équipe peut effectivement réaffecter ce temps et si la qualité finale est équivalente. Il faut également intégrer les charges de configuration, de maintenance et de formation dans l'évaluation économique. Notre [méthode de calcul du ROI d'un projet IA en PME suisse](https://iapmesuisse.ch/fr/blog/roi-intelligence-artificielle-pme-suisse) approfondit cette distinction entre temps théorique, gain capté et coût complet.

Ne généralisez pas le résultat de vingt dossiers à toute l'année. Examinez les cas qui échouent, les variations de charge et le comportement des utilisateurs. Un gain moyen peut cacher une forte dégradation sur les dossiers rares mais importants. Gardez une colonne pour les erreurs graves, distincte du temps gagné: elle empêche qu'une bonne moyenne fasse disparaître un problème inacceptable.

### Constituer un jeu de vérification représentatif

Séparez les exemples utilisés pour configurer le système de ceux qui servent à l'évaluer. Sinon, vous risquez de vérifier sa capacité à reproduire les cas déjà corrigés. Incluez des demandes incomplètes, des informations contradictoires, une source absente et une demande hors périmètre. Le comportement attendu peut être de demander une précision ou de refuser de conclure.

Conservez pour chaque cas le résultat attendu, la raison de cette attente et le nom du validateur. Lorsqu'une procédure change, actualisez les cas concernés et rejouez-les avant de déployer la modification. Ce petit jeu de contrôle aide à distinguer un changement utile d'une amélioration apparente qui casse un autre usage.

## Choisir un prestataire et préparer la sortie

Si vous faites appel à un partenaire, fournissez la même fiche de décision aux candidats. Demandez-leur de montrer comment ils traiteraient vos contraintes, avec des exemples autorisés. Une démonstration générique peut montrer l'interface, mais elle ne valide pas les intégrations, les langues ni les règles de votre entreprise. Le [guide pour comparer les agences IA pour PME suisses](https://iapmesuisse.ch/fr/blog/agence-ia-pme-suisse-comparatif) sert à approfondir ce choix une fois le besoin défini.

Clarifiez la propriété et l'accès aux éléments produits: instructions, configuration, connecteurs, documentation et jeux de vérification. Vérifiez qui peut exporter les données, retirer un accès ou rétablir le traitement précédent. Ces questions sont utiles même lorsque le pilote fonctionne bien, car le responsable interne, l'offre du fournisseur ou les besoins de l'entreprise peuvent changer.

Demandez une description des tâches de maintenance. Qui corrige une source documentaire périmée? Qui teste une nouvelle version du modèle? Qui répond si une intégration cesse de fonctionner? Faites distinguer les opérations que l'équipe pourra effectuer seule de celles qui nécessiteront une intervention externe. Une documentation non testée par ses futurs utilisateurs reste une hypothèse de transmission.

## La réunion de décision: poursuivre, corriger ou arrêter

Avant la réunion, rassemblez la fiche initiale, les mesures du pilote, les erreurs, les retours des utilisateurs et les points encore inconnus. Présentez les écarts par rapport aux critères décidés avant le test. Un changement de critère est parfois légitime, mais il doit être expliqué: on ne redéfinit pas discrètement le succès après avoir vu les résultats.

Poursuivez lorsque la qualité attendue est démontrée dans le périmètre testé, que les responsabilités sont tenues et que la reprise manuelle fonctionne. Étendez progressivement: une nouvelle langue, une autre équipe ou une autre catégorie de documents constitue un changement à vérifier, pas une simple copie du pilote précédent.

Corrigez lorsque la valeur paraît possible mais qu'un obstacle précis reste à résoudre. Donnez à cette correction un responsable, un résultat attendu et un prochain point de décision. Une succession de tests sans question précise finit par consommer du temps sans réduire l'incertitude.

Arrêtez lorsque le besoin est mal défini, que les données ne peuvent pas être utilisées, que la vérification coûte plus que le travail évité ou que les conséquences d'une erreur restent insuffisamment maîtrisées. Archivez les enseignements utiles et retirez les accès devenus inutiles selon votre procédure. Arrêter un pilote n'oblige pas à abandonner tous les autres usages de l'IA.

### Checklist à relire avant l'extension

- Le périmètre testé et les tâches exclues sont écrits et compris par l'équipe.

- Les données nécessaires et leurs conditions d'utilisation ont été vérifiées.

- La qualité est mesurée séparément du temps de traitement.

- Le temps de contrôle et de reprise est inclus dans le bilan.

- Les cas hors périmètre sont transmis à une personne identifiée.

- Les utilisateurs savent signaler une erreur et retrouver la procédure manuelle.

- Les responsabilités de maintenance et les accès sont documentés.

- Les résultats observés sont séparés des projections et des hypothèses.

- La prochaine extension possède son propre périmètre de vérification.

Cette liste peut être conservée avec la feuille de route et réutilisée lors des revues suivantes. Elle donne une trace des décisions, sans transformer le pilote en projet documentaire disproportionné.

## Conclusion: décider sur des résultats vérifiés

La feuille de route doit rester révisable. Une nouvelle contrainte de données, un changement de procédure ou un résultat décevant peut modifier les priorités. Conservez les raisons de chaque décision pour que l'équipe suivante puisse comprendre ce qui a été testé.

La prochaine décision doit reposer sur les preuves du pilote: qualité, temps total, risques et capacité de suivi. Un arrêt motivé peut être un bon résultat si le projet ne répond pas au besoin.

Votre prochaine étape concrète: réalisez votre audit de maturité IA. Rassemblez les observations disponibles sur les cinq dimensions du guide, puis identifiez les questions encore ouvertes avant de choisir le pilote.

## Articles connexes

- [Projet IA 2027: la feuille de route, trimestre par trimestre](https://iapmesuisse.ch/fr/blog/projet-ia-pme-suisse-2027-feuille-de-route-trimestres)

- [Audit IA: évaluer la maturité numérique de votre PME](https://iapmesuisse.ch/fr/blog/audit-ia-maturite-pme)

- [ROI de l'IA pour les PME suisses: chiffres et méthode de calcul 2026](https://iapmesuisse.ch/fr/blog/roi-intelligence-artificielle-pme-suisse)

- [Agence IA pour PME suisse: comment choisir en 2026?](https://iapmesuisse.ch/fr/blog/agence-ia-pme-suisse-comparatif)

## Méthode et fiabilité

Ce guide est relié aux pages piliers IAPME Suisse et aux sources institutionnelles les plus utiles pour une PME suisse.

- Sources fédérales suisses pour les points réglementaires, données, innovation et cybersécurité.

- Cabinets de conseil reconnus pour cadrer l’adoption IA, les agents et la gouvernance.

- Maillage interne vers les guides métier afin de poursuivre la lecture sans sortir du contexte PME.

## Sources de référence

- [Portail PME de la Confédération - intelligence artificielle](https://www.kmu.admin.ch/en/opportunities-of-artificial-intelligence)Source fédérale suisse sur les opportunités IA pour les PME.

Source fédérale

- [Portail PME de la Confédération - digitalisation des PME](https://www.kmu.admin.ch/en/support-to-the-digitization-of-smes)Repère fédéral sur la transformation numérique et la compétitivité des PME suisses.

Source fédérale

- [PFPDT - la loi suisse sur les données s’applique à l’IA](https://www.edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai)Autorité fédérale suisse rappelant que la LPD s’applique aux traitements IA.

Source fédérale

- [Innosuisse - Agence suisse pour l’encouragement de l’innovation](https://www.innosuisse.admin.ch/en)Source fédérale sur innovation, R&D et transfert de connaissances en Suisse.

Source fédérale

- [NCSC - Centre national pour la cybersécurité](https://www.ncsc.admin.ch/ncsc/en/home.html)Référence fédérale suisse pour cybersécurité, phishing, fraude et résilience numérique.

Source fédérale

- [Google Search Central - contenu utile et fiable](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)Référence officielle pour structurer un contenu utile, sourcé et conçu pour les lecteurs.

Source officielle

- [Google Search Central - recherche générative](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)Guide officiel Google pour rester visible dans Search et les expériences génératives.

Source officielle

- [Google Search Central - données structurées Article](https://developers.google.com/search/docs/appearance/structured-data/article)Référence officielle pour aider Google à comprendre les articles, titres, images et dates.

Source officielle

## Trouvez notre agence IA dans votre ville

Valais

Sion

Voir les services →

[ValaisSionVoir les services →](https://iapmesuisse.ch/fr/villes/sion)

Genève

Genève

Voir les services →

[GenèveGenèveVoir les services →](https://iapmesuisse.ch/fr/villes/geneve)

Vaud

Lausanne

Voir les services →

[VaudLausanneVoir les services →](https://iapmesuisse.ch/fr/villes/lausanne)

Neuchâtel

Neuchâtel

Voir les services →

[NeuchâtelNeuchâtelVoir les services →](https://iapmesuisse.ch/fr/villes/neuchatel)

Contact

## Parlez-nous de votre projet IA

Expliquez votre objectif, votre contexte PME et les workflows à automatiser. Nous vous répondons avec une prochaine étape concrète.

- 1Votre contexte

- 2Le besoin à traiter

- 3Une prochaine étape claire

[Retour au blog](https://iapmesuisse.ch/fr/blog)

<!-- geo-md-snapshot -->
