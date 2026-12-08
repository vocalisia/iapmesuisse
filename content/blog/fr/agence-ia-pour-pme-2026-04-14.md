---
title: "Agence IA pour PME : préparer un cahier des charges"
description: "Cadrez un mandat IA pour votre PME suisse : périmètre, données, test de réception, coûts complets, responsabilités et réversibilité avant signature."
excerpt: "Cadrez un mandat IA pour votre PME suisse : périmètre, données, test de réception, coûts complets, responsabilités et réversibilité avant signature."
date: "2026-04-14"
updatedAt: "2026-11-13"
tags: ["agence IA", "PME", "cahier des charges", "Suisse"]
slug: "agence-ia-pour-pme-2026-04-14"
image: "/images/blog/iapme-refonte-20261113/cahier-charges-mandat-ia.png"
author: "Laurent Duplat"
lang: "fr"
---

Pour confier un projet à une agence IA, une PME doit pouvoir préciser ce qui sera livré, comment le résultat sera testé et qui gardera la maîtrise des données et des accès. Un cahier des charges utile tient ces trois promesses : décrire un problème réel, permettre une comparaison loyale des offres et rendre possible un arrêt du projet. Il ne commence pas par le nom d'un modèle ou par une promesse de rendement.

Ce guide concerne la préparation et la réception d'un mandat en Suisse. Il ne classe pas les prestataires : pour distinguer agence, consultant et solution prête à l'emploi, consultez le [comparatif des modèles de partenaires IA pour PME](/fr/blog/agence-ia-pme-suisse-comparatif). Ici, l'objectif est de transformer un besoin déjà identifié en critères vérifiables avant signature.

## Partir d'une décision métier, pas d'une liste de technologies

Écrivez d'abord la décision que votre équipe doit prendre plus facilement. « Utiliser l'IA dans la relation client » ne définit ni le travail ni la responsabilité. « Préparer un brouillon de réponse à partir de nos conditions commerciales, puis le soumettre à un collaborateur » indique une entrée, une sortie et une limite. Cette phrase permet déjà de refuser une proposition qui enverrait automatiquement des messages aux clients.

Documentez ensuite le processus actuel. Qui reçoit la demande ? Où se trouve l'information ? Quel événement termine le travail ? Quelles erreurs nécessitent une reprise ? Une agence qui ne connaît que le temps de rédaction peut annoncer un gain trompeur si la recherche de documents et la vérification restent inchangées. Mesurez donc le parcours complet, y compris les exceptions.

Choisissez un responsable métier capable d'accepter ou de refuser le résultat. Il ne doit pas nécessairement programmer, mais il doit reconnaître une réponse fausse ou une tâche inachevée. Sans cette responsabilité, chaque réunion risque de modifier les attentes et aucun test ne permet de conclure.

## Délimiter un premier lot qui puisse réellement être refusé

Un premier lot doit être assez limité pour être testable, mais assez représentatif pour révéler les difficultés. Restreindre le nombre de documents ne suffit pas : il faut aussi choisir les langues, les types de demandes, les systèmes utilisés et les actions autorisées. Une réponse sur un document public n'éprouve pas les droits d'accès à un dossier confidentiel.

Séparez les éléments indispensables des améliorations ultérieures. Une interface élégante ne compense pas une donnée perdue ; une connexion supplémentaire peut attendre si elle ne conditionne pas l'usage principal. Cette distinction protège le budget lorsque les premières observations imposent une adaptation.

| Élément du périmètre | Formulation vérifiable | Limite à préciser |
|---|---|---|
| Entrée | Demandes reçues dans une boîte ou un outil identifié | Pièces jointes et langues admises |
| Sortie | Brouillon, extraction ou proposition dans un format défini | Publication automatique interdite ou encadrée |
| Sources | Répertoire documentaire et version retenue | Documents exclus et accès individuels |
| Réception | Ensemble de cas de test et responsable désigné | Conditions de refus et corrections attendues |

Conservez cette version du périmètre avec la proposition acceptée. Une fonctionnalité évoquée pendant une démonstration ne devient pas automatiquement une prestation incluse.

## Examiner les données avant de demander une démonstration

Préparez un inventaire des catégories de données plutôt qu'un transfert immédiat de tous vos fichiers. Distinguez documentation publique, procédures internes, informations commerciales et données relatives à des personnes. Ajoutez leur propriétaire, leur fréquence de mise à jour et les règles d'accès actuelles. Le choix de l'architecture dépend aussi de ces contraintes.

Le [PFPDT rappelle que la LPD s'applique aux traitements utilisant l'IA](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees). Sa communication traite notamment de transparence et de protection des personnes. Pour votre projet, faites examiner les finalités, les destinataires, les traitements et, si le risque le justifie, l'analyse d'impact. Cette vérification ne se réduit pas au pays affiché sur la page commerciale du fournisseur.

Commencez les essais avec des exemples autorisés et préparés pour cet usage. Remplacer un nom ne suffit pas toujours à rendre un dossier anonyme : une description détaillée peut encore identifier quelqu'un. Faites valider les échantillons avant transmission et conservez la liste de ce qui a effectivement été envoyé. Ce guide n'établit pas la conformité juridique de votre situation particulière.

## Demander une architecture compréhensible par l'acheteur

Vous n'avez pas besoin de connaître chaque bibliothèque technique, mais vous devez comprendre le chemin de l'information. Demandez un schéma indiquant les points d'entrée, les traitements, les stockages, les services externes et les sorties. Chaque flèche doit correspondre à un transfert ou à une opération que le prestataire peut expliquer.

Distinguez l'outil qui recherche les documents de celui qui formule la réponse. Si une application s'appuie sur une base documentaire, demandez comment elle retrouve une source, comment elle limite les résultats aux droits de l'utilisateur et comment elle signale qu'une information manque. Le terme « connecté à vos données » ne répond à aucune de ces questions.

| Question d'architecture | Preuve attendue |
|---|---|
| Où transitent les demandes ? | Liste des services et flux utiles |
| Où sont conservés documents et journaux ? | Stockages, accès et durées définis |
| Comment les droits sont-ils appliqués ? | Test avec deux profils d'utilisateurs |
| Que se passe-t-il si un service tombe ? | Comportement d'erreur et solution de repli |
| Comment remplacer un composant ? | Dépendances, exports et procédure documentés |

Un dessin de présentation ne remplace pas cette vérification. Demandez une version correspondant à la solution proposée, et non un schéma générique utilisé pour tous les clients.

## Construire un jeu de test avant de regarder les résultats

Rassemblez des cas ordinaires, des cas ambigus et des situations où le système doit s'abstenir. Conservez les réponses de référence et expliquez pourquoi elles sont acceptables. Un collaborateur doit pouvoir refaire l'évaluation sans demander au développeur ce qu'il voulait montrer.

Un cas de test comprend l'entrée, les documents disponibles, le rôle de l'utilisateur, l'action attendue et le comportement interdit. Par exemple, une demande de remboursement ne doit pas déclencher un accord commercial si seule la préparation d'un brouillon est autorisée. Le test porte alors sur une limite d'action, pas simplement sur la qualité du français.

Gardez une partie des cas pour une vérification finale, sans les utiliser à chaque réglage. Sinon, une amélioration apparente peut simplement venir d'une adaptation aux exemples connus. Il ne s'agit pas de reproduire une étude scientifique complète : vous cherchez une preuve proportionnée à l'usage et à ses conséquences.

Consignez les modifications apportées entre deux essais. Changer simultanément les documents, le modèle et les critères empêche de comprendre la cause d'un progrès ou d'une régression.

## Définir plusieurs critères de réception, sans score magique

Une seule note mélange souvent des risques incompatibles. Une réponse peut être agréable à lire mais factuellement fausse ; une extraction peut être exacte mais visible par la mauvaise personne. Séparez donc qualité métier, sécurité des accès, coût d'utilisation et capacité de reprise.

Les critères bloquants ne doivent pas être compensés par une moyenne favorable. Une divulgation de dossier confidentiel reste un échec même si les autres réponses sont rapides. À l'inverse, une préférence de mise en forme peut être corrigée sans remettre en cause tout le pilote.

| Dimension | Observation | Exemple de décision |
|---|---|---|
| Exactitude | Informations appuyées par les documents admis | Corriger les réponses sans source |
| Droits | Absence de contenu hors autorisation | Suspendre le lot si accès indu |
| Contrôle humain | Validation possible avant action sensible | Refuser une exécution non prévue |
| Exploitation | Erreur expliquée et reprise possible | Compléter le dispositif de repli |
| Coût | Consommation suivie avec son unité | Revoir le périmètre si coût imprévisible |

Ces critères constituent une méthode de réception proposée, pas une certification ni une norme réglementaire. Les seuils doivent être établis avec le métier avant le test, en fonction des conséquences d'une erreur.

## Mesurer du temps gagné sans oublier la vérification

Chronométrez le travail complet dans une situation comparable. Incluez préparation, consultation des sources, corrections, validation et enregistrement dans l'outil métier. Si l'application produit une réponse en quelques secondes mais exige une longue relecture, sa vitesse technique ne mesure pas votre gain opérationnel.

Voici un exemple entièrement hypothétique, sans lien avec un client : une équipe traite 120 demandes par mois. Le parcours manuel prend 14 minutes par demande. Avec assistance, il demande 5 minutes de préparation et 3 minutes de contrôle. Dix demandes nécessitent en outre 6 minutes de correction supplémentaire chacune.

| Calcul illustratif | Résultat |
|---|---|
| Temps manuel : 120 × 14 minutes | 1 680 minutes |
| Temps assisté courant : 120 × 8 minutes | 960 minutes |
| Corrections supplémentaires : 10 × 6 minutes | 60 minutes |
| Économie nette : 1 680 − 960 − 60 | 660 minutes, soit 11 heures |

Ces onze heures ne sont pas automatiquement une économie salariale ou un revenu. Elles peuvent devenir de la capacité disponible, être absorbées par d'autres tâches ou ne pas se reproduire avec un autre volume. Ajoutez séparément le temps de formation et de maintenance, puis vérifiez les hypothèses pendant l'utilisation réelle.

## Comparer les coûts avec les mêmes hypothèses

Demandez que chaque proposition utilise les mêmes volumes, profils d'utilisateurs et fonctions. Une offre comprenant uniquement la démonstration ne peut pas être comparée directement à une offre incluant intégration, documentation et support. La différence doit être visible avant toute discussion sur le montant.

Séparez mise en place, frais récurrents et dépenses variables. Pour les coûts variables, exigez une unité lisible : demande traitée, stockage, utilisateur ou consommation technique explicitée. Vérifiez qui reçoit les factures et qui peut consulter les consommations. Un abonnement souscrit au nom du prestataire peut compliquer le suivi et le départ.

Ne multipliez pas le temps gagné par une valeur horaire choisie pour obtenir un rendement séduisant. Si vous utilisez une valorisation interne, indiquez ce qu'elle représente : coût chargé, capacité ou marge évitable. Présentez aussi un scénario où le volume baisse ou où le taux de correction augmente.

Ce guide ne fixe pas les tarifs d'une agence. Le devis doit être demandé au prestataire pour un périmètre explicite, avec les exclusions, les taxes et les conditions applicables.

## Répartir les responsabilités avant l'intégration

Désignez qui décide du contenu de référence, qui administre les accès et qui reçoit les incidents. Le prestataire peut construire l'application sans être compétent pour approuver vos conditions commerciales ou votre politique de conservation. Ces rôles doivent rester distincts.

Pour chaque tâche, inscrivez un responsable et une personne de remplacement. Une matrice courte suffit si elle est réellement utilisée. Le nom d'une équipe sans interlocuteur peut retarder chaque validation.

| Tâche | Responsable à désigner côté PME | Intervention attendue du prestataire |
|---|---|---|
| Valider les documents | Propriétaire métier | Signaler les formats et lacunes |
| Autoriser les accès | Administrateur habilité | Appliquer les droits convenus |
| Accepter les résultats | Responsable du processus | Fournir les éléments de test |
| Traiter un incident | Référent opérationnel | Diagnostiquer selon le contrat |
| Décider d'une extension | Direction ou délégataire | Estimer risques et charge supplémentaire |

Précisez également ce qui est hors mandat. Une absence de validation métier ne doit pas devenir, par défaut, une validation technique de l'agence.

## Vérifier une référence sans inventer une preuve client

Une référence utile explique le problème initial, le périmètre livré, la période et la manière de mesurer. Une capture d'écran, un logo ou une variation de chiffre sans contexte ne permettent pas de reproduire une conclusion. Demandez ce qui a été comparé et quelles autres modifications ont eu lieu.

Le respect de la confidentialité peut empêcher le partage d'un nom. Le prestataire peut alors fournir une démonstration autorisée ou une description suffisamment précise des limites, sans révéler des données protégées. L'absence de nom n'est pas une preuve de fraude ; elle réduit simplement ce que vous pouvez vérifier.

Séparez expérience de l'entreprise, expérience d'un intervenant et disponibilité de cette personne pour votre projet. Une réalisation portée par une autre équipe n'établit pas automatiquement la capacité de l'équipe proposée. Identifiez qui fera effectivement le cadrage, le développement et la maintenance.

N'exigez jamais des documents clients confidentiels comme condition de confiance. Demandez une preuve autorisée, adaptée à la décision d'achat.

## Lire le contrat comme une procédure de travail

Faites correspondre les livrables du contrat aux critères de réception. Une formule telle que « solution IA opérationnelle » laisse trop de questions ouvertes. Décrivez les fonctions, les environnements, les exclusions, la documentation, les accès remis et la manière de signaler une non-conformité.

Distinguez correction d'un défaut convenu et nouvelle demande. Si une réponse n'utilise pas la source prévue, cela peut relever de la réception. Ajouter une langue, un système ou un nouveau processus change le périmètre. Prévoyez une manière simple de documenter ces évolutions.

Examinez avec vos conseils les conditions relatives aux données, à la confidentialité, aux droits d'utilisation et aux responsabilités. Un modèle contractuel trouvé en ligne ne remplace pas cet examen. Le but de cette lecture est d'identifier les questions à poser, pas de fournir un avis juridique.

Enfin, vérifiez les dépendances : services tiers, licences, comptes, sous-traitants et conditions de support. Une obligation annoncée par l'agence peut dépendre d'un fournisseur qu'elle ne contrôle pas.

## Former les utilisateurs sur les erreurs autant que sur les fonctions

Une formation doit montrer ce que l'application ne sait pas faire. Les utilisateurs doivent reconnaître une source absente, un document périmé, une réponse plausible mais non vérifiée et une action qui exige une validation. Une démonstration uniquement réussie crée une confiance mal calibrée.

Organisez les exercices autour des tâches réelles de l'équipe. Faites traiter un cas normal puis une exception, avec la procédure d'escalade. Demandez à une personne qui n'a pas participé au projet de suivre la documentation : ses difficultés révèlent souvent des étapes implicites.

Pour préparer ce volet, le [guide d'audit de maturité IA](/fr/blog/audit-ia-maturite-pme) aide à inventorier les compétences et les processus. La formation ne compense pas un défaut de droits ou une base documentaire désorganisée ; ces problèmes doivent être traités à leur origine.

Prévoyez une mise à jour des supports quand le fonctionnement change. Une vidéo de lancement n'explique pas une interface ou une procédure modifiée plusieurs mois plus tard.

## Préparer la maintenance et les incidents

Distinguez indisponibilité, réponse incorrecte et usage non autorisé. Ces événements ne nécessitent pas les mêmes interlocuteurs ni les mêmes mesures. Définissez comment suspendre une fonction sans perdre les demandes reçues et comment revenir à un fonctionnement manuel.

Le registre d'incidents doit permettre de comprendre la version utilisée, la date, le type de problème et la correction appliquée, sans accumuler inutilement des informations sensibles. Les journaux techniques doivent être définis selon leur utilité et les contraintes du traitement.

Demandez ce qui déclenche une nouvelle recette : changement de modèle, connexion supplémentaire, modification des documents de référence ou élargissement des actions permises. Un composant mis à jour peut affecter des résultats qui avaient été acceptés. La maintenance ne doit donc pas se limiter à vérifier que le service répond.

Les horaires et délais d'intervention appartiennent au contrat. Ne déduisez pas une disponibilité permanente de la seule présence d'un assistant en ligne.

## Organiser la sortie dès le premier jour

La réversibilité consiste à pouvoir récupérer ce qui vous appartient et poursuivre le travail avec une autre solution. Listez les documents, configurations, comptes et éléments de documentation nécessaires. Déterminez le format d'export et la personne capable de l'utiliser.

Faites vérifier un export pendant le pilote, pas seulement à la fin du contrat. Un fichier reçu mais illisible, incomplet ou sans correspondance avec les données métier ne constitue pas une sortie exploitable. Testez aussi la révocation d'un accès dans un environnement approprié.

Précisez le sort des éléments qui ne peuvent pas être transférés : licence d'un service, composant propriétaire ou paramétrage lié à un fournisseur. Vous n'obtiendrez pas nécessairement la propriété de tout le logiciel ; vous devez en revanche savoir ce que vous pourrez remplacer et à quelles conditions.

L'objectif n'est pas d'organiser un départ systématique, mais de rendre le choix du partenaire moins irréversible.

## Exemple de réception : préparer une réponse sans engager la PME

Prenons une situation fictive : une société de maintenance souhaite préparer les réponses aux demandes de dépannage. L'assistant peut consulter les plages d'intervention et les conditions documentées, mais ne doit ni promettre une heure de passage, ni confirmer un prix, ni qualifier seul une urgence. Ces trois interdictions deviennent des cas de test explicites.

Pour une demande ordinaire, l'équipe attend un brouillon qui reprend le problème, indique les renseignements manquants et cite la procédure utilisée. Pour une demande hors zone, elle attend une réponse signalant la limite. Pour un message décrivant un danger potentiel, elle attend une escalade selon la consigne validée par le métier, sans diagnostic improvisé. La rédaction de cette consigne reste la responsabilité de personnes compétentes.

Le responsable examine également ce qui se passe quand le document de référence manque. Une réponse inventée constitue un défaut ; une demande de vérification clairement affichée peut être le comportement attendu. Ce point change profondément la manière d'évaluer le système : vous ne cherchez pas une réponse affirmative à chaque question, mais une assistance qui reconnaît ses limites.

Enfin, le test vérifie le retour au processus manuel. Le brouillon doit rester accessible à l'opérateur avec les informations nécessaires, même si l'assistant est suspendu. Une panne ne doit pas transformer une demande reçue en demande oubliée. La réception porte ainsi sur toute la chaîne de travail, et pas seulement sur le texte affiché.

## Lire deux propositions quand leurs périmètres diffèrent

Si deux agences répondent au même besoin avec des périmètres différents, ne cherchez pas immédiatement une moyenne de leurs prix. Recopiez leurs livrables dans une grille commune et signalez les éléments absents : préparation documentaire, connexion métier, évaluation, formation, exploitation et sortie. Une case vide demande une clarification, pas une estimation inventée par l'acheteur.

Demandez ensuite à chaque prestataire de confirmer ce qui peut être testé avec le premier lot. Une proposition plus large peut être pertinente si les dépendances sont indispensables ; elle peut aussi contenir des options dont vous n'avez pas encore besoin. Faites chiffrer et décrire ces options séparément, sans transformer cette séparation en garantie de baisse du coût total.

Conservez les réponses écrites au même endroit que le cahier des charges. Le choix final doit pouvoir être expliqué par la couverture du besoin, les limites acceptées et les preuves disponibles. Cela permet à un autre responsable de reprendre le dossier sans dépendre du souvenir d'une réunion commerciale.

## Décider après le pilote : poursuivre, corriger ou arrêter

Rédigez un compte rendu qui confronte chaque critère initial aux observations. Indiquez les cas non testés et les erreurs encore présentes. N'effacez pas un résultat défavorable parce qu'une nouvelle version est prévue : conservez la version et recommencez le test après correction.

Trois décisions sont possibles. Poursuivre si le besoin est satisfait et l'exploitation maîtrisée ; corriger un point précis si l'effort reste proportionné ; arrêter si la valeur attendue n'est pas démontrée ou si une contrainte majeure demeure. Un arrêt documenté peut éviter un engagement plus coûteux.

Ne transformez pas automatiquement un pilote réussi en déploiement général. Un nouveau service, une autre population ou des documents plus sensibles peuvent modifier les risques. L'extension mérite son propre périmètre et ses critères.

Pour discuter d'un besoin déjà décrit, utilisez la [page de contact IAPME](/fr/contact). Préparez le processus, les contraintes et un exemple autorisé ; n'envoyez pas de dossier personnel ou confidentiel avant d'avoir convenu du canal et du cadre de traitement.

## Questions à trancher avant de signer

### Peut-on commencer sans données parfaitement organisées ?

Oui pour un travail de diagnostic ou un essai limité, mais pas en faisant comme si les lacunes n'existaient pas. Délimitez les documents utilisables, notez leurs dates et faites remonter les contradictions. Si le principal obstacle est documentaire, le premier livrable peut être un inventaire et une procédure de mise à jour plutôt qu'un assistant.

### Une réponse sourcée est-elle nécessairement correcte ?

Non. La source peut être ancienne, mal interprétée ou inapplicable au cas traité. Demandez au système d'indiquer la référence et au testeur de vérifier le lien entre l'affirmation et le document. La présence d'un lien facilite le contrôle, mais elle ne remplace pas l'examen métier.

### Faut-il choisir l'offre qui automatise le plus ?

Pas si les actions supplémentaires dépassent le besoin ou empêchent un contrôle adapté. Une assistance qui prépare correctement le travail peut être plus utile qu'une exécution autonome mal maîtrisée. Comparez la décision rendue possible et la responsabilité conservée, pas seulement le nombre de fonctions affichées.

### Que demander si le prestataire promet un gain certain ?

Demandez les hypothèses, les coûts inclus et le protocole de vérification. Refusez de confondre projection, résultat d'un autre client et résultat de votre entreprise. Un engagement sur les livrables et la correction des défauts est différent d'une garantie de performance économique.

## Sources et méthode de ce guide

Les rappels de protection des données s'appuient sur la communication du PFPDT citée dans le texte. Les limites des promesses de référencement renvoient aux [consignes de Google sur l'usage de contenu généré par IA](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=fr). Sources consultées le 13 novembre 2026.

Les matrices, critères de réception et calcul en minutes sont des outils de préparation proposés par la rédaction. Ils ne décrivent pas une prestation contractuelle IAPME, un client réel ou une garantie de résultat. Leur adaptation dépend du métier, des systèmes et des conséquences d'une erreur.

