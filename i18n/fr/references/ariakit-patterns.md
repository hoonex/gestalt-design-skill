# Motifs de Diego Haz et Ariakit

Diego Haz construit [Ariakit](https://ariakit.com), une bibliothèque de composants React sans styles, et publie un détail d'interface à la fois, avec son CSS et son arithmétique : sur [X](https://x.com/diegohaz), [Threads](https://www.threads.com/@diegohaz), [Instagram](https://www.instagram.com/ariakitjs), [CodePen](https://codepen.io/diegohaz) et [newsletter.ariakit.com](https://newsletter.ariakit.com). Il a annoncé une collection d'instructions et de recettes de code pour ces motifs, réutilisable par des agents et accessible par MCP : une skill faite de prompts seuls n'en est donc que la moitié faible. Ce fichier rassemble ce qui est public, avec les nombres, et renvoie à une recette exécutable ou à un contrôle pour chaque point.

À lire comme du matériau, pas comme une bibliothèque de composants. Rien ici n'est une dépendance, et aucun motif n'arrive avec une palette : ses démos sont des surfaces sombres en `oklch()` qui lui appartiennent.

## Catalogue

| # | Motif | Le défaut qu'il supprime | Le nombre à retenir | Recette ou contrôle |
| --- | --- | --- | --- | --- |
| 1 | Padding optique | un `padding` égal laisse plus d'air au-dessus des lettres que sur les côtés, la boîte de ligne étant plus haute que ses capitales | ajouter `(1lh - 1cap) / 2` au padding latéral | `recipes/optical-padding.css` |
| 2 | Extrémités de pilule | une extrémité ronde prend `r(1 − π/4) ≈ 0,21r` à l'étiquette et décentre une icône seule | padding `+ curve`, marge de l'icône `− curve` | `recipes/optical-padding.css` |
| 3 | Icône près du texte | `align-items: center` aligne des boîtes, pas de l'encre | icône carrée de `1lh`, `margin-inline: py − px` | `recipes/optical-padding.css` |
| 4 | Coins imbriqués en trois étapes | même rayon sur la carte et le bouton : 4 px au bord, presque 6 px dans le coin | `inner = outer − border − padding`, plancher à `outer/2`, retour à `2×outer` | `recipes/nested-corners.css` |
| 5 | Polygone de sécurité | un sous-menu se ferme pendant que le pointeur y va | quatre coins, redessiné à chaque mouvement, 50 ms d'arrêt | `recipes/safe-polygon.js` |
| 6 | Écart de navigation | l'espace entre deux liens appartient à la liste : le survol meurt là et le clic ne fait rien | `::before` sur chaque élément sauf le premier, exactement l'écart ; un demi-écart en haut et en bas, pour que les lignes repliées se rejoignent | `recipes/nav-hit-area.css` |
| 7 | Zone de clic du bout rond | hors de la courbe, le pointeur atteint le parent | anneau découpé jusqu'à la moitié de chaque côté, recouvrement de 0,5 px | `recipes/nav-hit-area.css` |
| 8 | Onglets dossier | l'onglet actif et son panneau se lisent comme deux boîtes, pas un dossier | un dégradé radial de la taille du rayon par coin inférieur, adouci à 0,2 px | `recipes/folder-tabs.css` |
| 9 | Fermeture destructive | un bouton de fermeture révélé au survol apparaît sous le pointeur déjà présent | toujours visible, `min-width` évite le saut du libellé | `recipes/destructive-close.css` |
| 10 | Équilibre du cadre | une même correction appliquée deux fois au même effet | espace d'extrémité `(1 − π/4)·r²/R`, espace d'emplacement `0,8 × extrémité − 0,15em` | plus bas |
| 11 | Intention de survol | traverser du déclencheur vers son menu déclenche `mouseleave` et ferme | désactiver les événements de pointeur à l'approche, rétablir sur intention | `recipes/safe-polygon.js` |
| 12 | Points sur le bord | les menus imbriqués échouent sur Safari quand le pointeur tombe sur le bord du polygone | un point sur le bord compte comme intérieur | `recipes/safe-polygon.js` |
| 13 | Touche de clavier | un `<kbd>` dessiné en images ou en CSS lourd ne suit pas la taille du texte | une variable `--face`, tout le reste en dérive | plus bas |

## L'arithmétique à retenir

**Padding optique.** La boîte de ligne fait `1lh`, ses capitales `1cap`, et la bande vide se partage en haut et en bas : `0,5em` vertical vaut donc `0,5em + (1lh − 1cap)/2` d'encre. `--px: calc(var(--py) + (1lh - 1cap) / 2); padding: var(--py) var(--px);` fait qu'un seul `--py` gouverne les quatre bords. Une icône reçoit `margin-inline: calc(var(--py) - var(--px))`, car elle est de l'encre jusqu'à son bord. Moteurs : `lh` et `cap` depuis Chrome/Edge 118, Firefox 120, Safari 17.2. Le repli doit être une vraie déclaration avant le `calc()`, pas une seconde valeur de `--px` : la substitution précède l'analyse et une unité non prise en charge dans une propriété personnalisée fait tomber la déclaration entière. `cap` vient de la première police disponible, donc un changement de police web déplace l'espacement d'un pixel.

**Extrémités de pilule.** Pour une extrémité de rayon `r`, le carré vaut `2r²` et le rond `πr²/2` : la courbe retire `2r² − πr²/2` réparti sur la hauteur `2r`, soit `r(1 − π/4) ≈ 0,21r`. Le CSS accepte `pi` dans `calc()`, donc la correction est `calc((1lh + 2*var(--py)) / 2 * (1 - pi/4))`. Donnez-la au texte en padding et reprenez-la sur l'icône en marge négative : une pilule sans texte devient un cercle.

**Coins imbriqués.** Étape un : `inner = outer − padding` (12 − 4 = 8), concentrique, même centre, écart égal tout du long. Étape deux : inclure la bordure, car le rayon extérieur part du bord extérieur (12 − 1 − 4 = 7). Étape trois : la soustraction casse dès que le padding grandit (4, 2, 0) ; ne descendez pas sous `outer/2` (6 ici) et revenez au rayon propre de l'enfant, complètement quand padding + bordure atteint `2 × outer`. `recipes/nested-corners.css` l'écrit en un `max()` et un smoothstep ; les trois ancrages sont les siens, l'interpolation entre eux est la nôtre.

**Espace de cadre et d'emplacement.** Dans [PR #8658](https://github.com/ariakit/ariakit/pull/8658), le cadre applique une correction par effet : l'extrémité ronde déplace le texte vers l'intérieur de l'aire coupée par les coins, `(1 − π/4) · r² / R`, et le padding latéral reste à `md` quel que soit le rayon. Un emplacement collé au texte garde au moins `0,8 ×` l'espace que le texte a à l'extrémité, moins `0,15em`. Mesuré à l'encre, l'extrémité de texte d'un badge pilule tenait une médiane de 1,51× l'espace au-dessus des capitales (1,84× avant), un bouton ordinaire 1,08×. La leçon générale : mesurer l'encre, pas les boîtes, et corriger chaque effet une seule fois.

**Les 50 ms.** Deber et al. (CHI 2015) ont mesuré quand la latence d'entrée devient perceptible : environ 55 ms pour un glisser, 96 ms pour un tap. Une attente de 50 ms dans la zone sûre reste sous les deux, donc l'élément sous un pointeur immobile répond sans que le menu paraisse lent. Le nombre n'est pas magique : c'est l'attente la plus longue qui passe inaperçue, dépensée une fois, sur un arrêt, pas à chaque mouvement.

**Zones de clic.** La bande de l'écart est un pseudo-élément par élément après le premier. Hors d'une extrémité ronde, elle ne suffit pas : le pointeur atteint le parent. L'anneau de [PR #8720](https://github.com/ariakit/ariakit/pull/8720) couvre la boîte et un débord de chaque côté, découpe la boîte au `clip-path` (une pilule jusqu'à la moitié de chaque côté), recouvre la boîte d'un demi-pixel pour qu'aucune couture n'apparaisse à l'appui, place le bord extérieur du polygone un pixel hors de la boîte du pseudo-élément parce que les moteurs testent le bord d'une boîte plus souplement qu'un clip path, échange les débords en ligne dans les rangées de droite à gauche et compense l'échelle de l'appui.

## Ce qu'il ne faut pas copier

- La palette sombre en `oklch()` des démos est sa surface, pas un style de la maison.
- `1lh`/`1cap` et `pi` dans `calc()` sont récents ; gardez un vrai repli et dites quels moteurs ont reçu la version mesurée.
- Un polygone de sécurité ne sert qu'au pointeur. Le focus clavier et le tactile demandent leur propre traitement, et un menu au survol reste le mauvais contrôle sur un écran tactile.
- Le plancher de rayon n'est pas une formule à deux décimales. Si les coins se lisent encore comme une paire à `outer/2 + 1`, c'est suffisant.
