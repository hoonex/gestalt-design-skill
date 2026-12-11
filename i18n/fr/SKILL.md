---
name: gestalt-ui-review
description: Concevoir, auditer ou affiner l'interface d'un site ou d'une application quand l'utilisateur risque de mal lire ce qui va ensemble, ce qui compte d'abord ou quoi faire ensuite, et quand le résultat doit paraître singulier et travaillé plutôt que proprement banal. Part de ce qu'on sait du groupement perceptif et de la charge cognitive, compare des directions structurellement différentes et vérifie le design retenu dans de vrais états d'interface. Pas pour une modification uniquement back-end ni pour corriger une ligne de texte.
---

# Revue d'interface Gestalt

Concevoir pour ce qu'une personne perçoit et fait, non pour le nombre de règles appliquées. Le groupement, la relation figure–fond et la saillance se jouent en quelques centaines de millisecondes, avant que quiconque ait lu un mot : un écran se voit d'abord comme une image et se lit ensuite comme un document. Une frontière fausse n'est donc pas une affaire de goût : elle coûte un temps de recherche qu'aucun polissage ne rend. Et une mise en page peut tout regrouper correctement et rester oubliable, donc les deux se regardent ici.

Chaque principe ci-dessous porte trois choses : le mécanisme, ce qu'il prédit, et ce que vous pouvez compter ou vérifier sur l'écran réel. Les chiffres issus d'études contrôlées sont cités ; les seuils qui ne sont qu'une convention sont signalés comme tels. Une taille d'effet publiée est une preuve sur sa population, jamais une mesure de votre écran. Ceci est un processus de revue et d'implémentation, pas le modèle Gestalt de Variant ni une reconstitution de son fonctionnement interne.

## 1. Poser le brief visuel

Écrivez l'utilisateur cible, l'écran et son état actuel, l'action suivante la plus importante et l'information nécessaire pour décider ou agir. Puis écrivez, dans les mots de l'utilisateur, la seule mauvaise lecture que cet écran empêche : « cette remise s'applique-t-elle aux deux articles ? », « lequel de ces deux boutons enregistre ? ». Chaque décision ultérieure répond à cette phrase ou disparaît. Séparez les contraintes réelles (comportement, sens du texte, sécurité, accessibilité, appareil) du style négociable. Pour une interface existante, capturez une base au viewport pertinent et distinguez l'observé du supposé. Si la page change d'état, choisissez une séquence réelle, pas seulement le premier écran.

Fixez un contrat de design léger avant d'explorer les maquettes. Suivez le système et les composants autorisés du projet s'ils existent ; sinon, consignez un petit jeu de rôles typographiques, d'espacement et de couleur sémantique propre au produit. Vérifiez l'origine et l'usage permis des ressources, ainsi que la preuve derrière les affirmations publiques. Utilisez le test de fonction et la boucle de révision rendue du guide ; ne bannissez pas un motif simplement parce qu'un modèle l'emploie souvent, sauf les défauts de la section 6, qui demandent une raison propre à cet écran pour rester.

Pour un design visuel substantiel, cherchez vous-même des références avant d'arrêter une direction : posez une question visuelle, cherchez un précédent proche et un autre qui contraste, et ouvrez les sources réelles. Tenez le registre d'exploration du guide et formez votre propre thèse de design avant d'implémenter. Si vous ne pouvez pas naviguer, dites-le et poursuivez avec une direction explicitement non vérifiée ; des liens fournis ou livrés avec la compétence ne prouvent pas une découverte personnelle.

### Extraire trois choses, pas un nom

Une direction qui cite une référence puis livre le même écran que toutes les autres n'a pas utilisé la référence : elle a habillé son propre par défaut. Retirez exactement trois choses de la source que vous avez ouverte, car trois sont ce qui survit au trajet jusqu'au code :

| Extraction | Ce qu'il faut noter | Ce que cela donne en nombres |
| --- | --- | --- |
| Rapport typographique | la taille d'affichage face à celle du corps, et l'endroit où le saut se fait | « 84 px contre 17 px, 4,9×, le saut posé entre l'affirmation et sa seule ligne de preuve » |
| Squelette | comment le premier écran se partage, quel côté porte le poids, jusqu'où va le travail | « partage 7:5 sur 1120 px de 1280, la colonne gauche s'arrête à 62 % de hauteur, la surface de travail va jusqu'au bord droit » |
| Une technique vivante | le mouvement, la lumière ou la matière qui donne à l'écran l'impression d'être fait de quelque chose, et la propriété qui le produit | « la plaque suit son ombre avec 40 ms de retard au défilement, elle se lit donc décollée du sol » |

Écrivez les trois lignes dans `DESIGN.md` à côté de la page, avec l'URL, la date d'ouverture et le viewport, puis portez chaque ligne dans une ligne de code : le rapport en paire de `clamp()`, le partage en `grid-template-columns`, la technique en la propriété qui déplace ou éclaire réellement. Une ligne qui n'atteint jamais la feuille de style est une note sur le site d'un autre ; l'extraction a eu lieu quand le code lui doit sa forme. Sous l'orchestrateur de la section 9, les mêmes trois lignes vont dans `DESIGN_PLAN.md`. Si les lignes ne se remplissent pas avec des sources que vous avez ouvertes, vous avez un moodboard et la direction n'est pas encore spécifiée.

Pour savoir où regarder, l'[annuaire de références](references/reference-directory.md) réunit soixante sites vérifiés, classés par situation, avec leur portée gratuite.

### Les ressources se cherchent, elles ne se transportent pas

Un jeu d'icônes figé, un pack d'illustrations de stock ou une bibliothèque de composants que chaque build attrape est ce qui fait ressembler des produits différents au même gabarit. Traitez chaque icône, image, police et référence de mouvement comme une matière pour cet écran :

- **Un service ou une marque existants.** Extrayez ce qu'il utilise vraiment avant de dessiner : ouvrez le site en ligne, prenez les SVG et les images produit, et lisez les jetons de couleur et la typographie dans la feuille de style ou le paquet du design system. Utilisez ces fichiers plutôt que de redessiner. Gardez licence et source pour chacun. Un logo redessiné, une icône générique recolorée ou une couleur de marque approchée est un défaut que le relecteur voit avant tout problème de mise en page.
- **Un produit nouveau.** Cherchez des sources d'icônes, d'illustrations, de photos et de mouvement sous licence ouverte qui conviennent au domaine — une étude géologique n'utilise pas les mêmes glyphes qu'une appli de messagerie — et consignez la requête, la source, la licence et le pourquoi. Cette recherche se fait par projet ; le jeu de la dernière fois n'est pas un point de départ parce qu'il est encore dans le dossier.
- **Ni l'un ni l'autre.** Dessinez les quelques marques dont l'écran a vraiment besoin, ou portez le sens par la typographie et la géométrie au lieu d'icônes, et dites lequel. Un petit jeu fait pour cet écran bat un grand jeu emprunté ailleurs.

Contrôle : si vous ne pouvez pas nommer l'origine d'une ressource, elle vient d'une habitude. Si deux produits sur lesquels vous avez travaillé portent la même famille d'icônes, l'un des deux n'a pas été regardé.

## 2. Regrouper avant de décorer

### 2.1 Qui gagne d'abord

Personne ne lit une maquette puis la regroupe : le groupement arrive avec le premier coup d'œil. Les indices n'ont pas le même poids et, quand deux se contredisent, le plus fort l'emporte, quelle que soit l'intention de l'auteur.

| Indice | Force | Ce qu'il fait | Ce qu'il coûte quand il est faux |
| --- | --- | --- | --- |
| Connexion uniforme | la plus forte | un contour continu, un fond commun ou un connecteur forme une unité | lie des éléments sans rapport, et aucun espace ne le défait |
| Région commune | très forte | une frontière englobante définit l'appartenance | une fausse bordure trompe plus qu'une bordure absente |
| Proximité | forte | un écart plus grand sépare les groupes | ambigu si les écarts internes varient de moins de 2:1 |
| Similarité | moyenne | même forme, graisse, couleur ou taille implique même rôle | invente une famille entre contrôles sans rapport |
| Continuité et alignement | moyenne | un axe ou un bord partagé implique une séquence | impose une grille sans signification |
| Destin commun | selon le cas | un mouvement coordonné implique un état partagé | suggère un état qui n'est pas partagé |
| Clôture | faible | l'œil complète un tout implicite | cache une étiquette ou un état |

La connexion et la région commune agissent tôt et peuvent l'emporter sur la proximité et la similarité (Palmer et Rock, 1994 ; Palmer, 1992) : une boîte englobante regroupe son contenu même quand l'espacement ou la couleur disent le contraire. Montez donc depuis l'outil le plus faible qui corrige la mauvaise lecture : espace d'abord, puis alignement, puis connecteur, puis région ; la couleur est le dernier recours, et elle ne fonctionne jamais seule. Une bordure n'est pas un séparateur neutre : c'est l'affirmation de groupement la plus bruyante de l'écran.

### 2.2 Une région est une affirmation de sens, et une fausse est mesurée

Brumby et Zhuang (CHI 2015, N=36) ont fait chercher des mots dans des menus de 36 éléments, en variant l'ordre sémantique et le groupement visuel :

- Les menus ordonnés par le sens se cherchaient en 3,34 s contre 4,23 s pour les mêmes éléments en désordre : 21 % plus vite avant tout travail de style.
- Avec un groupement visuel, les grands groupes sémantiques prenaient 3,04 s contre 3,62 s pour les petits : 16 % de plus.
- Sur des menus désordonnés, le groupement visuel a rendu la recherche **plus lente** : 4,51 s contre 3,95 s sans cadres (p = ,03).

La règle qui en sort : une carte ou un panneau mérite sa frontière seulement quand son contenu partage un sens que l'utilisateur possède déjà, et des groupes peu nombreux, grands et signifiants valent mieux que beaucoup de petits. « Chaque section est une carte » n'est pas un rangement neutre : cela affirme des appartenances fausses, pour un coût mesuré d'environ un septième du temps de recherche. Comptez les régions d'un écran. Là où deux régions voisines pourraient fusionner sans créer de mauvaise lecture, fusionnez, et laissez l'espacement là où le sens est déjà évident.

### 2.3 Principe par principe : mécanisme, règle, vérification

- **Proximité.** Ce qui est proche se lit comme une seule chose ; c'est l'outil de groupement le moins cher et le moins intrusif. Gardez l'écart entre groupes au moins deux fois l'écart interne, et étiquette, valeur, aide et erreur dans un même écart. Vérification : en niveaux de gris, effacez mentalement toutes les bordures — pouvez-vous encore dessiner les groupes voulus ? Sinon, l'espacement ne fait pas le travail.
- **Similarité.** Une grammaire visuelle partagée (forme, graisse, taille, position) dit « même rôle », pas « même importance ». Ne portez jamais le sens par la seule teinte : environ 8 % des hommes ont une déficience rouge–vert. Vérification : le même composant dans deux rôles, ou deux rôles vêtus du même composant, est un défaut même quand l'ensemble paraît calme.
- **Région commune.** Utilisez-la quand espacement et alignement ne peuvent vraiment pas porter la frontière, ou quand la région est elle-même opérable (une ligne sélectionnable, un panneau déplaçable). Une frontière est une affirmation ; des frontières imbriquées multiplient les affirmations, donc deux niveaux au maximum.
- **Connexion uniforme.** Un filet, un fond commun ou une ligne relient plus fortement qu'un espace ne sépare. Servez-vous-en pour lier un contrôle à sa propre étiquette ou à son propre état, jamais pour lier une valeur à la mauvaise ligne.
- **Figure–fond.** Une figure par vue, et ce doit être l'objet de la tâche. Montez le contraste sur cet objet et baissez tout ce qui le concurrence avant d'agrandir quoi que ce soit. Le texte courant demande au moins 4,5:1 sur son fond (WCAG 2.2 AA) ; un contrôle désactivé qui n'y arrive pas est un défaut d'utilisabilité déguisé en état.
- **Continuité et alignement.** Un axe partagé se lit comme une séquence : l'ordre visuel doit être l'ordre du DOM et celui de la tabulation, y compris après reflow. L'erreur d'un champ appartient à l'axe de ce champ, pas à une bannière globale.
- **Destin commun.** Le mouvement est un indice fort et bon marché pour « ceci change ensemble ». Ne l'utilisez que si c'est vrai, et doublez-le d'un indice non gestuel. Pour une interface à capteur ou optique en direct, vérifiez séparément si l'animation affecte l'appareil, pas seulement la personne.
- **Clôture.** Une forme incomplète peut se percevoir entière : utile pour des icônes reconnaissables et des aperçus, dangereuse pour les étiquettes, les états et les consignes, que l'œil complétera volontiers de travers.
- **Prägnanz.** L'œil préfère la lecture la plus simple : une rupture volontaire de la grille ou de la symétrie se lit donc comme signifiante. C'est un outil — une fois, là où le sens est réel.

### 2.4 La hiérarchie a une géométrie mesurable

Ma (2025, Applied Sciences, N=57) a fait varier taille et distance de formes superposées, tangentes et séparées. La superposition produit la hiérarchie perçue la plus forte ; à taille égale, tangence et séparation ne diffèrent pas significativement ; pour des éléments séparés, c'est la différence de taille qui rétablit la hiérarchie. Donc pour dire « B appartient à A », superposez ou imbriquez ; pour dire « B est un autre niveau, pas un enfant », séparez et changez la taille. Deux éléments côte à côte à la même taille se lisent comme pairs, quoi qu'affirme le texte.

Les principes s'additionnent aussi. Zheng et al. (2025, IEEE ICCE-Asia, N=60, oculométrie) ont appliqué similarité, proximité et clôture ensemble et mesuré 28 % de temps de recherche en moins et 35 % de précision en plus par rapport aux interfaces plus faibles. Burch et al. (2025, VINCI, N=17) ont trouvé que les interfaces respectant proximité, similarité, région commune et figure–fond produisent des trajectoires de souris et des temps de tâche plus courts ; avec 17 participants, lisez cela comme une direction, pas comme une taille d'effet. Bien appliquer un principe est un début ; un écran qui en viole un tout en respectant les autres se lit encore comme du bruit.

### 2.5 Quand les indices se contredisent

Par défaut, l'indice le plus fort gagne, mais c'est la tâche qui tranche. La similarité ne doit jamais l'emporter sur une frontière de groupe plus claire, l'élégance jamais sur l'opérabilité, l'ordre décoratif jamais sur l'ordre de lecture. Ne forcez pas une action principale unique dans un parcours qui a réellement deux choix équivalents : c'est une hiérarchie fausse, et elle ralentit les deux.

## 3. Les lois qui fixent temps, attention et mémoire

Le groupement décide de ce qui va ensemble. Ces lois décident du temps que prend l'étape suivante et de ce qu'on en retient.

| Loi | Ce qu'elle prédit | Règle de design | À vérifier sur l'écran |
| --- | --- | --- | --- |
| Recherche de trait et de conjonction (Treisman et Gelade, 1980) | une cible unique sur un trait se trouve en parallèle ; une cible définie par une combinaison se cherche en série, élément par élément | rendez unique sur une dimension ce que l'utilisateur doit trouver — une forme pleine parmi des contours, pas un cercle coloré parmi des carrés colorés | floutez les étiquettes : la cible reste-t-elle trouvable d'un coup d'œil ? |
| Hick–Hyman (Hick 1952 ; Hyman 1953) | le temps de décision croît avec le log₂ d'options équiprobables et discriminables ; chaque doublement ajoute un incrément à peu près constant | 5±2 vrais choix sur le premier écran ; le reste passe dans une seconde décision au lieu de tout rétrécir | comptez les contrôles du premier viewport qui répondent à « et maintenant ? » |
| Fitts (1954) | le temps de mouvement croît avec le rapport distance/taille, log₂(2D/W) | cibles principales ≥ 44×44 px CSS (24×24 est le minimum WCAG 2.2, 44–48 la convention des plateformes) ; ce qui s'utilise ensemble est proche ; le destructif hors du chemin principal | sur un écran de 390 px, atteignez l'action principale au pouce ; mesurez l'écart du couple que l'on compare |
| Miller et Cowan | l'empan est d'environ 7±2, mais le foyer attentionnel limité retient environ 4 blocs (3–5) | regroupez en 3–5 groupes signifiants par vue ; ne regroupez que par un sens que l'utilisateur possède déjà | comptez les groupes, pas les éléments ; chaque groupe se nomme-t-il en deux mots ? |
| Von Restorff (1933) | dans un ensemble homogène, l'élément unique se retient le mieux | au plus 1–2 accentuations par vue ; si trois choses crient, rien n'est isolé | plissez les yeux une seconde : quelle chose unique voyez-vous ? S'il y en a deux, choisissez |
| Position sérielle | le premier et le dernier élément d'une séquence se retiennent le mieux ; le milieu se perd | placez l'action sûre par défaut et l'échappement aux extrémités d'une liste ou d'une navigation | prenez un élément du milieu : trouvable en moins de deux secondes ? |
| Pic–fin (Cockburn, Quinn et Gutwin, CHI 2015) | l'expérience mémorisée suit le pic et la fin ensemble ; changer un seul des deux n'a pas changé la préférence dans leur étude, et toutes les séries demandaient le même effort total | soignez l'écran d'achèvement et celui de reprise après erreur autant que le premier | capturez le dernier écran du parcours et son pire état ; livreriez-vous l'un ou l'autre seul ? |
| Zeigarnik (1927) | les tâches interrompues et inachevées restent en tête | montrez ce qui reste, pas seulement ce qui est fait ; une progression honnête | le parcours dit-il « 3 sur 5 » ou dessine-t-il seulement une barre ? |
| Seuil de Doherty (Doherty et Kelis, 1982) | une réponse sous environ 400 ms maintient attention et flux ; 0,1 s se lit comme instantané, 1 s garde le fil, 10 s le perd (Nielsen, 1993) | accusez chaque appui immédiatement par un état enfoncé ; au-delà d'1 s, montrez la progression et un moyen d'annuler | appuyez sur le contrôle le plus lent et chronométrez le temps qu'il met à paraître enfoncé |
| Esthétique–utilisabilité (Kurosu et Kashimura, 1995 ; Tractinsky, 1997) | les interfaces attrayantes sont jugées plus utilisables qu'elles ne le sont | traitez la beauté comme un masque sur les défauts : vérifiez la réussite de la tâche à part, ne l'inférez jamais du fini | demandez à un premier regard de terminer la tâche, pas de noter l'allure |
| Charge cognitive (Sweller ; effet d'attention divisée) | la charge parasite vient de séparer ce qui doit s'intégrer, ou de dupliquer en redondance | étiquette, unité et erreur sur le contrôle qu'elles décrivent ; supprimez les légendes redites ; mesurez la charge avec des instruments validés (Darejeh, Marcus, Mohammadi et Sweller, 2026, Human Factors) plutôt qu'en la supposant | y a-t-il à l'écran une seconde copie d'autre chose qui s'y trouve ? |

**Ce qui est mesuré et ce qui est inféré.** Quatre types de preuves de force inégale se mélangent ici. Mesuré sur de vraies interfaces : le coût du groupement de Brumby et Zhuang, les trajectoires de Burch, le gain combiné de Zheng, le pic–fin de Cockburn, la hiérarchie par superposition de Ma. Mesuré en laboratoire de psychologie sur du matériel qui n'est pas une interface : Hick, Fitts, Miller et Cowan, von Restorff, Treisman, position sérielle, Zeigarnik. Convention pratique et non découverte : cibles de 44 px, seuil de 400 ms, contraste de 4,5:1. Inférence de design tirée d'un résultat de laboratoire : afficher un décompte de progression parce que l'inachevé reste en tête. Dites sur quoi vous vous appuyez quand vous justifiez une décision, et ne promouvez pas une inférence en mesure.

## 4. Explorer la structure avant de coder

Pour un changement matériel, comparez une base et au moins deux directions sensées avec le **même** contenu et les mêmes états réels. Variez la structure — pas seulement la couleur d'accent, le rayon, la police ou l'espacement. Si la tâche est étroite, comparez un changement ciblé à la base. Pour chaque candidat, dites ce qui devient plus facile à voir, ce qui pourrait devenir plus difficile à découvrir, et comment faire la différence. Choisissez une direction ou gardez la base ; ne combinez pas toutes les idées par défaut.

Donnez à chaque direction une **thèse de design** différente : hiérarchie éditoriale, espace de travail d'instrument, surface tactile, ou une autre métaphore ancrée dans ce produit. La thèse doit changer au moins trois des paramètres suivants : échelle typographique, axe de composition, densité, usage de l'image et interaction principale. La section 5 liste les trois thèses et les choix concrets que chacune implique.

### Vérification obligatoire de divergence structurelle

Avant de rendre l'une ou l'autre direction, remplissez ce tableau. Si une ligne est identique des deux côtés, cet axe n'est pas encore conçu : changez-le ou abandonnez la direction. Chaque axe est aussi une loi de la section 3 déguisée, donc le changer change le temps de décision, la portée ou la forme mémorisée.

| Axe | Direction A | Direction B | Loi déplacée |
| --- | --- | --- | --- |
| Colonnes du premier viewport | | | Hick, regroupement en blocs |
| Où vit l'action principale (dans le contenu, accolée sur le côté, barre fixe, en ligne dans une phrase) | | | Fitts |
| Densité au-dessus de la ligne de flottaison (éléments ou lignes visibles) | | | Cowan, recherche de trait |
| Métaphore d'interaction principale (appuyer, basculer, glisser, faire défiler, aucune) | | | flux, pic–fin |
| Modèle de conteneur (cartes, une surface partagée, texte ouvert avec filets) | | | région commune |

Puis faites le test des blocs en niveaux de gris à 390 px et en largeur bureau : retirez la couleur, puis le rayon. L'ordre de lecture, les frontières de groupe et l'emplacement de l'action suivante doivent encore différer dans le couple. Un couple qui ne fait que recolorer, retyper ou re-arrondir un même squelette échoue et n'est pas une seconde direction. Consignez le succès, l'échec et l'unique idée gardée de la direction rejetée.

### Rythme de bandes

Un couple peut passer ce tableau et sortir avec un défaut partagé : chaque section commence au même bord gauche, à la même densité, sur une colonne, donc la page se lit comme une liste de blocs et non comme une suite d'idées. Fixez le rythme avant de rendre en dessinant la page en bandes — une ligne par section avec la position de son titre, son nombre de colonnes et sa densité — et en donnant à chaque bande la composition que son travail demande :

| Ce que fait la section | Composition | Pourquoi celle-ci |
| --- | --- | --- |
| dit une chose et s'arrête (un lancement, un résultat unique, la frame de fin) | centrée, mesure étroite | la symétrie se lit comme une arrivée ; l'œil reçoit un objet |
| est là où l'utilisateur travaille (un tableau, une carte, un tableau de bord en direct, un outil de comparaison) | établi pleine largeur, bords utilisés | l'espace de travail gagne la largeur, et des marges l'étoufferaient |
| énumère des pairs (fonctions, spécifications, un catalogue, une gamme) | grille de trois ou quatre colonnes | similarité et nombre, lus en parallèle |
| oppose deux choses, ou en place une au-dessus de sa preuve (avant/après, texte à côté de la preuve, détail à côté de son contexte) | division asymétrique, 1:2 ou 2:1 | un poids inégal rendu visible ; la paire se fixe d'un regard |
| donne de l'air entre des bandes fortes (une note, une consigne, un avertissement) | une colonne, marges larges, densité basse | le repos est aussi une composition |

Lisez ensuite le croquis pour la monotonie : si trois bandes consécutives partagent position du titre, nombre de colonnes et densité, au moins une fait un travail que sa composition nie. L'alternance pour elle-même est l'autre échec : centre, gauche, centre, gauche sans raison est un motif, pas un rythme ; chaque bascule doit répondre à ce que fait la section. Une direction peut tenir une colonne exprès, une lecture éditoriale le fait, mais la variation passe alors dans la mesure, la densité et le filet entre les bandes, et elle doit rester visible. Revoyez la carte des bandes à 900 et 430 px, là où une division s'effondre et où une grille perd une colonne : le rythme doit survivre au reflow, pas seulement au bureau.

L'air fait partie de la proportion, ce n'est pas le reste. Une bande qui remplit sa hauteur d'un bord à l'autre se lit serrée, si bien groupée soit-elle, et une page qui remplit toutes ses bandes du même écartement se lit uniformément capitonnée. Fixez le partage avant les pixels : une bande qui dit une seule chose tient autour de 8:2 ou 7:3 de contenu pour l'air, une surface de travail gagne 9:1, et une bande qui n'est qu'une note de respiration est presque tout air. Le partage qui échoue est l'égal : 6:4 dans toutes les bandes, c'est la densité d'une page que personne n'a décidée. Lisez la part sur le rendu, bande par bande, et vérifiez que l'air est là où la composition le demande : sous un titre, pas au-dessus.

### Gravité de lecture : Z, F et les coins en friche

L'œil entre là où commence la lecture et sort là où elle s'arrête — en haut à gauche on entre, en bas à droite on sort — et la diagonale entre les deux porte la première passe. Le diagramme de Gutenberg nomme ces deux coins zone optique primaire et zone terminale, et les deux que la diagonale saute, en haut à droite et en bas à gauche, coins en friche. Il vient de la mise en page de presse et c'est une convention typographique, pas une mesure : l'oculométrie sur de vraies pages montre des sauts, des retours et des gens qui vont droit à ce qu'ils viennent chercher. Lisez-le comme le chemin que fixe la structure d'un écran quand rien d'autre n'attire, et comme la raison pour laquelle ce qui est posé hors de ce chemin doit gagner sa place. Ce qu'il prédit vraiment se vérifie sur le rendu.

Deux motifs, selon la quantité à lire :

- **Z** pour un écran à un message et une action : la marque ou la première affirmation en haut à gauche, la deuxième chose à savoir en haut à droite, la diagonale traversant le milieu, et l'action sur laquelle finit la lecture en bas à droite. Chaque coin tient un élément ; le milieu de la diagonale est le seul endroit où ne pas poser un bloc concurrent. Une inscription, un lancement, un résultat unique, un état vide et une confirmation sont des écrans Z.
- **F** pour un écran surtout fait de texte, de liste ou de fil : deux passes horizontales en haut — le titre, puis la première ligne de substance — et ensuite un balayage vertical le long du bord gauche qui ne suit que les débuts de ligne. La colonne de gauche porte donc les titres, les libellés et ce qui distingue une ligne de la suivante, et une ligne doit être lisible dès ses 40 premiers caractères. Un tableau dont les libellés de ligne sont à droite, une liste de cartes aux titres centrés ou une colonne de prix qui arrache le regard au nom auquel il appartient dépensent le trajet de balayage le plus fort pour rien.

Les deux concernent le premier écran ; une fois qu'on fait défiler, le rythme des bandes ci-dessus est la structure la plus forte. Mirez l'un ou l'autre pour les écritures de droite à gauche, et revérifiez là où un point de rupture replie deux colonnes en une : un écran Z en 1280 devient une colonne en 390, où l'ordre est la seule distinction qui reste, donc l'élément qui était en bas à droite reste le dernier dans le DOM et dans l'ordre de tabulation.

Contrôle : plissez les yeux sur le premier écran et suivez la diagonale — traverse-t-elle l'élément qu'il faut trouver d'abord, et finit-elle sur l'action ? Puis masquez le corps de texte d'un écran F et ne lisez que son bord gauche : les titres seuls disent-ils ce qu'est la page ? Un élément dans un coin en friche n'est pas une faute quand il est fait pour ne pas concourir — un sélecteur de langue, une mention légale, un badge d'état, une seconde sortie ; c'en est une quand il porte le seul appel à l'action, ou le prix.

## 5. Métier visuel et direction tactile

Le groupement décide où vont les choses ; le métier décide si le résultat mérite le regard. Choisissez une thèse par direction et portez-la sur les cinq paramètres — en mélanger deux produit le juste milieu prudent qui se lit comme générique.

**Éditorial.** Une colonne mesurée, des notes marginales, un grand saut typographique, des filets plutôt que des boîtes, une densité basse, la couleur comme encre. L'interaction est la lecture : ancres, notes, preuves dépliables. Pour l'écrit, la documentation, les archives, tout ce dont le texte est le produit.

**Instrument.** Une grille stricte, de petites étiquettes mono, des contrôles du même matériau en relief, des données denses, un alignement dur, aucun arrondi décoratif. L'interaction est l'opération : interrupteurs, contrôles segmentés, touches, un cadran qui change d'état. Pour les outils, les tableaux de bord, les vues comparatives, tout ce dans quoi l'utilisateur travaille.

**Tactile-liquide.** Un fond neutre chaud, une couleur de matériau saturée, des surfaces doucement extrudées, un arrondi concentrique, un mouvement à ressort, des contrôles qui s'enfoncent visiblement. L'interaction est le toucher : appuyer, glisser, verser. Pour les applis grand public, l'accueil, tout ce qui doit se tenir en main.

Quelle que soit la thèse, tenez ces planchers. Chacun est un mécanisme perceptif, pas une préférence de style :

- **Hiérarchie de surfaces sans bruit de bordures.** Séparez les couches par le ton et l'ombre, pas par des contours de 1 px : une bordure est une affirmation de région commune, le ton est une profondeur sans appartenance. Deux élévations suffisent : surélevée (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) et creusée (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Teintez les ombres vers le chaud ; une ombre noire sur un fond chaud se lit comme de la saleté. Deux filets par écran au maximum, et seulement là où un tableau ou une césure le demande.
- **Géométrie concentrique.** Grandes surfaces 20–28 px, contrôles compacts 12–16 px, pilules sélectionnables 999 px. Le rayon de l'enfant égale celui du parent moins l'espace entre eux, pour que les courbes se lisent comme un bord continu (bonne continuation) et non comme deux arcs concurrents. Un cran d'arrondi par niveau d'imbrication ; 8 px partout est la marque d'un système non défini.
- **Contraste typographique.** Le display fait au moins 2,5× le corps, le tracking va de −0,02 à −0,05 em au-dessus de 32 px, l'interlignage du corps de 1,5 à 1,65, la mesure de 42 à 66 caractères, la mono réservée aux étiquettes, chiffres et identifiants. Deux tailles qui diffèrent de moins de 20 % ne se lisent ni comme un nouveau niveau ni comme la même ligne : c'est généralement une erreur.
- **La couleur comme matériau.** Un fond qui n'est ni `#fff` ni gris neutre, une encre qui n'est pas `#000`, un accent tiré d'un matériau (argile, glaçure, minéral, encre) et non de l'orange par défaut des interfaces. Une paire sémantique pour l'attention et la réussite, pas de troisième accent. Un seul accent, c'est aussi l'effet d'isolement au niveau de la couleur : accentuez tout et rien ne ressort.
- **Appuyable veut dire appuyable.** Ce qu'un doigt peut toucher paraît surélevé et s'enfonce à l'appui : `scale(.97)` avec 1 px vers le bas et une ombre resserrée, 120–160 ms — assez rapide pour accuser l'appui dans le seuil de 400 ms. Le survol se lève de 1–2 px en 180 ms. Le mouvement utilise un ressort ou `cubic-bezier(.22,1,.36,1)` entre 180 et 260 ms ; respectez `prefers-reduced-motion` et n'animez jamais ce qui déplace le focus.
- **Rythme d'espacement.** Une échelle de cinq à sept pas (4, 8, 12, 20, 32, 52). La proximité ne se lit que si l'écart entre groupes dépasse l'écart interne : tenez ce rapport à 2:1 ou plus ; l'échelle est l'instrument qui rend le rapport visible.

### La retenue n'est pas la fadeur

Enlever le slop ne fait pas l'écran ; cela empêche seulement qu'il soit un gabarit. Une page qui retire l'ornement sans mettre de tension à sa place se lit comme un premier jet — fond presque noir, trois filets, une colonne alignée à gauche, aucun objet — et elle échoue pour la même raison qu'une grille de trois cartes : personne n'a rien décidé. La retenue, c'est l'absence de bruit, pas l'absence de contraste. Gardez le bruit dehors et mettez la tension là où l'œil atterrit d'abord.

Trois tensions, toutes mesurées sur le premier écran, aucune n'étant une option de style :

| Tension | Ce qu'il faut construire | Comment la lire sur le rendu |
| --- | --- | --- |
| Échelle typographique extrême | là où le premier écran porte un seul message, un affichage à 4× le corps ou plus, le saut composant au lieu d'un titre posé au-dessus d'un paragraphe | plus grande taille ÷ taille du corps (`audit.mjs --render` le rapporte en displayRatio) ; sous 2,5×, une seule taille porte deux graisses |
| Asymétrie et densité | une bande proche de 8:2 contenu-air, une surface de travail proche de 9:1, un partage de 1:2 ou 2:1 qui reste inégal à 390 px, une région dense à côté d'une silencieuse | les deux largeurs de colonne en rapport, les éléments par bande, si le rapport survit au point de rupture |
| Un milieu vivant | une surface qui répond : lumière venue d'une direction réelle, grain qui glisse au défilement, ombre qui s'allonge quand l'objet se soulève, ressort qui dépasse de deux ou trois pixels | nommez la propriété qui change et son moteur — pointeur, défilement, temps ou données |

Un formulaire, un reçu ou un document gagne aussi la troisième — grain de papier, encre qui s'accumule sur un bord pressé, un champ qui se pose au lieu de claquer. « Rien ne bouge parce que le sujet est sérieux » n'est permis que comme phrase écrite dans `DESIGN.md` nommant ce que l'immobilité fait pour ce sujet, et alors les deux autres tensions portent seules le premier écran. Aucune des trois n'achète d'exception au contraste, au focus ou à la taille de cible : la tension est composition, et un garde-fou ne plie pas pour la composition.

### Proportion de couleur : 60–30–10, et l'accent sous le dixième

La couleur se lit comme surface avant de se lire comme teinte, donc la place que chacune occupe compte plus que l'accord entre elles. La règle, venue de l'imprimé et de la décoration, est 60–30–10 : environ 60 % un neutre dominant ou un fond, 30 % une teinte de soutien, 10 % l'accent. Un 70–25–5 plus discret est la même règle pour un écran qui doit se sentir retenu plutôt que vif. Les deux sont des conventions. Ce qui n'en est pas une, c'est le mécanisme derrière — la force de l'accent est sa rareté, l'effet d'isolement de la section 3 — et une page le perd sans que rien ne paraisse cassé.

En UI, les bandes se lisent contre la surface peinte, pas contre le nombre d'éléments.

| Bande | Part | Ce qui s'y trouve | Ce qui casse quand elle dérive |
| --- | --- | --- | --- |
| Fond | 60–70 % | le fond de page, les plus grandes surfaces, le texte courant | sous environ 55 %, il ne reste aucun repos et tous les blocs concourent |
| Soutien | 25–30 % | cartes, rails, en-têtes, texte secondaire, remplissages teintés | quatre ou cinq teintes de soutien, c'est une palette que personne n'a choisie |
| Accent | 2–10 % de la couleur de la page, moins de 1 % en surface | la seule chose à faire, plus les quelques endroits où la teinte se répète à bon droit : l'état actif, une série de graphique, une illustration, le filet qui marque une section | au-delà d'environ 12 %, l'accent est un second fond et ne désigne plus rien |

La part de surface et la part de couleur sont deux nombres différents, et c'est dans cet écart que la règle est mal appliquée. Un bouton primaire de 120×40 dans une fenêtre de 1440×900 fait 0,4 % de l'écran ; l'accent d'une UI est surtout de la typographie, un filet, une icône et un contrôle, et ensemble ils font quelques pour cent de ce que l'œil lit comme couleur. La moitié utile est donc le plafond — un accent qui couvre un dixième de la page n'est pas un accent — et le plancher ne s'applique que là où la couleur est la composition : un écran de données, un graphique, une surface de marque, une illustration. Une page dont le seul accent est un bouton primaire suit la règle, elle ne la brise pas. `scripts/measure.js` rapporte la part de surface du document entier ; ne l'estimez pas depuis la feuille de style, où un bouton est à 100 % accent.

Choisissez le schéma par le travail, pas par le goût.

| Schéma | Ce qu'il fait | Pour quoi | Ce qu'il faut surveiller |
| --- | --- | --- | --- |
| Complémentaire | teintes opposées, séparation maximale à luminosité égale | un accent fort sur un fond calme, une alerte à ne pas manquer | seulement à l'échelle de l'accent : deux complémentaires larges vibrent et fatiguent, et le petit texte échoue au contraste d'abord dans l'une ou l'autre |
| Monochrome | une teinte variée en luminosité et en chroma | écrans denses en données, graphiques, longue lecture, un système qui doit s'étendre à beaucoup de composants | la hiérarchie ne tient plus qu'à la luminosité : vérifiez en niveaux de gris et gardez 4,5:1 pour le corps |
| Analogue | teintes voisines | surfaces de produit calmes, chaudes, cohérentes | figure et fond dérivent ensemble ; séparez-les par la luminosité, pas par la teinte |
| Triade | trois teintes équidistantes | écrans ludiques, enfantins, éditorialement bruyants | l'une des trois est l'accent et les deux autres vivent dans les 30 % ; trois à la force de l'accent, c'est un carnaval |

La teinte ne porte jamais le sens seule (section 2.3), et aucune proportion de cette section ne passe avant le contraste : un accent de 5 % qui porte du texte a toujours besoin de 4,5:1 contre ce qu'il a derrière. En thème sombre les bandes tiennent, mais l'accent demande plus de chroma et un peu plus de surface pour se lire au même poids, et un fond teinté de quelques degrés vers la teinte de l'accent est ce qui garde un couple sombre cohérent.

### Un mécanisme dont on se souvient

Une liste d'informations avec un `<input>` ordinaire sous chaque ligne est un schéma vêtu d'une feuille de style : rien n'y apprend au lecteur ce que le texte ne disait pas déjà. Avant la mise en page, nommez la seule chose que cette page fait et qu'aucun gabarit ne pourrait, bâtie avec la matière du sujet :

| La page parle de | Un mécanisme tiré de sa matière |
| --- | --- |
| son | l'entrée s'entend avant d'être validée : la valeur revient en son et le champ montre sa propre forme d'onde |
| profondeur, géologie, archive | le défilement est la fouille : chaque bande avance à son rythme et la couture de la couche du dessus reste visible sur le bord haut |
| lumière, optique, écrans | le pointeur est la source : les surfaces s'éclairent depuis l'endroit où il repose, et un contrôle pressé garde son ombre dans cette direction |
| poids, fret, argent | le total est l'objet : le tirer le répartit en lignes, et les lignes se déforment sous ce qu'elles portent |
| texte, dossiers, droit | la marge est le mécanisme : une clause ouverte sur place rétrécit la mesure au lieu de couvrir la page |

Trois contraintes le tiennent. Il est **opérable ou informatif** — le trait unique d'une recherche de trait, pas un ornement peint par-dessus ; il **tient sans pointeur**, clavier et tactile atteignant le même état, et le mouvement réduit montrant cet état au lieu de le supprimer ; et il **tourne sur le contenu réel**, pas sur un tableau de démo qui s'effondre au premier état vide. Un par page : un second mécanisme concurrence le premier et le lecteur n'en garde aucun. Il s'écrit dans `DESIGN.md` avant le code, avec une phrase sur ce qu'il change pour l'utilisateur — « la personne qui répartit voit le total bouger pendant qu'elle répartit, donc une ligne mal saisie se voit avant l'envoi ». Si le brief n'a vraiment rien dont faire un mécanisme, cette phrase doit le dire ; une page sur des cartes, de l'argent, du temps, du son, de la lumière, du texte ou des corps en a presque toujours un.

### Le mouvement est un état, pas une décoration

Un état qui apparaît sans transition se lit comme un rechargement de page, et une entrée sur chaque bande se lit comme un gabarit de stock. Les transitions vont là où quelque chose que l'utilisateur a fait ou que l'appli a découvert devient visible, et leur temps suit l'événement :

- **Un remplacement** (onglet, filtre, étape, segment, accordéon) fait entrer le nouveau panneau depuis le côté où il vit, 180–260 ms, pendant que l'ancien sort du même mouvement. Laissez le défilement et le focus où ils étaient. Un fondu là où il fallait un glissement cache de quelle direction le contenu vient.
- **Une mesure** (progression, téléversement, un total qui court) interpole la valeur qu'elle a vraiment. Une barre qui saute à 60 % et s'arrête est une décoration de la progression, et un indicateur qui dépasse 1 s a besoin d'un mot d'état.
- **Une conséquence en plusieurs parties** (une porte qui s'ouvre, un verrou qui lâche, un tiroir qui se déplie) les ordonne selon la causalité, chaque partie dans la bande de 180–260 ms ci-dessus, 300–500 ms au total. C'est le pic de l'écran, donc le seul endroit où les cent millisecondes de plus valent la peine.
- **Un refus** (mauvais code, envoi bloqué) répond une fois, sous 400 ms, avec une marque qui reste. Un champ qui tremble encore est une animation, pas un état d'erreur.
- **Une entrée** est unique par page au plus, sur l'objet dont la page parle, et jamais une qui garde du contenu invisible jusqu'au défilement. Un fondu sur chaque section est le même geste répété, et il retarde exactement ce qui devait être lu en premier.

Animez `transform` et `opacity` ; gardez `height`, `width`, `top` et `margin` hors des chemins d'interaction. Sous `prefers-reduced-motion: reduce`, chaque transition devient un changement d'état instantané qui montre quand même l'état final : jamais un état absent, et jamais la même décoration en boucle plus rapide. Puis vérifiez : nommez chaque transition que l'utilisateur n'a pas déclenchée et donnez-lui une phrase ou retirez-la, et appuyez sur l'action principale et les deux changements d'état à côté pour voir si quelque chose bouge.

## 6. Porte de finition : convergence et tics par défaut

Tout ce qu'un modèle ajoute parce qu'il est un modèle se vérifie ici, une seule fois, sur l'écran rendu.

### Règle d'anti-convergence

Avant de livrer, listez les défauts que ce brief produirait sans aucune décision — sur une page d'accueil, souvent : héros scindé avec panneau de démo à droite, trois cartes de fonctionnalités, bouton pilule en dégradé, fond crème et accent serif italique, rangée de chiffres sans source. Marquez ce qui survit inchangé. Si deux ou plus survivent, l'écran est un gabarit avec d'autres mots, et la direction demande une vraie décision structurelle de la section 4. Un défaut qui survit n'est permis qu'avec une phrase sur le travail qu'il fait ici et qu'une alternative plus sobre ne pourrait pas faire ; un ornement délibéré qui porte le ton du produit est une raison valable, comme un contrôle qui est vraiment une pilule.

### La palette vient du produit, pas des exemples

Les dix directions de [references/example.md](references/example.md) et le site de ce dépôt sont dix réponses, pas la palette de la skill. Le papier crème, l'encre noire et l'accent argile appartiennent à ce seul produit. Ne les réutilisez pas — ni la palette d'un seul exemple — sauf si le matériau, la lumière ou la marque de ce produit en donnent la même raison. Fixez à nouveau fond, encre, accent et contraste pour chaque écran : un terminal de trading de nuit, un formulaire de clinique à midi et un nuancier d'imprimeur ne partagent pas la même surface. Si le résultat peut être confondu avec l'un des exemples, changez le fond, la densité ou l'axe de composition.

### Les quatre tics par défaut

Ces quatre apparaissent bien plus souvent dans les écrans faits par des modèles que dans ceux faits par des humains. N'en livrez aucun sans une phrase qui nomme le travail qu'il fait ici et qu'une alternative plus sobre ne saurait faire.

- **Étiquette au-dessus du titre (eyebrow).** Une petite ligne en capitales, avec un tracking large, au-dessus d'un titre, qui répète ce que le titre dit déjà. Dans le jeu d'entraînement slop du benchmark Frontier Design de Contra Labs, 93 % des pages d'IA en ont une sur au moins la moitié de leurs sections, contre 11 % des pages humaines. Si l'étiquette porte une vraie information — une date, une catégorie filtrable, un état en direct —, intégrez-la au titre ou mettez-la à la taille de lecture.
- **Mot en italique dans le titre.** Un mot ou une expression du titre principal en serif italique pour l'accent. Aucun des designs dorés humains de ce benchmark ne le fait. L'accent vient du mot, de la graisse, de la taille ou d'un retour à la ligne.
- **Numéros de section décoratifs.** Préfixes `01, 02, 03` qui habillent des sections indépendantes en étapes ou en pages. Aucune page humaine du benchmark ne les numérote. Gardez un nombre seulement s'il identifie un objet, un ordre ou un état réels.
- **Flèches sur les boutons et les liens.** `→` ou `↗` ajoutés à une action. La flèche trahit la famille du modèle : l'une met `→` sur 96 % de ses pages contre 46 % ailleurs, une autre `↗` sur 94 % contre 12 %. Gardez `↗` seulement pour les liens qui ouvrent vraiment un nouvel onglet, avec un indice accessible, et `→` seulement là où la direction est l'action.

Source : [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (novembre 2026).

### Audit de sortie générique

Une composition soignée peut rester interchangeable. Dans un brief guidé par le goût, examinez quatre dimensions séparément : **composition** (si chaque section devient une carte, demandez quelle frontière est une vraie appartenance), **spécificité** (réécrivez tout texte qui pourrait servir à un autre produit ; un motif venu de ce domaine vaut mieux que plusieurs fioritures), **métier** (rythme typographique, alignement, espacement et contraste entre états ; repassez les quatre tics sur le même écran) et **finition** (états vide, occupé, erreur, reprise). Consignez une modification concrète et une conservation délibérée, y compris l'ornement qui bat l'alternative simple.

Gardez exactement un dispositif visuel distinctif par écran, tiré d'un objet, d'un matériau ou d'une donnée du produit : le mécanisme de la section 5 quand la page en gagne un, et un signe de surface — un filet, une texture, une bande de couleur — seulement quand elle n'en gagne pas. Dans les deux cas il doit être opérable ou informatif : le trait unique d'une recherche de trait, pas une décoration posée dessus. Puis jugez métier et utilisabilité séparément : rythme typographique, alignement, retenue et cohérence entre états pour le métier ; hiérarchie, clarté de l'action, accessibilité et déroulé de la tâche pour l'utilisabilité. Un candidat visuellement excitant qui casse une tâche critique ne gagne pas : gardez sa seule idée forte pour une révision plutôt que de livrer tout le brouillon.

## 7. Vérifier la direction retenue

Pour un travail visuel substantiel, suivez la [boucle de revue visuelle](references/visual-review.md) obligatoire : regardez vraiment les écrans de référence, rendez deux directions structurelles à contenu égal, rejetez les changements purement cosmétiques, corrigez et re-rendez. Si vous ne pouvez pas inspecter d'images ni de navigateur, marquez la revue visuelle comme non vérifiée ; le texte source, les contrôles DOM et la création de captures ne suffisent pas. Avant de déclarer terminé un design substantiel ou un nettoyage de slop, appliquez la porte de finition de ce document. Un passage fonctionnel, un détecteur propre ou une capture enregistrée ne franchissent pas seuls la porte visuelle.

Mesurez, n'affirmez pas. Passez ces contrôles bon marché sur l'écran rendu et notez le résultat : **premier regard** (sur quel objet unique l'œil atterrit-il ?), **plissement** (quels groupes survivent ?), **gris** (les frontières voulues restent-elles sans couleur ?), **comptage** (régions, accentuations, accents concurrents, choix du premier viewport), **temps** (combien de millisecondes avant que le contrôle le plus lent paraisse enfoncé ?).

- Essayez la tâche centrale, le chemin de retour ou d'annulation, et les états vide, chargement, erreur et terminé pertinents. Inspectez la page rendue, pas seulement sa source. Vérifiez une largeur étroite et un texte agrandi : contrôles fixes qui masquent du contenu, pièges de retour à la ligne ou de défilement, focus perdu. Exercez le clavier, un focus visible net, des indices non colorés et la réduction de mouvement si besoin. Un anneau de focus de la couleur du fond sur un pied de page sombre est un anneau raté.
- Posez une question observable : « quelle action semble la suivante ? », « à quel contrôle appartient cet état ? », « puis-je terminer sans manquer l'action de reprise ? ». Comparez à contenu, état et viewport égaux. Rapportez l'observation à part du jugement du relecteur ou d'un test utilisateur proposé. Si aucun utilisateur indépendant n'a participé, n'appelez pas la comparaison une étude d'utilisabilité et n'affirmez pas un bénéfice mesuré : une étude citée est une preuve sur sa population, pas sur cet écran.
- Conservez l'identité, l'accessibilité et le comportement existants sauf si la demande vise à les changer. Pour une interface couplée au matériel, préservez la géométrie et le timing du signal fonctionnel, et rapportez séparément les vérifications visuelles et sur appareil réel. Ne publiez ni ne modifiez un site existant pour un simple audit de design.
- **Passez l'audit personnel avant de rendre compte.** 1440 et 390 px sont deux points, pas la plage : rendez aussi 900, 768 et 430 px, là où les divisions s'effondrent, où les barres fixes mordent et où une grille perd une colonne. Recadrez et agrandissez à 2× les petits contrôles (icône, libellé d'onglet, puce, anneau de focus, état appuyé), et comparez les valeurs de fond et d'encre de chaque candidat : trois écrans qui se posent sur le même crème ont pris leur palette dans les exemples, pas dans le produit. Corrigez ce que la passe trouve, re-rendez les mêmes états, et rendez compte ensuite ; le premier rendu est un brouillon.

Si utile, rendez : problème de base → deux directions et compromis → recommandation → vérifications et limites. Voir les [directions de référence et sources](references/example.md) pour dix directions et les études citées.

Pour choisir des références visuelles sourcées, la visibilité des actions et les transferts de focus, utilisez le [guide de revue](references/review-playbook.md). Pour un correctif étroit ou un système existant sans question visuelle ouverte, la recherche externe reste optionnelle.

## 8. Précision des bords : mesurer le détail

Un écran peut grouper correctement et paraître bâclé sur ses bords, où un écart de 1 à 2 px se lit comme un laisser-aller que personne ne sait nommer. Les corrections ci-dessous relèvent de l'arithmétique, pas du goût ; [references/ariakit-patterns.md](references/ariakit-patterns.md) en donne les sources, les démonstrations et ce qu'il ne faut pas en copier.

- **De l'encre régulière, pas un padding régulier.** La boîte de ligne fait `1lh`, ses capitales `1cap` : un padding égal laisse plus d'air au-dessus des lettres que sur les côtés. Posez `--px: calc(var(--py) + (1lh - 1cap) / 2)` puis `padding: var(--py) var(--px)` ; une icône reçoit `margin-inline: calc(var(--py) - var(--px))` parce qu'elle est de l'encre jusqu'à son bord. Gardez une déclaration de padding simple hors du bloc `@supports`.
- **Les extrémités rondes prennent de la place.** Chaque extrémité d'une pilule retire `r(1 − π/4) ≈ 0,21r`. Ajoutez cette valeur au padding latéral du texte et retirez-la de l'icône, sinon le libellé colle à la courbe et l'icône sort du centre ; une pilule sans texte devient alors un cercle.
- **Imbriquez les rayons sur un même centre.** `inner = outer − border − padding` (12 − 1 − 4 = 7). En dessous de `outer/2`, arrêtez de soustraire et revenez au rayon propre de l'enfant, complètement à `2 × outer`. Un rayon unique sur toutes les boîtes trahit un système non stylé ; un rayon par niveau, un système mesuré.
- **Des zones de clic à la place du vide.** Avec `gap`, l'espace entre deux contrôles appartient à la liste : le survol s'y coupe et le clic ne fait rien. Donnez à chaque élément sauf le premier une bande `::before` de la largeur exacte de l'écart, et couvrez l'extérieur des extrémités rondes. Un contrôle destructif n'apparaît jamais au seul survol : il surgit sous le pointeur déjà présent.
- **L'intention de survol.** Un sous-menu se ferme pendant que le pointeur y va. Tracez la forme du pointeur vers les quatre coins du panneau, redessinez-la à chaque déplacement, et laissez l'élément sous un pointeur immobile répondre après 50 ms (le délai se remarque à partir d'environ 55 ms ; Deber et al., CHI 2015). Un triangle échoue quand un déclencheur large ouvre un panneau en dessous.
- **Des formes que le CSS porte.** La courbe extérieure d'un onglet dossier est un dégradé radial de la taille du rayon par coin inférieur, `:has()` mettant le panneau d'équerre là où se trouve le premier onglet : ni SVG, ni élément supplémentaire, ni JavaScript.

Lancez l'audit avant de rendre compte. `node scripts/audit.mjs <page>` lit le fichier et ses feuilles locales, `--render` mesure la page mise en page et `--report` fusionne un rapport de `scripts/measure.js` produit dans n'importe quel navigateur (les deux fichiers sont deux niveaux au-dessus de ce dossier). Un résultat propre ne prouve que les contrôles effectués : il ne remplace pas la porte visuelle de la section 7, et un rendu que l'audit n'a pas vu reste non vérifié.

## 9. Orchestrateur multi-agents

Quand le travail est une page entière ou la coque d'une application, quand plusieurs sections doivent tenir un rythme et quand plus d'un constructeur ou modèle est disponible, divisez-le en quatre étapes et trois portes qui livrent des fichiers, pas des impressions. Demander à un modèle de décider le design, d'en régler les bords, de l'animer et de se juger dans le même souffle produit la moyenne contre laquelle luttent les sections précédentes : héros scindé, trois cartes, un accent, toutes les bandes au même bord gauche, un fondu partout et un titre qui irait à n'importe quel produit.

**Le plancher n'est pas un uniforme.** Gardez les deux intensités séparées, car les mélanger fait qu'un travail discipliné ressemble à tous les autres. Les garde-fous durs se comptent à la porte A et n'ont d'exception que dans une phrase écrite : les quatre tics par défaut, un score de slop sous 5 %, le contraste 4.5:1 du corps, un anneau de focus visible, pas de défilement horizontal à 360, des cibles de 24 px au moins, aucune transition sur les propriétés de mise en page, un état final en mouvement réduit, un ordre DOM égal à l'ordre visuel. Tout le reste est territoire créatif, jugé à la porte B et jamais plafonné : structure, rapport et sauts de typographie, fond et matière, texture, chorégraphie du mouvement, densité, le dispositif signature, la voix du texte. Un garde-fou garde la page utilisable ; il ne décide jamais de son apparence, et « ça passe le lint » n'est pas une raison de design. Un geste créatif n'achète jamais d'exception. Si deux pages partagent fond, famille typographique et squelette de premier écran, c'est de la convergence, pas de la cohérence.

**Score de slop.** Un chiffre pour la part générique de la page, sur l'échelle des détecteurs de slop : elle passe sous 5 %. Score = Σ poids ÷ (3 × sections) × 100. Étiquette au-dessus du titre, italique, numéro décoratif et flèche pèsent 1 ; un titre du lexique générique, 2 ; un texte de gabarit comme « Everything you need » ou « Built for modern teams », 2 ; une grille de trois cartes identique répétée, 3 ; le même remplissage et rayon sur chaque surface, 2 ; une tache de dégradé ou un héros violet comme dispositif principal, 3 ; texte de remplissage, familles d'icônes de stock, trois bandes identiques consécutives et mouvement décoratif, 1–2. Interdit sauf usage littéral du domaine : empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, « the future of X », « X, reimagined ». Une phrase qui pourrait tenir sur la page d'un concurrent est un signal à elle seule.

1. **L'éclaireur de références** lit `design/REFERENCE_LOG.md` et écrit `REFERENCE_SCOUT.md` : trois à cinq références réellement ouvertes, au moins deux nouvelles pour le journal et de deux annuaires différents (galeries d'atterrissage, notes de mouvement et d'interaction, parcours produits réels, spécifications de composants), chacune avec grille, densité, typographie, matière, interaction, mouvement, trois mots du domaine, un mécanisme à adopter et un à rejeter, puis ce qu'elles partagent. Sans mise en page, sans direction, sans code. Ne citez jamais un site non ouvert.
2. **Le directeur artistique** écrit `DESIGN_PLAN.md` et aucun code d'implémentation : trois directions avec le tableau des cinq axes de §4 et un geste risqué chacune, les trois extractions de §1, le compromis et le choix, le plan de bandes, des jetons avec planchers, chaque état, un détail signature et son mécanisme, un lexique de huit à douze mots du domaine avec cinq formules génériques interdites, le budget de répétition de mise en page — une grille uniforme au plus, aucune composition de bande répétée, au moins une surface d'interface réelle —, les coups interdits et l'audit de convergence et de slop avec son score prévu. Il déclare l'intention, pas les durées.
3. **Le responsable de spécification et le responsable du mouvement courent en parallèle** et livrent ensemble : `CONTRACT.md` avec le bloc de jetons, la coque, les primitives, les points de rupture et l'arithmétique des bords ; `MOTION.md` avec chaque événement, sa chorégraphie, sa personnalité nommée et son état final en mouvement réduit, propriétaire de tout le code de mouvement. Ni l'un ni l'autre ne change composition ou texte. Le contrat gèle quand les deux ont livré.
4. **Constructeurs**, deux à quatre, construisent d'abord une section pilote, l'auditent, puis se répartissent un groupe de sections chacun contre les trois documents. Aucun n'ajoute couleur, rayon, taille, dépendance, animation ni ligne de texte, et le texte vient seulement du lexique.
5. **Trois portes**, dans cet ordre : **A** nombres et slop (`scripts/audit.mjs` à 360 et 1280, score sous 5 % avec ses signaux), **C** usage réel (clavier, tactile, zoom à 200 %, états, mouvement réduit), **B** perception (premier regard, plisser les yeux, niveaux de gris, tension, signature, geste risqué, surface réelle, texte, but du mouvement, convergence, distinction). La page ne passe que si les trois passent, et la porte B renvoie une page simplement propre.

Chaque rôle applique ce document avec moins de liberté, donc les artefacts parlent la même langue : §4 pour les directions, §5 pour le métier, §6 pour les tics et la convergence, §7 pour le rendu, §8 pour l'arithmétique des bords. Placez les artefacts dans le projet à côté de la page, pas dans le dossier de la compétence.

Prompt de départ, pour un harnais multi-agents ou pour un seul agent en passes séparées avec contexte propre :

```text
Lance une construction de page avec l'orchestrateur Gestalt (SKILL.md section 9, references/orchestrator.md).
Cible : <page>. Brief : <ce qu'elle doit faire, pour qui, l'unique contresens>. Largeurs : 360 et 1280. Score de slop sous 5 %.
1. Éclaireur de références : lis design/REFERENCE_LOG.md et écris REFERENCE_SCOUT.md depuis trois à cinq références ouvertes, deux nouvelles ; sans mise en page, sans code.
2. Directeur artistique : DESIGN_PLAN.md avec trois directions, le tableau des cinq axes, un geste risqué par direction, les trois extractions, plan de bandes, jetons, états, un détail signature et son mécanisme, lexique et budget de répétition de mise en page ; sans code d'implémentation.
3. Responsable de spécification et responsable du mouvement en parallèle : CONTRACT.md et la coque ; MOTION.md avec chaque événement et son état final en mouvement réduit.
4. Constructeurs : section pilote auditée, puis deux à quatre constructeurs par groupe de sections ; sans jetons ni mouvement nouveaux, texte tiré du lexique.
5. Portes : A nombres et slop à 360 et 1280, C usage réel au clavier et au tactile, B perception sur les deux rendus. Les trois passent ou la page revient.
Rapporte les références, le choix et son compromis, les résultats des trois portes, le score de slop, ce qui est ouvert, ce que tu n'as pas pu vérifier.
```

Lisez [references/orchestrator.md](references/orchestrator.md) pour les règles d'anti-convergence, le tableau des signaux de slop, les modèles d'artefacts, le brief du constructeur, les critères de sortie de chaque porte et les modes d'échec. Une étape qui commence avant l'artefact précédent est le problème d'une seule passe avec plus d'étapes, et n'aide pas ; avec un seul modèle, la séparation fonctionne encore quand chaque étape part de l'artefact seul. Les soixante sites, avec leur portée gratuite et les recettes par situation, sont dans [references/reference-directory.md](references/reference-directory.md).
