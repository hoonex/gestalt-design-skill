---
name: gestalt-ui-review
description: Concevoir, auditer ou affiner l’interface d’un site ou d’une app lorsque le regroupement, la priorité ou l’action suivante risquent d’être mal compris, et lorsque le résultat doit avoir une identité et une exécution soignées plutôt qu’un simple ordre générique. Comparer des directions structurellement différentes et vérifier la solution retenue dans des états réels de l’interface. Hors sujet pour le seul backend ou une retouche de texte d’une ligne.
---

# Revue d’interface avec la Gestalt

Concevoir pour ce qu’une personne doit percevoir et faire, plutôt que pour le nombre de règles appliquées. Une mise en page peut grouper correctement tous les éléments et rester oubliable ; les deux se révisent ici. C’est une démarche de revue et de mise en œuvre, pas le modèle Gestalt de Variant ni une reconstitution de son fonctionnement interne.

## 1. Poser le brief visuel

Indiquer le public visé, l’écran et son état actuel, la prochaine action la plus importante et les informations nécessaires pour décider ou agir. Séparer les vraies contraintes (comportement, sens des textes, sécurité, accessibilité, appareil) du style négociable. Pour une interface existante, capturer une référence à la taille d’écran pertinente et distinguer observations et hypothèses. Si l’écran change d’état, retenir une séquence réelle, pas seulement l’écran d’accueil.

Fixer un contrat de design léger avant d’explorer les mises en page. Suivre le système existant et les composants autorisés s’il y en a ; sinon, noter un petit jeu de rôles typographiques, d’espacement et de couleurs sémantiques propre au produit. Vérifier l’origine et l’usage autorisé des ressources, ainsi que les preuves derrière les affirmations publiques. Utiliser le test de fonction et la boucle de révision après rendu du guide ; ne pas bannir un motif simplement parce qu’un modèle l’emploie souvent, sauf les quatre signes par défaut de la section 4, qui ont besoin d’une raison propre à l’écran pour rester.

Pour un travail visuel conséquent, chercher soi-même des références avant d’arrêter une direction : poser une question visuelle, chercher un précédent proche et un autre qui contraste, puis ouvrir les sources réelles. Consigner la démarche selon le guide et formuler sa propre thèse de design avant d’implémenter. Sans accès au web, le dire et poursuivre sur une direction explicitement non vérifiée ; des liens fournis ou embarqués dans la skill ne prouvent pas une recherche indépendante.

## 2. Décider ce qui va ensemble

N’appliquer que les principes qui répondent à une confusion concrète :

- **Proximité :** rapprocher l’étiquette, la valeur et son message d’erreur ou d’aide, et écarter davantage les groupes sans lien. Test utile : en niveaux de gris, peut-on dessiner les groupes prévus sans changer l’appartenance ?
- **Similarité :** employer la même grammaire visuelle pour un même rôle. Si deux commandes aussi visibles ont des conséquences opposées, les séparer par un texte visible et par la hiérarchie. Ne jamais s’appuyer sur la seule teinte.
- **Région commune et connexité :** une surface, un cadre ou une liaison rend l’appartenance visible. N’ajouter une région que si l’espacement ou l’alignement reste ambigu. Un cadre autour des mauvais éléments renforce le mauvais regroupement.
- **Figure et fond :** rendre le contenu essentiel à la tâche lisible sur son environnement. Réduire d’abord la décoration qui concurrence, avant d’augmenter le contraste ou la taille de tout le reste ; ne pas cacher les actions critiques.
- **Bonne continuation :** utiliser l’alignement, l’ordre ou un connecteur pour rendre l’étape suivante lisible. Garder l’ordre visuel aligné sur celui du clavier et de la lecture, y compris quand la mise en page se réorganise.
- **Destin commun :** un mouvement coordonné peut suggérer un état partagé. Ne l’utiliser que si cet état est réel et utile, et le mouvement ne doit jamais être le seul indice. Pour une interface à capteur ou optique en direct, vérifier séparément si l’animation agit sur l’appareil, et pas seulement sur la personne.
- **Clôture :** un motif incomplet peut tout de même être perçu comme un tout. L’employer avec parcimonie pour des symboles ou des aperçus reconnaissables ; ne pas omettre d’étiquettes fonctionnelles, d’états ou de consignes au nom d’un effet visuel.

En cas de conflit entre indices, choisir le résultat utile à la tâche : une similarité de style ne doit pas l’emporter sur une frontière de groupe plus claire, et l’élégance visuelle ne prime jamais sur la capacité à agir. Ne pas imposer un seul bouton principal à un parcours qui a réellement deux choix équivalents.

## 3. Explorer les structures avant de coder

Pour un changement de design notable, comparer la référence et au moins deux directions sensées avec **les mêmes** contenus et états réels. Faire varier la structure, pas seulement la couleur d’accent, le rayon, la police ou l’espacement. Si la tâche est étroite, comparer une modification ciblée à la référence. Pour chaque candidat, préciser ce qui devient plus facile à voir, ce qui pourrait devenir plus difficile à trouver et comment distinguer la différence. Choisir une direction ou garder la référence ; ne pas fusionner toutes les idées par défaut.

Donner à chaque direction une **thèse de design** différente : hiérarchie éditoriale, espace de travail de type instrument, surface tactile ou autre métaphore ancrée dans ce produit. La thèse doit modifier au moins trois des cinq éléments suivants : échelle typographique, axe de composition, densité, usage de l’image et interaction principale. La section 4 détaille les trois thèses et les choix concrets que chacune implique.

### Contrôle obligatoire de divergence structurelle

Avant de rendre l’une ou l’autre direction, remplir ce tableau. Si une ligne est identique des deux côtés, cet axe n’est pas encore conçu : le changer ou abandonner la direction.

| Axe | Direction A | Direction B |
| --- | --- | --- |
| Colonnes dans le premier écran | | |
| Emplacement de l’action principale (dans le contenu, ancrée à côté, barre fixe, inline dans une phrase) | | |
| Densité au-dessus de la ligne de flottaison (éléments ou lignes visibles) | | |
| Métaphore d’interaction principale (appuyer, basculer, faire glisser, défiler, aucune) | | |
| Modèle de conteneur (cartes, une surface partagée, texte ouvert avec filets) | | |

Puis lancer le test des blocs en niveaux de gris à 390 px et en largeur bureau : retirer la couleur, puis les rayons. L’ordre de lecture, les frontières de groupe et l’emplacement de la prochaine action doivent encore différer entre les deux. Un couple qui ne fait que recolorer, changer la police ou arrondir un même squelette échoue et ne constitue pas une seconde direction. Noter la réussite ou l’échec, et l’unique idée conservée de la direction écartée.

## 4. Exécution visuelle et direction tactile

Le regroupement décide où vont les choses ; l’exécution décide si le résultat vaut le regard. Choisir une thèse par direction et la tenir sur les cinq paramètres : en mélanger deux produit le juste milieu prudent qui se lit comme générique.

**Éditorial.** Une colonne mesurée, des notes en marge, un seul grand saut typographique, des filets fins au lieu de boîtes, une faible densité, la couleur employée comme encre. L’interaction, c’est lire : ancres, notes de bas de page, preuves dépliables. Convient à l’écriture, à la documentation, aux archives, à tout ce dont le texte est le produit.

**Instrument.** Une grille stricte, de petites étiquettes en monospace, des commandes embouties dans la même matière, des données denses, un alignement dur, aucun arrondi décoratif. L’interaction, c’est opérer : interrupteurs, contrôles segmentés, touches, un cadran qui change d’état. Convient aux outils, aux tableaux de bord, aux vues comparatives, à tout ce dans quoi l’utilisateur travaille.

**Tactile-liquide.** Un fond neutre chaud, une couleur de matière saturée, des surfaces doucement extrudées, des arrondis concentriques, un mouvement à ressort, des commandes qui s’enfoncent visiblement. L’interaction, c’est toucher : appuyer, glisser, verser. Convient aux apps grand public, à l’onboarding, à tout ce qui doit se sentir manipulé.

Quelle que soit la thèse, tenir ces planchers :

- **Hiérarchie de surfaces sans encombrement de bordures.** Séparer les couches par le ton et l’ombre, pas par des contours de 1 px. Deux élévations suffisent : surélevée (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) et creusée (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Teinter les ombres de chaud ; une ombre noire sur un fond chaud ressemble à une salissure. Garder au plus deux filets par écran, et seulement là où un tableau ou une rupture de section en a besoin.
- **Géométrie concentrique.** Grandes surfaces 20–28 px, commandes compactes 12–16 px, pastilles sélectionnables 999 px. Le rayon d’un enfant égale celui du parent moins l’espace entre eux. Un seul palier d’arrondi par niveau d’imbrication ; 8 px partout est le symptôme d’un système sans style.
- **Contraste typographique.** Le display fait au moins 2,5× le corps, interlettrage de −0,02 à −0,05 em au-delà de 32 px, interligne du corps 1,5–1,65, ligne de 42–66 caractères, monospace réservé aux étiquettes, chiffres et identifiants. Deux tailles qui diffèrent de moins de 20 % sont généralement une erreur.
- **La couleur comme matière.** Un fond qui n’est ni `#fff` ni gris neutre, une encre qui n’est pas `#000`, un accent tiré d’une matière (argile, glaçure, minéral, encre) plutôt que l’orange par défaut des interfaces. Une paire sémantique pour l’attention et le succès, pas de troisième accent. Aucun dégradé comme idée unique.
- **Ce qui se touche se voit s’enfoncer.** Tout ce qu’un doigt peut atteindre paraît surélevé et s’enfonce à l’appui : `scale(.97)`, 1 px vers le bas et une ombre plus serrée, en 120–160 ms. Le survol se soulève de 1–2 px en 180 ms. Le mouvement utilise un ressort ou `cubic-bezier(.22,1,.36,1)` entre 180 et 260 ms ; respecter `prefers-reduced-motion` et ne jamais animer un élément qui déplace le focus.
- **Rythme d’espacement.** Une seule échelle de cinq à sept pas (4, 8, 12, 20, 32, 52). La proximité ne se lit que si les écarts entre groupes dépassent ceux à l’intérieur, donc garder ce rapport à 2:1 au minimum.

### Règle anti-convergence

Avant de livrer, lister les défauts que ce brief produirait sans aucune décision ; pour une page d’accueil, en général : un hero scindé avec un panneau de démo à droite, trois cartes de fonctionnalités, un bouton pastille en dégradé, un fond crème avec un accent serif italique, une rangée de chiffres sans source. Marquer ceux qui survivent tels quels. Si deux ou plus survivent, l’écran est un gabarit avec de nouveaux mots et la direction a besoin d’une vraie décision structurelle issue de la section 3. Un défaut qui survit n’est admis qu’avec une phrase sur le travail qu’il fait ici et qu’une alternative plus sobre ne pourrait pas faire ; un ornement délibéré qui porte le ton du produit est une raison valable, tout comme une commande qui est réellement une pastille.

**Signes par défaut de l’IA.** Quatre motifs apparaissent bien plus souvent sur les écrans produits par IA que sur ceux faits à la main. Ne les livrez pas sans pouvoir nommer en une phrase le travail qu’ils font ici et qu’une alternative plus sobre ne pourrait pas faire.

- **Sur-titre au-dessus du titre (eyebrow).** Une petite ligne en capitales très espacées au-dessus d’un titre, qui répète ce que le titre dit déjà. Dans le jeu d’entraînement du détecteur de slop du benchmark Frontier Design de Contra Labs, 93 % des pages d’IA en placent un sur au moins la moitié de leurs sections, contre 11 % des pages humaines. Si le libellé porte une information réelle — une date, une catégorie par laquelle on filtre, un état en direct —, intégrez-le au titre ou composez-le à la taille de lecture.
- **Mot en italique dans le titre.** Un mot ou une expression du titre principal en serif italique pour l’accent. Aucun des designs dorés humains de ce benchmark ne le fait. L’accent vient du texte, de la graisse, de la taille ou d’un retour à la ligne.
- **Numéros de section décoratifs.** Des préfixes `01, 02, 03` qui déguisent des sections indépendantes en étapes ou en pages. Aucune page humaine du benchmark n’est numérotée. Ne gardez un numéro que s’il désigne un objet, un ordre ou un état réels.
- **Flèches sur les boutons et les liens.** `→` ou `↗` accolé à une action. La flèche trahit la famille du modèle : l’une place `→` sur 96 % de ses pages contre 46 % ailleurs, une autre `↗` sur 94 % contre 12 %. Gardez `↗` uniquement sur les liens qui ouvrent réellement un nouvel onglet, avec un indice accessible, et `→` seulement quand la direction est l’action.

Source : [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (novembre 2026).

Garder exactement un dispositif visuel distinctif par écran, dérivé de l’objet, de la matière ou des données du produit. Il doit être opérable ou informatif, pas une décoration posée par-dessus. Ensuite, juger séparément l’exécution et l’utilisabilité : rythme typographique, alignement, retenue et cohérence entre états pour l’exécution ; hiérarchie, clarté des actions, accessibilité et parcours de la tâche pour l’utilisabilité. Un candidat visuellement excitant qui casse une tâche critique ne gagne pas : garder sa meilleure idée pour une révision plutôt que livrer tout le brouillon.

## 5. Vérifier la direction retenue

Pour un travail visuel conséquent, exécuter la [boucle de revue visuelle](references/visual-review.md) obligatoire : regarder réellement les écrans de référence, rendre deux directions structurelles à contenu apparié, rejeter les changements purement cosmétiques, corriger et rendre à nouveau. Si les images ou un navigateur ne peuvent pas être inspectés, marquer la revue visuelle comme non vérifiée ; le texte source, les contrôles DOM et la création de captures ne suffisent pas. Avant de déclarer terminé un travail de design conséquent ou un nettoyage du générique, appliquer la porte de fin de cette référence. Un test fonctionnel réussi, un détecteur propre ou une capture enregistrée ne passent pas à eux seuls la porte visuelle.

- Essayer la tâche centrale, le chemin de retour ou d’annulation et les états vides, de chargement, d’erreur et d’achèvement pertinents. Inspecter la page rendue, pas seulement sa source. Vérifier une largeur étroite et un texte agrandi ; chercher les commandes fixes qui masquent du contenu, les pièges de retour à la ligne ou de défilement et la perte de focus. Éprouver le clavier, un focus clairement visible, des indices non colorés et la réduction des animations le cas échéant. Un anneau de focus à la couleur du fond sur un pied de page sombre est un anneau raté.
- Poser une question observable : « Quelle action semble être la suivante ? », « À quelle commande appartient cet état ? », « Puis-je terminer la tâche sans manquer l’action de reprise ? ». Comparer à contenu, état et dimensions appariés. Rapporter l’observation séparément du jugement du relecteur ou d’un test utilisateur proposé. Si aucun utilisateur indépendant n’a participé, ne pas qualifier la comparaison d’étude d’utilisabilité ni revendiquer un bénéfice mesuré.
- Préserver l’identité du produit, l’accessibilité et le comportement existants, sauf si la demande exige de les changer. Pour une interface liée au matériel, préserver la géométrie et la cadence du signal fonctionnel le cas échéant, et rapporter séparément les vérifications visuelles et sur appareil réel. Ne pas publier ni modifier un site existant pour un simple audit de design.

Si utile, rendre : problème de la référence → deux directions et leur compromis → recommandation → vérifications et limites. Voir [l’exemple guidé et les sources](references/example.md) pour une interface qui dépend des états.

Pour choisir des références visuelles à partir de sources, la visibilité des actions et les relais de focus, utiliser le [guide de revue](references/review-playbook.md). Garder la recherche externe facultative pour les corrections étroites et le travail sur un système existant sans question visuelle ouverte.

Une composition ordonnée peut rester générique. Dans un brief où le goût compte, utiliser l’audit de sortie générique du guide pour vérifier les textes ou motifs interchangeables, les conteneurs répétitifs et les états inachevés. Conserver l’ornement voulu lorsqu’il l’emporte sur l’alternative plus simple.
