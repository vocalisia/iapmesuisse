---
draft: true
status: "DRAFT_READY"
domain: "iapmesuisse.ch"
slug: "plan-reversibilite-outil-ia-pme-suisse"
title: "Préparer la réversibilité d’un outil IA en PME suisse"
description: "Comment prévoir l’arrêt, l’export des données, la continuité du travail et le retour arrière avant de dépendre d’un outil IA."
intent: "plan de sortie et continuité"
persona: "dirigeant, responsable informatique ou responsable opérations d'une PME suisse"
image: "/images/article-covers/20260825/plan-reversibilite-outil-ia.svg"
image_alt: "Schéma original d’un plan de réversibilité d’un outil IA avec export, solution de secours et retour arrière"
image_brief: "Illustration originale montrant un outil IA relié à une voie principale et une voie de secours, export de données et équipe PME, sans texte"
---

# Préparer la réversibilité d’un outil IA en PME suisse

La réversibilité est la capacité à arrêter ou remplacer un outil IA sans perdre les données nécessaires, les règles métier, les historiques et la continuité du travail. Elle ne signifie pas qu’une PME doit tout héberger elle-même. Elle signifie qu’elle sait ce qui doit être récupéré, qui peut le récupérer et comment l’équipe travaillera pendant la transition.

Cette question est souvent repoussée jusqu’au jour où un fournisseur change une fonction, interrompt un service ou rend l’export difficile à comprendre. Pour un traitement en nuage, le PFPDT rappelle que l’utilisateur reste responsable de vérifier les conditions de sous-traitance, les communications de données et les mesures techniques et organisationnelles. La réversibilité fait donc partie du cadrage, pas d’un exercice administratif réservé aux grandes organisations.

## Cartographier la dépendance réelle

Commencez par le travail, pas par le contrat. Notez ce que l’outil reçoit, ce qu’il produit et ce qui est conservé ailleurs. Distinguez les données sources, les sorties validées, les consignes, les règles de classement, les comptes utilisateurs, les journaux et les intégrations.

Une PME peut croire qu’elle utilise seulement un assistant de rédaction alors que le flux dépend aussi d’un espace documentaire, d’un compte administrateur, d’un connecteur et d’une règle de routage. Chaque dépendance doit avoir un propriétaire et une solution de continuité.

Posez une question simple : si l’outil disparaissait demain, quelle tâche serait interrompue en premier ? La réponse indique le niveau de préparation nécessaire.

## Définir ce qui doit sortir avec vous

La liste d’export ne se limite pas aux fichiers téléversés. Elle peut contenir :

- les documents ou enregistrements sources ;
- les résultats validés et leur date ;
- les instructions et versions de consignes ;
- les règles de transformation ou de classification ;
- les utilisateurs, rôles et droits ;
- les journaux nécessaires à la compréhension du traitement ;
- les liens entre une sortie et sa source ;
- les paramètres qui peuvent être reproduits dans un autre outil.

Ne supposez pas qu’un bouton « exporter » couvre tout. Demandez un exemple d’export exploitable, son format, ses limites et la manière de récupérer les informations supprimées ou archivées.

## Écrire un scénario d’arrêt

Un scénario d’arrêt tient sur une page. Il précise le déclencheur, la personne qui décide, les premières actions, les accès à suspendre, la destination des données et la solution temporaire.

Prévoyez plusieurs situations : indisponibilité courte, changement de fournisseur, découverte d’un traitement inadapté, départ d’un administrateur ou incident de sécurité. L’équipe ne réagira pas de la même manière dans chaque cas.

L’arrêt doit être praticable sans détruire la preuve. Ne supprimez pas les comptes ou les données avant d’avoir vérifié ce qui est nécessaire à l’analyse, à la continuité et aux droits des personnes concernées.

## Conserver un chemin manuel crédible

Une solution de secours n’a pas besoin de reproduire toutes les fonctions de l’outil. Elle doit permettre de traiter les demandes importantes avec un niveau de qualité acceptable pendant la transition.

Documentez le geste manuel : où trouver la source, comment préparer la sortie, qui vérifie, où enregistrer le résultat et comment prévenir le demandeur. Faites un exercice sur un cas réel ou fictif. Une procédure jamais répétée donne une impression de sécurité mais ne révèle pas les étapes manquantes.

Le chemin manuel peut également servir au pilote initial. Si l’équipe ne sait plus réaliser la tâche sans l’IA, le projet a créé une dépendance avant d’avoir prouvé sa valeur.

## Examiner le fournisseur et ses sous-traitants

Avant d’adopter un service, demandez quelles catégories de données sont traitées, dans quelles régions, par quels sous-traitants et pendant combien de temps. Vérifiez les conditions de suppression, la récupération des données, la notification d’incident et l’assistance disponible en cas de sortie.

Le PFPDT indique que l’utilisateur d’un service en nuage doit s’assurer par contrat que les exigences de sous-traitance sont respectées et vérifier les communications à l’étranger. Ne remplacez pas cette vérification par une formule marketing comme « conforme » ou « sécurisé ».

Demandez également si le fournisseur distingue les données de l’entreprise, les journaux techniques et les contenus utilisés pour améliorer le service. Les réponses doivent être conservées avec la décision de sélection.

## Tester la récupération avant d’en avoir besoin

Un plan de sortie non testé est une hypothèse. Choisissez un petit périmètre et vérifiez que l’export peut être ouvert, compris et réimporté ou traité par une autre méthode. Contrôlez les caractères accentués, les dates, les pièces jointes, les identifiants et les liens vers les sources.

Faites intervenir une personne qui n’a pas configuré le flux. Elle doit pouvoir comprendre ce qui est récupéré et ce qui manque. Les difficultés révélées par cet exercice sont souvent documentaires plutôt que techniques.

Conservez la date du test, les limites observées et la décision de correction. Une mise à jour importante de l’outil ou du contrat doit déclencher une nouvelle vérification.

## Réduire la dépendance au fil du temps

Gardez les règles métier dans un document interne lisible, pas uniquement dans une configuration inaccessible. Nommez les responsables et prévoyez un transfert de connaissance. Séparez autant que possible les données de référence de l’interface de l’outil.

Évitez de multiplier les transformations successives. Chaque étape cachée rend la sortie plus difficile à reconstruire. Un flux court, documenté et observable est généralement plus réversible qu’une chaîne impressionnante de connecteurs.

La réversibilité doit rester proportionnée. Un petit assistant de brouillon n’exige pas le même dispositif qu’un système qui agit sur des dossiers clients. Mais le principe reste le même : savoir où sont les données, qui possède les règles et comment l’activité continue.

## Questions fréquentes

### Faut-il changer d’outil pour être réversible ?

Non. Il faut d’abord comprendre les dépendances, obtenir un export praticable et documenter les règles. Le remplacement n’est qu’une option parmi d’autres.

### Un export CSV suffit-il toujours ?

Non. Il peut manquer les pièces jointes, les versions, les autorisations, les journaux ou les liens entre sources et sorties. Vérifiez l’usage réel de l’export.

### Qui doit posséder le plan de sortie ?

Le responsable du processus doit en être propriétaire. Le référent technique, le fournisseur et le rôle chargé des données doivent contribuer aux parties qui les concernent.

### Quand tester la récupération ?

Avant la dépendance opérationnelle, puis après une modification importante du service, du périmètre de données ou des intégrations.

## Préparer votre plan de continuité IA

[Demandez un échange de cadrage](/fr/contact) pour cartographier les dépendances d’un outil IA et vérifier la récupération des données avant une mise en production.

## À lire ensuite

Complétez ce guide avec [la gouvernance des données d’un projet IA](/fr/blog/gouvernance-donnees-projet-ia-pme.html) et [la méthode de test avec des données synthétiques](/fr/blog/tester-pilote-ia-donnees-synthetiques-pme-suisse.html).

## Sources de référence

- [PFPDT — traitement de données dans un nuage informatique](https://www.edoeb.admin.ch/fr/traitement-de-donnees-dans-un-nuage-informatique)
- [PFPDT — guide relatif aux mesures techniques et organisationnelles](https://www.edoeb.admin.ch/dam/fr/sd-web/eVhrh8wY3QcR/leitfaden_tom.pdf)
- [PFPDT — IA et protection des données](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees)
- [Portail PME de la Confédération — opportunités de l’IA](https://www.kmu.admin.ch/fr/les-opportunites-de-lintelligence-artificielle-pour-les-pme-suisses)
