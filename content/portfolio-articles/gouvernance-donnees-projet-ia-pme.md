---
draft: false
domain: "iapmesuisse.ch"
slug: "gouvernance-donnees-projet-ia-pme"
title: "Gouvernance des données pour un projet IA en PME"
description: "Rôles, sources, accès et durées de conservation à clarifier avant qu'une PME utilise ses données dans un projet d'intelligence artificielle."
intent: "checklist de gouvernance"
persona: "dirigeant, responsable informatique ou protection des données"
image_brief: "Carte de gouvernance montrant sources, responsables et accès autour d'un noyau IA, équipe de PME suisse en revue, design éditorial froid navy et blanc, sans texte"
---

# Gouvernance des données pour un projet IA en PME

La gouvernance des données rend un projet IA compréhensible : quelles informations entrent, d’où elles viennent, qui peut les utiliser, combien de temps elles restent disponibles et qui corrige une erreur. Une PME n’a pas besoin d’une bureaucratie lourde, mais elle doit pouvoir répondre à ces questions avant de connecter un assistant à ses outils.

Ce cadre ne remplace pas un avis juridique adapté. Il donne aux responsables métier et techniques une base commune pour identifier les points à faire examiner selon la nLPD, les contrats et les activités concernées.

## Inventorier le flux, pas seulement les fichiers

Une donnée passe souvent par plusieurs lieux : formulaire, boîte de courriel, CRM, export, outil IA et compte rendu. Dessinez le trajet complet. Une liste de bases ne montre pas les copies temporaires ni les transferts entre prestataires.

Pour chaque étape, notez le but. Un courriel est lu pour identifier un motif ; une coordonnée est utilisée pour rappeler ; un document sert à préparer un résumé. Si une information n’est pas nécessaire à ce but, retirez-la du flux de test.

Repérez les données qui changent de nature lorsqu’elles sont combinées. Deux informations banales prises séparément peuvent identifier une personne lorsqu’elles se retrouvent dans le même contexte.

## Nommer un propriétaire pour chaque source

Le propriétaire métier garantit la signification et la mise à jour. Le responsable technique gère l’accès et la disponibilité. Ces rôles peuvent être portés par peu de personnes dans une PME, mais ils doivent rester explicites.

Une base de connaissances sans propriétaire accumule des versions contradictoires. Un champ CRM sans définition change de sens selon les utilisateurs. L’IA reproduira ces incohérences avec une apparence de fluidité.

Prévoyez qui valide une correction. Un utilisateur peut signaler une erreur, mais la modification d’une règle commune doit être approuvée par la personne responsable du processus.

## Limiter les accès à l’action prévue

Créez un compte dédié au projet. Un agent chargé de classer les demandes n’a pas besoin d’exporter l’ensemble des clients. Un assistant qui prépare un brouillon peut lire une source validée sans disposer du droit d’envoi.

Séparez la lecture, la proposition et l’écriture. Ces niveaux permettent de commencer en observation, puis d’ajouter une action uniquement lorsque les tests la justifient.

Examinez aussi les accès indirects. Une intégration peut appeler un service intermédiaire, produire des journaux ou transmettre des erreurs à un outil de suivi. Le schéma doit inclure ces destinations.

## Définir conservation et suppression

Toutes les données ne doivent pas rester disponibles aussi longtemps. Distinguez les informations nécessaires au traitement, les journaux utiles au diagnostic et les exemples utilisés pour améliorer le système. Chaque catégorie a un but et une durée à valider.

Testez la suppression. Retirer un document de la source ne garantit pas qu’une copie, un index ou une sauvegarde de travail disparaît au même moment. Demandez comment chaque composant applique la décision.

La fin d’un projet doit aussi avoir une procédure : révoquer les comptes, retirer les connecteurs, traiter les exports et confirmer ce qui demeure pour les obligations de l’entreprise.

## Documenter les limites du traitement IA

Écrivez ce que le système peut déduire et ce qu’il ne doit pas décider. Une classification peut aider à router une demande ; elle ne doit pas devenir une évaluation de la personne si ce n’est pas le but validé.

Lorsque l’IA produit un résumé, distinguez les faits extraits et la formulation générée. L’utilisateur doit pouvoir revenir à la source et corriger avant une action importante.

Prévoyez l’information des personnes et les voies de contestation lorsque le cas d’usage le demande. Les exigences exactes dépendent du projet ; faites-les valider par les compétences appropriées.

## Utiliser un registre court et vivant

Une fiche par cas d’usage peut suffire : objectif, propriétaire, sources, destinataires, droits, conservation, validation humaine et incidents. Relisez-la lors de chaque changement d’outil ou d’extension du périmètre.

Ajoutez les incidents et corrections significatives. Le registre ne doit pas devenir une archive illisible, mais il doit aider à comprendre pourquoi une règle existe et qui peut la modifier.

Reliez chaque fiche aux contacts internes et aux contrats pertinents. Lorsqu’un responsable change, le projet ne doit pas perdre son historique ni ses limites d’accès.

## Questions fréquentes

### Une petite PME a-t-elle besoin d’un registre ?

Oui, sous une forme proportionnée. Une fiche simple par usage évite que les accès, sources et responsabilités reposent sur la mémoire de quelques personnes.

### Peut-on utiliser des données réelles pour un test ?

Commencez avec des données fictives ou anonymisées lorsque c’est possible. Si des données réelles sont nécessaires, le cadre, les accès et les obligations doivent être validés avant le test.

### Qui arbitre un doute de conformité ?

Le chef de projet ne doit pas improviser. Il transmet la question au responsable interne ou au conseil compétent, avec le flux et les finalités clairement décrits.

## Cartographier vos données

[Contactez IA PME Suisse](/fr/contact) pour construire la fiche de gouvernance d’un cas d’usage et identifier les validations nécessaires avant une connexion.

## À lire ensuite

Pour compléter cette étape, consultez [préparer un audit IA utile pour une PME suisse](/fr/blog/audit-ia-pme-suisse-diagnostic-utile.html).

Pour vérifier le point suivant, poursuivez avec [automatiser une tâche de PME avec une validation humaine](/fr/blog/automatiser-tache-pme-suisse-avec-ia.html).

Pour replacer cette décision dans l’ensemble du dossier, lisez [encadrer les usages quotidiens de ChatGPT en PME](/fr/blog/chatgpt-pme-encadrer-usages-quotidiens.html).

Pour éviter une analyse isolée, rapprochez ce guide de [former une équipe à l’IA à partir de ses tâches réelles](/fr/blog/former-equipe-pme-ia-sans-catalogue.html).

## Sources de référence

- [PFPDT — application de la LPD aux traitements fondés sur l’IA](https://www.edoeb.admin.ch/fr/update-loi-actuelle-applicable-ia)
- [Fedlex — loi fédérale sur la protection des données](https://www.fedlex.admin.ch/eli/cc/2022/491/fr)
- [OFCS — classification, stockage et droits d’accès](https://www.ncsc.admin.ch/ncsc/fr/home/dokumentation/bundesinterne-kampagnen/datenspeicherung_datenablage.html)
- [OFCS — méthode de cybersécurité et de résilience](https://www.ncsc.admin.ch/dam/ncsc/fr/dokumente/dokumentation/methode/methode-csrm-2025-fr.pdf.download.pdf/methode-csrm-2025-fr.pdf)
