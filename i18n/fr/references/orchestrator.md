# Orchestrateur multi-agents

Quatre étapes, trois portes. Le flux à un seul agent de SKILL.md demande à un modèle de décider le design, d'en régler les bords, de l'animer et de se juger dans le même souffle ; sous cette charge il retombe sur la moyenne de son entraînement : héros scindé, trois cartes, un accent, toutes les bandes au même bord gauche, un fondu partout et un titre qui irait à n'importe quel produit. Séparer perception, spécification, mouvement et jugement garde chacun affûté et la décision prise avant qu'un seul balisage existe.

Employez ce mode quand la cible est une page entière ou la coque d'une application, quand plusieurs sections doivent tenir un rythme et quand deux constructeurs ou modèles au moins sont disponibles. Pour un composant, une retouche de texte étroite ou un écran que personne ne peut rendre, la voie à un seul agent coûte moins cher, et la porte A ne peut pas passer sans rendu : ne commencez pas ici.

## Le plancher n'est pas un uniforme

Les disciplines de SKILL.md forment une liste à deux intensités, et les mélanger est précisément ce qui fait qu'un travail discipliné ressemble à tous les autres travaux disciplinés. Séparez-les avant tout le reste.

| Garde-fou dur (porte A, sans exception) | Territoire créatif (porte B, jugé, jamais plafonné) |
| --- | --- |
| Les quatre tics par défaut, sauf si DESIGN_PLAN.md porte la phrase qui en gagne un | Structure : nombre de colonnes, asymétrie, ordre des bandes, centré ou pleine largeur, nombre de bandes |
| Un score de slop sous 5 % (ci-dessous), avec le lexique et les règles de répétition de mise en page | Typographie : le rapport d'échelle, l'amplitude d'un saut, l'interlettrage, une seconde famille si le produit la porte |
| Texte courant ≥ 4.5:1, grand texte ≥ 3:1 | Fond, matière et accent : sombre ou clair, saturé ou discret, grain, émail, papier |
| Un anneau de focus visible sur chaque élément interactif | Texture : filets ou aucun, profondeur d'ombre, dégradés, illustration, photographie |
| Pas de défilement horizontal à 360, aucun élément au-delà du bord droit | Mouvement : chorégraphie, caractère du temps, ressort ou easing, comportement au défilement |
| Cibles ≥ 24 px, 44 px quand le pouce est l'entrée | Densité : d'une phrase à un établi de douze lignes |
| Aucune transition sur les propriétés de mise en page | Le dispositif signature, la voix du texte, la seule chose qu'un visiteur retient |
| `prefers-reduced-motion` montre l'état final | Une surface d'interface réelle : tableau, graphique, formulaire ou tableau de bord avec de vraies données |

Lisez le tableau comme un plancher et un champ, pas comme une laisse longue et une laisse courte :

- Un garde-fou garde la page utilisable. Il ne décide jamais de son apparence et n'est jamais une raison de choisir un parti plat ou familier. « Ça passe le lint » n'est pas une raison de design.
- Un geste créatif n'achète jamais d'exception à un garde-fou. Deux portes différentes les vérifient, et la page ne passe que si les deux passent.
- Un garde-fou dur a exactement une sortie : une phrase dans DESIGN_PLAN.md qui nomme le travail que le motif fait sur cet écran, uniquement pour les quatre tics et la convention de 44 px. Contraste, focus, défilement horizontal, plancher de 24 px et score de slop n'en ont aucune.
- Si deux pages du même agent partagent fond, famille typographique et squelette de premier écran, c'est de la convergence, pas de la cohérence. La cohérence dans un produit est exigée ; un style maison entre produits sans rapport est le défaut que le journal de références existe pour attraper.
- Une direction sans geste risqué est une direction sûre, et les directions sûres convergent. La porte B renvoie une page simplement propre ; la porte A ne le fait jamais.

### Score de slop

Un chiffre pour la part générique de la page, sur l'échelle que publient les détecteurs de slop : la page passe **sous 5 %**, et ce chiffre fait partie de la porte A, pas du goût.

**Score = Σ poids des signaux ÷ (3 × sections) × 100.** Les sections sont les bandes du plan de bandes. Trois points de slop par section forment la capacité ; une page de huit sections en porte 24 et passe sous 1,2.

| Signal | Compté comme | Poids |
| --- | --- | --- |
| Étiquette au-dessus du titre, mot en italique, numéro décoratif `01/02/03`, flèche sur un bouton ou un lien | chaque occurrence | 1 |
| Un titre ou une étiquette du lexique générique (ci-dessous) | chaque occurrence | 2 |
| Un texte de fonction de gabarit : « Everything you need », « Built for modern teams », « Take it to the next level » | chaque occurrence | 2 |
| Des grilles de trois cartes identiques, l'une après l'autre | chaque répétition après la première | 3 |
| Un même remplissage et un même rayon sur chaque surface, hors de l'échelle des jetons | chaque famille de surface | 2 |
| Une tache de dégradé, un panneau de verre ou un héros violet-bleu comme dispositif principal | chacun | 3 |
| Une famille d'icônes de stock qui tient lieu de chaque concept | chaque section qui en dépend | 1 |
| Texte de remplissage : « Learn more » sans objet, « Get started » sans rien à démarrer, du lorem | chaque occurrence | 1 |
| Trois bandes consécutives avec la même position de titre, le même nombre de colonnes et la même densité | chaque répétition | 2 |
| Mouvement décoratif : une entrée sur chaque bande, une animation en boucle | chacun | 1 |

Exemple : huit sections, capacité 24. Une flèche isolée sur un lien secondaire donne 4,2 % et passe ; une flèche plus un héros de cliché donnent 8,3 % et échouent. Le benchmark d'où vient cet objectif annonce 3 % pour une page construite ainsi contre 30 % pour une passe par défaut d'un modèle, et un détecteur qui voit la page ne peut compter que ce qui s'y trouve : le score se rend avec ses signaux, jamais comme un chiffre nu.

**Le lexique générique.** Interdit dans tout titre, chapô, étiquette ou bouton, sauf si le domaine du produit emploie le mot au sens propre : empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, best-in-class, « everything you need », « built for modern teams », « the future of X », « X, reimagined », « take it to the next level ». La liste est un plancher, pas le champ entier : toute phrase qui pourrait se coller telle quelle sur la page d'un concurrent pèse 2 à elle seule.

## Les rôles

| Étape | Rôle | Écrit | Possède | Ne doit pas |
| --- | --- | --- | --- | --- |
| 1 | Éclaireur de références | `REFERENCE_SCOUT.md` | ce qu'il y a sur les écrans ailleurs, en nombres | proposer une mise en page, nommer une direction, écrire du code |
| 2 | Directeur artistique | `DESIGN_PLAN.md` | groupement, hiérarchie, thèse, palette, typographie, lexique du texte, rythme des bandes, états, signature, risque créatif | écrire du code d'implémentation, fixer des durées de mouvement, faire l'arithmétique CSS |
| 3 | Responsable de spécification | `CONTRACT.md`, jetons, coque | les jetons en code, l'arithmétique des bords, les points de rupture, les noms de classe, la sémantique, le jeu de contenu | changer la composition, inventer du mouvement, écrire du texte |
| 3 | Responsable du mouvement (en parallèle) | `MOTION.md`, tout le code de mouvement | transitions, défilement, ressorts, intention de survol, micro-interactions, mouvement réduit | changer mise en page, jetons, tailles ou texte |
| 4 | Constructeurs, deux à quatre | fichiers de section et leur CSS | implémenter le plan dans le contrat et la spécification de mouvement | ajouter un jeton, une couleur, une taille, un rayon, une dépendance, une animation ou une ligne de texte |
| A | Porte géométrie | `QA_REPORT.md` § A | les comptes : tics, score de slop, contraste, cibles, débordement, dérive | juger le goût, refaire le design, accepter un blocage |
| B | Porte perception | `QA_REPORT.md` § B | premier regard, distinction, signature, risque, convergence | baisser un garde-fou ou un signal de slop, demander un réglage de couleur au lieu d'une décision |
| C | Porte usage réel | `QA_REPORT.md` § C | clavier, tactile, zoom, états, récupération, mouvement réduit | juger le métier visuel |

L'étape 3 a deux responsables qui courent en parallèle et livrent deux documents ; le contrat gèle quand les deux ont livré, et les constructeurs ne commencent qu'ensuite. Chaque étape se termine par son artefact sur disque. Placez les artefacts dans le projet, à côté de la page (`design/`), pas dans le dossier de la compétence.

## Étape 1 — Éclaireur de références

Lecture seule, navigation autorisée. Son travail est d'extraire, pas de choisir.

1. **Écrivez d'abord la question visuelle**, depuis l'unique contresens du brief : « comment voit-on d'un coup d'œil que cette feuille est une liquidation et pas un rapport mensuel ? ». Un éclaireur sans la question réunit une planche d'ambiance.
2. **Lisez le journal de références** `design/REFERENCE_LOG.md` avant d'ouvrir quoi que ce soit (voir les règles d'anti-convergence).
3. **Réunissez trois à cinq références.** Au moins une voisine — le même travail dans un autre produit —, au moins une lointaine, d'un autre domaine dont vous soupçonnez la composition, et au moins deux nouvelles pour le journal.
4. **Extrayez des nombres, pas des adjectifs.**

   | Relevé | Ce qu'il répond |
   | --- | --- |
   | colonnes et largeur maximale à 1280 | grille |
   | lignes ou éléments visibles à 900 px de haut, hauteur de ligne | densité |
   | rapport display / corps, interlignage, mesure en caractères | typographie |
   | valeurs de fond, d'encre et d'accent, contraste du corps | matière |
   | les verbes que l'écran propose (presser, basculer, glisser, défiler, aucun) | interaction |
   | une transition vraiment vue, sa durée et ce qui la déclenche | mouvement |
   | trois mots du texte de cet écran qu'une page générique n'emploierait pas | vocabulaire |
   | un mécanisme à adopter, une chose à rejeter | jugement |

   « Dense » n'est pas une mesure. « Douze lignes de 44 px visibles à 900 » en est une.
5. **Nommez ce qu'elles partagent.** Cette part commune est la convergence que le directeur doit casser, et la nommer à l'étape 2 coûte moins cher que la découvrir après construction.
6. **Aucune direction, aucun croquis de mise en page, aucun code.** Un éclaireur qui recommande un héros a déjà fait le travail du directeur, mal.

### Où regarder

Ouvrez le site source, pas la carte de la galerie. La carte est une vignette sans survol, sans états et sans mise en page mobile, choisie par un curateur pour un autre but que ce brief.

| But | Ouvrir | Quoi en tirer |
| --- | --- | --- |
| Pages d'atterrissage, produit, marketing | godly.website · land-book.com · lapa.ninja · minimal.gallery · siteinspire.com | ordre des bandes, composition du héros, quelle quantité de texte porte une bande |
| Éditorial, typographie, récits de données | fontsinuse.com · typewolf.com · pudding.cool | associations de caractères, mesure, comment une longue lecture tient l'attention |
| Métier du mouvement et de l'interaction | motionsites.ai · tympanus.net/codrops · rauno.me/craft · emilkowal.ski | ce qui bouge, quand, combien de temps ; intention de survol ; retour à la pression |
| Interfaces et parcours de produits réels | mobbin.com · component.gallery · ui.land | états réels, écrans vides et d'erreur, formes de navigation |
| Systèmes et spécifications de composants | ariakit.com · vercel.com/design · polaris.shopify.com · atlassian.design | arithmétique des bords, comportement clavier, structure des jetons |
| Outils, tableaux de bord, écrans riches en données | observablehq.com · deux ou trois concurrents réels de ce produit | densité, grammaire des tableaux et graphiques, place des filtres |

L'annuaire complet — soixante lieux ouverts et vérifiés les 9 et 10 décembre 2026, avec leur portée gratuite, des recettes par situation et huit règles pour qu'une copie ne sente pas l'IA — est dans [reference-directory.md](reference-directory.md). Commencez par son tableau de trente secondes.

Trois mises en garde, car un annuaire est biaisé par construction :

- **Deux annuaires, une source.** Une référence compte une fois, et au moins deux doivent venir d'annuaires différents. Les galeries surpondèrent leur propre goût : godly et land-book le même portfolio minimal, mobbin la même coque SaaS.
- **Ne citez jamais un site que vous n'avez pas ouvert dans cette session.** Un site mémorisé est la moyenne du modèle avec une URL collée dessus.
- **Les galeries montrent l'état fini.** Ce qui vaut la peine d'être emporté est en général la mise en page ou le mécanisme, pas la palette ; prendre la palette d'une galerie, c'est ainsi que trois projets finissent crème.

### Règles d'anti-convergence

Le journal est petit à dessein : une ligne par page livrée, en ajout seulement :

```markdown
# Journal de références
| Date | Projet | Fond / encre / accent | Famille typographique | Squelette du premier écran | Références ouvertes |
| 2026-12-09 | Liquidation Hanroll | #fffdf8 / #1a1813 / #a63d25 | Instrument Sans + Mono | une colonne, établi dessous | rauno.me/craft, mobbin.com, ... |
```

- **NC-1, des références neuves.** Lisez les trois dernières lignes avant de collecter. Au moins deux des références que vous ouvrez ne doivent figurer dans aucune.
- **NC-2, une page différente.** La famille de fond et d'accent, la famille typographique et le squelette du premier écran doivent différer de la ligne précédente sur au moins deux des trois. Sinon, DESIGN_PLAN.md porte la phrase qui gagne la répétition — même système de marque, même famille de produit — ou la direction change.
- **NC-3, le trio par défaut.** Un fond presque noir avec dégradé violet et bleu, un chrome cloné de Linear/Stripe/Vercel, et du crème avec du noir et un accent argile sont interdits comme point de départ. Un outil pour développeurs peut légitimement ressembler au second ; une boulangerie non. Interdit signifie pas la première direction, et au plus une des trois avec une phrase.
- **NC-4, une famille par projet.** Au plus une référence par entreprise ou système de design, pour qu'un projet ne devienne pas une visite guidée des composants d'un fournisseur.

### Le fichier

```markdown
# Éclaireur de références
Question visuelle : <une phrase, issue du contresens>
Vérification du journal : dernières lignes lues le <date> ; nouvelles références : <noms>

## Ouvertes
| # | Source (URL) | Ouverte | Fenêtre / état | Annuaire | Grille | Densité | Typographie | Matière | Interaction | Mouvement | Vocabulaire | Adopter | Rejeter |
| 1 | | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | | |

## Ce qu'elles partagent
<la composition, le fond ou le dispositif où toutes ont atterri ; la convergence à casser>

## Vocabulaire entendu sur les sources
<cinq à dix mots que ce domaine emploie et qu'une page générique n'emploierait jamais>

## Non vérifié
<la référence qu'on n'a pas pu ouvrir et ce qui l'a remplacée>
```

Sortie : trois ou plus ouvertes, chacune avec un nombre et un mécanisme nommé ; la question ; la ligne du partage ; la vérification du journal ; la liste de vocabulaire. Sans navigation, dites-le et arrêtez-vous : un plan fait de sites mémorisés est la moyenne du modèle, l'échec que ce mode existe pour éviter.

## Étape 2 — Directeur artistique

Le directeur n'écrit aucun code d'implémentation : ni composant, ni fichier de jetons, ni « croquis rapide en HTML ». À l'instant où il peut écrire le balisage, il se met à dessiner pour le balisage qu'il sait écrire, et la direction s'effondre vers la moyenne qu'il connaît déjà. Il ne fixe pas non plus les durées de mouvement ni l'arithmétique CSS : il déclare une intention, et l'étape 3 la convertit en nombres.

Lisez `REFERENCE_SCOUT.md`, le brief et le système de design existant du projet. Rien d'autre.

### Ce que le plan doit contenir

1. **Le contresens et l'action unique.** Une phrase chacun. Les décisions suivantes y répondent ou sont coupées.
2. **Synthèse des références.** Ce qu'elles partagent, et la seule chose que cette direction ne partagera avec aucune — plus les trois extractions de SKILL.md §1, rapport typographique, squelette et technique vivante, chacune avec sa référence d'origine et l'artefact où elle atterrit (le tableau de jetons, le plan de bandes, `MOTION.md`).
3. **Trois directions, une thèse chacune** — éditoriale, instrument, tactile-liquide, ou une métaphore de ce produit — et le tableau des cinq axes de SKILL.md §4 rempli pour les trois :

   | Axe | A | B | C |
   | --- | --- | --- | --- |
   | Colonnes du premier écran | | | |
   | Où vit l'action principale | | | |
   | Densité au-dessus du pli | | | |
   | Métaphore d'interaction principale | | | |
   | Modèle de contenant | | | |

   Deux directions quelconques diffèrent sur au moins trois axes. Un couple qui ne fait que recolorer, retyper ou arrondir un squelette est une direction écrite deux fois.
4. **Un geste risqué par direction**, avec la raison pour laquelle ce produit le porte : une grille cassée, un saut de taille inhabituel, une matière que personne n'emploie dans cette catégorie, une bande qui refuse l'ordre attendu. Une direction sans geste risqué est sûre, et les sûres convergent.
5. **Le compromis par direction** — ce qui se voit mieux, ce qui se découvre moins bien, et comment un spectateur ferait la différence.
6. **Le choix**, avec sa raison, et l'idée gardée de chaque direction rejetée.
7. **Le plan de bandes** : une ligne par section, dans l'ordre.

   | # | Section | Travail | Position du titre | Colonnes à 1280 | Colonnes à 360 | Densité | Composition | Intention de mouvement | Signature ou aucune |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

   Trois lignes consécutives avec la même position de titre, le même nombre de colonnes et la même densité signifient que l'une fait un travail que sa composition nie, et chaque répétition ajoute un point de slop.
8. **Jetons**, avec valeur et plancher. La porte A vérifie les planchers ; les valeurs sont la décision créative du directeur.

   | Jeton | Valeur | Plancher |
   | --- | --- | --- |
   | fond, encre, encre-2, encre-3 | | corps ≥ 4.5:1 sur le fond |
   | accent, attention, succès | | accent sur ≤ 2 surfaces saturées par vue |
   | échelle typographique (cinq à sept pas, rapport display / corps) | | display ≥ 2.5 × corps |
   | interlignage, mesure | | 1.5–1.65, 42–66 caractères |
   | échelle d'espacement (cinq à sept pas) | | écart entre groupes ≥ 2 × écart interne |
   | rayons par niveau | | inner = outer − padding − border |
   | élévation (deux au plus) | | levée, creusée |
   | personnalité du mouvement (des mots, pas des millisecondes) | | nommée, pas « fluide » |
9. **États** : tous ceux de l'écran — vide, chargement, erreur, envoi bloqué, succès, pressé, focus visible, désactivé, mouvement réduit. Ce qui change visuellement et dans quel ordre. Les durées appartiennent au responsable du mouvement.
10. **Le détail signature, et son mécanisme** : exactement un, tiré de l'objet, de la matière ou des données de ce produit, avec la phrase qui dit en quoi il est opérable ou informatif. Là où la page gagne le mécanisme de SKILL.md §5, ce mécanisme est la signature et la phrase dit ce qu'il change pour l'utilisateur ; un signe de surface est le recours, pas le défaut.
11. **Le texte.** Trois parties, et aucune section ne sort sans elles :
    - Un **lexique de huit à douze mots** que ce domaine emploie vraiment, tiré du vocabulaire de l'éclaireur, des documents du produit, des pages concurrentes, de la réglementation ou des gens qui font le métier. « Clôture de caisse », « journal de brèches », « ronde de dégagement », « rotation de couvertures ».
    - **Cinq formules génériques interdites** sur cette page, au-delà de la liste ci-dessus : celles que ce brief irait chercher de lui-même.
    - **La voix en une phrase** — qui parle à qui, dans quel registre — et d'où vient chaque mot de chaque titre. Un titre qui ne remonte ni au lexique, ni au brief, ni aux données du produit est réécrit avant que le plan soit gelé.
12. **Le budget de répétition de mise en page.** Au plus une grille de cartes uniforme par page ; deux bandes consécutives ne partagent pas la même composition ; une grille dont les cartes ne diffèrent ni par l'état, ni par le nombre, ni par l'action devient un tableau, une liste ou un plateau ; remplissage et rayons viennent de l'échelle et s'imbriquent, jamais une seule valeur sur chaque surface ; et **au moins une surface d'interface réelle** — tableau, graphique, formulaire, éditeur, carte, reçu ou calendrier avec de vraies données — au lieu d'une illustration de celle-ci. Au moins une bande est délibérément asymétrique, avec sa raison.
13. **Non-objectifs et coups interdits aux constructeurs** : les quatre tics sauf si la phrase est ici, aucune couleur hors du tableau de jetons, aucun rayon nouveau, aucune dépendance nouvelle, aucun texte inventé, aucun titre du lexique générique.
14. **L'audit de convergence et de slop.** Listez les défauts que ce brief produirait de lui-même (SKILL.md §6), marquez ceux qui survivent avec la phrase qui les gagne, et prédisez le score de slop du plan avec les signaux qu'il évite exprès et celui qu'il garde.

### Règles

- Les jetons sont une spécification, pas une implémentation. `--ground: #f4efe6` dans un tableau est une valeur ; `:root { --ground: … }` dans un bloc de code est le travail du responsable de spécification.
- Une direction peut être la base actuelle. Deux non.
- Le plan gèle quand la construction commence. Un changement est un avenant en fin de fichier, écrit par le directeur avec raison et date, jamais une retouche silencieuse dans la branche d'un constructeur.
- Si la direction choisie a besoin d'un composant qui n'existe pas, décrivez son comportement et ses états ; ne l'écrivez pas.

Sortie : un constructeur qui n'a jamais vu les références peut implémenter n'importe quelle section avec le plan seul, et chaque titre du plan remonte au lexique. Testez : collez le plan dans un agent neuf et demandez-lui de redire le premier écran en cinq phrases. S'il décrit un autre écran, c'est le plan qui est sous-spécifié, pas le constructeur.

## Étape 3 — Responsable de spécification et responsable du mouvement

Deux responsables, une étape, en parallèle après le gel du plan. Ils livrent ensemble ; le contrat ne gèle qu'une fois les deux livrés.

### Responsable de spécification : systèmes et arithmétique des bords

Il possède tout ce qui doit être identique dans chaque section, et toute valeur qui relève de l'arithmétique plutôt que du goût.

- **`CONTRACT.md`** : le tableau de jetons en variables, l'échelle d'espacement et de rayons, les points de rupture (360, 430, 768, 900, 1280), le nommage des classes, le jeu de contenu et un paragraphe sur ce que reçoit un constructeur.
- **Le bloc de jetons et la coque** : variables `:root`, typographie de base, grille, conteneurs, lien d'évitement, repères, niveaux de titre, définition de l'anneau de focus et les primitives partagées (bouton, champ, surface, filet).
- **L'arithmétique des bords**, appliquée dans la coque et documentée par fichier : remplissage optique à partir de `1lh`/`1cap`, rayons concentriques, zones de clic au-dessus des écarts, élévation, séparateurs. Recettes : `recipes/optical-padding.css`, `recipes/nested-corners.css`, `recipes/nav-hit-area.css`, `recipes/folder-tabs.css`, `recipes/destructive-close.css`, `recipes/safe-polygon.js`.
- **L'emplacement des jetons de mouvement** : les noms que remplira le responsable du mouvement (`--dur-1`, `--ease-spring`, `--hover-settle`), pas leurs valeurs.

Possède : les valeurs de jetons en code, le contraste mesuré de chaque paire de jetons, l'imbrication des rayons, les tailles de cible de la coque, le comportement des points de rupture de la mise en page partagée, la structure sémantique et l'anneau de focus.

Ne doit pas : changer le plan de bandes ou la composition, choisir des durées de mouvement, écrire le contenu d'une section, ni ajouter une couleur que le directeur n'a pas fixée. Une valeur que le plan n'a pas donnée est une demande d'avenant au directeur, pas une décision silencieuse.

### Responsable du mouvement : mouvement et interaction

Le mouvement réparti entre quatre constructeurs donne quatre fondus ; un seul responsable donne une chorégraphie. Ce rôle possède chaque transition, animation, effet lié au défilement, ressort et intention de survol de la page, et rien d'autre.

**`MOTION.md`** :

| Événement | Ce qui bouge | D'où / vers où | Durée | Easing | Ce qui ne doit pas bouger | Mouvement réduit |
| --- | --- | --- | --- | --- | --- | --- |
| changement d'onglet ou de filtre | le panneau | entre depuis le côté où il vit | 180–260 ms | | position de défilement, focus | bascule immédiate, même état final |
| une pression | le contrôle | échelle .97, 1 px vers le bas | 120–160 ms | | tout le reste | pas d'échelle, l'état demeure |
| une porte qui s'ouvre | ses pièces, dans l'ordre causal | | 300–500 ms au total | | la page derrière | toutes les pièces d'un coup |
| un refus | le champ et son message | | moins de 400 ms | | la mise en page autour | le message apparaît, sans secousse |
| entrée de page | le seul objet dont la page parle | | 180–260 ms | | le contenu sous le pli | pas d'entrée |

Plus :

- **Une personnalité nommée** — mécanique amortie, pesante, fluide, éditoriale tranchante — et la phrase qui dit pourquoi ce produit bouge ainsi. « Fluide » n'est pas une personnalité.
- **Intention de survol** : le polygone sûr de `recipes/safe-polygon.js`, 50 ms de repos avant qu'un panneau de survol réponde, et aucun contrôle destructif révélé seulement au survol.
- **Défilement** : ce qui est lié au scroll, et la garantie que rien n'est invisible avant d'être atteint.
- **La branche `prefers-reduced-motion`**, par événement, montrant l'état final plutôt que supprimant l'état.

Ne doit pas : changer mise en page, jetons, tailles, texte, ni ajouter un mouvement que le plan de bandes n'a pas demandé. Aucune transition sur `height`, `width`, `top`, `margin` ou `left`. Jamais animer le focus.

### Sortie de l'étape

`node scripts/audit.mjs` sur la coque est propre au niveau statique ; chaque paire de jetons atteint son plancher avec le rapport mesuré écrit dans `CONTRACT.md` ; la coque se rend à 360 et 1280 sans débordement ; chaque transition de la coque correspond à une ligne de `MOTION.md` ; la branche de mouvement réduit rend chaque état.

## Étape 4 — Constructeurs en parallèle

Le contrat et la spécification de mouvement gèlent avant que quiconque construise, parce que le travail en parallèle multiplie ce que le contrat laisse ouvert.

1. **Section pilote.** Construisez seul la section la plus risquée — la bande dont le plan est le moins sûr — et lancez l'audit statique plus un rendu à 360 et 1280. Un plan qui échoue au pilote échoue ici pour peu et cher après que quatre constructeurs l'ont suivi.
2. **Répartissez à deux ou quatre constructeurs**, un groupe de sections chacun, avec le même brief rempli :

   ```text
   Tu construis <groupe de sections> de <page>. Lis DESIGN_PLAN.md, CONTRACT.md et MOTION.md ; les trois sont clos.
   Utilise le bloc de jetons et les primitives tels quels.
   Implémente ces états, tous : <liste>.
   Applique les lignes de mouvement qui nomment tes sections par classe ou attribut de données ; n'écris pas d'animation.
   N'écris que ces fichiers : <chemins>.
   N'ajoute ni couleur, ni rayon, ni taille de police, ni ombre, ni dépendance, ni transition, ni ligne de texte.
   Le texte vient du lexique de DESIGN_PLAN.md ; aucun titre du lexique générique.
   Garde l'ordre DOM égal à l'ordre visuel et l'anneau de focus visible.
   Avant de livrer, lance `node scripts/audit.mjs <ton fichier>` et corrige tes propres blocages.
   Rapporte : fichiers touchés, états implémentés, bilan de l'audit, ce que les trois documents n'ont pas répondu.
   ```

3. **Le même contenu partout.** Un jeu avec le vrai texte, les vrais nombres et les vrais états, pour chaque constructeur. Une section qui ne va bien qu'avec du lorem n'est pas encore construite.
4. **Fusionnez dans un seul ordre**, par le responsable de spécification : aucun hex hors du bloc de jetons, aucune classe dupliquée ou en conflit, aucune transition hors de `MOTION.md`, aucune grille uniforme deux fois de suite, et les bandes alternent toujours comme le dit le plan. Quatre sections justes séparément peuvent encore se lire comme quatre pages agrafées.

Sortie : toutes les sections intégrées, `grep` des hex hors du bloc de jetons vide, et l'audit statique de chaque constructeur propre.

## Les trois portes

Les portes sont séparées parce qu'elles peuvent se contredire, et la page ne passe que si les trois passent. Lancez-les dans cet ordre : nombres, usage réel, perception en dernier sur la page stabilisée.

```sh
node scripts/audit.mjs dist/index.html                      # passe statique, sans dépendance
node scripts/audit.mjs dist/index.html --render --viewport 360x800
node scripts/audit.mjs dist/index.html --render --viewport 1280x900
```

Sans Playwright, ou sans Node dans l'environnement : exécutez `scripts/measure.js` comme expression dans ce navigateur aux deux largeurs, enregistrez chaque résultat et fusionnez-le avec `--report qa/measured-360.json`.

### Porte A — géométrie, nombres et slop

| Contrôle | Passe |
| --- | --- |
| Blocages de `audit.mjs` | 0 |
| Score de slop | sous 5 %, calculé avec le tableau des signaux et rendu avec eux |
| Lexique générique dans le rendu | 0 occurrence, sauf si le domaine emploie le mot au sens propre et que le plan le dit |
| Grilles uniformes et compositions de bande répétées | comptées, dans le budget du plan |
| Les quatre tics par défaut | 0, sauf si DESIGN_PLAN.md porte la phrase qui en gagne un |
| Contraste du texte | 0 élément sous 4.5:1 ; grand texte sous 3:1 échoue aussi |
| Cibles sous 24 px | 0 |
| Défilement horizontal à 360 | `document.scrollingElement.scrollWidth ≤ innerWidth + 1`, aucun élément franchissant le bord droit |
| Dérive de palette | valeurs hex distinctes ≤ nombre de jetons du plan |
| Rayons | pas un seul rayon sur chaque boîte ; les paires imbriquées partagent un centre |
| Mouvement | aucune transition sur propriétés de mise en page ; branche `prefers-reduced-motion` montrant l'état final |
| Focus | visible sur chaque élément interactif |
| Contrôle au survol seul | 0 contrôle destructif ou de fermeture qui n'apparaît qu'au survol |
| États | vide, erreur, chargement et pression exercés dans le rendu, pas seulement dans le balisage |

### Porte B — perception et créativité

| Contrôle | Passe |
| --- | --- |
| Premier regard | un objet, et c'est l'objet de la tâche |
| Plisser les yeux | les groupes prévus survivent au flou |
| Niveaux de gris | les frontières prévues tiennent sans couleur |
| Compte | régions, accentuations, accents concurrents, choix du premier écran nommés et dans le plan |
| Signature | un dispositif, présent, opérable ou informatif, pas une décoration |
| Tension | les trois de SKILL.md §5 sont mesurables sur le rendu : un affichage à 4× le corps là où l'écran porte un seul message, une bande 8:2 contre une surface 9:1 encore inégale après reflow, un milieu vivant dont le moteur est nommé |
| Geste risqué | celui choisi à l'étape 2 se voit dans la page construite, non amorti |
| Surface réelle | la surface d'interface du plan porte de vraies données et s'opère, ce n'est pas une illustration |
| Texte | se lit comme ce domaine ; une phrase qui pourrait tenir sur la page d'un concurrent est un signal |
| But du mouvement | chaque transition nomme un événement de l'utilisateur ou une découverte ; rien de décoratif ne se répète par bande |
| Convergence | ne se lit pas comme la page du projet précédent : fond, typographie et squelette diffèrent, ou la phrase est dans le plan |
| Distinction | à « qu'est-ce que ce produit ? », une personne qui le voit pour la première fois répond ce produit, pas sa catégorie |
| Variantes de gabarit | un fond sombre à accent néon, une carte chiffrée translucide à droite ou une boîte squelette grise à la place du contenu échoue au premier regard, quel que soit le score de slop |

La porte B ne baisse pas un garde-fou pour rendre la page plus intéressante et ne demande pas un réglage de couleur là où la composition est le problème. Son verdict est passe, échoue ou non vérifié, avec une observation concrète par ligne ; « ça a l'air bien » n'est pas un verdict.

**Une variante n’est pas une exception.** Le fond sombre à accent néon, la carte chiffrée translucide à droite et la boîte squelette grise (run 1 / run 2, deux barres grises identiques là où devrait être le contenu) sont le même gabarit sous d’autres habits. Une page qui en porte une seule échoue au port B même quand la porte A annonce 0 % de slop, et le verdict nomme la variante. Aucun score ne la rachète.

### Porte C — usage réel, mobile et clavier

| Contrôle | Passe |
| --- | --- |
| Ordre de tabulation | suit l'ordre du DOM, atteint chaque contrôle, sans piège |
| Focus | visible à chaque arrêt, non rogné par `overflow: hidden`, non perdu après un changement d'état |
| Tactile à 360 | action principale à portée de pouce, cibles ≥ 44 px quand le pouce est l'entrée, pas de voisins pressés par erreur |
| Zoom | texte à 200 % et page à 200 % ne perdent ni contenu ni contrôle |
| États | vide, erreur, chargement et succès opérables au clavier seul ; récupération atteignable |
| Mouvement réduit | la préférence est respectée et chaque état s'affiche encore |
| Parité d'entrée | rien n'exige un survol ou un pointeur précis sans équivalent clavier ou tactile |

### La boucle

1. Rassemblez les constats des trois portes en une liste triée par gravité, chacun avec l'élément et la porte qui l'a trouvé.
2. Corrigez : ceux de A et C vont au constructeur qui possède le fichier ; un constat qui exige un autre jeton, une autre bande ou une autre personnalité de mouvement va au directeur en avenant ; un échec structurel de B retourne à l'étape 2, pas à un réglage de couleur.
3. Relancez les mêmes commandes aux mêmes largeurs, rendez de nouveau, regardez les deux images, puis repassez les contrôles perceptifs et le score de slop. Une passe expire à la modification suivante.
4. Trois tours sur le même constat et il va au rapport comme ouvert, avec ce qui a été tenté. Un blocage ne se ferme jamais en baissant un seuil, en ajoutant une exception ou en supprimant l'élément fautif, et le score de slop ne se ferme pas en retirant un signal du tableau. Si une cible mesure 20 px parce que le plan disait 20 px, le plan est faux.

### `QA_REPORT.md`

```markdown
# Rapport de portes
Page : <chemin>   Commit : <sha>
## A · nombres
| Tour | Commande | Fenêtre | Slop | Blocages | Tics | Contraste | < 24 px | Débordement |
| 1 | audit statique | | | | | | | |
| 2 | audit --render | 360x800 | | | | | | |
| 3 | audit --render | 1280x900 | | | | | | |

Signaux de slop : <signal, élément, poids> · Score : <%> · Occurrences de lexique : <n>

## B · perception
Premier regard : <objet> · Plisser : <groupes> · Gris : <frontières>
Compte : <régions, accentuations, accents, choix> · Signature : <dispositif, opérable ?>
Geste risqué : <présent ou amorti> · Surface réelle : <quoi et où> · Texte : <domaine ou générique>
Convergence : <diffère, ou la phrase> · Distinction : <la réponse de qui le voit pour la première fois>
Verdict : passe / échoue / non vérifié

## C · usage réel
Tabulation : <résultat> · Focus : <résultat> · Tactile à 360 : <résultat> · Zoom : <résultat>
États au clavier : <résultat> · Mouvement réduit : <résultat> · Parité d'entrée : <résultat>

## Corrigé
<constat, porte, élément, changement, état revérifié>

## Ouvert
<constat, ce qui a été tenté, pourquoi c'est encore ouvert>

## Non vérifié
<largeurs et états qu'aucune porte n'a rendus, et ce qu'il faudrait>
```

Les portes comptent et comparent ; aucune ne remplace le regard. Une porte A propre avec un rendu non ouvert, ou une porte B signée sur une capture que personne n'a vue, est non vérifiée, et dire le contraire est le seul échec que ce mode ne peut pas réparer ensuite.

## Le prompt

Collez ceci avec la cible et le brief. Il tourne dans un harnais multi-agents comme quatre étapes déléguées et trois passes de revue, et dans un seul agent comme des passes séparées conservant les artefacts.

```text
Lance une construction de page avec l'orchestrateur Gestalt.
Lis d'abord skills/gestalt-ui-review/SKILL.md et skills/gestalt-ui-review/references/orchestrator.md. Suis les quatre étapes dans l'ordre, puis les trois portes. Ne fusionne ni étapes ni portes, et ne commence pas une étape avant que l'artefact précédent existe sur disque.

Cible : <page, route ou fichier>
Brief : <ce que l'écran doit faire, pour qui, l'unique contresens>
Largeurs : 360 et 1280. Objectif de score de slop : sous 5 %.

Étape 1 — Éclaireur de références. Lis design/REFERENCE_LOG.md, puis écris REFERENCE_SCOUT.md : la question visuelle, trois à cinq références réellement ouvertes (au moins deux nouvelles pour le journal, au moins deux annuaires), chacune avec grille, densité, typographie, matière, interaction, mouvement, trois mots du domaine, un mécanisme à adopter et un à rejeter, puis ce qu'elles partagent. Ne propose aucune mise en page et n'écris aucun code.

Étape 2 — Directeur artistique. Lis REFERENCE_SCOUT.md, le brief et le système existant, rien d'autre. Écris DESIGN_PLAN.md avec trois directions, le tableau des cinq axes, un geste risqué par direction, le compromis et le choix, le plan de bandes, le tableau de jetons avec planchers, chaque état, un détail signature, le lexique du texte avec ses cinq formules interdites, le budget de répétition de mise en page, les coups interdits et l'audit de convergence et de slop. N'écris pas de code d'implémentation, ne fixe pas de durées de mouvement, ne fais pas d'arithmétique CSS.

Étape 3 — Responsable de spécification et responsable du mouvement en parallèle. CONTRACT.md, le bloc de jetons, la coque et les primitives avec l'arithmétique des bords de recipes/ et le contraste mesuré de chaque paire de jetons ; MOTION.md pour chaque événement, propriétaire de toute transition, effet de défilement et intention de survol, avec son état final de mouvement réduit. Gelez les deux ensemble.

Étape 4 — Constructeurs. Construis la section pilote et audite-la, puis répartis à quatre constructeurs au plus, un groupe de sections chacun, lisant les trois documents. Le texte vient seulement du lexique. Intègre dans l'ordre de la page et vérifie les hex hors du bloc de jetons.

Porte A — nombres et slop : audit statique, puis --render à 360x800 et 1280x900, jusqu'à zéro blocage, score de slop sous 5 %, zéro occurrence de lexique générique, zéro tic sans phrase, zéro échec de contraste, zéro cible sous 24 px, aucun défilement horizontal, aucune transition de propriété de mise en page.
Porte C — usage réel : ordre de tabulation et focus, tactile à 360, zoom à 200 %, états au clavier, mouvement réduit, parité d'entrée.
Porte B — perception : premier regard, plisser les yeux, niveaux de gris, compte, tension, signature, geste risqué, surface réelle, texte, but du mouvement, convergence contre le journal, distinction. Regarde les deux rendus.

Écris QA_REPORT.md avec les trois sections et les signaux du score de slop, ajoute la ligne livrée à design/REFERENCE_LOG.md, et rapporte : les références et ce qu'elles ont changé, les trois directions et pourquoi une a gagné, les résultats des portes, le score de slop, ce qui est ouvert, ce que tu n'as pas pu vérifier. N'écris jamais « vérifié » pour ce que tu n'as pas rendu.
```

Deux ajouts qui comptent plus qu'ils n'en ont l'air :

- **Contexte propre entre les étapes.** Dans un seul agent, supprimez la transcription de l'étape avant la suivante et ne gardez que l'artefact. Un constructeur qui se souvient du raisonnement du directeur recommence à le décider.
- **Un propriétaire par fichier.** Deux constructeurs sur une feuille de style fusionnent en un troisième design que personne n'a planifié, et la porte A rapporte des défauts que personne n'a écrits.

## Quand un rôle ne peut pas tourner

| Situation | Quoi faire |
| --- | --- |
| Pas de navigation pour l'étape 1 | Arrêtez-vous et dites-le. Un éclaireur de mémoire est la moyenne du modèle avec des citations, et NC-1 n'est pas vérifiable. |
| Pas de rendu pour la porte A | Marquez la porte non vérifiée, ne livrez rien comme « passé » et rapportez ce qui manque. |
| Un seul modèle | Faites tourner les quatre étapes et les trois portes en passes séparées avec contexte propre, et gardez les artefacts. La séparation, pas le nombre de modèles, est le mécanisme. |
| Un système de design existant | Le plan cite ses jetons et le responsable de spécification les associe ; les portes contrôlent la page, pas le système. |
| Pas de budget de mouvement | Écrivez `MOTION.md` quand même, chaque événement associé à « changement d'état instantané », et dites-le dans le rapport. Un mouvement non associé est pire que rien. |
| Un correctif étroit | Sautez le mode. SKILL.md §1 et §7 suffisent ; quatre artefacts pour un bouton sont un coût sans retour. |

## Ce que cela n'affirme pas

La séparation est une structure de travail, pas un effet mesuré : aucune étude ici ne compare la sortie de plusieurs étapes à une seule passe sur le même brief. Ce qui peut s'affirmer, c'est ce que les artefacts rendent vérifiable — les références ont été ouvertes et consignées, les directions diffèrent sur des axes nommés, les jetons ont une seule source, chaque transition correspond à un événement, le texte remonte à un lexique, et le dernier rendu a été compté à deux largeurs et regardé. Tout le reste est un jugement que quelqu'un doit porter en regardant, et le rapport doit le dire.
