---
name: gestalt-ui-review
description: Concevoir, auditer ou affiner une interface web ou applicative lorsque le regroupement, la priorité ou l’action suivante risquent d’être mal compris. Comparer des structures réellement différentes et vérifier la solution dans des états réels de l’interface. Hors sujet pour le seul backend ou une retouche de texte d’une ligne.
---

# Revue d’interface avec la Gestalt

Concevoir ce qu’une personne doit percevoir et faire, plutôt que chercher à appliquer un maximum de règles. Il s’agit d’une démarche de revue et de mise en œuvre, pas du modèle Gestalt de Variant ni d’une reconstitution de son fonctionnement interne.

## 1. Définir l’objectif visuel

Préciser le public, l’écran et son état actuel, la prochaine action prioritaire et l’information nécessaire pour décider ou agir. Distinguer les contraintes réelles (comportement, sens des textes, sécurité, accessibilité, appareil) des choix de style. Pour une interface existante, capturer une référence à la taille d’écran pertinente et distinguer observations et hypothèses. Si l’interface change d’état, retenir une vraie séquence, pas seulement l’écran d’accueil.

Avant d'explorer la structure, fixe un contrat de design léger : suis le système en place et ses composants autorisés, ou définis quelques rôles de typographie, d'espacement et de couleur propres au produit. Vérifie la provenance et les droits des ressources ainsi que les preuves derrière les affirmations publiques. Utilise le test de pertinence et la boucle de vérification après rendu du guide, sans bannir un motif par principe.

Pour un travail visuel conséquent, recherche toi-même des références avant de choisir. Pose une question visuelle, cherche un exemple proche et un exemple contrasté, puis ouvre les sources. Note tes observations selon le guide et formule une direction originale avant d'implémenter. Sans navigation, indique ce qui n'a pas été vérifié et poursuis. Les liens fournis ne prouvent pas une recherche indépendante.

## 2. Déterminer quels éléments vont ensemble

N’utiliser que les principes qui répondent à une confusion concrète :

- **Proximité :** rapprocher libellé, valeur et aide ou erreur correspondante. Espacer davantage les groupes distincts. En niveaux de gris, peut-on dessiner les groupes sans modifier l’appartenance des éléments ?
- **Similarité :** utiliser le même langage visuel pour un même rôle. Si deux commandes aussi visibles ont des conséquences opposées, les différencier par le texte et la hiérarchie. Ne jamais compter uniquement sur la teinte.
- **Région commune et connexité :** une surface, un cadre ou un lien visuel indique l’appartenance à un groupe. Ajouter une région seulement si espacement ou alignement sont ambigus ; un cadre autour des mauvais éléments consolide le mauvais regroupement.
- **Figure et fond :** rendre l’élément essentiel à la tâche lisible sur son fond. Réduire les ornements qui attirent l’attention avant de renforcer le contraste ou la taille de tout le reste. Ne pas cacher les actions critiques.
- **Bonne continuation :** employer alignement, ordre ou liaison pour montrer la prochaine étape. Garder en phase l’ordre visuel, l’ordre au clavier et l’ordre de lecture, y compris après réagencement.
- **Destin commun :** un mouvement coordonné peut signaler un état partagé. Ne l’utiliser que si ce rapprochement est réel et utile, sans jamais en faire le seul indice. Sur une interface optique ou à capteur en direct, vérifier séparément si l’animation perturbe l’appareil.
- **Clôture :** un motif incomplet peut être perçu comme un tout. À employer avec parcimonie pour des symboles ou aperçus reconnaissables, sans escamoter libellés, états ni consignes fonctionnelles.

En cas de conflit entre indices, privilégier la tâche : une ressemblance graphique ne doit pas l’emporter sur une frontière de groupe claire, ni l’élégance sur la capacité à agir. Ne pas imposer un bouton principal si deux choix ont réellement le même poids.

## 3. Explorer les structures avant de coder

Pour un changement substantiel, comparer la référence et au moins deux pistes pertinentes en gardant **les mêmes** contenus et états réels. Varier la structure (p. ex. espaces blancs ou surface commune), pas simplement la couleur d’accent. Pour un changement ponctuel, comparer une retouche ciblée à la référence. Pour chaque piste, préciser ce qui devient plus facile à repérer, ce qui peut devenir plus difficile à trouver et comment le constater. Choisir une piste ou garder la référence, sans tout amalgamer par défaut.

## Qu’explorer quand le soin esthétique est l’objectif ?

- Donner à chaque piste un **parti pris** : hiérarchie éditoriale, tableau de bord instrumental ou autre métaphore ancrée dans le produit. Adapter ces exemples si besoin. Décrire les effets sur la typographie, la composition, la densité, les images et au moins une interaction significative.
- Demander une idée visuelle propre au produit et une raison claire de retirer au moins une convention générique (p. ex. dégradé en tête, répétition de cartes, pastilles gratuites). Ces formes ne sont pas interdites : les garder si elles ont un sens. L’ornement a sa place lorsqu’il soutient le ton recherché.
- Séparer qualité d’exécution et utilisabilité. Pour la première : échelle des caractères, rythme, asymétrie ou alignement voulus, retenue et cohérence d’un état à l’autre. Ne pas récompenser la surcharge ou la nouveauté pour elles-mêmes. Pour la seconde : hiérarchie, clarté des actions, accessibilité et parcours. Une variante séduisante qui bloque une tâche essentielle ne gagne pas ; retenir sa meilleure idée pour une nouvelle itération.

Si la délégation est autorisée et utile, transmettre à l’agent chargé de la réalisation la structure retenue et ce qui ne doit pas changer. Faire juger les rendus à états égaux sans révéler la version préférée. Sinon, endosser les rôles successivement. Examiner les livrables avant d’affirmer que la conception s’est améliorée.

## 4. Vérifier la piste choisie

Pour une refonte visuelle importante, applique la [boucle de revue visuelle](references/visual-review.md) : regarde les références réelles, affiche deux structures à contenu égal, écarte les variations cosmétiques, révise et réexamine. Sans image observable, indique que la revue n'est pas vérifiée. Pour une modification importante ou pour corriger un rendu générique, applique le critère de clôture de cette référence. Tests fonctionnels, analyse sans alerte ou capture enregistrée ne valident pas le design à eux seuls.

- Essayer la tâche principale, le retour ou l’annulation et les états pertinents : vide, chargement, erreur et fin de parcours. Examiner le rendu, pas seulement le code. Tester une faible largeur et du texte agrandi : commandes fixes masquant le contenu, retours à la ligne ou défilement gênants, perte de focus. Vérifier l’usage au clavier, la visibilité du focus, les indices indépendants de la couleur et la réduction des animations si pertinente.
- Poser une question observable : « Quelle action semble venir ensuite ? », « À quelle commande cet état correspond-il ? », « Puis-je terminer la tâche sans rater le moyen de reprendre après un échec ? ». Comparer à contenu, état et dimensions égaux. Distinguer observations, jugement de la personne qui évalue et test futur. Sans utilisateurs indépendants, ne pas parler d’étude d’utilisabilité ni de bénéfice mesuré.
- Préserver l’identité du produit, son accessibilité et son comportement, sauf demande contraire. Pour une interface liée au matériel, préserver si nécessaire la géométrie et la cadence du signal ; distinguer vérifications visuelles et essais sur appareils. Un audit seul n’autorise pas à éditer ou publier un site existant.

Si utile, présenter : problème de référence → deux pistes et leurs compromis → recommandation → vérifications et limites. Voir [l’exemple et les sources](references/example.md).

Pour sélectionner des références à partir de sources, tester la visibilité des actions ou déplacer le focus, consulter le [guide pratique de revue](references/review-playbook.md). La recherche de références reste facultative si le cahier des charges ne la nécessite pas.

Une composition ordonnée peut demeurer générique. Lorsque le projet privilégie le soin esthétique, appliquer l’audit du guide aux textes ou motifs interchangeables, aux conteneurs répétitifs et aux états inachevés. Conserver l’ornement voulu lorsqu’il l’emporte sur la variante plus simple.
