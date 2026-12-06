# Guide pratique de revue

À utiliser pour comparer des concepts, s’appuyer sur des références visuelles ou tester un changement d’interface. Ce n’est pas une liste de styles que le modèle doit imiter.

## Comparer à conditions égales

Fixer la tâche, le comportement attendu, un contenu représentatif, la taille de fenêtre et l’état de l’écran. Pour une refonte importante, le cahier des charges doit préciser la prochaine décision et la marche à suivre en cas d’échec. Comparer les miniatures côte à côte, puis examiner l’interface complète. Ne passer en niveaux de gris que pour déterminer si la teinte porte le sens à elle seule. Garder suffisamment de textes et de contenus d’origine pour faire apparaître les problèmes de retours à la ligne et de densité.

Note la requête ou le chemin, l'URL ouverte, ce que tu as vu et la décision retenue ou écartée. Un extrait de recherche ne suffit pas. Transpose une relation, pas toute l'apparence. Propose deux structures et une idée originale liée au produit, expose le compromis, puis implémente. Vérifie l'intention choisie, pas la ressemblance avec la source.

## Contrat, preuves et vérification

- Avant de coder, note l'identité du produit, la tâche, les états, les composants et les tokens disponibles. À défaut de système, définis quelques règles locales. Justifie les exceptions et compare les structures selon les mêmes règles.
- Vérifie la provenance et les droits des images, icônes et polices externes. N'invente ni URL d'image, ni logo, ni témoignage, ni nombre d'utilisateurs, ni prix. Indique les données de démonstration. Pour une valeur absente ou invalide, affiche un état compréhensible plutôt que `NaN`, une image cassée ou une valeur inventée.
- Demande ce que l'élément transmet ou apporte au caractère du produit. ↗ peut signaler les liens ouvrant vraiment un nouvel onglet, avec un indice accessible et cohérent. Sur tous les liens internes, le signe peut induire en erreur. Garde les ornements intentionnels sans interdire un élément par son nom.
- Affiche les deux versions avec la même largeur, le même contenu et le même état. Teste l'action et la récupération. Note **écran et état → problème visible → correction ciblée → nouvel essai**. Recherche texte masqué, ressources cassées, valeurs invalides, commandes en double et états incohérents. Sans rendu, indique que la vérification reste à faire.

Sources de la démarche (une démonstration, pas une expérience contrôlée) et exemples de licences : [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Apps-in-Toss Figma UI Kit license](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Références visuelles et tendances

Si le cahier des charges demande une piste contemporaine et que la navigation est possible, sélectionner deux à quatre références récentes observées directement et qui répondent à des problèmes voisins. Indiquer la source et la date de consultation. Nommer un choix transférable de composition, de typographie, de rythme ou d’interaction, le gain attendu pour la personne et ce qu’il vaut mieux écarter. Comparer une référence actuelle à un motif contrasté ou éprouvé. Ne pas inférer une popularité à partir de quelques exemples, ni copier les ressources ou l’identité visuelle d’une marque. Sans navigation, utiliser les références fournies ou présenter les choix comme des hypothèses sans en faire des tendances actuelles.

## Vérifier les points de rupture

- **Repos ou vide :** l’action suivante est-elle évidente ? Un champ vide ou invalide indique-t-il quoi faire ?
- **Traitement en cours :** peut-on comprendre ce qui se passe et annuler quand la tâche le permet ? Vérifier le comportement explicite de la navigation lorsqu’elle implique un changement d’intention. Tester si la commande principale active reste visible avec défilement et texte agrandi, ou vérifier qu’un chemin clair permet de l’atteindre et de l’utiliser.
- **Fin ou échec :** confirmer ce qui s’est réellement passé et qui l’a vérifié. Tester une relance et une annulation pour éviter qu’un ancien résultat ne réapparaisse ensuite.
- **Focus :** parcourir l’interface au clavier dans l’ordre visuel. Si la commande ayant le focus disparaît ou devient inactive, déplacer explicitement le focus vers l’action ou le statut logique suivant. Vérifier que le focus est visible, pas seulement que le clic fonctionne.
- **Matériel :** tester le comportement physique séparément du rendu. Une caméra simulée et une capture d’écran de navigateur ne renseignent pas sur le débit optique réel.

Pour chaque constat : **état → preuve visible → conséquence → changement proposé**. Distinguer observations mesurées, jugements de la personne qui évalue et hypothèses non testées. Un score de préférence ne remplace pas une preuve de bon fonctionnement ou d’accessibilité.

## Repérer les résultats génériques de l’IA

Une interface peut bien regrouper les informations tout en restant générique. Examiner séparément quatre dimensions :

1. **Composition :** si chaque section devient une carte, rechercher la limite qui matérialise une vraie appartenance. Comparer le même contenu structuré par l’espacement, des filets ou l’alignement.
2. **Spécificité :** retirer ou réécrire les textes qui conviendraient à n’importe quel produit. Chaque titre doit nommer l’objet, l’action ou le résultat attendu. Préférer un motif visuel propre au domaine à plusieurs ornements interchangeables.
3. **Soin d’exécution :** inspecter le rythme typographique, l’alignement, l’espacement et le contraste selon l’état. Dégradés, halos, pastilles et mouvements décoratifs ne sont pas automatiquement des erreurs. Les garder seulement si leur rôle résiste à la comparaison avec une variante plus simple. Passez aussi les quatre motifs par défaut de SKILL.md §4 — sur-titre, italique dans le titre, `01, 02, 03`, `→`/`↗` final — sur le même écran : sans raison propre à cet écran, dehors.
4. **Finition :** examiner l’état vide, le traitement, l’échec et la reprise. Une jolie capture initiale n’excuse pas un message d’erreur absent ni une commande inopérante.

Noter une modification concrète et un élément gardé à dessein. Ne pas chercher un style universel supposé « fait par un humain » ni prendre le nombre de motifs pour un score de qualité.

### Projets connexes

[Impeccable](https://github.com/pbakaus/impeccable) propose un vocabulaire de conception et des outils de revue.  [Interface Craft](https://github.com/Barncore/interface-craft) explore plusieurs directions de conception. Ce sont des références, pas des dépendances.
