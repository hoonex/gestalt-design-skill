# Guide de revue

À utiliser pour comparer des concepts, puiser dans des références visuelles ou tester un changement d'interface. Ce n'est pas une liste de styles à imiter.

## Comparer à conditions égales

Fige la tâche, le comportement requis, le contenu représentatif, le viewport et l'état avant de comparer. Un brief raisonnable de refonte substantielle nomme la décision suivante et l'étape de récupération. Compare les vignettes ensemble, puis inspecte l'interface entière ; convertis en niveaux de gris seulement pour tester si la teinte porte du sens à elle seule. Garde assez de langue et de contenu d'origine pour exposer les problèmes de retour à la ligne et de densité.

Pour chaque référence, note la requête ou le chemin de découverte, l'URL ouverte, ce que tu as réellement vu et la décision qu'il a changée ou non. Un extrait de recherche ou une liste de liens n'est pas une preuve d'inspection. Apporte une relation, pas une surface : par exemple, emprunte la façon dont un contrôle signale le contenant, pas la maquette de cartes, les couleurs et la typo de la source en bloc. Écris deux concepts structurels concurrents et une idée originale liée au produit ; choisis et documente le compromis avant de demander à un agent de code d'implémenter. Revérifie l'implémentation contre ce brief, pas contre la ressemblance avec la référence.

## Établir un contrat de design

Avant de coder, note l'identité du produit, la tâche et les états clés, les composants autorisés, un petit ensemble de rôles typographie/espacement/couleur et les preuves à vérifier. Fais respecter comportement et accessibilité comme contraintes ; traite les choix de goût comme des hypothèses. Si le projet a un design system, inspecte la version installée et l'anatomie documentée des composants, jetons et états. Réutilise ce qui convient ; note tout écart délibéré. Sinon, définis des règles locales modestes plutôt que d'importer un système étranger. Laisse la structure libre de varier sous les mêmes règles.

Utilise des ressources du projet, faites maison ou à la permission vérifiée ; note l'origine et l'usage permis de chaque image, icône ou police externe. N'invente pas de chemins d'URL, de logos, de témoignages, de chiffres d'utilisateurs ni de prix. Omets les affirmations non étayées. Utilise des données de démonstration clairement étiquetées, et rends les valeurs absentes ou invalides comme un état indisponible porteur de sens, non comme `NaN`, image cassée ou valeur inventée.

## Mesurer la perception, pas l'opinion

Dans ce flux, une décision de design se justifie par l'une de quatre choses, et le rapport doit dire laquelle :

1. **Une mesure sur cet écran** — temps de recherche sur une tâche prototype, longueur d'un trajet de clics, délai entre appui et retour que tu as chronométré, nombre de régions ou d'accentuations, contraste calculé depuis les jetons.
2. **Une mesure publiée sur des interfaces** — Brumby & Zhuang (CHI 2015) sur le coût du regroupement, Burch et al. (VINCI 2025) sur les trajectoires de souris, Zheng et al. (ICCE-Asia 2025) sur les indices Gestalt combinés, Cockburn et al. (CHI 2015) sur le pic–fin, Ma (Applied Sciences 2025) sur la superposition et la hiérarchie.
3. **Un résultat de laboratoire appliqué par inférence** — Hick, Fitts, Miller/Cowan, von Restorff, Treisman, position sérielle, Zeigarnik. Énonce l'inférence : « Hick prédit que cette liste coûte une décision par élément ; je l'applique en réduisant le premier écran à quatre choix ».
4. **Une convention** — cibles de 44 px, retour en 400 ms, contraste de 4,5:1 pour le corps, rapport d'espacement 2:1. Utile, mais c'est un plancher, pas une découverte.

Ne laisse jamais (3) ou (4) s'écrire comme (1). « Ce sera 28 % plus rapide » est une affirmation sur une étude, pas sur ta page. S'il te faut un chiffre de charge cognitive plutôt qu'un argument, utilise un instrument validé — échelles d'évaluation subjective, mesures de double tâche ou mesures physiologiques — et nomme-le ; la revue de méthodes de Darejeh, Marcus, Mohammadi et Sweller (2026, *Human Factors*) expose lesquelles sont défendables pour évaluer une interface et ce que chacune peut ou ne peut pas montrer.

## Décider si un élément mérite sa place

Demande ce que cet élément communique ou ce qu'il apporte à la voix de ce produit. Le retirer ou le remplacer masquerait-il une distinction, aplatirait-il la hiérarchie ou effacerait-il un choix de marque délibéré ? S'il reste, crée-t-il une fausse attente ? Inspecte la comparaison en contexte plutôt que de bannir des motifs par leur nom.

- Une flèche vers le haut à droite peut distinguer les liens qui ouvrent vraiment un nouvel onglet si elle est utilisée avec constance et accompagnée d'une indication accessible. La même flèche sur chaque lien interne crée du bruit et peut suggérer un comportement que le lien n'a pas.
- Une pilule peut identifier le filtre actif dans une barre dense. Des pilules répétées sur des titres sans rapport suggèrent des contrôles ou des catégories qui n'existent pas. Une pilule ou un serif décoratif peut encore gagner sa place par une thèse visuelle propre au produit ; la fonctionnalité n'est pas la seule raison valable de garder un élément.
- Une carte ou un panneau peut marquer un vrai groupe d'éléments qui partagent un sens. Une carte autour d'éléments sans sens commun est mesurée comme un ralentissement de la recherche, alors ne trace la frontière que là où l'appartenance est vraie.

## Fermer la boucle dans le navigateur

Rends avant et après au même viewport, contenu et état. Clique à travers l'action suivante et l'erreur/récupération, plutôt que de te fier à la capture. Note **écran + état → problème visible → édition bornée → relance**. Par exemple : « À 390 px dans l'état d'erreur du checkout, le pied fixe recouvre Retry ; change seulement l'espacement du pied dans cet état, puis relance erreur, réessai et l'état de chargement voisin. » Vérifie le texte masqué par des calques, les ressources cassées, les nombres invalides, les contrôles en double et les états incorrects du design system. Si le rendu n'est pas disponible, marque le contrôle visuel comme en attente.

Inspiration de flux (une démonstration, pas une preuve contrôlée) et exemples de licences par projet : [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Licence du Figma UI Kit d'Apps-in-Toss](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Références visuelles et tendances

Quand un brief demande une direction contemporaine et que tu peux naviguer, choisis deux à quatre références récentes, observées directement, qui résolvent des problèmes voisins. Note la source et la date d'observation. Nomme un choix transférable en composition, typographie, rythme ou interaction, le bénéfice visé pour l'utilisateur et ce que tu laisserais de côté. Compare une référence actuelle avec un motif contrastant ou durable. N'infère pas la popularité de deux ou trois exemples et ne copie pas les ressources ou l'identité visuelle d'une marque. Si tu ne peux pas naviguer, utilise les références fournies ou étiquette tes choix comme hypothèses ; n'affirme pas qu'il s'agit de tendances actuelles.

## Vérifier là où les designs cassent

- **Inactif ou vide :** L'action suivante est-elle évidente ? Un champ vide ou invalide explique-t-il quoi faire ? Y a-t-il une figure, ou trois en concurrence ?
- **Occupé :** Peut-on savoir ce qui se passe et annuler si la tâche le permet ? Vérifie que la navigation qui change d'intention a un comportement explicite. Teste si le contrôle principal actif reste visible avec le défilement et le texte agrandi, ou s'il existe un chemin opérable clair vers lui. Confirme que l'état occupé accuse l'appui dans la fenêtre de 400 ms au lieu de se figer en silence.
- **Achèvement ou échec :** Confirme ce qui s'est réellement produit et qui l'a vérifié. Teste un réessai et une annulation pour qu'aucun résultat périmé n'apparaisse ensuite. Traite les écrans d'achèvement et de récupération comme la « fin » de la courbe pic–fin : ils pèsent plus dans la mémoire que leur part de temps d'écran.
- **Focus :** Parcours le clavier dans l'ordre visuel. Si un contrôle focalisé disparaît ou se désactive, déplace explicitement le focus vers l'action ou l'état logique suivant. Vérifie un focus visible, pas seulement qu'un clic fonctionne.
- **Matériel :** Teste le comportement physique séparément de l'interface rendue. Une caméra simulée et une capture de navigateur n'apportent aucune preuve sur le débit optique réel.

Pour chaque constat note : **état → preuve visible → conséquence → changement suggéré**. Distingue les observations mesurées, les jugements du relecteur et les hypothèses non testées. Un score de préférence ne remplace pas une preuve de comportement ou d'accessibilité.

## Auditer la sortie générique d'IA

Un design peut bien regrouper l'information et rester générique. Audite quatre dimensions séparément :

1. **Composition :** Si chaque section devient une carte, demande quelle frontière établit une vraie appartenance — et compte les régions que porte l'écran. Compare le même contenu avec espacement, filets ou alignement.
2. **Spécificité :** Supprime ou réécris tout texte qui conviendrait à un autre produit. Chaque titre doit nommer l'objet, l'action ou le résultat dont l'utilisateur a besoin. Préfère un motif visuel lié au domaine à plusieurs fioritures interchangeables.
3. **Métier :** Inspecte rythme typographique, alignement, espacement et contraste entre états. Dégradés, lueurs, pilules et mouvement décoratif ne sont pas automatiquement faux ; garde-en un seulement si son rôle survit à la comparaison avec une alternative plus simple. Passe les quatre tics par défaut de SKILL.md §6 sur le même écran — étiquette au-dessus du titre, mot en italique, préfixes `01, 02, 03`, `→` ou `↗` final — et retire chacun que tu ne peux pas justifier pour cet écran en une phrase.
4. **Finition :** Audite les états vide, occupé, échec et récupération. Une capture par défaut séduisante ne rend pas acceptable une erreur absente ou un contrôle mort.

Note une édition concrète et une conservation délibérée. N'optimise pas pour un style supposément universel « fait par un humain » et n'utilise pas des comptages de motifs comme score de qualité.

### Projets liés

[Impeccable](https://github.com/pbakaus/impeccable) offre un vocabulaire de design plus large et des outils de critique et d'audit. [Interface Craft](https://github.com/Barncore/interface-craft) explore d'autres directions. Ce sont des comparaisons utiles, pas des dépendances. Ce guide utilise une boucle de preuve : comparer la structure, trouver un échec de tâche, changer le minimum qui le corrige et relancer le même état. Garde une comparaison ratée si elle explique la révision.
