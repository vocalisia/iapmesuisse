---
draft: true
status: "DRAFT_READY"
domain: "iapmesuisse.ch"
slug: "documenter-incident-ia-pme-suisse"
title: "Que faire après une erreur IA dans une PME suisse ?"
description: "Une méthode pour contenir, documenter et corriger une erreur produite par un outil IA sans perdre les éléments utiles à l’analyse."
intent: "réponse à une erreur ou un incident IA"
persona: "dirigeant, responsable opérations, sécurité ou protection des données"
image: "/images/article-covers/20260825/incident-ia-pme.svg"
image_alt: "Schéma original des étapes détecter, contenir, analyser et corriger après une erreur IA"
image_brief: "Illustration originale d’une équipe PME autour d’une ligne d’incident IA avec détection, mise en pause, analyse et correction, sans texte"
---

# Que faire après une erreur IA dans une PME suisse ?

Une erreur IA ne doit pas être effacée avant d’être comprise. La première réaction consiste à contenir le problème, préserver les éléments utiles, vérifier qui a été touché et décider si l’événement reste une erreur interne ou devient un incident de sécurité ou de protection des données.

Le PFPDT distingue notamment les situations dans lesquelles une violation de sécurité des données peut présenter un risque vraisemblablement élevé pour la personnalité ou les droits fondamentaux. Une PME ne doit pas improviser une qualification juridique à partir d’un simple message d’erreur, mais elle doit savoir déclencher les bons rôles et conserver les faits.

## Distinguer erreur, écart et incident

Une **erreur de sortie** est une proposition fausse, incomplète ou mal formulée qui n’a pas quitté le circuit interne. Elle doit être corrigée et étudiée.

Un **écart de processus** survient lorsque l’outil ou l’utilisateur a dépassé une règle : mauvaise catégorie de données, validation oubliée, compte trop largement autorisé ou sortie enregistrée au mauvais endroit.

Un **incident** implique un effet qui peut toucher la confidentialité, l’intégrité ou la disponibilité des informations, ou une action externe qui ne devait pas être exécutée. La qualification dépend du contexte, de la nature des données et des conséquences.

Ces mots servent à organiser la réaction. Ils ne remplacent pas l’analyse du responsable compétent.

## Étape 1 : mettre en pause l’action concernée

Commencez par arrêter le flux qui peut aggraver la situation : désactiver l’envoi automatique, suspendre l’intégration, retirer un accès temporaire ou repasser en validation manuelle. Ne supprimez pas le compte ou la configuration avant d’avoir identifié ce qui s’est passé.

Notez l’heure, l’utilisateur, le flux concerné et l’action déjà réalisée. Capturez la sortie ou l’état du système dans un espace sécurisé. Si une information a été transmise, identifiez le destinataire et demandez au rôle approprié quelle mesure de limitation est possible.

La priorité est la maîtrise du périmètre. Une équipe qui continue à tester en production peut multiplier les traces et rendre l’analyse confuse.

## Étape 2 : préserver une chronologie minimale

Une chronologie utile répond à six questions :

- quelle donnée ou quel document a été fourni ;
- à quel outil, compte ou connecteur ;
- quelle consigne ou règle était active ;
- quelle sortie a été produite ;
- quelle personne ou intégration l’a validée ou transmise ;
- quelles actions ont suivi la découverte.

Ne cherchez pas à expliquer trop vite. Séparez les faits observés des hypothèses. La formule « l’IA a décidé » masque souvent plusieurs étapes : import, transformation, modèle, règle de routage, validation et enregistrement.

Le PFPDT met en avant la nécessité de mesures techniques et organisationnelles adaptées. La possibilité de reconstituer les accès et les modifications dépend donc de la journalisation déjà prévue dans le flux.

## Étape 3 : mesurer l’exposition

Identifiez les catégories de données, les personnes concernées, les destinataires et la durée pendant laquelle l’information a été accessible. Vérifiez si une donnée personnelle, sensible, confidentielle ou soumise à un secret professionnel est impliquée.

Examinez aussi les copies indirectes : journal technique, historique de conversation, espace partagé, notification ou export automatique. Une erreur n’est pas contenue si la même donnée est encore visible dans un autre service.

Si l’incident concerne seulement une sortie fictive et aucun système de production, notez-le clairement. Cette preuve évite de traiter chaque erreur de test comme une violation réelle.

## Étape 4 : décider qui doit être informé

Le propriétaire du processus doit être prévenu rapidement. Le référent technique vérifie les accès et le flux. La personne compétente en protection des données examine la nature du traitement et les obligations éventuelles. La direction décide de la continuité lorsque l’activité est touchée.

Le fournisseur peut également devoir être contacté selon le contrat et la nature du service. Demandez les informations factuelles : horodatage, utilisateurs concernés, conservation des journaux et mesures déjà prises.

Ne promettez pas à un client que l’événement est sans conséquence avant d’avoir vérifié les faits. Une communication sobre et exacte protège mieux la relation qu’une assurance prématurée.

## Étape 5 : corriger la cause, pas seulement la sortie

Une correction durable peut concerner la donnée, la consigne, le périmètre d’accès, le modèle de validation ou la conception du processus. Rejouez un cas qui a échoué, puis plusieurs cas voisins. Vérifiez que la modification ne crée pas un autre problème.

Classez les corrections par priorité : contenir immédiatement, restaurer la continuité, réduire la probabilité de répétition et améliorer la détection. Documentez la personne responsable, la date prévue et la preuve attendue.

Si la même erreur revient, réduisez l’autonomie du flux. Une assistance qui propose est parfois acceptable alors qu’une exécution automatique ne l’est pas encore.

## Apprendre sans rechercher un coupable unique

Une revue post-incident doit demander ce qui a rendu l’erreur possible. La règle était-elle inconnue ? L’accès était-il trop large ? La source était-elle contradictoire ? Le relecteur avait-il assez de temps ? Le système signalait-il son incertitude ?

Les réponses servent à améliorer la charte, la formation, la recette et la gouvernance. L’objectif n’est pas de supprimer toute initiative, mais de rendre les limites visibles et les décisions récupérables.

Le NCSC décrit la gestion des cyberincidents autour de la détection, de la réaction et de la récupération. Cette logique est utile pour un flux IA, même lorsque l’événement n’est pas une cyberattaque : détecter, contenir, remettre le travail en état puis apprendre.

## Préparer une fiche d’incident simple

Créez un modèle avec le flux concerné, le propriétaire, le niveau de données, la date, la description factuelle, l’action immédiate, les personnes informées, la décision de reprise, la correction et la preuve de clôture.

Ajoutez une case « le flux peut-il être réactivé ? » et une autre « qu’est-ce qui doit être retesté ? ». La clôture n’est pas seulement la disparition du message d’erreur ; c’est la preuve que le comportement attendu est de nouveau contrôlé.

## Questions fréquentes

### Faut-il arrêter tous les outils IA après une erreur ?

Pas automatiquement. Isolez le flux concerné, qualifiez les données et vérifiez les dépendances. Une interruption générale peut empêcher l’analyse ou créer une autre difficulté opérationnelle.

### Une hallucination interne est-elle un incident de sécurité ?

Pas nécessairement. Il faut vérifier si la sortie est restée interne, si une donnée personnelle a été traitée et si une action a été déclenchée. La qualification dépend des faits.

### Combien de temps conserver la preuve de l’erreur ?

La durée doit être définie selon la finalité, les obligations applicables et la politique de l’entreprise. Conservez ce qui est nécessaire à l’analyse et à la défense des droits, sans créer une archive illimitée par défaut.

### Qui peut autoriser la reprise ?

Le propriétaire du processus peut proposer la reprise. Les rôles technique, sécurité et protection des données doivent valider les conditions qui relèvent de leur responsabilité.

## Préparer votre procédure de réaction

[Demandez un échange de cadrage](/fr/contact) pour transformer un flux IA en procédure lisible : arrêt, chronologie, analyse, correction, recette et reprise.

## À lire ensuite

Consultez [la recette qualité d’une sortie IA](/fr/blog/recette-qualite-sortie-ia-pme-suisse.html) et [le plan de réversibilité d’un outil IA](/fr/blog/plan-reversibilite-outil-ia-pme-suisse.html).

## Sources de référence

- [PFPDT — sécurité de l’information](https://www.edoeb.admin.ch/fr/securite-de-linformation)
- [PFPDT — recommandations sur la journalisation](https://www.edoeb.admin.ch/dam/fr/sd-web/HKcvqpRgro2P/Empfehlung%2520Protokollierung%2520nach%2520DSV_FR.pdf)
- [NCSC — gestion coordonnée des cyberincidents](https://www.ncsc.admin.ch/dam/ncsc/fr/dokumente/dokumentation/cybersicherheit-bund/prozesse-des-bundes-zur-koordinierten-cybervorfallbewaeltigung_v2-0_fr.pdf.download.pdf/prozesse-des-bundes-zur-koordinierten-cybervorfallbewaeltigung_v2-0_fr.pdf)
- [PFPDT — IA et protection des données](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees)
