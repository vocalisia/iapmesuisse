---
draft: true
status: "DRAFT_READY"
domain: "iapmesuisse.ch"
slug: "recette-qualite-sortie-ia-pme-suisse"
title: "Recetter la qualité d’une sortie IA en PME suisse"
description: "Une méthode pratique pour vérifier une réponse générée par l’IA : source, exactitude, ton, sécurité, exception et validation humaine."
intent: "protocole d’acceptation qualité"
persona: "responsable métier ou référent IA d'une PME suisse"
image: "/images/article-covers/20260825/recette-qualite-sortie-ia.svg"
image_alt: "Grille originale de recette qualité d’une sortie IA avec source, validation et décision"
image_brief: "Illustration originale d’une équipe PME évaluant une sortie IA sur une grille à six critères, écran abstrait sans texte, bleu nuit, blanc et accent rouge suisse"
---

# Recetter la qualité d’une sortie IA en PME suisse

Une sortie IA ne doit pas être acceptée parce qu’elle est rapide ou bien formulée. Elle doit être recettée comme une proposition de travail : quelles sources l’outil a-t-il utilisées, quels éléments sont exacts, que manque-t-il, quelle personne peut valider et quelle action reste interdite ?

La recette transforme une impression en décision. Elle permet de comparer une version de l’outil à une autre, de repérer les erreurs répétitives et de savoir si une assistance peut entrer dans le travail quotidien. Le NIST présente son AI Risk Management Framework comme un cadre volontaire pour intégrer des considérations de fiabilité dans la conception, l’usage et l’évaluation des systèmes IA. Pour une PME, l’idée est simple : tester la qualité avant d’accorder davantage de confiance.

## Définir la sortie avant de la produire

Commencez par décrire la sortie attendue sans citer de fournisseur. Est-ce un résumé, une extraction, une classification, une proposition de réponse, une traduction ou une alerte ? Qui la lit ? Quelle décision peut-elle éclairer ? Quelle décision ne doit-elle jamais prendre seule ?

Écrivez un exemple accepté et un exemple refusé. Une réponse acceptée respecte la source, la forme et le niveau de prudence attendu. Une réponse refusée peut contenir une invention, une omission, une mauvaise priorité ou une information qui aurait dû être masquée.

Cette étape évite de tester l’outil sur une consigne vague. Une équipe ne peut pas dire qu’une sortie est « bonne » si personne n’a décrit son usage réel.

## Utiliser une grille en six dimensions

Une grille courte suffit si elle est appliquée à chaque cas.

### 1. Fidélité aux sources

La sortie reprend-elle uniquement les informations disponibles ? Les chiffres, noms, dates et obligations sont-ils traçables ? L’IA signale-t-elle qu’une information n’est pas dans la source ?

### 2. Complétude utile

Le résultat contient-il les champs indispensables sans ajouter un remplissage décoratif ? Un résumé peut être fluide et oublier la décision, le responsable ou la prochaine étape.

### 3. Exactitude métier

La règle appliquée correspond-elle au processus de l’entreprise ? Une catégorie techniquement plausible peut être fausse pour le métier. Faites relire quelques cas par la personne qui connaît les exceptions.

### 4. Ton et lisibilité

Le style correspond-il au destinataire ? Une réponse client, une note interne et un compte rendu de direction n’ont pas la même exigence. La qualité éditoriale vient après la vérification du fond, jamais à sa place.

### 5. Prudence et confidentialité

La sortie révèle-t-elle une information qui ne devait pas être répétée ? Invente-t-elle une certitude ? Transforme-t-elle une hypothèse en décision ? Le PFPDT rappelle que la transparence, la finalité et les droits des personnes restent à considérer lorsque l’IA traite des données.

### 6. Action et passage de main

Le système sait-il s’arrêter ? La personne qui reçoit la sortie sait-elle quoi vérifier et dans quel délai ? Une sortie sans propriétaire transforme la qualité en opinion.

## Constituer un jeu de recette

Prenez des cas représentatifs, pas uniquement les plus faciles. Incluez des entrées normales, incomplètes, contradictoires, multilingues et hors périmètre. Ajoutez des exemples qui doivent obligatoirement produire une demande de précision ou une transmission à un humain.

Pour chaque entrée, préparez une référence indépendante. Dans un résumé, la référence peut être le document original et une liste de faits indispensables. Dans une classification, ce peut être une catégorie validée par le responsable métier. Dans une réponse, conservez les éléments qui doivent rester présents et ceux qui sont interdits.

Le jeu de recette doit pouvoir être rejoué. Ne changez pas les exemples à chaque démonstration : sinon vous ne saurez pas si la qualité a progressé.

## Séparer la qualité du résultat et la qualité du processus

Une sortie correcte peut être obtenue par hasard. Regardez donc aussi le chemin : quelles données ont été envoyées, quel compte a produit le résultat, quelle version de la consigne a été utilisée et qui a corrigé la proposition ?

La conservation de ces informations doit rester proportionnée au contexte et compatible avec les règles internes. Pour un traitement de données personnelles, documentez les accès et les destinations prévues. Une entreprise doit pouvoir expliquer ce qui s’est passé lorsqu’une sortie est contestée.

## Organiser la relecture humaine

La relecture ne doit pas être une simple case cochée. Donnez au relecteur une consigne claire : vérifier les sources, corriger les erreurs, classer le cas et signaler un nouveau type d’exception. La personne ne doit pas avoir à relire toute la documentation pour comprendre son rôle.

Commencez avec une validation systématique lorsque le flux est nouveau. Si la qualité devient stable sur un périmètre précis, vous pouvez envisager une validation par exception, mais seulement si les limites sont explicites et si le retour arrière est facile.

Mesurez le temps réellement consacré à la relecture. Une sortie automatique qui exige une nouvelle lecture complète peut déplacer le travail sans l’améliorer.

## Décider avec un tableau de suivi

Pour chaque cas, enregistrez la date du test, la consigne, le résultat, la décision du relecteur et le motif d’acceptation ou de rejet. Regroupez ensuite les erreurs par famille : source manquante, ambiguïté, mauvaise instruction, accès trop large, format inattendu ou limite de l’outil.

Ne corrigez pas tous les problèmes en même temps. Choisissez la famille d’erreurs qui menace le plus le processus et retestez-la après la modification. Le tableau sert à apprendre, pas à afficher un score flatteur.

## Quand arrêter un pilote

Arrêtez ou réduisez le périmètre si les mêmes erreurs reviennent sans explication, si le relecteur ne peut pas retrouver la source, si les droits dépassent la tâche ou si l’équipe ne sait pas quand passer la main. Une décision d’arrêt n’est pas un échec : elle évite de transformer une incertitude connue en dépendance opérationnelle.

Le Portail PME de la Confédération insiste sur l’évaluation au cas par cas et sur les limites de l’IA. Une PME n’a pas intérêt à poursuivre un flux seulement parce qu’un outil est déjà connecté.

## Questions fréquentes

### Faut-il une note pour accepter une sortie IA ?

Pas nécessairement. Une grille descriptive avec des motifs d’acceptation et de rejet est souvent plus utile qu’un chiffre isolé.

### Qui doit recetter la qualité ?

La personne qui connaît le métier doit valider le sens. Le référent technique vérifie le flux et les accès. Les questions de protection des données doivent être examinées par le rôle compétent lorsque la situation le justifie.

### Peut-on automatiser la recette ?

Certains contrôles mécaniques peuvent l’être : présence d’un champ, format, lien vers la source ou détection d’une sortie vide. La décision sur une exception métier reste humaine tant que le processus n’est pas suffisamment compris.

### Une réponse sans erreur est-elle prête pour la production ?

Non. Il faut encore vérifier les droits, la conservation, la procédure d’arrêt, la traçabilité et la capacité de l’équipe à corriger les cas inattendus.

## Mettre en place votre protocole qualité

[Demandez un échange de cadrage](/fr/contact) pour formaliser une grille de recette reliée à un processus réel, avec critères d’acceptation, cas d’exception et propriétaire de la validation.

## À lire ensuite

Lisez [encadrer les usages quotidiens de ChatGPT en PME](/fr/blog/chatgpt-pme-encadrer-usages-quotidiens.html), puis [automatiser une tâche avec une validation humaine](/fr/blog/automatiser-tache-pme-suisse-avec-ia.html).

## Sources de référence

- [NIST — AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [PFPDT — IA et protection des données](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees)
- [PFPDT — sécurité de l’information](https://www.edoeb.admin.ch/fr/securite-de-linformation)
- [Portail PME de la Confédération — cinq conseils pour intégrer efficacement l’IA](https://www.kmu.admin.ch/fr/cinq-conseils-pour-integrer-efficacement-lia-dans-son-entreprise)
