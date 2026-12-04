# Cas pratique : Luma Link

**Périmètre :** comparer des pistes pour un écran de transmission optique. Cet audit ne propose ni publication du code ni modification de la forme du signal. La personne devant l’émetteur et la caméra réceptrice sont deux publics différents.

| État | Ce que la personne doit percevoir | Ce qui reste inchangé |
| --- | --- | --- |
| Avant l’envoi | Message et action d’envoi vont ensemble ; la réception est un autre mode | Édition, réglages et commandes de réception |
| En cours d’envoi | La zone lumineuse domine ; la commande Arrêter reste visible et utilisable | Position, surface, couleur et cadence de l’émetteur ; possibilité d’arrêter |
| Fin du premier passage | « Premier passage envoyé » ne signifie pas « Reçu » | Règles de vérification et accès aux commandes de confirmation |
| Réception vérifiée | Le résultat vérifié se distingue d’une détection partielle ou bloquée | Sens des états, erreur et possibilité de réessayer |

Comparer (A) un écran qui conserve sa marque en permanence avec moins d’ornements animés et (B) un mode d’envoi discret qui atténue les alentours et affiche une étiquette fixe au premier passage. Conserver les mêmes contenus et la même porteuse. Dans B, le signal se détache du fond sans que le bouton Arrêter perde en visibilité. Explorer une troisième piste seulement si sa structure diffère sans modifier la géométrie de l’émetteur. Ne pas supposer que ce qu’une personne voit mieux sera mieux capté par la caméra.

**Vérification rapide des compromis :** si le texte anglais agrandi passe sur plusieurs lignes et qu’une barre Arrêter fixe masque l’état en bas du défilement, la conception échoue malgré sa hiérarchie discrète. Comparer un libellé plus court à un libellé long avec assez d’espace pour défiler. Éviter que l’espace ajouté ou la barre de défilement rétrécisse la zone lumineuse aux tailles ordinaires. Une simulation dans le navigateur n’est pas un essai sur téléphone. « Premier passage envoyé » ne veut jamais dire livré. La couleur, le sens d’un mouvement et les coches qui peuvent laisser croire à une réception vérifiée ne remplacent pas un texte explicite.

**Protocole de comparaison facultatif :** rendre la version de référence et la version modifiée aux mêmes dimensions et dans les mêmes états. Si possible, masquer le nom de la variante à la personne qui évalue et lui demander de déterminer la prochaine action et le sens de l’état avant de le lui révéler. Noter erreurs et échecs précis. Ce contrôle n’est pas une étude aléatoire ; un échec clair suffit pour revoir une piste sans prétendre à un gain statistique.

## Sources

- [Wagemans et al., groupement perceptif et organisation figure-fond](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/) : synthèse des facteurs de groupement classiques et plus récents et du rôle du contexte.
- [Palmer, région commune](https://doi.org/10.1016/0010-0285(92)90014-S) : expériences montrant qu’une région englobante peut rivaliser avec proximité et similarité.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) : les critères d’accessibilité sont distincts de la psychologie du design ; appliquer les exigences pertinentes avant de parler de conformité.
- [Annonce de Gestalt par Ben South](https://x.com/bnj/status/2128237377483350340) : le créateur décrit l’exploration et le pilotage de modèles de code. Cela inspire la séparation des rôles sans prouver une méthode d’entraînement, une grille, une architecture de vérification ou l’usage de principes Gestalt dans le modèle.
- [Contra Labs × BenchFlow, Frontier Design Benchmark](https://contralabs.com/frontierdesign) : les préférences relevées ne remplacent pas une évaluation complète de l’accessibilité, de l’utilisabilité ou de la qualité technique.
