# Muster von Diego Haz und Ariakit

Diego Haz baut [Ariakit](https://ariakit.com), eine unstilisierte React-Komponentenbibliothek, und veröffentlicht jeweils ein UI-Detail mit CSS und Arithmetik: auf [X](https://x.com/diegohaz), [Threads](https://www.threads.com/@diegohaz), [Instagram](https://www.instagram.com/ariakitjs), [CodePen](https://codepen.io/diegohaz) und [newsletter.ariakit.com](https://newsletter.ariakit.com). Er hat eine Sammlung von Anleitungen und Code-Rezepten für diese Muster angekündigt, nutzbar für Agenten und per MCP zugänglich — eine Skill aus reinen Prompts ist davon die schwächere Hälfte. Diese Datei sammelt das Öffentliche mit den Zahlen und verweist für jeden Punkt auf ein lauffähiges Rezept oder eine Prüfung.

Als Material lesen, nicht als Komponentenbibliothek. Nichts hier ist eine Abhängigkeit, und kein Muster bringt eine Palette mit: Seine Demos sind dunkle `oklch()`-Flächen, die zu seinen Demos gehören.

## Katalog

| # | Muster | Der Fehler, den es beseitigt | Die Zahl zum Merken | Rezept oder Prüfung |
| --- | --- | --- | --- | --- |
| 1 | Optisches Padding | gleiches `padding` lässt über den Buchstaben mehr Luft als daneben, weil die Zeilenbox höher ist als ihre Versalien | `(1lh - 1cap) / 2` zum seitlichen Padding addieren | `recipes/optical-padding.css` |
| 2 | Pillenenden | ein rundes Ende nimmt `r(1 − π/4) ≈ 0,21r` vom Label und schiebt ein einzelnes Icon aus der Mitte | Padding `+ curve`, Icon-Rand `− curve` | `recipes/optical-padding.css` |
| 3 | Icon neben Text | `align-items: center` zentriert Boxen, nicht Tinte | Icon `1lh` quadratisch, `margin-inline: py − px` | `recipes/optical-padding.css` |
| 4 | Genestete Ecken in drei Schritten | gleicher Radius auf Karte und Button: 4 px an der Kante, fast 6 px in der Ecke | `inner = outer − border − padding`, Untergrenze `outer/2`, Rückkehr bei `2×outer` | `recipes/nested-corners.css` |
| 5 | Sichere Fläche (Polygon) | ein Untermenü schließt, während der Zeiger darauf zugeht | vier Ecken, bei jeder Bewegung neu, 50 ms Ruhe | `recipes/safe-polygon.js` |
| 6 | Navigationslücke | der Raum zwischen zwei Links gehört der Liste: Hover stirbt dort, Klick tut nichts | `::before` auf jedem Element außer dem ersten, genau die Lücke; oben und unten die halbe Lücke, damit umbrochene Zeilen sich treffen | `recipes/nav-hit-area.css` |
| 7 | Trefferfläche am runden Ende | außerhalb der Kurve trifft der Zeiger den Elternteil | Ring mit Ausschnitt bis zur halben Seite, 0,5 px Überlappung | `recipes/nav-hit-area.css` |
| 8 | Ordner-Tabs | aktiver Tab und Panel lesen sich als zwei Boxen statt als ein Ordner | ein radialer Verlauf in Radiusgröße pro unterer Ecke, 0,2 px weichgezeichnet | `recipes/folder-tabs.css` |
| 9 | Destruktives Schließen | ein erst bei Hover sichtbarer Schließen-Button liegt unter dem schon wartenden Zeiger | immer sichtbar, `min-width` verhindert Springen des Labels | `recipes/destructive-close.css` |
| 10 | Rahmen-Gleichgewicht | dieselbe Korrektur zweimal für einen Effekt | Endraum `(1 − π/4)·r²/R`, Slotraum `0,8 × Endraum − 0,15em` | weiter unten |
| 11 | Hover-Absicht | der Weg vom Auslöser zum Menü löst `mouseleave` aus und schließt | Pointer-Events beim Annähern aus, bei Absicht zurückgeben | `recipes/safe-polygon.js` |
| 12 | Punkte auf der Kante | genestete Menüs scheitern in Safari, wenn der Zeiger auf der Polygongrenze landet | ein Punkt auf der Kante zählt als innen | `recipes/safe-polygon.js` |
| 13 | Tastaturtaste | ein aus Bildern oder schwerem CSS gebautes `<kbd>` folgt der Textgröße nicht | eine Variable `--face`, alles andere abgeleitet | weiter unten |

## Die Arithmetik, die man behalten sollte

**Optisches Padding.** Die Zeilenbox ist `1lh`, ihre Versalien `1cap`, und das leere Band teilt sich oben und unten: vertikal `0,5em` sind also `0,5em + (1lh − 1cap)/2` Tinte. Mit `--px: calc(var(--py) + (1lh - 1cap) / 2); padding: var(--py) var(--px);` regiert ein einziges `--py` alle vier Kanten. Ein Icon bekommt `margin-inline: calc(var(--py) - var(--px))`, weil es bis zu seiner Kante Tinte ist. Engines: `lh` und `cap` ab Chrome/Edge 118, Firefox 120, Safari 17.2. Der Fallback muss eine echte Deklaration vor dem `calc()` sein, kein zweiter Wert für `--px`: Die Substitution läuft vor dem Parsen, und eine nicht unterstützte Einheit in einer Custom Property verwirft die ganze Deklaration. `cap` stammt aus der ersten verfügbaren Schrift, ein Webfont-Wechsel verschiebt den Abstand um etwa einen Pixel.

**Pillenenden.** Bei einem Ende mit Radius `r` ist das quadratische Ende `2r²` und das runde `πr²/2`; die Kurve entzieht `2r² − πr²/2`, verteilt über die Höhe `2r`: `r(1 − π/4) ≈ 0,21r`. CSS kennt `pi` in `calc()`, die Korrektur ist also `calc((1lh + 2*var(--py)) / 2 * (1 - pi/4))`. Als Padding dem Text geben und als negativer Rand vom Icon zurücknehmen — eine Pille nur mit Icon wird dann zum Kreis.

**Genestete Ecken.** Schritt eins: `inner = outer − padding` (12 − 4 = 8), konzentrisch, gleicher Mittelpunkt, gleicher Abstand ringsum. Schritt zwei: den Rand einrechnen, denn der Außenradius beginnt an der Außenkante (12 − 1 − 4 = 7). Schritt drei: bei großzügigem Padding bricht die Subtraktion (4, 2, 0); nicht unter `outer/2` (hier 6) gehen und zum eigenen Radius des Kindes zurückkehren, vollständig bei Padding + Rand = `2 × outer`. `recipes/nested-corners.css` schreibt das als ein `max()` mit Smoothstep; die drei Anker sind seine, die Interpolation dazwischen unsere.

**Rahmen- und Slotraum.** In [PR #8658](https://github.com/ariakit/ariakit/pull/8658) korrigiert der Rahmen jeden Effekt einmal: Ein rundes Ende schiebt Text um die von den Ecken abgeschnittene Fläche nach innen, `(1 − π/4) · r² / R`, und das seitliche Padding bleibt bei jedem Radius auf `md`. Ein an den Text gezogener Slot behält mindestens `0,8 ×` des Raums, den der Text am Rahmenende hat, minus `0,15em`. An der Tinte gemessen lag das Textende eines Pillen-Badges bei einem Median von 1,51× des Raums über den Versalien (vorher 1,84×), ein normaler Button bei 1,08×. Die Verallgemeinerung: an der Tinte messen, nicht an den Boxen, und jeden Effekt einmal korrigieren.

**Die 50 ms.** Deber et al. (CHI 2015) haben gemessen, wann Eingabelatenz auffällt: etwa 55 ms beim Ziehen, 96 ms beim Tippen. 50 ms Wartezeit innerhalb der sicheren Fläche bleiben darunter, sodass das Element unter einem ruhenden Zeiger antworten kann, ohne dass das Menü träge wirkt. Die Zahl ist keine Magie, sondern die längste unbemerkte Wartezeit, ausgegeben einmal bei einem Stopp, nicht bei jeder Bewegung.

**Trefferflächen.** Das Lückenband ist ein Pseudo-Element pro Element nach dem ersten. Außerhalb eines runden Endes reicht es nicht: Der Zeiger trifft den Elternteil. Der Ring aus [PR #8720](https://github.com/ariakit/ariakit/pull/8720) deckt die Box und einen Überstand je Seite, schneidet die Box per `clip-path` aus (bei einer Pille bis zur halben Seite), überlappt die Box um einen halben Pixel, damit beim Drücken keine Naht erscheint, legt die Außenkante des Polygons einen Pixel außerhalb der Pseudo-Element-Box, weil Engines eine Boxkante großzügiger treffen als einen Clip-Path, tauscht die Inline-Überstände in Rechts-nach-links-Zeilen und gleicht die Druckskalierung aus.

## Was man nicht übernehmen sollte

- Die dunkle `oklch()`-Palette der Demos ist seine Fläche, kein Hausstil.
- `1lh`/`1cap` und `pi` in `calc()` sind neu; einen echten Fallback behalten und sagen, welche Engines die gemessene Version bekamen.
- Ein sicheres Polygon ist nur für den Zeiger. Tastaturfokus und Touch brauchen eigene Behandlung, und ein Hover-Menü bleibt auf einem Touchscreen das falsche Control.
- Die Radius-Untergrenze ist keine Formel auf zwei Nachkommastellen. Wenn die Ecken bei `outer/2 + 1` noch als Paar lesen, reicht das.
