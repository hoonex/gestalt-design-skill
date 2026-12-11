---
name: gestalt-ui-review
description: Gestaltet, prüft oder schärft die Oberfläche einer Website oder App, wenn Nutzer falsch lesen könnten, was zusammengehört, was zuerst zählt oder was als Nächstes zu tun ist — und wenn das Ergebnis eigenständig und gearbeitet wirken muss statt generisch ordentlich. Geht von der Evidenz zu wahrnehmungsbasierter Gruppierung und kognitiver Last aus, vergleicht strukturell verschiedene Richtungen und prüft die gewählte Gestaltung in echten UI-Zuständen. Nicht für reine Backend-Änderungen oder das Korrigieren einer Textzeile.
---

# Gestalt-UI-Review

Für das gestalten, was ein Mensch wahrnimmt und tut, nicht dafür, wie viele Regeln angewendet wurden. Gruppierung, Figur-Grund und Salienz entscheiden sich in wenigen hundert Millisekunden, bevor jemand ein Wort liest: Ein Bildschirm wird zuerst als Bild gesehen und danach als Dokument gelesen. Eine falsche Grenze ist deshalb keine Geschmacksfrage — sie kostet Suchzeit, die kein Feinschliff zurückbringt. Und ein Layout kann alles richtig gruppieren und trotzdem vergessenswert sein, also wird beides hier geprüft.

Jedes Prinzip unten trägt drei Dinge: den Mechanismus, die Vorhersage und das, was du auf dem echten Bildschirm zählen oder prüfen kannst. Zahlen aus kontrollierten Studien sind belegt; Schwellen, die nur Konvention sind, sind als Konvention markiert. Eine veröffentlichte Effektstärke ist Evidenz über ihre Stichprobe, nie eine Messung deines Bildschirms. Das ist ein Prüf- und Umsetzungsablauf, nicht Variants Gestalt-Modell und keine Rekonstruktion seines Innenlebens.

## 1. Das visuelle Briefing festlegen

Notiere Zielgruppe, Bildschirm und aktuellen Zustand, die wichtigste nächste Aktion und die Information, die zum Entscheiden oder Handeln nötig ist. Schreibe dann in den Worten der Nutzerin den einen Fehlschluss, den dieser Bildschirm verhindert: „Gilt dieser Rabatt für beide Artikel?", „Welche dieser beiden Schaltflächen speichert?". Jede spätere Entscheidung beantwortet diesen Satz oder fällt weg. Trenne echte Zwänge (Verhalten, Bedeutung des Textes, Sicherheit, Barrierefreiheit, Gerät) von verhandelbarem Styling. Bei bestehender UI den Ausgangszustand im relevanten Viewport festhalten und Beobachtetes von Vermutungen trennen. Ändert sich der Zustand, wähle eine echte Abfolge, nicht nur den ersten Bildschirm.

Lege vor dem Erkunden der Layouts einen leichten Gestaltungsvertrag fest. Gibt es ein System und erlaubte Komponenten, folge ihnen; sonst halte einen kleinen, produktspezifischen Satz an Rollen für Schrift, Abstand und semantische Farbe fest. Prüfe Herkunft und erlaubte Nutzung der Assets und die Grundlage öffentlicher Aussagen. Nutze den Funktionstest und die gerenderte Überarbeitungsschleife des Leitfadens; verbiete kein Motiv nur, weil ein Modell es oft benutzt — außer den Standardwerten aus Abschnitt 6, die einen bildschirmspezifischen Grund brauchen, um zu bleiben.

Bei substanzieller visueller Gestaltung suchst du vor der Richtungsentscheidung selbst Referenzen: eine visuelle Frage formulieren, einen nahen und einen kontrastierenden Präzedenzfall suchen und die echten Quellen öffnen. Führe das Explorationsprotokoll des Leitfadens und bilde deine eigene Design-These vor der Umsetzung. Ist Browsen nicht möglich, sag es und arbeite mit einer ausdrücklich ungeprüften Richtung weiter; gelieferte oder mitgelieferte Links belegen keine eigene Recherche.

### Drei Dinge herausziehen, nicht einen Namen nennen

Eine Richtung, die eine Referenz zitiert und dann denselben Bildschirm ausliefert wie jede andere, hat die Referenz nicht benutzt; sie hat ihren eigenen Standard angezogen. Zieh genau drei Dinge aus der Quelle, die du geöffnet hast, denn drei sind es, die den Weg in den Code überleben:

| Was du ziehst | Was du notierst | Wie es als Zahl klingt |
| --- | --- | --- |
| Typoverhältnis | die Display-Größe gegen die Fließtext-Größe, und wo der Sprung sitzt | „84 px über 17 px, 4,9×, der Sprung zwischen der Aussage und ihrer einen Zeile Beweis“ |
| Skelett | wie der erste Bildschirm geteilt ist, welche Seite Gewicht trägt, wie weit die Arbeit reicht | „7:5 geteilt bei 1120 px von 1280, die linke Spalte endet auf 62 % Höhe, die Arbeitsfläche läuft bis zur rechten Kante“ |
| Eine lebende Technik | die Bewegung, das Licht oder das Material, das den Bildschirm nach etwas aussehen lässt, das gemacht ist, und die Eigenschaft, die es erzeugt | „die Platte läuft beim Scrollen 40 ms hinter ihrem eigenen Schatten her, deshalb liest sie sich als vom Boden abgehoben“ |

Schreib die drei Zeilen mit URL, Öffnungsdatum und Viewport in `DESIGN.md` neben die Seite und bring jede Zeile in eine Codezeile: das Verhältnis als `clamp()`-Paar, die Teilung als `grid-template-columns`, die Technik als die Eigenschaft, die tatsächlich bewegt oder beleuchtet. Eine Zeile, die nie im Stylesheet ankommt, ist eine Notiz über eine fremde Seite; extrahiert ist sie, wenn der Code ihr seine Form schuldet. Unter dem Orchestrator in Abschnitt 9 gehören dieselben drei Zeilen in `DESIGN_PLAN.md`. Lassen sich die Zeilen nicht aus Quellen füllen, die du geöffnet hast, hast du ein Moodboard, und die Richtung ist noch nicht spezifiziert.

Wo nachzusehen ist, steht im [Referenzverzeichnis](references/reference-directory.md): sechzig Orte, nach Situation geordnet, mit ihrer kostenlosen Spanne.

### Material wird gesucht, nicht mitgeschleppt

Ein festes Icon-Set, ein Stock-Illustrationspaket oder eine Komponentenbibliothek, zu der jeder Build greift, lässt verschiedene Produkte wie dasselbe Template aussehen. Behandle jedes Icon, Bild, jede Schrift und Bewegungsreferenz als Material für diesen einen Bildschirm:

- **Ein bestehender Dienst oder eine Marke.** Zieh heraus, was er wirklich benutzt, bevor du zeichnest: öffne die Live-Seite, hole die SVG-Marken und Produktbilder und lies Farb-Token und Typografie aus dem Stylesheet oder dem Design-System-Paket. Nimm diese Dateien statt neu zu zeichnen. Behalte Lizenz und Quelle für jede. Ein nachgezeichnetes Logo, ein umgefärbtes generisches Icon oder eine angenäherte Markenfarbe ist ein Defekt, den eine Prüferin vor jedem Layoutproblem sieht.
- **Ein neues Produkt.** Suche offen lizenzierte Icon-, Illustrations-, Foto- und Bewegungsquellen, die zur Domäne passen — ein geologisches Gutachten benutzt nicht dieselben Glyphen wie eine Chat-App — und halte Suchanfrage, Quelle, Lizenz und die Begründung fest. Diese Suche passiert pro Projekt; das Set von letztem Mal ist kein Ausgangspunkt, nur weil es noch im Ordner liegt.
- **Keines von beiden.** Zeichne die wenigen Marken, die der Bildschirm wirklich braucht, oder trage die Bedeutung in Schrift und Geometrie statt in Icons, und sag, welches. Ein kleines Set für diesen Bildschirm schlägt ein großes von anderswo geliehenes.

Prüfung: Wenn du nicht benennen kannst, woher ein Asset kam, kam es aus einer Gewohnheit. Wenn zwei Produkte, an denen du gearbeitet hast, dieselbe Icon-Familie tragen, wurde eines davon nicht angesehen.

## 2. Gruppieren kommt vor dem Dekorieren

### 2.1 Was zuerst gewinnt

Niemand liest ein Layout und gruppiert es danach; die Gruppierung kommt mit dem ersten Blick. Die Hinweise sind nicht gleich stark, und wenn zwei sich widersprechen, gewinnt der stärkere, unabhängig von der Absicht.

| Hinweis | Stärke | Was er tut | Was er kostet, wenn er falsch ist |
| --- | --- | --- | --- |
| Einheitliche Verbundenheit | am stärksten | eine durchgehende Kontur, ein gemeinsamer Grund oder ein Verbinder bildet eine Einheit | bindet Unzusammenhängendes, und kein Abstand löst es wieder |
| Gemeinsame Region | sehr stark | eine umschließende Grenze definiert Zugehörigkeit | ein falscher Rahmen führt stärker irre als ein fehlender |
| Nähe | stark | ein größerer Abstand trennt Gruppen | mehrdeutig, wenn die inneren Abstände um weniger als 2:1 schwanken |
| Ähnlichkeit | mittel | gleiche Form, Strichstärke, Farbe oder Größe meint gleiche Rolle | erfindet eine Familie über unverwandte Bedienelemente |
| Kontinuität und Ausrichtung | mittel | eine gemeinsame Achse oder Kante meint Reihenfolge | erzwingt ein Raster ohne Bedeutung |
| Gemeinsames Schicksal | je nach Fall | abgestimmte Bewegung meint gemeinsamen Zustand | suggeriert einen Zustand, der nicht geteilt wird |
| Geschlossenheit | schwach | das Auge ergänzt ein angedeutetes Ganzes | verdeckt ein Label oder einen Zustand |

Verbundenheit und gemeinsame Region wirken früh und können Nähe und Ähnlichkeit überstimmen (Palmer & Rock, 1994; Palmer, 1992): Eine umschließende Box gruppiert ihren Inhalt, auch wenn Abstand oder Farbe etwas anderes sagen. Steige deshalb vom schwächsten Werkzeug auf, das den Fehlschluss behebt — erst Abstand, dann Ausrichtung, dann Verbinder, dann Region —, und behandle Farbe als letztes Mittel, das nie allein funktioniert. Ein Rahmen ist kein neutraler Trenner; er ist die lauteste Gruppierungsaussage auf dem Bildschirm.

### 2.2 Eine Region ist eine Bedeutungsaussage, und eine falsche ist gemessen

Brumby und Zhuang (CHI 2015, N=36) ließen Wörter in Menüs mit 36 Einträgen suchen und variierten semantische Ordnung und visuelle Gruppierung:

- Semantisch geordnete Menüs wurden in 3,34 s durchsucht, dieselben Einträge in zufälliger Reihenfolge in 4,23 s — 21 % schneller, bevor irgendein Styling im Spiel war.
- Mit visueller Gruppierung brauchten große semantische Gruppen 3,04 s gegenüber 3,62 s bei kleinen — weitere 16 %.
- Bei zufällig geordneten Menüs machte visuelle Gruppierung die Suche **langsamer**: 4,51 s gegenüber 3,95 s ohne Kästen (p = .03).

Die Regel daraus: Eine Karte oder ein Panel verdient seine Grenze nur, wenn der Inhalt eine Bedeutung teilt, die die Nutzerin schon hat, und wenige große bedeutungsvolle Gruppen schlagen viele kleine. „Jeder Abschnitt ist eine Karte" ist keine neutrale Ordnung: Es behauptet falsche Zugehörigkeiten, zu gemessenen Kosten von etwa einem Siebtel der Suchzeit. Zähle die Regionen eines Bildschirms. Wo zwei benachbarte ohne Fehlschluss verschmelzen könnten, verschmelze sie, und setze Abstand dort, wo die Bedeutung ohnehin klar ist.

### 2.3 Prinzip für Prinzip: Mechanismus, Regel, Prüfung

- **Nähe.** Nahes wird als eines gelesen; sie ist das billigste und am wenigsten aufdringliche Gruppierungswerkzeug. Halte den Abstand zwischen Gruppen mindestens doppelt so groß wie innen, und Label, Wert, Hilfe und Fehler in einem Abstand. Prüfung: In Graustufen alle Rahmen im Kopf löschen — kannst du die gewollten Gruppen noch zeichnen? Wenn nicht, arbeitet der Abstand nicht.
- **Ähnlichkeit.** Gemeinsame visuelle Grammatik (Form, Strichstärke, Größe, Position) sagt „gleiche Rolle", nicht „gleiche Wichtigkeit". Trage Bedeutung nie allein im Farbton — etwa 8 % der Männer haben eine Rot-Grün-Schwäche. Prüfung: dieselbe Komponente in zwei Rollen, oder zwei Rollen in derselben Komponente, ist ein Defekt, auch wenn es ruhig aussieht.
- **Gemeinsame Region.** Nutze sie, wenn Abstand und Ausrichtung die Grenze wirklich nicht tragen können, oder wenn die Region selbst bedienbar ist (eine wählbare Zeile, ein ziehbares Panel). Eine Grenze ist eine Aussage; verschachtelte Grenzen vervielfachen Aussagen, also höchstens zwei Ebenen.
- **Einheitliche Verbundenheit.** Eine Linie, ein gemeinsamer Grund oder ein Verbinder verbindet stärker, als ein Abstand trennt. Nutze das, um ein Bedienelement an sein eigenes Label oder seinen eigenen Status zu binden — nie, um einen Wert an die falsche Zeile zu binden.
- **Figur-Grund.** Eine Figur pro Ansicht, und sie sollte das Objekt der Aufgabe sein. Erhöhe den Kontrast auf diesem Objekt und senke alles Konkurrierende, bevor du irgendetwas vergrößerst. Fließtext braucht mindestens 4,5:1 gegen seinen Grund (WCAG 2.2 AA); ein deaktiviertes Bedienelement, das das verfehlt, ist ein Usability-Defekt im Zustandskostüm.
- **Kontinuität und Ausrichtung.** Eine gemeinsame Achse wird als Reihenfolge gelesen, also muss die visuelle Ordnung die DOM- und die Tab-Reihenfolge sein, auch nach dem Umbrechen. Der Fehler eines Feldes gehört auf die Achse dieses Feldes, nicht in ein globales Banner.
- **Gemeinsames Schicksal.** Bewegung ist ein starker, billiger Hinweis für „das ändert sich zusammen". Nutze sie nur, wenn das stimmt, und ergänze einen nicht-gestischen Hinweis. Bei Live-Sensorik oder optischen Schnittstellen prüfe getrennt, ob die Animation das Gerät betrifft, nicht nur den Menschen.
- **Geschlossenheit.** Eine unvollständige Form kann als Ganzes wahrgenommen werden — nützlich bei erkennbaren Symbolen und Vorschauen, gefährlich bei Labels, Zuständen und Anweisungen, die das Auge gern falsch ergänzt.
- **Prägnanz.** Das Auge bevorzugt die einfachste Lesart, also wird ein bewusster Bruch von Raster oder Symmetrie als bedeutsam gelesen. Das macht ihn zum Werkzeug: einmal einsetzen, wo die Bedeutung echt ist.

### 2.4 Hierarchie hat eine messbare Geometrie

Ma (2025, Applied Sciences, N=57) variierte Größe und Abstand überlappender, berührender und getrennter Formen. Überlappung erzeugte die stärkste wahrgenommene Hierarchie; bei gleicher Größe unterschieden sich berührende und getrennte Formen nicht signifikant; bei getrennten Elementen stellte ein Größenunterschied die Hierarchie wieder her. Um zu sagen „B gehört unter A", überlappe oder verschachtele also; um zu sagen „B ist eine andere Ebene, kein Kind", trenne und ändere die Größe. Zwei gleich große Elemente nebeneinander werden als Paar gelesen, so sehr der Text auch widerspricht.

Die Prinzipien addieren sich. Zheng et al. (2025, IEEE ICCE-Asia, N=60, Eye-Tracking) wandten Ähnlichkeit, Nähe und Geschlossenheit gemeinsam an und maßen 28 % weniger Suchzeit und 35 % höhere Genauigkeit als bei den schwächeren Oberflächen. Burch et al. (2025, VINCI, N=17) fanden, dass Oberflächen mit Nähe, Ähnlichkeit, gemeinsamer Region und Figur-Grund kürzere Mauspfade und kürzere Bearbeitungszeiten erzeugen; bei 17 Teilnehmenden ist das eine Richtung, keine Effektstärke. Ein Prinzip gut anzuwenden ist ein Anfang; ein Bildschirm, der eines verletzt und die anderen hält, liest sich weiter als Rauschen.

### 2.5 Wenn Hinweise kollidieren

Standardmäßig gewinnt der stärkere Hinweis, aber die Aufgabe entscheidet. Ähnlichkeit darf nie eine klarere Gruppengrenze überstimmen, Eleganz nie die Bedienbarkeit, dekorative Ordnung nie die Lesereihenfolge. Erzwinge keine einzige Hauptaktion in einem Ablauf, der wirklich zwei gleichwertige Optionen hat: Das ist eine falsche Hierarchie, und sie macht beide langsamer.

## 3. Die Gesetze, die Zeit, Aufmerksamkeit und Gedächtnis bestimmen

Gruppierung entscheidet, was zusammengehört. Diese Gesetze entscheiden, wie lange der nächste Schritt dauert und was danach bleibt.

| Gesetz | Vorhersage | Gestaltungsregel | Prüfung am Bildschirm |
| --- | --- | --- | --- |
| Merkmals- und Konjunktionssuche (Treisman & Gelade, 1980) | ein Ziel, das in einem Merkmal einzigartig ist, wird parallel gefunden; eines, das sich nur durch eine Kombination unterscheidet, seriell Element für Element | mache das, was gefunden werden muss, in einer Dimension einzigartig — eine gefüllte Form zwischen Konturen, nicht ein farbiger Kreis zwischen farbigen Quadraten | Labels unscharf stellen: bleibt das Ziel mit einem Blick findbar? |
| Hick–Hyman (Hick 1952; Hyman 1953) | die Entscheidungszeit wächst mit log₂ gleich wahrscheinlicher, unterscheidbarer Optionen; jede Verdopplung fügt ein etwa konstantes Inkrement hinzu | 5±2 echte Optionen auf dem ersten Bildschirm; der Rest geht in eine zweite Entscheidung statt alles zu verkleinern | zähle die Bedienelemente im ersten Viewport, die „was jetzt?" beantworten |
| Fitts (1954) | die Bewegungszeit wächst mit dem Verhältnis aus Distanz und Zielgröße, log₂(2D/W) | Hauptziele ≥ 44×44 CSS px (24×24 ist das WCAG-2.2-Minimum, 44–48 die Plattformkonvention); Zusammengehörendes nah; Destruktives abseits des Hauptpfads | erreiche die Hauptaktion auf einem 390-px-Schirm mit dem Daumen; miss den Abstand des Paars, das verglichen wird |
| Miller und Cowan | die Spanne liegt bei etwa 7±2, der kapazitätsbegrenzte Fokus hält aber etwa 4 Chunks (3–5) | pro Ansicht in 3–5 bedeutungsvolle Gruppen bündeln; nur nach einer Bedeutung bündeln, die die Nutzerin schon hat | zähle Gruppen, nicht Elemente; lässt sich jede Gruppe in zwei Worten benennen? |
| Von Restorff (1933) | in einer homogenen Menge wird das eine abweichende Element am besten erinnert | höchstens 1–2 Betonungen pro Ansicht; wenn drei schreien, ist nichts isoliert | kneife eine Sekunde die Augen zusammen: was siehst du als einziges? Sind es zwei, wähle |
| Serielle Position | erstes und letztes Element einer Folge werden am besten erinnert, die Mitte geht verloren | die sichere Standardaktion und den Ausweg an die Enden von Liste oder Navigation | nimm ein mittleres Element: in unter zwei Sekunden auffindbar? |
| Peak–End (Cockburn, Quinn & Gutwin, CHI 2015) | erlebte Erfahrung folgt Höhepunkt und Ende gemeinsam; nur eines zu ändern änderte die Präferenz in ihrer Studie nicht, und alle Folgen verlangten denselben Gesamtaufwand | gestalte den Abschluss- und den Fehlerwiederherstellungs-Bildschirm so sorgfältig wie den ersten | fotografiere den letzten Bildschirm des Ablaufs und seinen schlechtesten Zustand; würdest du einen allein ausliefern? |
| Zeigarnik (1927) | unterbrochene, unerledigte Aufgaben bleiben im Kopf | zeige, was übrig ist, nicht nur, was fertig ist; Fortschritt ehrlich | sagt der mehrstufige Ablauf „3 von 5" oder zeichnet er nur einen Balken? |
| Doherty-Schwelle (Doherty & Kelis, 1982) | eine Antwort unter etwa 400 ms hält Aufmerksamkeit und Fluss; 0,1 s wirkt sofort, 1 s hält den Faden, 10 s verliert ihn (Nielsen, 1993) | jede Betätigung sofort mit einem gedrückten Zustand quittieren; ab 1 s Fortschritt und Abbruchmöglichkeit zeigen | drücke das langsamste Bedienelement und miss, wie lange es gedrückt aussieht |
| Ästhetik–Usability (Kurosu & Kashimura, 1995; Tractinsky, 1997) | attraktive Oberflächen werden als nutzbarer bewertet, als sie sind | behandle Schönheit als Maske über Defekten: Aufgabenerfolg getrennt prüfen und nie aus dem Feinschliff ableiten | bitte einen Erstbetrachter, die Aufgabe zu erledigen, nicht das Aussehen zu bewerten |
| Kognitive Last (Sweller; Split-Attention-Effekt) | zusätzliche Last entsteht, wenn Getrenntes integriert werden muss oder wenn sich Information redundant wiederholt | Label, Einheit und Fehler auf dem Bedienelement halten, das sie beschreiben; wiederholte Legenden entfernen; Last mit validierten Verfahren messen (Darejeh, Marcus, Mohammadi & Sweller, 2026, Human Factors), nicht raten | gibt es auf dem Bildschirm eine zweite Kopie von etwas anderem auf dem Bildschirm? |

**Was gemessen ist und was abgeleitet.** Hier mischen sich vier Evidenzarten unterschiedlicher Stärke. Auf echten Oberflächen gemessen: Brumby & Zhuangs Gruppierungskosten, Burchs Pfade, Zhengs kombinierter Gewinn, Cockburns Peak–End, Mas Überlappungshierarchie. In psychologischen Laboren mit Nicht-UI-Material gemessen: Hick, Fitts, Miller und Cowan, von Restorff, Treisman, serielle Position, Zeigarnik. Praktische Konvention, kein Befund: 44-px-Ziele, die 400-ms-Schwelle, 4,5:1 Kontrast. Gestaltungsableitung aus einem Laborbefund: einen Fortschrittszähler zeigen, weil Unerledigtes im Kopf bleibt. Sag, worauf du stehst, wenn du eine Entscheidung begründest, und befördere keine Ableitung zur Messung.

## 4. Struktur vor dem Code erkunden

Bei einer substanziellen Änderung vergleiche einen Ausgangszustand und mindestens zwei sinnvolle Richtungen mit **demselben** echten Inhalt und Zustand. Variiere die Struktur — nicht nur Akzentfarbe, Radius, Schrift oder Abstand. Ist die Aufgabe eng, vergleiche eine gezielte Änderung mit dem Ausgangszustand. Sag für jeden Kandidaten, was leichter zu sehen wird, was schwerer zu entdecken sein könnte und wie man den Unterschied erkennt. Wähle eine Richtung oder behalte den Ausgangszustand; kombiniere nicht standardmäßig alle Ideen.

Gib jeder Richtung eine andere **Design-These**: editoriale Hierarchie, instrumentartiger Arbeitsplatz, taktile Oberfläche oder eine andere, in diesem Produkt verwurzelte Metapher. Die These muss mindestens drei von fünf ändern: Schriftgradsystem, Kompositionsachse, Dichte, Bildnutzung und Hauptinteraktion. Abschnitt 5 nennt die drei Thesen und die konkreten Entscheidungen, die jede mit sich bringt.

### Pflichtprüfung struktureller Divergenz

Fülle diese Tabelle, bevor du eine Richtung renderst. Ist eine Zeile auf beiden Seiten gleich, ist diese Achse noch nicht gestaltet — ändere sie oder verwirf die Richtung. Jede Achse ist außerdem ein Gesetz aus Abschnitt 3 in Verkleidung, eine Änderung hier ändert also Entscheidungszeit, Reichweite oder erinnerte Form.

| Achse | Richtung A | Richtung B | Bewegtes Gesetz |
| --- | --- | --- | --- |
| Spalten im ersten Viewport | | | Hick, Bündelung |
| Ort der Hauptaktion (im Inhalt, daneben angedockt, feste Leiste, inline im Satz) | | | Fitts |
| Dichte über der Falz (sichtbare Elemente oder Zeilen) | | | Cowan, Merkmalssuche |
| Interaktionsmetapher (drücken, umschalten, ziehen, scrollen, keine) | | | Fluss, Peak–End |
| Containermodell (Karten, eine gemeinsame Fläche, offener Text mit Linien) | | | gemeinsame Region |

Dann führe den Graustufen-Blocktest bei 390 px und in Desktopbreite aus: Farbe entfernen, dann Radius. Lesereihenfolge, Gruppengrenzen und Lage der nächsten Aktion müssen sich im Paar weiterhin unterscheiden. Ein Paar, das nur ein Skelett umfärbt, umtypografiert oder umrundet, fällt durch und ist keine zweite Richtung. Halte Bestehen, Durchfall und die eine behaltene Idee aus der verworfenen Richtung fest.

### Band-Rhythmus

Ein Paar kann diese Tabelle bestehen und trotzdem mit einem gemeinsamen Defekt herauskommen: Jede Sektion beginnt an derselben linken Kante, in derselben Dichte, in einer Spalte, sodass die Seite als Liste von Blöcken gelesen wird und nicht als Folge von Ideen. Leg den Rhythmus vor dem Rendern fest, indem du die Seite als Bänder skizzierst — eine Zeile pro Sektion mit Position der Überschrift, Spaltenzahl und Dichte — und jedem Band die Komposition gibst, die seine Aufgabe verlangt:

| Was die Sektion tut | Komposition | Warum diese |
| --- | --- | --- |
| sagt eine Sache und hört auf (ein Launch, ein einzelnes Ergebnis, der Abschlussrahmen) | zentriert, schmales Maß | Symmetrie liest sich als Ankunft; das Auge bekommt ein Objekt |
| ist der Ort, an dem der Nutzer arbeitet (eine Tabelle, eine Karte, ein Live-Board, ein Vergleichswerkzeug) | Werkbank über die volle Breite, Ränder genutzt | der Arbeitsraum verdient die Breite, und Ränder würden ihn einengen |
| listet Gleichrangige (Funktionen, Spezifikationen, ein Katalog, eine Reihe) | Raster mit drei oder vier Spalten | Ähnlichkeit und Anzahl, parallel gelesen |
| stellt zwei Dinge gegeneinander oder eines über seinen Beleg (vorher/nachher, Text neben Beweis, Detail neben Kontext) | asymmetrische Teilung, 1:2 oder 2:1 | ungleiches Gewicht sichtbar gemacht; das Paar sitzt mit einem Blick |
| gibt Luft zwischen lauten Bändern (eine Notiz, eine Anweisung, ein Hinweis) | eine Spalte, breite Ränder, geringe Dichte | Ruhe ist auch eine Komposition |

Lies die Skizze dann auf Monotonie: Teilen drei aufeinanderfolgende Bänder Position der Überschrift, Spaltenzahl und Dichte, tut mindestens eines eine Aufgabe, die seine Komposition verneint. Abwechslung um ihrer selbst willen ist der andere Fehler — Mitte, links, Mitte, links ohne Grund ist ein Muster, kein Rhythmus; jeder Wechsel muss beantworten, was die Sektion tut. Eine Richtung darf eine Spalte bewusst halten, eine editoriale Lesart tut das, aber dann muss die Variation in Maß, Dichte und Linie zwischen den Bändern wandern, und sie muss sichtbar bleiben. Prüf die Bandkarte noch einmal bei 900 und 430 px, wo eine Teilung zusammenfällt und ein Raster eine Spalte verliert: Der Rhythmus muss den Reflow überleben, nicht nur den Desktop.

Luft ist ein Anteil, kein Rest. Ein Band, das seine Höhe von Kante zu Kante füllt, liest sich gedrängt, so gut es auch gruppiert ist, und eine Seite, die jedes Band um denselben Betrag polstert, liest sich gleichmäßig gepolstert. Leg das Verhältnis vor den Pixeln fest: ein Band, das eine Sache sagt, liegt bei etwa 8:2 oder 7:3 von Inhalt zu Luft, eine Arbeitsoberfläche gewinnt 9:1, und ein Band, das nur ein Atemzug ist, ist fast ganz Luft. Was scheitert, ist das gleiche Verhältnis überall: 6:4 in jedem Band ist die Dichte einer Seite, die niemand entschieden hat. Lies den Anteil Band für Band am Render ab und prüf, ob die Luft dort liegt, wo die Komposition sie braucht: unter einer Überschrift, nicht darüber.

### Leseschwerkraft: Z, F und die Brachencken

Das Auge tritt dort ein, wo das Lesen beginnt, und verlässt die Fläche dort, wo es aufhört — oben links hinein, unten rechts hinaus — und die Diagonale dazwischen trägt den ersten Durchgang. Das Gutenberg-Diagramm nennt diese beiden Ecken den primären optischen Bereich und den Terminalbereich und die beiden, die die Diagonale überspringt, oben rechts und unten links, die Brachencken. Es stammt aus dem Zeitungssatz und ist eine typografische Konvention, keine Messung: Blickverfolgung auf echten Seiten zeigt Sprünge, Rücksprünge und Menschen, die direkt zu dem gehen, wofür sie gekommen sind. Lies es als den Weg, den die Struktur einer Seite vorgibt, wenn nichts anderes zieht, und als den Grund, warum etwas abseits dieses Wegs seinen Platz verdienen muss. Was es tatsächlich vorhersagt, ist am Render prüfbar.

Zwei Muster, je nachdem, wie viel zu lesen ist:

- **Z** für eine Seite mit einer Botschaft und einer Aktion: Marke oder erste Aussage oben links, das zweite Wissenswerte oben rechts, die Diagonale durch die Mitte, und die Aktion, mit der das Lesen endet, unten rechts. Jede Ecke trägt ein Element; die Mitte der Diagonale ist der eine Ort, an den kein konkurrierender Block gehört. Registrierung, Launch, ein einzelnes Ergebnis, ein leerer Zustand und eine Bestätigung sind Z-Seiten.
- **F** für eine Seite, die überwiegend Text, Liste oder Feed ist: zwei waagerechte Durchgänge oben — die Überschrift, dann die erste Zeile Substanz — und danach ein senkrechter Durchlauf an der linken Kante entlang, der nur den Zeilenanfängen folgt. Die linke Spalte trägt deshalb Überschriften, Beschriftungen und das, was eine Zeile von der nächsten unterscheidet, und eine Zeile muss aus ihren ersten 40 Zeichen lesbar sein. Eine Tabelle mit Zeilenbeschriftungen rechts, eine Kartenliste mit zentrierten Titeln oder eine Preisspalte, die den Blick vom zugehörigen Namen wegzieht, geben den stärksten Scanweg für nichts aus.

Beide betreffen den ersten Bildschirm; sobald gescrollt wird, ist der Bandrhythmus oben die stärkere Struktur. Spiegle beide für Schriften von rechts nach links und prüf es an jedem Umbruchpunkt, der zwei Spalten in eine faltet: eine Z-Seite bei 1280 wird bei 390 eine Spalte, wo die Reihenfolge die einzige Unterscheidung ist, also bleibt das Element, das unten rechts stand, im DOM und in der Tabfolge zuletzt.

Prüfung: Kneife die Augen am ersten Bildschirm zusammen und folge der Diagonalen — kreuzt sie das Element, das zuerst gefunden werden muss, und endet sie auf der Aktion? Verdecke dann den Lauftext einer F-Seite und lies nur ihre linke Kante: Sagen die Überschriften allein, was die Seite ist? Ein Element in einer Brachecke ist kein Fehler, wenn es nicht konkurrieren soll — ein Sprachumschalter, ein rechtlicher Hinweis, ein Statusabzeichen, ein zweiter Ausweg; es ist einer, wenn es den einzigen Handlungsaufruf trägt oder den Preis.

## 5. Visuelle Handwerklichkeit und taktile Richtung

Gruppierung entscheidet, wohin Dinge kommen; Handwerklichkeit entscheidet, ob das Ergebnis es wert ist, angesehen zu werden. Wähle eine These pro Richtung und trage sie durch alle fünf Parameter — zwei zu mischen erzeugt die sichere Mitte, die generisch wirkt.

**Editorial.** Eine bemessene Spalte, Randnotizen, ein großer typografischer Sprung, Haarlinien statt Kästen, geringe Dichte, Farbe als Tinte. Interaktion ist Lesen: Anker, Fußnoten, aufklappbare Belege. Gut für Text, Dokumentation, Archive, alles, wo der Text das Produkt ist.

**Instrument.** Strenges Raster, kleine Mono-Labels, Bedienelemente aus demselben Material geprägt, dichte Daten, harte Ausrichtung, keine dekorative Rundung. Interaktion ist Bedienen: Schalter, Segmentsteuerungen, Tasten, ein Drehregler, der den Zustand ändert. Gut für Werkzeuge, Dashboards, Vergleichsansichten, alles, worin der Nutzer arbeitet.

**Taktil-flüssig.** Ein warmer neutraler Grund, eine gesättigte Materialfarbe, weich extrudierte Flächen, konzentrische Rundung, Federbewegung, sichtbar einsinkende Bedienelemente. Interaktion ist Berühren: drücken, ziehen, gießen. Gut für Verbraucher-Apps, Onboarding, alles, was sich in der Hand anfühlen soll.

Welche These auch immer, halte diese Untergrenzen. Jede ist ein Wahrnehmungsmechanismus, keine Stilvorliebe:

- **Flächenhierarchie ohne Rahmenlärm.** Trenne Ebenen durch Ton und Schatten, nicht durch 1-px-Konturen: Ein Rahmen ist eine Aussage über gemeinsame Region, Ton ist Tiefe ohne Zugehörigkeit. Zwei Höhen reichen: erhöht (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) und vertieft (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Töne Schatten warm; schwarze Schatten auf warmem Grund wirken wie Schmutz. Höchstens zwei Haarlinien pro Bildschirm, und nur wo eine Tabelle oder ein Abschnittsbruch sie braucht.
- **Konzentrische Geometrie.** Große Flächen 20–28 px, kompakte Bedienelemente 12–16 px, wählbare Pillen 999 px. Der Radius des Kindes ist der des Eltern-Elements minus den Abstand dazwischen, damit die Kurven als eine durchlaufende Kante gelesen werden (gute Kontinuität) und nicht als zwei konkurrierende Bögen. Eine Rundungsstufe pro Verschachtelungsebene; 8 px überall ist das Kennzeichen eines undefinierten Systems.
- **Typokontrast.** Display mindestens 2,5× des Fließtexts, Tracking −0,02 bis −0,05 em über 32 px, Zeilenhöhe 1,5–1,65, Zeilenlänge 42–66 Zeichen, Mono nur für Labels, Zahlen und Bezeichner. Zwei Größen, die sich um weniger als 20 % unterscheiden, lesen sich weder als neue Ebene noch als dieselbe Zeile: meist ein Fehler.
- **Farbe als Material.** Ein Grund, der weder `#fff` noch neutrales Grau ist, eine Tinte, die nicht `#000` ist, ein Akzent aus einem Material (Ton, Glasur, Mineral, Tinte) statt des Standard-UI-Orange. Ein semantisches Paar für Aufmerksamkeit und Erfolg, kein dritter Akzent. Ein Akzent ist auch der Isolationseffekt auf der Farbskala: alles betonen heißt nichts betonen.
- **Drückbar heißt drückbar.** Was ein Finger trifft, wirkt erhaben und sinkt beim Drücken ein: `scale(.97)` mit 1 px nach unten und engerem Schatten, 120–160 ms — schnell genug, um den Druck innerhalb der 400-ms-Schwelle zu quittieren. Hover hebt 1–2 px in 180 ms. Bewegung nutzt eine Feder oder `cubic-bezier(.22,1,.36,1)` zwischen 180 und 260 ms; `prefers-reduced-motion` respektieren und nie animieren, was den Fokus bewegt.
- **Abstandsrhythmus.** Eine Skala mit fünf bis sieben Stufen (4, 8, 12, 20, 32, 52). Nähe liest sich nur, wenn der Abstand zwischen Gruppen den inneren übersteigt, halte das Verhältnis also bei 2:1 oder mehr; die Skala ist das Instrument, das das Verhältnis sichtbar macht.

### Zurückhaltung ist nicht Belanglosigkeit

Den Slop zu entfernen macht den Bildschirm nicht; es hört nur auf, dass er eine Vorlage ist. Eine Seite, die das Dekor weglässt, ohne Spannung an seine Stelle zu setzen, liest sich als erster Entwurf — fast schwarzer Grund, drei Haarlinien, eine linksbündige Spalte, kein Objekt —, und sie scheitert aus demselben Grund wie ein Drei-Karten-Raster: niemand hat etwas entschieden. Zurückhaltung heißt Abwesenheit von Lärm, nicht Abwesenheit von Kontrast. Halte den Lärm draußen und setze die Spannung dorthin, wo das Auge zuerst landet.

Drei Spannungen, jede auf dem ersten Bildschirm gemessen, keine davon eine Stiloption:

| Spannung | Was du baust | Wie du sie am Render abliest |
| --- | --- | --- |
| Extremes Typomaß | wo der erste Bildschirm eine Botschaft trägt, Display bei 4× Fließtext oder mehr, und der Sprung komponiert, statt dass eine Überschrift über einem Absatz ruht | größte Größe ÷ Fließtextgröße (`audit.mjs --render` meldet sie als displayRatio); unter 2,5× trägt eine Größe zwei Gewichte |
| Asymmetrie und Dichte | ein Band nahe 8:2 Inhalt zu Luft, eine Arbeitsfläche nahe 9:1, eine Teilung von 1:2 oder 2:1, die bei 390 px noch ungleich ist, eine dichte Region neben einer stillen | die beiden Spaltenbreiten als Verhältnis, Zeilen pro Band, ob das Verhältnis den Breakpoint überlebt |
| Ein lebendes Medium | eine Fläche, die antwortet: Licht aus einer echten Richtung, Korn, das sich mit dem Scrollen verschiebt, ein Schatten, der länger wird, während das Objekt sich hebt, eine Feder, die um zwei oder drei Pixel überschwingt | nenne die Eigenschaft, die sich ändert, und ihren Antrieb — Zeiger, Scrollen, Zeit oder Daten |

Ein Formular, eine Quittung oder ein Dokument verdient das dritte ebenfalls — Papierkorn, Tinte, die an einer gedrückten Kante zusammenläuft, ein Feld, das sich setzt statt zu schnappen. „Nichts bewegt sich, weil das Thema ernst ist“ ist nur als geschriebener Satz in `DESIGN.md` erlaubt, der benennt, was die Stille für dieses Thema tut, und dann tragen die anderen beiden Spannungen den ersten Bildschirm allein. Keine der drei kauft eine Ausnahme von Kontrast, Fokus oder Zielgröße: die Spannung ist Komposition, und eine Leitplanke biegt sich nicht für Komposition.

### Farbanteil: 60–30–10, und der Akzent unter einem Zehntel

Farbe wird als Fläche gelesen, bevor sie als Farbton gelesen wird, also zählt mehr, wie viel jede einnimmt, als welche zusammenpassen. Die Regel aus Druck und Innenarchitektur ist 60–30–10: rund 60 % ein dominantes Neutral oder ein Grund, 30 % ein tragender Ton, 10 % der Akzent. Ein ruhigeres 70–25–5 ist dieselbe Regel für eine Seite, die zurückhaltend statt lebhaft wirken soll. Beides sind Konventionen. Keine Konvention ist der Mechanismus dahinter — die Kraft des Akzents ist seine Seltenheit, der Isolierungseffekt aus Abschnitt 3 — und eine Seite verliert sie, ohne dass etwas kaputt aussieht.

In der UI liest man die Bänder gegen die gemalte Fläche, nicht gegen die Zahl der Elemente.

| Band | Anteil | Was dort liegt | Was kaputtgeht, wenn es abdriftet |
| --- | --- | --- | --- |
| Grund | 60–70 % | der Seitengrund, die größten Flächen, der Lauftext | unter etwa 55 % bleibt keine Ruhe und jeder Block konkurriert |
| Träger | 25–30 % | Karten, Leisten, Kopfzeilen, Sekundärtext, getönte Füllungen | vier oder fünf Trägertöne sind eine Palette, die niemand gewählt hat |
| Akzent | 2–10 % der Farbe der Seite, als Fläche unter 1 % | das eine, worauf zu handeln ist, dazu die wenigen Stellen, an denen der Ton zu Recht wiederkehrt: der aktive Zustand, eine Diagrammreihe, eine Illustration, die Linie, die einen Abschnitt markiert | über etwa 12 % ist der Akzent ein zweiter Grund und zeigt auf nichts mehr |

Flächenanteil und Farbanteil sind zwei verschiedene Zahlen, und in dieser Lücke wird die Regel falsch angewandt. Ein Primärbutton von 120×40 in einem 1440×900-Fenster ist 0,4 % des Bildschirms; der Akzent einer UI ist überwiegend Typografie, eine Linie, ein Symbol und ein Bedienelement, und zusammen sind sie ein paar Prozent dessen, was das Auge als Farbe liest. Die nützliche Hälfte ist also die Obergrenze — ein Akzent, der ein Zehntel der Seite deckt, ist kein Akzent — und die Untergrenze gilt nur dort, wo Farbe die Komposition ist: ein Datenbildschirm, ein Diagramm, eine Markenfläche, eine Illustration. Eine Seite, deren einziger Akzent ein Primärbutton ist, befolgt die Regel, sie bricht sie nicht. `scripts/measure.js` berichtet den Flächenanteil des ganzen Dokuments; schätz ihn nicht aus dem Stylesheet, wo ein Button zu 100 % Akzent ist.

Wähle das Schema nach der Aufgabe, nicht nach dem Geschmack.

| Schema | Was es tut | Wofür | Worauf achten |
| --- | --- | --- | --- |
| Komplementär | gegenüberliegende Töne, maximale Trennung bei gleicher Helligkeit | ein lauter Akzent auf ruhigem Grund, eine Warnung, die nicht übersehen werden darf | nur im Akzentmaßstab: zwei große Komplementärflächen vibrieren und ermüden, und kleiner Text scheitert zuerst am Kontrast, in welchem der beiden Töne auch immer |
| Monochrom | ein Ton, in Helligkeit und Chroma variiert | datendichte Bildschirme, Diagramme, langes Lesen, ein System, das auf viele Komponenten wachsen muss | die Hierarchie ruht dann allein auf der Helligkeit — prüf sie in Graustufen und halte 4,5:1 für den Lauftext |
| Analog | benachbarte Töne | ruhige, warme, zusammenhängende Produktoberflächen | Figur und Grund driften gemeinsam; trenn sie über die Helligkeit, nicht über den Ton |
| Triade | drei gleichmäßig verteilte Töne | verspielte, kindliche, redaktionell laute Bildschirme | einer der drei ist der Akzent und die anderen zwei leben in den 30 %; drei in Akzentstärke sind ein Karneval |

Der Ton trägt nie allein Bedeutung (Abschnitt 2.3), und kein Anteil in diesem Abschnitt geht vor Kontrast: ein 5-%-Akzent, der Text trägt, braucht weiterhin 4,5:1 gegen das, was dahinter liegt. Im dunklen Thema halten die Bänder, aber der Akzent braucht mehr Chroma und etwas mehr Fläche, um mit demselben Gewicht zu lesen, und ein Grund, der einige Grad zum Farbton des Akzents getönt ist, hält ein dunkles Paar zusammen.

### Ein Mechanismus, an den man sich erinnert

Eine Informationsliste mit einem schlichten `<input>` unter jeder Zeile ist ein Schema im Stylesheet: nichts daran lehrt den Leser etwas, das der Text nicht schon gesagt hätte. Benenne vor dem Layout die eine Sache, die diese Seite tut und keine Vorlage könnte, gebaut aus dem Material des Themas:

| Die Seite handelt von | Ein Mechanismus aus ihrem Material |
| --- | --- |
| Klang | die Eingabe wird gehört, bevor sie bestätigt wird: der Wert klingt als Ton zurück, und das Feld zeigt seine eigene Wellenform |
| Tiefe, Geologie, Archiv | Scrollen ist der Aushub: jedes Band bewegt sich in eigenem Tempo, und die Naht der Schicht darüber bleibt an der Oberkante sichtbar |
| Licht, Optik, Bildschirme | der Zeiger ist die Lichtquelle: Flächen werden von dort beleuchtet, wo er ruht, und ein gedrücktes Bedienelement behält seinen Schatten in dieser Richtung |
| Gewicht, Fracht, Geld | die Summe ist das Objekt: sie zu ziehen verteilt sie auf Zeilen, und die Zeilen verformen sich unter dem, was sie tragen |
| Text, Akten, Recht | der Rand ist der Mechanismus: eine an Ort und Stelle geöffnete Klausel verengt die Zeilenlänge, statt die Seite zu verdecken |

Drei Bedingungen halten ihn: er ist **bedienbar oder informativ** — das einzige Merkmal einer Merkmalssuche, kein Ornament, das darüber gemalt ist; er **funktioniert ohne Zeiger**, Tastatur und Touch erreichen denselben Zustand, und reduzierte Bewegung zeigt diesen Zustand, statt ihn zu entfernen; und er **läuft auf dem echten Inhalt**, nicht auf einem Demo-Array, das beim ersten leeren Zustand zusammenfällt. Einer pro Seite: ein zweiter Mechanismus konkurriert mit dem ersten, und der Leser behält keinen. Er steht vor dem Code in `DESIGN.md`, mit einem Satz dazu, was er für den Nutzer ändert — „die Sachbearbeitung sieht die Summe wandern, während sie verteilt, deshalb zeigt sich eine vertippte Zeile vor dem Absenden“. Hat das Briefing wirklich nichts, woraus ein Mechanismus entstehen kann, muss dieser Satz es sagen; eine Seite über Karten, Geld, Zeit, Klang, Licht, Text oder Körper hat fast immer eines.

### Bewegung ist Zustand, nicht Dekoration

Ein Zustand, der ohne Übergang erscheint, liest sich wie ein Seiten-Reload, und ein Auftritt auf jedem Band liest sich wie ein Stock-Template. Übergänge gehören dorthin, wo etwas, das der Nutzer getan oder die App herausgefunden hat, sichtbar wird, und ihr Timing folgt dem Ereignis:

- **Ein Wechsel** (Tab, Filter, Schritt, Segment, Akkordeon) bringt das neue Panel von der Seite herein, auf der es lebt, 180–260 ms, während das alte in derselben Bewegung geht. Scroll und Fokus bleiben, wo sie waren. Ein Crossfade, wo ein Schieben gemeint war, verbirgt, aus welcher Richtung der Inhalt kam.
- **Eine Messung** (Fortschritt, Upload, eine laufende Summe) interpoliert den Wert, den sie wirklich hat. Ein Balken, der auf 60 % springt und stehen bleibt, ist eine Dekoration des Fortschritts, und ein Spinner über 1 s braucht ein Statuswort.
- **Eine Folge mit Teilen** (ein Gate, das aufgeht, ein Schloss, das löst, eine Schublade, die sich entfaltet) ordnet sie in kausaler Reihenfolge, jeder Teil im Band von 180–260 ms oben, insgesamt 300–500 ms. Das ist der Peak des Bildschirms, also die einzige Stelle, an der die zusätzlichen hundert Millisekunden es wert sind.
- **Eine Ablehnung** (falscher Code, blockiertes Absenden) antwortet einmal, unter 400 ms, mit einer Marke, die bleibt. Ein Feld, das weiter zittert, ist eine Animation, kein Fehlerzustand.
- **Ein Auftritt** ist höchstens einer pro Seite, auf dem Objekt, um das es geht, und nie einer, der Inhalt unsichtbar hält, bis dorthin gescrollt wird. Ein Fade-in auf jeder Sektion ist dieselbe Geste wiederholt, und es verzögert genau das, was zuerst gelesen werden sollte.

Animiere `transform` und `opacity`; halte `height`, `width`, `top` und `margin` aus Interaktionspfaden heraus. Unter `prefers-reduced-motion: reduce` wird jeder Übergang ein sofortiger Zustandswechsel, der den Endzustand trotzdem zeigt: nie ein fehlender Zustand und nie dieselbe Dekoration in schnellerer Schleife. Dann prüfe: Benenne jeden Übergang, den der Nutzer nicht ausgelöst hat, und gib ihm einen Satz oder entferne ihn, und drücke die Hauptaktion und die beiden Zustandswechsel daneben, um zu sehen, ob sich überhaupt etwas bewegt.

## 6. Abschluss-Gate: Konvergenz und die Standard-Tells

Alles, was ein Modell hinzufügt, weil es ein Modell ist, wird hier einmal geprüft, am gerenderten Bildschirm.

### Anti-Konvergenz-Regel

Liste vor dem Ausliefern die Standardergebnisse, die dieses Briefing ohne Entscheidung produzieren würde — bei einer Landingpage meist: geteilter Hero mit Demo-Panel rechts, drei Feature-Karten, Gradienten-Pillen-Button, Creme-Grund mit kursiver Serif-Betonung, eine Zahlenreihe ohne Quelle. Markiere, was unverändert überlebt. Überleben zwei oder mehr, ist der Bildschirm eine Vorlage mit anderen Worten, und die Richtung braucht eine echte strukturelle Entscheidung aus Abschnitt 4. Ein überlebender Standard ist nur erlaubt mit einem Satz darüber, welche Arbeit er hier tut, die eine schlichtere Alternative nicht leisten könnte; ein bewusstes Ornament, das den Ton des Produkts trägt, ist ein gültiger Grund, ebenso ein Bedienelement, das wirklich eine Pille ist.

### Die Palette kommt vom Produkt, nicht aus den Beispielen

Die zehn Richtungen in [references/example.md](references/example.md) und die Website dieses Repositories sind zehn Antworten, nicht die Palette der Skill. Cremefarbenes Papier, schwarze Tinte und der Ton-Akzent gehören zu diesem einen Produkt. Verwende sie nicht wieder — und keine Palette eines einzelnen Beispiels — es sei denn, Material, Licht oder Marke dieses Produkts geben denselben Grund. Lege Grund, Tinte, Akzent und Kontrast für jeden Bildschirm neu fest: ein Trading-Terminal in der Nachtschicht, ein Klinikformular am Mittag und ein Farbfächer einer Druckerei teilen keine Oberfläche. Wenn das Ergebnis mit einem der Beispiele verwechselt werden könnte, ändere Grund, Dichte oder Kompositionsachse.

### Die vier Standard-Tells

Diese vier erscheinen weit häufiger auf modellgemachten Bildschirmen als auf menschlichen. Liefere keines aus, ohne in einem Satz die Arbeit zu nennen, die es hier tut und die eine schlichtere Alternative nicht leisten könnte.

- **Eyebrow-Label.** Eine kleine Zeile in Großbuchstaben mit weitem Tracking über einer Überschrift, die wiederholt, was die Überschrift schon sagt. Im Slop-Trainingsset des Frontier-Design-Benchmarks von Contra Labs nutzen 93 % der KI-Seiten eines in mindestens der Hälfte ihrer Abschnitte, gegenüber 11 % der menschlichen Seiten. Trägt das Label echte Information — ein Datum, eine filterbare Kategorie, einen Live-Status —, zieh es in die Überschrift oder setz es in Lesegröße.
- **Kursives Wort in der Headline.** Ein Wort oder eine Wendung der Hauptheadline kursiv in Serif zur Betonung. Keines der menschlichen Golden Designs dieses Benchmarks tut das. Betonung kommt aus Formulierung, Strichstärke, Größe oder Zeilenumbruch.
- **Dekorative Abschnittsnummern.** `01, 02, 03` vor unabhängigen Abschnitten, die sie wie Schritte oder Seiten aussehen lassen. Keine menschliche Seite des Benchmarks nummeriert sie. Behalte eine Zahl nur, wo sie ein echtes Objekt, eine Reihenfolge oder einen Zustand bezeichnet.
- **Pfeile an Buttons und Links.** `→` oder `↗` am Ende einer Aktion. Der Pfeil verrät die Modellfamilie: eine setzt `→` auf 96 % ihrer Seiten gegen 46 % anderswo, eine andere `↗` auf 94 % gegen 12 %. Behalte `↗` nur für Links, die wirklich einen neuen Tab öffnen, mit barrierefreiem Hinweis, und `→` nur, wo die Richtung die Aktion ist.

Quelle: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (November 2026).

### Audit generischer Ergebnisse

Eine ordentliche Komposition kann austauschbar bleiben. In einem geschmacksgeführten Briefing prüfe vier Dimensionen getrennt: **Komposition** (wird jeder Abschnitt eine Karte, frag welche Grenze echte Zugehörigkeit ist), **Spezifik** (schreib jeden Text um, der auch zu einem anderen Produkt passen würde; ein Motiv aus dieser Domäne schlägt mehrere Floskeln), **Handwerk** (Typorythmus, Ausrichtung, Abstand und Kontrast über Zustände; die vier Tells oben auf demselben Bildschirm erneut anwenden) und **Abschluss** (leer, beschäftigt, Fehler, Wiederherstellung). Halte eine konkrete Änderung und ein bewusstes Behalten fest, einschließlich des Ornaments, das die einfachere Alternative schlägt.

Behalte genau ein unverwechselbares visuelles Gerät pro Bildschirm, abgeleitet aus einem Objekt, Material oder Daten des Produkts: den Mechanismus aus Abschnitt 5, wo die Seite einen verdient, und ein Flächenzeichen — eine Linie, eine Textur, ein Farbband — nur dort, wo sie keinen verdient. So oder so muss es bedienbar oder informativ sein — das einzigartige Merkmal einer Merkmalssuche, nicht Dekoration darüber. Dann bewerte Handwerk und Nutzbarkeit getrennt: Typorythmus, Ausrichtung, Zurückhaltung und Konsistenz über Zustände für das Handwerk; Hierarchie, Klarheit der Aktion, Barrierefreiheit und Aufgabenfluss für die Nutzbarkeit. Ein visuell aufregender Kandidat, der eine kritische Aufgabe bricht, gewinnt nicht — behalte seine eine starke Idee für eine Überarbeitung, statt den ganzen Entwurf auszuliefern.

## 7. Die gewählte Richtung prüfen

Bei substanzieller visueller Arbeit führe die verpflichtende [visuelle Prüfschleife](references/visual-review.md) aus: Referenzbildschirme wirklich ansehen, zwei strukturelle Richtungen mit passendem Inhalt rendern, rein kosmetische Änderungen verwerfen, korrigieren und neu rendern. Lassen sich Bilder oder ein Browser nicht prüfen, markiere die visuelle Prüfung als ungeprüft; Quelltext, DOM-Prüfungen und erstellte Screenshots zählen nicht. Bevor du eine substanzielle Gestaltung oder einen Slop-Durchgang für fertig erklärst, wende das Abschluss-Gate in jenem Dokument an. Ein funktionaler Durchlauf, ein sauberer Detektor oder ein gespeicherter Screenshot bestehen das visuelle Gate nicht allein.

Miss, behaupte nicht. Führe diese billigen Prüfungen am gerenderten Bildschirm aus und notiere das Ergebnis: **erster Blick** (auf welchem einen Objekt landet das Auge?), **Augen zusammenkneifen** (welche Gruppen überleben?), **Graustufen** (bleiben die gewollten Grenzen ohne Farbe?), **zählen** (Regionen, Betonungen, konkurrierende Akzente, Optionen im ersten Viewport), **Zeit** (wie viele Millisekunden, bis das langsamste Bedienelement gedrückt aussieht?).

- Prüfe die Kernaufgabe, den Rückweg oder das Rückgängig und die relevanten Zustände leer, ladend, Fehler und abgeschlossen. Betrachte die gerenderte Seite, nicht nur ihre Quelle. Prüfe schmale Breite und vergrößerten Text: feste Bedienelemente, die Inhalt verdecken, Umbruch- und Scrollfallen, verlorener Fokus. Übe Tastaturbedienung, sichtbaren Fokus, Hinweise ohne Farbe und reduzierte Bewegung, wo relevant. Ein Fokusring in Grundfarbe auf einer dunklen Fußzeile ist ein gescheiterter Ring.
- Stelle eine beobachtbare Frage: „Welche Aktion wirkt als nächste?", „Zu welchem Bedienelement gehört dieser Status?", „Kann ich abschließen, ohne die Wiederherstellungsaktion zu verpassen?". Vergleiche bei gleichem Inhalt, Zustand und Viewport. Berichte Beobachtetes getrennt vom Urteil der Prüferin oder einem vorgeschlagenen Nutzertest. Haben keine unabhängigen Nutzer teilgenommen, nenne den Vergleich keine Usability-Studie und behaupte keinen gemessenen Nutzervorteil — eine zitierte Studie ist Evidenz über ihre Stichprobe, nicht über diesen Bildschirm.
- Behalte bestehende Produktidentität, Barrierefreiheit und Verhalten, außer die Anfrage verlangt Änderung. Bei hardwaregekoppelter UI bewahre Geometrie und Timing des funktionalen Signals und berichte visuelle und Echtgeräte-Prüfungen getrennt. Veröffentliche oder bearbeite eine bestehende Seite nicht allein für ein Design-Audit.
- **Führe den Selbst-Audit vor dem Bericht durch.** 1440 und 390 px sind zwei Punkte, nicht die Spanne: rendere auch 900, 768 und 430 px, wo Teilungen zusammenfallen, feste Leisten beißen und ein Raster eine Spalte verliert. Schneide die kleinen Bedienelemente bei 2× aus (Icon, Tab-Label, Chip, Fokusring, gedrückter Zustand) und vergleiche Grund- und Tintenwerte jedes Kandidaten: Drei Bildschirme, die auf demselben Creme landen, haben ihre Palette aus den Beispielen genommen, nicht aus dem Produkt. Behebe, was der Durchgang findet, rendere dieselben Zustände neu und berichte danach; der erste Render ist ein Entwurf.

Falls hilfreich, liefere: Problem des Ausgangszustands → zwei Richtungen und Abwägung → Empfehlung → Prüfungen und Grenzen. Siehe [Referenzrichtungen und Quellen](references/example.md) für zehn Richtungen und die oben zitierten Studien.

Für quellenbasierte Auswahl visueller Referenzen, Sichtbarkeit von Aktionen und Fokusübergaben nutze den [Prüfleitfaden](references/review-playbook.md). Bei engen Korrekturen und Arbeit an bestehenden Systemen ohne offene visuelle Frage bleibt externe Recherche optional.

## 8. Kantenpräzision: Details messen

Ein Screen kann richtig gruppieren und an den Kanten trotzdem nachlässig wirken, wo 1–2 px als Schlampigkeit gelesen werden, die niemand benennen kann. Die folgenden Korrekturen sind Arithmetik, kein Geschmack; [references/ariakit-patterns.md](references/ariakit-patterns.md) nennt Quellen, Herleitungen und was daraus nicht übernommen werden sollte.

- **Gleiche Tinte, nicht gleiches Padding.** Die Zeilenbox ist `1lh` hoch, ihre Versalien `1cap`: gleiches Padding lässt oben mehr Luft als an den Seiten. Setze `--px: calc(var(--py) + (1lh - 1cap) / 2)` und `padding: var(--py) var(--px)`; ein Icon bekommt `margin-inline: calc(var(--py) - var(--px))`, weil es bis zu seiner Kante Tinte ist. Außerhalb des `@supports`-Blocks bleibt eine einfache Padding-Deklaration stehen.
- **Runde Enden nehmen Platz weg.** Jedes Ende einer Pille zieht `r(1 − π/4) ≈ 0,21r` ab. Gib dem Text so viel zusätzliches Innenpadding und nimm es dem Icon als negativen Rand zurück, sonst klebt das Label an der Kurve und das Icon gerät aus der Mitte; eine Pille nur mit Icon wird so zum Kreis.
- **Radien auf einen Mittelpunkt nesten.** `inner = outer − border − padding` (12 − 1 − 4 = 7). Unter `outer/2` hört die Subtraktion auf, der Radius geht zum eigenen Wert des Kindes zurück, vollständig bei `2 × outer`. Ein Radius auf allen Boxen verrät ein ungestyltes System, ein Radius je Ebene ein gemessenes.
- **Trefferflächen statt totem Raum.** Mit `gap` gehört der Raum zwischen zwei Controls der Liste: Hover stirbt dort, ein Klick tut nichts. Jedes Element außer dem ersten bekommt ein `::before`-Band genau in der Breite der Lücke, und die Außenseite runder Enden wird mitgedeckt. Ein destruktives Control erscheint nie nur beim Hover — es liegt sonst unter dem Zeiger, der schon dort war.
- **Hover-Absicht.** Ein Untermenü schließt, während der Zeiger darauf zugeht. Zeichne die Form vom Zeiger zu allen vier Ecken des Popups, zeichne sie bei jeder Bewegung neu und lass das Element unter einem ruhenden Zeiger nach 50 ms antworten (Verzögerung fällt ab etwa 55 ms auf; Deber et al., CHI 2015). Ein Dreieck versagt, wenn ein breiter Auslöser ein Popup darunter öffnet.
- **Formen, die CSS trägt.** Die Außenkurve eines Ordner-Tabs ist ein radialer Verlauf in Radiusgröße pro unterer Ecke, `:has()` stellt das Panel dort gerade, wo der erste Tab sitzt: kein SVG, kein Zusatzelement, kein JavaScript.

Führe den Audit vor dem Bericht aus. `node scripts/audit.mjs <Seite>` liest die Datei und ihre lokalen Stylesheets, `--render` misst die gesetzte Seite, `--report` führt einen Bericht aus `scripts/measure.js` aus einem beliebigen Browser zusammen (beide Dateien liegen zwei Ebenen über diesem Ordner). Ein sauberes Ergebnis belegt nur die Prüfungen, die es ausgeführt hat: Es ersetzt nicht das visuelle Gate aus Abschnitt 7, und ein Rendering, das der Audit nicht gesehen hat, bleibt unverifiziert.

## 9. Mehragenten-Orchestrator

Wenn die Arbeit eine ganze Seite oder eine App-Hülle ist, wenn mehrere Abschnitte einen Rhythmus halten müssen und wenn mehr als ein Bauender oder Modell verfügbar ist, teile sie in vier Stufen und drei Gates, die Dateien übergeben statt Eindrücke. Ein Modell das Design entscheiden, seine Kanten spezifizieren, es animieren und sich selbst beurteilen zu lassen, erzeugt den Mittelwert, gegen den die früheren Abschnitte kämpfen: geteilter Hero, drei Karten, ein Akzent, jede Band am gleichen linken Rand, ein Fade auf allem und eine Überschrift, die zu jedem Produkt passen würde.

**Der Boden ist keine Uniform.** Halte die zwei Stärken getrennt, denn ihr Mischen macht einen disziplinierten Bau wie jeden anderen aussehen. Harte Leitplanken zählt Gate A und sie haben außer einem geschriebenen Satz keine Ausnahme: die vier Standard-Tells, ein Slop-Score unter 5 %, 4.5:1 Fließtextkontrast, ein sichtbarer Fokusring, kein horizontaler Scroll bei 360, Ziele von mindestens 24 px, kein Übergang auf Layout-Eigenschaften, ein Endzustand bei reduzierter Bewegung, DOM-Reihenfolge gleich visueller Reihenfolge. Alles andere ist Kreativfeld, von Gate B beurteilt und nie gedeckelt: Struktur, Schriftverhältnis und Sprünge, Grund und Material, Textur, Bewegungschoreografie, Dichte, das Signaturgerät, die Stimme des Textes. Eine Leitplanke hält die Seite benutzbar; sie entscheidet nie, wie die Seite aussieht, und „besteht den Lint“ ist kein Design-Grund. Ein kreativer Zug kauft nie eine Ausnahme. Teilen zwei Seiten Grund, Schriftfamilie und Erstbildschirm-Skelett, ist das Konvergenz, nicht Konsistenz.

**Slop-Score.** Eine Zahl dafür, wie viel der Seite generisch ist, auf der Skala der Slop-Detektoren: unter 5 % besteht die Seite. Score = Σ Signalgewichte ÷ (3 × Abschnitte) × 100. Label über der Überschrift, kursives Wort, dekorative Nummer und Pfeil wiegen 1, eine Überschrift aus dem generischen Lexikon 2, Vorlagentext wie „Everything you need“ oder „Built for modern teams“ 2, ein wiederholtes identisches Dreispalten-Kartenraster 3, ein Innenabstand und Radius auf jeder Fläche 2, ein Verlaufsklecks oder Violettblau-Hero als Hauptgerät 3, Fülltext, Stock-Iconfamilien, drei identische aufeinanderfolgende Bänder und dekorative Bewegung 1–2. Verboten, außer das Gebiet benutzt das Wort wörtlich: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, „the future of X“, „X, reimagined“. Ein Satz, der unverändert auf einer Wettbewerberseite stehen könnte, ist für sich ein Signal.

1. **Der Referenz-Scout** liest `design/REFERENCE_LOG.md` und schreibt `REFERENCE_SCOUT.md`: drei bis fünf wirklich geöffnete Referenzen, mindestens zwei neu im Journal und aus mindestens zwei Verzeichnissen (Landing-Galerien, Bewegungs- und Interaktionsnotizen, echte Produktabläufe, Komponentenspezifikationen), je mit Raster, Dichte, Typografie, Material, Interaktion, Bewegung, drei Gebietswörtern, einem Mechanismus zum Übernehmen und einem zum Verwerfen, und was alle teilen. Kein Layout, keine Richtung, kein Code. Zitiere keine Seite, die du nicht geöffnet hast.
2. **Der Art Director** schreibt `DESIGN_PLAN.md` und keinen Implementierungscode: drei Richtungen mit der Fünf-Achsen-Tabelle aus §4 und je einem riskanten Zug, die drei Extraktionen aus §1, den Kompromiss und die Wahl, die Bandkarte, Tokens mit Untergrenzen, jeden Zustand, ein Signaturdetail und seinen Mechanismus, ein Lexikon aus acht bis zwölf Gebietswörtern mit fünf verbotenen Wendungen, das Layout-Wiederholungsbudget — höchstens ein gleichförmiges Raster, keine wiederholte Bandkomposition, mindestens eine echte UI-Fläche —, die verbotenen Züge und die Konvergenz- und Slop-Prüfung mit geschätztem Score. Er erklärt Absicht, nicht Taktungen.
3. **Spezifikations- und Motion-Verantwortlicher laufen parallel** und übergeben gemeinsam: `CONTRACT.md` mit Tokenblock, Hülle, Primitiven, Breakpoints und Kantenarithmetik; `MOTION.md` mit jedem Ereignis, seiner Choreografie, seiner benannten Persönlichkeit und seinem Endzustand bei reduzierter Bewegung, im Besitz allen Bewegungscodes. Keiner ändert Komposition oder Text. Der Vertrag friert ein, wenn beide geliefert haben.
4. **Bauende**, zwei bis vier, bauen zuerst einen Pilotabschnitt, auditieren ihn und verteilen sich dann je eine Abschnittsgruppe gegen die drei Dokumente. Keiner fügt Farbe, Radius, Größe, Abhängigkeit, Keyframe oder Textzeile hinzu, und Text kommt nur aus dem Lexikon.
5. **Drei Gates**, in dieser Reihenfolge: **A** Zahlen und Slop (`scripts/audit.mjs` bei 360 und 1280, Slop-Score unter 5 % mit Signalliste), **C** echte Nutzung (Tastatur, Touch, 200 % Zoom, Zustände, reduzierte Bewegung), **B** Wahrnehmung (erster Blick, Zusammenkneifen, Graustufen, Spannung, Signatur, riskanter Zug, echte Fläche, Text, Zweck der Bewegung, Konvergenz, Unterscheidbarkeit). Die Seite besteht nur, wenn alle drei bestehen, und Gate B schickt eine bloß saubere Seite zurück.

Jede Rolle wendet dieses Dokument mit weniger Freiheit an, deshalb sprechen die Artefakte dieselbe Sprache: §4 für Richtungen, §5 für Handwerk, §6 für Tells und Konvergenz, §7 für den Render, §8 für die Kantenarithmetik. Lege die Artefakte im Projekt neben der Seite ab, nicht im Skill-Ordner.

Startprompt, für eine Mehragenten-Umgebung oder einen Agenten in getrennten Durchläufen mit frischem Kontext:

```text
Führe einen Seitenbau unter dem Gestalt-Orchestrator aus (SKILL.md Abschnitt 9, references/orchestrator.md).
Ziel: <Seite>. Briefing: <was sie tun muss, für wen, das eine Missverständnis>. Breiten: 360 und 1280. Slop-Score unter 5 %.
1. Referenz-Scout: lies design/REFERENCE_LOG.md und schreibe REFERENCE_SCOUT.md aus drei bis fünf geöffneten Referenzen, zwei davon neu; kein Layout, kein Code.
2. Art Director: DESIGN_PLAN.md mit drei Richtungen, Fünf-Achsen-Tabelle, je einem riskanten Zug, den drei Extraktionen, Bandkarte, Tokens, Zuständen, einem Signaturdetail und seinem Mechanismus, Textlexikon und Layout-Wiederholungsbudget; kein Implementierungscode.
3. Spezifikations- und Motion-Verantwortlicher parallel: CONTRACT.md und die Hülle; MOTION.md mit jedem Ereignis und seinem Endzustand bei reduzierter Bewegung.
4. Bauende: Pilotabschnitt auditiert, dann zwei bis vier Bauende je Abschnittsgruppe; keine neuen Tokens, keine neue Bewegung, Text aus dem Lexikon.
5. Gates: A Zahlen und Slop bei 360 und 1280, C echte Nutzung mit Tastatur und Touch, B Wahrnehmung auf beiden Rendern. Alle drei bestehen oder die Seite geht zurück.
Berichte die Referenzen, die Wahl und ihren Kompromiss, die drei Gate-Ergebnisse, den Slop-Score, was offen ist, was du nicht prüfen konntest.
```

Lies [references/orchestrator.md](references/orchestrator.md) für die Antikonvergenzregeln, die Slop-Signaltabelle, die Artefaktvorlagen, das Bauenden-Briefing, die Ausgangskriterien jedes Gates und die Fehlerfälle. Eine Stufe, die beginnt, bevor das vorige Artefakt existiert, ist das Einzeldurchlauf-Problem mit mehr Schritten und hilft nicht; mit einem Modell funktioniert die Trennung weiter, wenn jede Stufe nur vom Artefakt ausgeht. Die sechzig Orte, mit kostenloser Spanne und Rezepten je Situation, stehen in [references/reference-directory.md](references/reference-directory.md).
