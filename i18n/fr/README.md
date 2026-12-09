# Gestalt Design Skill

[English](../../README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md) · [Español](../es/README.md) · **Français** · [Deutsch](../de/README.md)

Un skill ouvert pour les agents IA qui conçoivent des interfaces. Partir de ce que la personne doit voir et faire : explorer plusieurs structures, en choisir une avec les principes Gestalt et la vérifier sur des écrans et des états équivalents. La qualité d’exécution et l’utilisabilité sont jugées séparément, et la créativité ne se mesure pas au nombre de couleurs d’accent ou d’ornements.

La démarche est pensée pour GPT, sans dépendre d’un fournisseur ni d’un environnement. C’est un projet indépendant, sans lien avec Variant, qui ne publie ni ne reproduit les pondérations ou le fonctionnement interne du modèle Gestalt.

## Ce qui change dans cette révision

La version précédente gérait bien le regroupement, la hiérarchie et les états, mais deux générations à partir du même résumé aboutissaient au « même squelette avec d’autres couleurs ». Deux mécanismes sont donc ajoutés.

- **Contrôle obligatoire de divergence structurelle.** Cinq axes — nombre de colonnes du premier écran, emplacement de l’action principale, densité au-dessus de la ligne de flottaison, métaphore d’interaction, modèle de conteneur — sont remplis pour les deux directions avant tout rendu. Un axe commun est traité comme un axe non conçu, et un test des blocs en niveaux de gris à 390 px et en largeur bureau décide si le couple forme vraiment deux squelettes.
- **Planchers d’exécution visuelle et de tactilité.** Hiérarchie de surfaces par le ton et deux niveaux d’ombre au lieu de bordures empilées, arrondis concentriques, contraste typographique chiffré, un accent de matière sur un fond qui n’est pas blanc, des commandes qui s’enfoncent visiblement. Trois thèses — éditoriale, instrument, tactile — indiquent ce qu’elles changent dans la typographie, la composition, la densité, l’image et l’interaction. Une règle anti-convergence liste les défauts que le brief produit à lui seul et exige une ligne de justification pour chacun de ceux qui survivent.
- **Quatre signes d’IA interdits par défaut.** Le sur-titre au-dessus du titre, le mot en italique dans le titre, les numéros de section `01, 02, 03` décoratifs et la flèche `→`/`↗` en fin de bouton ou de lien apparaissent bien plus sur les pages d’IA que sur les pages humaines dans le benchmark Frontier Design de Contra Labs. Pour rester, chacun a besoin d’une phrase sur son travail dans cet écran.

La page d’accueil du dépôt a elle-même été refaite avec la skill révisée. Une référence et deux directions sur le même texte et le même état d’échec d’import, déjà différentes par le squelette. [Comparaison de la page](../../docs/compare/site-revamp/index.html) · [Captures](../../screenshots/) · [Ouvrir le site](https://hoonex.github.io/gestalt-design-skill/)

![La page actuelle à 1440 px : le même écran de réglages de douze lignes, avec quatre indices perceptifs commutables](../../screenshots/desktop.png)

C’est une démonstration, pas un résultat mesuré : le même agent a dessiné les deux directions et en a choisi une. La page actuelle remplace cette démo d’import par un plateau de groupement interactif ; les captures montrent donc l’état ultérieur et la comparaison garde la première passe.

La comparaison sur un sujet de métier a elle aussi été refaite : une console de règlement pour quatre établissements, écrite deux fois à partir de la même consigne. La version sans la skill reste une landing d’IA banale ; celle qui l’utilise permet de manipuler la feuille de clôture. [Comparer les deux pages](https://hoonex.github.io/gestalt-design-skill/compare/) · [Sources et vérifications](../../docs/compare/notes.md)

## Démarrer

- Si ton agent prend en charge les Agent Skills, copie le [SKILL.md](SKILL.md) traduit et son sous-dossier `references/` dans un dossier nommé `gestalt-ui-review` dans le répertoire des skills de ton agent.
- Sinon, colle le [texte du skill](SKILL.md) avec la consigne ci-dessous et ajoute ton cahier des charges, tes captures ou le code. Pour vérifier le rendu, donne accès à un navigateur ou fournis des captures comparables.

> Applique le skill `gestalt-ui-review` à cette interface. Préserve ses fonctionnalités, compare la référence à deux directions structurellement différentes et explique ton choix et ses compromis. Remplis d’abord le tableau des cinq axes et confirme en niveaux de gris que les deux squelettes diffèrent vraiment. Vérifie les mêmes états sur écran étroit et avec texte agrandi. Distingue ce que tu as observé de ce que tu n’as pas pu vérifier.

## Exemples et licence

- [Directions de référence et sources](references/example.md)
- [Guide de revue](references/review-playbook.md) · [Boucle de revue visuelle](references/visual-review.md)
- [Comparaison avec et sans le skill](../../benchmark/README.md)
- [Licence MIT](../../LICENSE)

## Audit et recettes

Un prompt dit quoi regarder. Ces deux outils disent ce que le fichier fait déjà et ce que l'écran fait réellement.

```sh
node scripts/audit.mjs page.html            # passe statique, sans dépendance
node scripts/audit.mjs page.html --render   # passe mesurée (Playwright + Chromium)
```

Il compte les quatre signaux ci-dessus, puis les palettes qui ne convergent pas, un rayon unique partout, une échelle typographique à un cran d'un nouveau niveau, les transitions sur des propriétés de mise en page, les anneaux de focus supprimés, les fermetures révélées au survol, les contrastes sous 4,5:1 et les cibles sous 24 et 44 px. Sur le benchmark du dépôt, il reproduit les chiffres publiés (7, 1, 3, 5 ; 0, 0, 0, 0 avec le skill) et ajoute ce que le benchmark n'a jamais compté. [`scripts/README.md`](../../scripts/README.md) liste chaque contrôle et ses limites ; [`scripts/measure.js`](../../scripts/measure.js) est la moitié mesurée, pour n'importe quel navigateur.

Les détails de bord ont du code exécutable : [padding optique et extrémités de pilule](../../recipes/optical-padding.css), [coins imbriqués en trois étapes](../../recipes/nested-corners.css), [zones de clic sur les vides et les extrémités rondes](../../recipes/nav-hit-area.css), [onglets dossier en CSS pur](../../recipes/folder-tabs.css), [contrôles destructifs jamais masqués](../../recipes/destructive-close.css) et [polygone de sécurité avec les 50 ms](../../recipes/safe-polygon.js). Sources et arithmétique dans [la référence](references/ariakit-patterns.md).

Ni l'une ni l'autre ne remplace le fait de regarder le rendu. Un résultat propre ne prouve que les contrôles effectués.
