# Boucle de revue visuelle

1. Regarde la page affichée, une capture attribuable ou une image de vidéo. Note l'URL, la capture ou le moment, l'état, l'observation et la décision. Un texte, le DOM ou une image jamais ouverte ne comptent pas.

2. Remplis d’abord le tableau des cinq axes de SKILL.md §3 (colonnes, emplacement de l’action, densité au-dessus de la ligne de flottaison, métaphore d’interaction, modèle de conteneur). Pour une refonte, affiche ensuite la base et deux structures avec les mêmes données, états et largeurs mobile et bureau. Compare ordre, groupes et position de l'action dans des miniatures neutres ou des schémas. Si la composition reste identique sans couleur, police et arrondis, modifie la structure ; un axe partagé est un axe non conçu et le couple échoue.

3. Examine les images et teste l'action et la récupération. Note l'état, le défaut visible, la correction puis la vérification à conditions identiques et dans les états voisins. Décide à l'avance quelle action doit être visible. Ne valide pas un défaut sans revoir le rendu corrigé.

   **Si un visuel sert de commande, teste les zones qu’il dessine.** À la largeur minimale prise en charge, teste au toucher ou au pointeur le repère et son libellé, puis un point proche d’une limite ou entre deux voisins. Vérifie quel objet change. Un essai au clavier ou un clic automatique au centre ne valide pas le toucher. Si le visuel seul n’est pas fiable, conserve une alternative textuelle ou une commande au libellé clair.

4. Donne un verdict séparé pour sources, structure et comportement : réussi, échoué ou non vérifié. Indique le changement concret et le compromis.

## Identité du produit

Pour un brief ouvert, remplace seulement le nom du produit et le titre du premier écran par ceux d’un produit sans rapport. Si la composition, le texte et le parti pris visuel fonctionnent presque à l’identique, ne conclus pas à une amélioration grâce aux seuls tests fonctionnels ou aux différences d’apparence. Compare, à état égal, une alternative structurée autour d’un objet, d’une action ou d’un état réel du produit. Consigne un choix qui ne peut pas être transposé tel quel et son compromis. Ne bannis pas des motifs par principe.

Ne te limite pas à deux composants du même système de design. Cherche des références aux grammaires visuelles contrastées et explique quelle idée tu as écartée et pourquoi.

## Clôturer la revue du rendu générique

**Avant d'implémenter :** Définis la relation ou l'élément à étudier. Observe un écran traitant ce problème et un autre au langage visuel contrasté. Note les choix adoptés et rejetés. Si les deux structures retombent dans le même cliché, explore une autre composition, pas seulement un autre accent.

**Après rendu :** Applique les planchers de SKILL.md §4 (deux élévations au plus, un budget de filet, arrondis concentriques, un seul accent de matière, un appui qui s’enfonce visiblement), puis pointe le motif dans l'image à largeur et état égaux. Demande à quoi il sert et ce qui change sans lui. Si le motif masque la tâche ou domine un écran interchangeable, il bloque la clôture. Une alerte ne vaut pas interdiction ; justifie toute exception par ce que montre l'écran.

Passez ensuite sur l’image les quatre motifs par défaut de SKILL.md §4 — sur-titre qui répète le titre, mot en italique dans le titre, numéros `01, 02, 03` décoratifs, `→`/`↗` sur les boutons et liens : pointez chacun et dites en une phrase ce qu’il fait ici, ou retirez-le. Un numéro ne reste que s’il désigne un objet, un ordre ou un état réels ; `↗` seulement sur les liens qui ouvrent vraiment un nouvel onglet. Si les retirer améliore la densité mais que l’écran reste interchangeable, refaites la hiérarchie autour de la tâche réelle et retestez les commandes déplacées.

**Première lecture :** Montre la capture sans légende à une personne qui ignore le brief. Demande le but de l'écran, la prochaine action et ce qu'elle touche. Sans revue indépendante, signale une autoévaluation. Ce n'est pas une preuve de préférence. Vérifie aussi le résultat et le retour après l'action.

**Clôture :** Note `largeur/état → preuve → conserver ou corriger → résultat observé`. Corrige les blocages, puis examine à nouveau cet état et les états voisins. Sépare fonction et design : **réussi, échoué ou non vérifié**. Sans moyen de preuve, non vérifié ; avec un blocage ouvert, échoué. L'analyse automatique reste auxiliaire.
