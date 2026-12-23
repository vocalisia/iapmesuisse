# Claude Security et PME suisses: ce que fait le scanner IA

> Claude Security analyse le code source et propose des correctifs. Ce que cela change pour les PME suisses, ce qu'exige la nLPD et comment l'introduire.

Source: https://iapmesuisse.ch/fr/blog/claude-security-securite-pme-suisses

---

## Claude Security pour les PME suisses: ce que fait le scanner de vulnérabilités IA

Anthropic a présenté **Claude Security** en bêta publique le 30 avril 2026. L'outil lit le code source, y recherche des failles de sécurité et propose des correctifs. Pour les PME suisses, une question très concrète se pose: un tel scanner de vulnérabilités basé sur l'IA aide-t-il vraiment une entreprise de dix, cinquante ou deux cents collaborateurs, et que faut-il vérifier avant de confier son propre code à un service d'IA?

Ce guide distingue trois choses: ce que l'éditeur a annoncé, ce que l'analyse de code assistée par IA peut apporter en général, et ce que le droit suisse exige de vous. Nous ne citons aucun chiffre de réussite que nous ne pourrions pas justifier, et nous ne décrivons aucune fonction du produit qui irait au-delà de l'annonce officielle.

> Pour le contexte général, nous recommandons le [guide pratique de l'automatisation par l'IA pour les PME suisses](https://iapmesuisse.ch/fr/automatisation-ia-pme-suisse).

## Réponse courte

- **De quoi s'agit-il:** Claude Security est un service d'Anthropic qui examine les bases de code à la recherche de vulnérabilités et génère des propositions de correctifs. Selon l'éditeur, c'est toujours un humain qui décide si une proposition est reprise.

- **À qui il s'adresse:** d'après l'annonce, la bêta publique vise les clients de Claude Enterprise. Pour les formules Team et Max, l'accès n'était qu'annoncé au moment de la publication.

- **Pour qui c'est pertinent:** pour les PME qui développent ou font développer leurs propres logiciels, c'est-à-dire boutiques en ligne, portails clients, interfaces, applications ou outils internes. Celles qui n'utilisent que des logiciels standard ont d'autres priorités.

- **Ce que cela ne remplace pas:** les mises à jour, les sauvegardes, l'authentification multifacteur, des collaborateurs formés et une responsabilité claire dans l'entreprise. Un scanner de code ne protège ni contre l'hameçonnage ni contre un serveur dont les correctifs n'ont pas été installés.

- **Ce que dit le droit:** la nLPD exige des mesures techniques et organisationnelles appropriées. Quiconque transmet à un service cloud du code contenant des données personnelles ou des identifiants doit examiner la question du sous-traitant et celle du transfert à l'étranger.

## Ce qu'Anthropic a annoncé

Les points suivants proviennent de l'annonce officielle d'Anthropic et de l'article de heise online. S'agissant d'une bêta, le périmètre, l'accès et les conditions peuvent évoluer. Avant toute décision, vérifiez toujours l'état actuel auprès de l'éditeur.

- **Bêta publique depuis le 30 avril 2026.** Le produit était auparavant disponible sous le nom de Claude Code Security, dans un aperçu restreint.

- **Analyse des bases de code.** Claude Security examine le code source à la recherche de vulnérabilités. L'éditeur explique que l'outil lit le code et suit les flux de données, au lieu de se contenter de comparer avec des motifs connus.

- **Propositions de correctifs.** Pour les problèmes détectés, l'outil génère des propositions de correction. Celles-ci sont soumises à un humain pour validation.

- **Analyses planifiées et ciblées.** Selon l'annonce, les analyses peuvent être programmées dans le temps et limitées à certaines parties du code.

- **Intégration aux processus existants.** Les résultats doivent pouvoir être repris dans les systèmes de tickets et de rapports.

- **Accès via le compte d'entreprise.** L'activation est effectuée, selon l'éditeur, par l'administration du compte d'entreprise.

Ce que nous n'affirmons volontairement pas: combien de failles l'outil trouve, quel est son taux de fausses alertes ou comment il se situe par rapport à d'autres produits. Il existe à ce sujet des déclarations de l'éditeur et des articles de presse, mais aucune mesure indépendante que nous pourrions présenter comme établie pour les PME suisses. La seule réponse fiable vient d'un test sur votre propre code.

## Comment fonctionne l'analyse de code assistée par IA

Pour situer l'outil, il est utile de rappeler les méthodes avec lesquelles on contrôle jusqu'ici la sécurité des logiciels.

### L'analyse statique classique

Les programmes d'analyse statique parcourent le code source à la recherche de motifs dangereux connus. Ils sont rapides, reproductibles et faciles à intégrer dans les processus de développement. Leur faiblesse est connue: ils signalent beaucoup d'endroits inoffensifs en pratique, et ils passent à côté d'erreurs qui n'apparaissent que dans l'interaction de plusieurs parties du programme, par exemple l'absence d'un contrôle d'autorisation.

### Le contrôle des dépendances

Un logiciel moderne se compose en grande partie de bibliothèques tierces. Les outils de contrôle des dépendances comparent les versions utilisées avec les vulnérabilités publiquement connues. C'est l'une des mesures les plus efficaces et les plus simples qui soient, car les bibliothèques obsolètes constituent une porte d'entrée fréquente.

### Le contrôle manuel et le test d'intrusion

Un spécialiste lit le code ou attaque de manière contrôlée l'application en production. C'est ce qui donne les résultats les plus fiables, mais c'est coûteux en temps. Dans beaucoup de PME, cela se produit donc rarement, souvent seulement avant une version importante ou à la demande d'un client.

### Ce qu'apportent les modèles de langage

Un modèle de langage peut lire le code dans son contexte. Il peut retracer l'origine d'une entrée, les fonctions qu'elle traverse et l'endroit où elle aboutit. Il peut ainsi reconnaître des erreurs de logique qu'une simple comparaison de motifs ne voit pas. Il peut en outre expliquer le problème en langage clair et formuler une proposition de correction concrète.

Cette force a un revers:

- **Les résultats ne sont pas entièrement reproductibles.** Deux exécutions peuvent livrer des constats différents.

- **Plausible ne veut pas dire correct.** Un modèle de langage peut décrire de façon convaincante une faille qui n'existe pas, ou proposer un correctif qui ne fait que déplacer le problème.

- **Aucune connaissance de votre entreprise.** L'outil ne connaît que ce qui figure dans le code. Il ne sait pas si une fonction est voulue ainsi pour des raisons métier.

- **Aucune garantie d'exhaustivité.** Une exécution sans constat ne signifie pas que le code est sûr.

Le rôle pertinent est donc celui d'une instance de contrôle supplémentaire. L'analyse de code par IA complète l'analyse statique, le contrôle des dépendances et la vérification humaine. Elle n'en remplace aucune.

## Pour quelles PME le sujet est-il pertinent?

Toutes les entreprises n'ont pas besoin d'un scanner de vulnérabilités pour le code source. Le classement suivant aide à décider.

| Situation dans l'entreprise | Pertinence de l'analyse de code par IA | Première étape importante |
| --- | --- | --- |
| Équipe de développement et produit propres | Élevée | Intégrer le contrôle dans le processus de développement |
| Boutique en ligne ou portail client développé par une agence | Moyenne à élevée | Régler contractuellement le contrôle de sécurité avec l'agence |
| Interfaces et scripts sur mesure autour de l'ERP ou du CRM | Moyenne | Établir un inventaire de son propre code |
| Uniquement des logiciels standard et des services cloud | Faible | Mettre en ordre les mises à jour, les accès et les sauvegardes |
| Infrastructure critique ou branche réglementée | Élevée, mais avec des obligations supplémentaires | Clarifier les exigences sectorielles et les obligations d'annonce |

### Éditeurs de logiciels et start-up

Qui vend des logiciels se voit demander de plus en plus souvent des preuves de sécurité par ses clients. Un contrôle de code régulier et documenté est alors un argument fort. Les outils d'IA peuvent aider à effectuer ce contrôle plus fréquemment que ne le permettraient des moyens purement manuels.

### PME dont les logiciels viennent d'une agence

Beaucoup de PME possèdent du code qu'elles ne peuvent pas lire elles-mêmes: la boutique en ligne, le système de réservation, l'application clients. La question contractuelle se pose ici en premier. À qui appartient le code? Qui est responsable des mises à jour de sécurité? Avec quelle rapidité les failles signalées sont-elles corrigées? Un scanner sert à peu de chose si personne n'est contractuellement tenu de traiter les constats.

### PME avec leurs propres scripts et automatisations

Macros, interfaces entre l'ERP et la boutique en ligne, scripts d'évaluation: ce type de code naît souvent en passant, est rarement documenté et presque jamais contrôlé. C'est précisément là que les identifiants se trouvent souvent en clair. Un inventaire de ces scripts a plus de valeur que n'importe quel outil.

### PME sans code propre

Pour un cabinet médical, une fiduciaire ou une entreprise artisanale qui n'utilisent que des logiciels standard, un scanner de code n'est pas un sujet. Le temps est mieux investi dans la protection de base que recommande l'Office fédéral de la cybersécurité (OFCS).

## Ce qu'exige le droit suisse

L'analyse de code par IA touche deux questions juridiques. Première question: quelle sécurité devez-vous au juste? Seconde question: que se passe-t-il si vous confiez du code à un service d'IA externe?

### Sécurité des données selon la nLPD

La loi révisée sur la protection des données (nLPD) est en vigueur depuis le 1er septembre 2023. Elle oblige les responsables du traitement et les sous-traitants à garantir, par des mesures techniques et organisationnelles appropriées, une sécurité des données adaptée au risque (art. 8 nLPD). L'ordonnance sur la protection des données (OPDo) précise les exigences. La loi ne prescrit aucun outil particulier. Elle exige que les mesures soient proportionnées au risque. Pour une entreprise qui exploite une application web contenant des données de clients, un contrôle approprié de cette application fait partie des mesures qui s'imposent d'elles-mêmes.

La nLPD exige en outre la protection des données dès la conception et par défaut (art. 7 nLPD). La sécurité doit donc être prise en compte dès la planification d'une application, et non seulement après un incident.

### Annonce des violations de la sécurité des données

Lorsqu'une violation de la sécurité des données entraîne vraisemblablement un risque élevé pour la personnalité ou les droits fondamentaux des personnes concernées, le responsable doit l'annoncer dans les meilleurs délais au Préposé fédéral à la protection des données et à la transparence (PFPDT) (art. 24 nLPD). Une faille exploitée dans votre propre boutique en ligne peut précisément déclencher un tel cas. Une pratique de contrôle documentée aide alors à circonscrire l'incident et à expliquer de façon compréhensible aux autorités et aux clients ce qui a été entrepris.

### Dispositions pénales

La nLPD prévoit des amendes pouvant aller jusqu'à cadrage personnalisé, notamment en cas de violation intentionnelle des exigences minimales de sécurité des données (art. 61 nLPD). Les dispositions pénales visent en principe les personnes physiques responsables, et non l'entreprise en tant que telle. Pour la direction, la sécurité des données est donc aussi un sujet personnel.

### Sous-traitance et transfert à l'étranger

Qui transmet du code source à un service cloud communique peut-être des données personnelles. C'est plus fréquent qu'on ne le pense: données de test avec de vrais noms de clients, fichiers journaux dans le dépôt, adresses e-mail dans des fichiers de configuration. Dans ce cas, deux règles s'appliquent:

- **Sous-traitance (art. 9 nLPD).** Le traitement peut être confié à un tiers si un contrat ou la loi le prévoit et si le tiers ne traite les données que comme le responsable serait lui-même en droit de le faire. Le responsable doit s'assurer que le sous-traitant est en mesure de garantir la sécurité des données.

- **Communication à l'étranger (art. 16 nLPD).** Des données personnelles peuvent être communiquées à l'étranger si le Conseil fédéral a constaté que l'État offre un niveau de protection adéquat, ou si d'autres garanties existent, typiquement des clauses contractuelles types. Pour les États-Unis, le Swiss-U.S. Data Privacy Framework s'applique depuis le 15 septembre 2024 aux entreprises certifiées en conséquence. Il faut vérifier au cas par cas si un fournisseur est certifié et quelles garanties il offre par contrat.

### Obligation d'annonce pour les infrastructures critiques

Depuis le 1er avril 2025, les exploitants d'infrastructures critiques doivent annoncer les cyberattaques à l'OFCS dans les 24 heures suivant leur découverte. La base est la loi sur la sécurité de l'information (LSI). Sont concernés notamment les fournisseurs d'énergie et d'eau potable, les entreprises de transport ainsi que les administrations cantonales et communales. La plupart des PME ne tombent pas directement sous cette obligation. En tant que fournisseurs de ces organisations, elles se voient toutefois de plus en plus souvent imposer par contrat des preuves de sécurité et des annonces rapides.

### Norme minimale TIC

Avec la norme minimale TIC, la Confédération met à disposition une recommandation qui s'adresse aux exploitants d'infrastructures critiques, mais qui sert expressément aussi d'orientation à d'autres entreprises. Elle structure la sécurité en fonctions: identifier, protéger, détecter, réagir et récupérer. Le contrôle du code relève des fonctions identifier et protéger. C'est donc une brique parmi beaucoup d'autres.

### Secrets d'affaires et contrats clients

Le code source est souvent le secret d'affaires le plus précieux d'une entreprise de logiciels. S'ajoutent les contrats: qui développe du code pour le compte de clients a fréquemment signé des clauses de confidentialité. Celles-ci peuvent interdire la transmission à des tiers ou la subordonner à un accord. Examinez vos contrats clients avant de charger du code étranger dans un service externe.

## Confier du code à un service d'IA: les points à vérifier

Avant de relier un dépôt à un service d'IA externe, les points suivants devraient être clarifiés par écrit. Les réponses figurent dans la documentation contractuelle et dans les informations de protection des données du fournisseur, et doivent être vérifiées à jour au moment de l'introduction.

- **Partie contractante et type de contrat.** Concluez un contrat d'entreprise, et non un compte privé. Existe-t-il une convention de sous-traitance?

- **Utilisation des données.** Les contenus transmis servent-ils à entraîner des modèles? Dans quelles conditions cela est-il exclu?

- **Lieu de stockage et conservation.** Où les données sont-elles traitées, combien de temps sont-elles conservées et comment sont-elles supprimées?

- **Accès.** Qui, chez le fournisseur, peut accéder aux contenus, et dans quel but?

- **Étendue des autorisations.** Le service obtient-il un accès en lecture à un seul dépôt ou à toute l'organisation? Peut-il modifier le code ou seulement faire des propositions?

- **Secrets dans le code.** Des mots de passe, des clés d'API ou des certificats se trouvent-ils dans le dépôt? Ils doivent être retirés et remplacés avant tout contrôle, quel que soit l'outil.

- **Données personnelles dans le dépôt.** Les données de test, les extraits de base de données ou les journaux contiennent-ils de vraies données personnelles? Dans ce cas, nettoyez d'abord.

- **Code des clients.** Les contrats avec vos clients autorisent-ils la transmission?

- **Journalisation.** Peut-on retracer qui a déclenché quelle analyse et quand?

- **Sortie.** Comment les données et les constats sont-ils exportés et supprimés lorsque vous n'utilisez plus le service?

Si un point reste sans réponse, ce n'est pas une raison de dire non définitivement. C'est en revanche une raison de limiter le test à du code non critique jusqu'à ce que la réponse soit disponible.

## Une introduction en six étapes

Une PME devrait introduire l'analyse de code par IA comme un essai limité et mesurable, et non comme un basculement généralisé.

### Étape 1: établir un inventaire

Listez le code que votre entreprise possède ou dont elle est responsable: applications, interfaces, scripts, configurations. Notez pour chaque entrée qui en est responsable, si des données personnelles sont traitées et si l'application est accessible depuis Internet. Cet inventaire est utile indépendamment de tout outil.

### Étape 2: rétablir l'hygiène de base

Retirez les identifiants du code et remplacez les clés concernées. Mettez à jour les bibliothèques obsolètes. Activez l'authentification multifacteur sur la plateforme de code. Ces travaux éliminent souvent plus de risques que n'importe quelle analyse ultérieure.

### Étape 3: choisir un pilote

Choisissez un seul dépôt d'une taille raisonnable, sans secrets de clients et sans véritables données personnelles. Définissez à l'avance ce que vous voulez savoir: combien de constats sont réels? Combien de temps prend l'examen des constats? Les propositions de correctifs sont-elles utilisables?

### Étape 4: évaluer les constats

Chaque constat est classé par une personne compétente: confirmé, incertain ou faux. Tenez à ce sujet une liste simple. Cette liste seule montre si l'outil apporte, dans votre environnement, plus de bénéfice que d'effort.

### Étape 5: reprendre les correctifs de façon contrôlée

Une proposition de correctif est un brouillon. Elle suit le même chemin que toute autre modification de code: relecture par une deuxième personne, tests automatiques, validation. Ne reprenez jamais une proposition non lue dans l'environnement de production.

### Étape 6: décider et ancrer

Après quelques semaines, vous décidez sur la base de la liste de l'étape 4. Si la décision est positive, fixez la fréquence des contrôles, la personne qui traite les constats et le délai dans lequel les failles critiques doivent être corrigées. Sans ces règles, on obtient simplement une liste de plus que personne ne traite.

## Rôles et responsabilités dans la PME

Dans les petites entreprises, la sécurité échoue rarement à cause de la technique et souvent à cause de l'absence de responsable. Clarifiez au moins trois rôles:

- **Le mandant:** un membre de la direction qui décide des priorités et des moyens et qui assume consciemment le risque résiduel.

- **La personne responsable du domaine:** elle évalue les constats et veille à ce que les correctifs soient mis en œuvre. Ce peut être un développeur interne ou le prestataire externe.

- **Le contact protection des données:** la personne qui apprécie si un incident doit être annoncé au PFPDT et si la transmission de données à un service est admissible.

Si vous travaillez avec une agence, ces rôles doivent figurer dans le contrat. Indiquez-y la fréquence des contrôles du code, la manière dont les constats sont communiqués et le délai dans lequel les failles critiques sont fermées.

## La protection de base d'abord: ce que recommande l'OFCS

Un scanner de vulnérabilités pour le code suppose que les bases soient en place. L'Office fédéral de la cybersécurité s'adresse expressément aussi aux PME dans ses recommandations. Les points essentiels sont les mêmes depuis des années:

- **Installer les mises à jour rapidement,** pour les systèmes d'exploitation, les applications, les boutiques en ligne et les équipements réseau.

- **Créer des sauvegardes et les conserver séparément.** Une sauvegarde connectée en permanence au réseau est chiffrée avec le reste lors d'une attaque. La restauration doit être exercée.

- **Activer l'authentification multifacteur,** d'abord pour la messagerie, les accès à distance, les comptes d'administration et la plateforme de code.

- **Limiter les autorisations.** Personne ne travaille au quotidien avec des droits d'administrateur.

- **Sensibiliser les collaborateurs.** Beaucoup d'incidents commencent par un e-mail frauduleux ou un appel téléphonique.

- **Préparer les incidents.** Qui est informé, qui décide, où se trouvent les coordonnées du prestataire informatique, même si le réseau tombe en panne?

- **Annoncer les incidents.** L'OFCS reçoit les annonces. Pour les entreprises hors infrastructures critiques, l'annonce est volontaire, mais elle aide à alerter les autres.

Ce n'est que lorsque ces points sont remplis que l'étape suivante vaut la peine. Une PME qui n'a pas de sauvegardes vérifiées ne devrait pas consacrer son budget à l'analyse de code.

## Erreurs typiques à l'introduction

- **Voir dans l'outil une preuve.** Une exécution sans constat n'est pas un certificat de sécurité.

- **Collecter des constats sans les traiter.** Une faille connue, documentée et non corrigée est plus difficile à justifier en cas de problème qu'une faille inconnue.

- **Reprendre les correctifs sans les vérifier.** Des modifications générées automatiquement peuvent endommager des fonctions ou introduire de nouvelles erreurs.

- **Accorder des autorisations trop larges.** Le service obtient l'accès à tous les dépôts, alors que seul l'un d'eux doit être contrôlé.

- **Laisser des secrets dans le code.** L'analyse trouve la clé d'API, mais celle-ci a aussi été transmise à un service supplémentaire.

- **Négliger les contrats clients.** Du code tiers est chargé sans l'accord du client.

- **Utiliser des comptes privés.** Des collaborateurs chargent du code dans un compte d'IA personnel. Les conditions applicables diffèrent de celles d'un contrat d'entreprise.

- **Vouloir économiser l'humain.** L'analyse de code par IA accroît le besoin de jugement, car il y a davantage de constats à évaluer.

## Ce qui se mesure

Renoncez aux promesses générales et mesurez dans votre propre entreprise. Voici des indicateurs adaptés à un essai pilote:

| Indicateur | Ce qu'il montre |
| --- | --- |
| Part de constats confirmés | La fiabilité de l'outil sur votre code |
| Temps par constat évalué | L'effort réel pour votre équipe |
| Délai entre le signalement et la correction | Si votre processus fonctionne |
| Nombre de constats critiques ouverts | Le risque résiduel |
| Part de propositions de correctifs reprises | La qualité des propositions |
| Constats que seul un humain a trouvés | Les limites de l'outil |

Ce qui compte, c'est la comparaison avec la situation antérieure. Si l'on ne contrôlait pas du tout jusqu'ici, un contrôle régulier avec traitement documenté est déjà un progrès, que vous pouvez démontrer à vos clients et à vos assureurs.

## L'IA en entreprise: le cadre plus large

Claude Security illustre le passage de l'IA d'assistant textuel à outil des processus métier. Les mêmes questions se posent pour tout service d'IA: quelles données sortent de l'entreprise? Qui vérifie le résultat? Qui porte la responsabilité? Le PFPDT a précisé que la loi sur la protection des données s'applique directement aux traitements de données assistés par l'IA. La Suisse n'a pour l'instant pas de réglementation propre à l'IA sur le modèle de l'UE. Les entreprises suisses qui proposent des produits ou des services dans l'UE peuvent toutefois être concernées par le règlement européen sur l'IA.

Une courte directive interne sur l'usage de l'IA apporte de la clarté. Elle règle les services autorisés, les données qui ne doivent pas être saisies et le fait que les résultats sont vérifiés par des humains. Vous trouverez davantage d'informations dans notre article sur l'[accompagnement des PME en IA et marketing en Suisse](https://iapmesuisse.ch/fr/blog/accompagnement-pme-ia-marketing-suisse-2026).

## Liste de contrôle avant le démarrage

- Un inventaire du code propre existe, avec une personne responsable par entrée.

- Les identifiants ont été retirés du code et remplacés.

- Les bibliothèques obsolètes sont mises à jour.

- La plateforme de code est protégée par une authentification multifacteur.

- Un contrat d'entreprise existe avec le fournisseur, y compris la sous-traitance.

- L'utilisation, le lieu de stockage et la suppression des données sont clarifiés par écrit.

- Le dépôt pilote ne contient ni vraies données personnelles ni code de clients sans leur accord.

- Le service n'a accès qu'au dépôt pilote.

- Une personne compétente évalue chaque constat.

- Les correctifs passent par la relecture, les tests et la validation.

- Les délais de correction des failles critiques sont fixés.

- Une date est fixée pour l'évaluation de l'essai pilote.

## FAQ: Claude Security et analyse de code par IA pour les PME

### Qu'est-ce que Claude Security?

Claude Security est un service d'Anthropic qui examine le code source à la recherche de failles de sécurité et génère des propositions de correctifs. Il a été annoncé en bêta publique le 30 avril 2026 et était auparavant disponible sous le nom de Claude Code Security, dans un aperçu restreint.

### Les PME peuvent-elles utiliser Claude Security?

Selon l'annonce, la bêta publique s'adresse aux clients de Claude Enterprise. Pour d'autres formules, l'accès était annoncé au moment de la publication. Vous trouverez l'état actuel auprès de l'éditeur.

### Un scanner IA remplace-t-il un test d'intrusion?

Non. Un test d'intrusion examine, par un spécialiste, l'application en production avec sa configuration et son infrastructure. L'analyse de code par IA examine le code source. Les deux méthodes se complètent.

### L'IA applique-t-elle les correctifs automatiquement?

Selon l'éditeur, les correctifs sont proposés et soumis à un humain pour validation. Quel que soit l'outil, une règle vaut: aucune modification ne devrait arriver en production sans relecture humaine et sans tests.

### Puis-je transmettre du code source à un service d'IA aux États-Unis?

Du code pur, sans données personnelles, ne pose pas de problème de protection des données, mais il peut constituer un secret d'affaires ou être soumis à des clauses de confidentialité. Si le code contient des données personnelles, les règles sur la sous-traitance et la communication à l'étranger s'appliquent. Pour les États-Unis, il faut vérifier si le fournisseur est certifié au titre du Swiss-U.S. Data Privacy Framework ou s'il offre d'autres garanties.

### La nLPD exige-t-elle un scanner de vulnérabilités?

Non. La loi exige des mesures techniques et organisationnelles appropriées, mais ne prescrit aucun outil. Les mesures appropriées dépendent du risque.

### Nous n'avons pas de code propre. Le sujet nous concerne-t-il?

Guère. Concentrez-vous sur les mises à jour, les sauvegardes, l'authentification multifacteur et la formation des collaborateurs. Demandez à vos fournisseurs de logiciels comment ils contrôlent leurs produits.

### Que faire si une faille a déjà été exploitée?

Faites appel à votre prestataire informatique, sécurisez les traces et clarifiez si des données personnelles sont concernées. Si un risque élevé pour les personnes concernées est vraisemblable, le PFPDT doit être informé dans les meilleurs délais. Une annonce à l'OFCS est volontaire pour la plupart des PME, mais judicieuse.

### Comment savoir si l'analyse de code par IA vaut la peine pour nous?

Par un essai pilote limité sur un dépôt non critique, avec des indicateurs définis à l'avance. Ce qui est décisif, c'est la part de constats confirmés par rapport à l'effort de contrôle.

## Sources

- Anthropic: [Claude Security is now in public beta](https://claude.com/blog/claude-security-public-beta) (annonce du 30 avril 2026)

- heise online: [Claude Security – Anthropic bringt KI-Schwachstellenscanner für Unternehmen](https://www.heise.de/news/Claude-Security-Anthropic-bringt-KI-Schwachstellenscanner-fuer-Unternehmen-11279018.html)

- Loi fédérale sur la protection des données (nLPD), [Fedlex](https://www.fedlex.admin.ch/eli/cc/2022/491/fr)

- Office fédéral de la cybersécurité (OFCS): [Informations pour les entreprises et obligation d'annonce](https://www.ncsc.admin.ch/ncsc/de/home.html)

- Portail PME de la Confédération: [Cyberangriffe gegen kritische Infrastrukturen müssen künftig gemeldet werden](https://www.kmu.admin.ch/de/cyberangriffe-gegen-kritische-infrastrukturen-muessen-kuenftig-gemeldet-werden)

- Préposé fédéral à la protection des données et à la transparence (PFPDT): [edoeb.admin.ch](https://www.edoeb.admin.ch/)

- Office fédéral pour l'approvisionnement économique du pays (OFAE): norme minimale TIC

- Documentation contractuelle et informations de protection des données du fournisseur concerné (à vérifier à jour avant l'utilisation)

## Conclusion

Claude Security montre où va la sécurité des logiciels: l'IA lit le code dans son contexte, explique les vulnérabilités et propose des correctifs. Pour les PME suisses qui disposent de leurs propres logiciels, c'est un complément sérieux à l'analyse statique, au contrôle des dépendances et à la vérification humaine. Mais le bénéfice ne vient pas de l'outil seul. Il vient d'un inventaire propre, de contrats clarifiés, d'une personne qui évalue les constats et de délais fermes pour la correction. Qui met en place ces bases remplit en même temps une part importante de ce que la nLPD entend par sécurité des données appropriée.

À lire aussi:

- [Agence IA en Suisse](https://iapmesuisse.ch/fr/agence-ia-suisse)

- [Accompagnement des PME en IA et marketing en Suisse](https://iapmesuisse.ch/fr/blog/accompagnement-pme-ia-marketing-suisse-2026)

- [Demander un audit gratuit](https://iapmesuisse.ch/fr/contact)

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

- [Google Search Central - données structurées Article](https://developers.google.com/search/docs/appearance/structured-data/article)Référence officielle pour aider Google à comprendre les articles, titres, images et dates.

Source officielle

- [Schema.org - BlogPosting](https://schema.org/BlogPosting)Vocabulaire standard pour décrire un article de blog et ses citations.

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
