---
name: gestalt-ui-review
description: Web- oder App-Oberflächen gestalten, prüfen oder verfeinern, wenn Zuordnung, Priorität oder der nächste Schritt missverstanden werden können — und wenn das Ergebnis eigenständig und handwerklich gearbeitet statt bloß aufgeräumt wirken soll. Strukturell verschiedene Richtungen vergleichen und die gewählte Gestaltung in echten UI-Zuständen überprüfen. Nicht für reine Backend-Arbeit oder eine einzelne Textkorrektur.
---

# UI-Review mit Gestaltprinzipien

Gestalte danach, was eine Person wahrnehmen und tun soll, nicht danach, wie viele Regeln angewendet werden. Ein Layout kann alles richtig gruppieren und trotzdem belanglos wirken; beides wird hier geprüft. Dies ist ein Ablauf für Review und Umsetzung, nicht Variants Gestalt-Modell oder eine Rekonstruktion seiner internen Funktionsweise.

## 1. Das visuelle Briefing festlegen

Benenne Zielgruppe, Bildschirm und aktuellen Zustand, die wichtigste nächste Handlung und die Informationen, die zum Entscheiden oder Handeln nötig sind. Trenne echte Vorgaben (Verhalten, Bedeutung der Texte, Sicherheit, Barrierefreiheit, Gerät) von verhandelbarer Gestaltung. Halte bei bestehenden Oberflächen einen Ausgangszustand bei relevanter Fenstergröße fest und unterscheide Beobachtetes von Annahmen. Wähle bei Zustandswechseln einen echten Ablauf, nicht nur den Startbildschirm.

Halte vor der Layoutsuche einen schlanken Gestaltungsvertrag fest. Nutze das vorhandene System und erlaubte Komponenten, wenn es sie gibt; sonst notiere wenige produktspezifische Rollen für Schrift, Abstände und semantische Farben. Prüfe Herkunft und erlaubte Nutzung der Materialien sowie die Belege hinter öffentlichen Aussagen. Nutze Funktionsprüfung und Prüfschleife nach dem Rendern aus dem Leitfaden; verbiete ein Motiv nicht allein deshalb, weil Modelle es oft verwenden — außer den vier Standardmustern in Abschnitt 4, die einen bildschirmeigenen Grund brauchen, um zu bleiben.

Suche bei einer umfangreichen visuellen Gestaltung selbst Referenzen, bevor eine Richtung feststeht: Formuliere eine visuelle Frage, suche ein benachbartes und ein kontrastierendes Beispiel und öffne die echten Quellen. Dokumentiere die Suche nach dem Leitfaden und entwickle vor der Umsetzung eine eigene Gestaltungsthese. Benenne fehlenden Browserzugriff und fahre mit einer ausdrücklich ungeprüften Richtung fort; vorgegebene oder mitgelieferte Links belegen keine eigene Recherche.

## 2. Entscheiden, was zusammengehört

Wende nur Prinzipien an, die einem konkreten Missverständnis begegnen:

- **Nähe:** Platziere Beschriftung, Wert und zugehörige Fehler- oder Hilfemeldung nah beieinander und trenne unverbundene Gruppen deutlicher. Eine nützliche Prüfung: Lassen sich in Graustufen die beabsichtigten Gruppen zeichnen, ohne die Zuordnung zu verändern?
- **Ähnlichkeit:** Verwende dieselbe visuelle Grammatik für dieselbe Rolle. Haben zwei gleich prominente Bedienelemente gegensätzliche Folgen, trenne sie durch sichtbare Beschriftung und Hierarchie. Verlasse dich nie allein auf den Farbton.
- **Gemeinsamer Bereich und Verbundenheit:** Eine Fläche, ein Rahmen oder eine Verbindung macht Zugehörigkeit sichtbar. Ergänze einen Bereich nur, wenn Abstand oder Ausrichtung mehrdeutig sind. Ein Rahmen um die falschen Elemente festigt die falsche Gruppierung.
- **Figur und Grund:** Mache aufgabenkritische Inhalte vor ihrem Umfeld lesbar. Nimm erst konkurrierende Dekoration zurück, bevor alles andere kontrastreicher oder größer wird; verstecke keine kritischen Aktionen.
- **Gute Fortsetzung:** Ausrichtung, Reihenfolge oder eine Verbindung machen den nächsten Schritt ablesbar. Halte die visuelle Reihenfolge mit Tastatur- und Lesereihenfolge in Einklang, auch wenn das Layout umbricht.
- **Gemeinsames Schicksal:** Koordinierte Bewegung kann einen gemeinsamen Zustand andeuten. Nutze sie nur, wenn das zutrifft und nützt, und nie als einzigen Hinweis. Prüfe bei Live-Sensorik oder optischen Schnittstellen unabhängig, ob die Animation das Gerät beeinflusst, nicht nur die Person.
- **Geschlossenheit:** Unvollständige Muster können als Ganzes wahrgenommen werden. Setze sie sparsam für erkennbare Symbole oder Vorschauen ein; lasse funktionale Beschriftungen, Zustände oder Anweisungen nicht um eines visuellen Effekts willen weg.

Bei widersprüchlichen Hinweisen zählt das wichtige Aufgabenergebnis: Ähnliche Gestaltung darf eine klarere Gruppengrenze nicht überlagern, und visuelle Eleganz steht nie über der Bedienbarkeit. Zwinge einem Ablauf mit wirklich zwei gleichwertigen Optionen keine einzige Hauptaktion auf.

## 3. Strukturen erkunden, bevor du programmierst

Vergleiche bei einer wesentlichen Designänderung den Ausgangsentwurf und mindestens zwei sinnvolle Richtungen mit **denselben** echten Inhalten und Zuständen. Variiere die Struktur, nicht nur Akzentfarbe, Radius, Schrift oder Abstände. Ist die Aufgabe eng, stelle stattdessen eine gezielte Änderung gegen den Ausgangsentwurf. Halte für jeden Kandidaten fest, was leichter zu sehen wird, was schwerer zu entdecken sein könnte und woran der Unterschied zu erkennen ist. Wähle eine Richtung oder bleib beim Ausgangsentwurf; führe nicht standardmäßig alle Ideen zusammen.

Gib jeder Richtung eine eigene **Gestaltungsthese**: eine redaktionelle Hierarchie, ein instrumentenartiger Arbeitsplatz, eine tastbare Oberfläche oder eine andere, in diesem Produkt verankerte Metapher. Die These muss mindestens drei von fünf Punkten verändern: Schriftgrößensystem, Kompositionsachse, Dichte, Bildsprache und die primäre Interaktion. Abschnitt 4 nennt die drei Thesen und die konkreten Entscheidungen, die jede mit sich bringt.

### Pflichtprüfung der strukturellen Divergenz

Fülle vor dem Rendern einer Richtung diese Tabelle aus. Ist eine Zeile auf beiden Seiten gleich, ist diese Achse noch nicht gestaltet: ändere sie oder verwirf die Richtung.

| Achse | Richtung A | Richtung B |
| --- | --- | --- |
| Spalten im ersten Bildschirm | | |
| Ort der Hauptaktion (im Inhalt, daneben angedockt, feste Leiste, inline im Satz) | | |
| Dichte über der Falz (sichtbare Elemente oder Zeilen) | | |
| Primäre Interaktionsmetapher (drücken, umschalten, ziehen, scrollen, keine) | | |
| Containermodell (Karten, eine gemeinsame Fläche, offener Text mit Linien) | | |

Führe danach den Graustufen-Blocktest bei 390 px und in Desktopbreite durch: Entferne die Farbe, dann die Radien. Lesereihenfolge, Gruppengrenzen und Lage der nächsten Aktion müssen sich zwischen dem Paar weiterhin unterscheiden. Ein Paar, das nur ein Skelett umfärbt, umschreibt oder anders abrundet, fällt durch und ist keine zweite Richtung. Halte Bestehen oder Durchfallen fest sowie die eine Idee, die aus der verworfenen Richtung bleibt.

## 4. Visuelle Handwerksqualität und taktile Richtung

Gruppierung entscheidet, wo Dinge stehen; Handwerk entscheidet, ob das Ergebnis sehenswert ist. Wähle pro Richtung eine These und trage sie über alle fünf Parameter — zwei zu mischen ergibt die sichere Mitte, die generisch wirkt.

**Redaktionell.** Eine bemessene Spalte, Randnotizen, ein einziger großer typografischer Sprung, Haarlinien statt Kästen, geringe Dichte, Farbe als Tinte. Interaktion heißt lesen: Anker, Fußnoten, aufklappbare Belege. Geeignet für Texte, Dokumentation, Archive, alles, bei dem der Text das Produkt ist.

**Instrument.** Ein strenges Raster, kleine Monolabels, eingeprägte Bedienelemente aus demselben Material, dichte Daten, harte Ausrichtung, keine dekorativen Rundungen. Interaktion heißt bedienen: Schalter, Segmentsteuerungen, Tasten, ein Wähler, der den Zustand ändert. Geeignet für Werkzeuge, Dashboards, Vergleichsansichten, alles, worin der Nutzer arbeitet.

**Taktil-flüssig.** Ein warmer neutraler Grund, eine gesättigte Materialfarbe, weich herausgeprägte Flächen, konzentrische Rundungen, Federbewegung, sichtbar einsinkende Bedienelemente. Interaktion heißt anfassen: drücken, ziehen, gießen. Geeignet für Consumer-Apps, Onboarding, alles, was sich greifbar anfühlen soll.

Welche These du auch wählst, halte diese Untergrenzen:

- **Flächenhierarchie ohne Rahmenlärm.** Trenne Ebenen über Ton und Schatten, nicht über 1-px-Konturen. Zwei Erhebungen genügen: erhaben (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) und vertieft (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Töne Schatten warm; schwarze Schatten auf warmem Grund wirken wie Schmutz. Behalte höchstens zwei Haarlinien pro Bildschirm, und nur wo eine Tabelle oder ein Abschnittsschnitt sie braucht.
- **Konzentrische Geometrie.** Große Flächen 20–28 px, kompakte Bedienelemente 12–16 px, wählbare Pillen 999 px. Der Radius eines Kindes ist der des Elternrahmens minus den Abstand dazwischen. Eine Rundungsstufe pro Verschachtelungsebene; 8 px überall ist das Kennzeichen eines nicht gestalteten Systems.
- **Typografischer Kontrast.** Display mindestens 2,5× der Fließtextgröße, Laufweite −0,02 bis −0,05 em über 32 px, Zeilenhöhe 1,5–1,65, Zeilenlänge 42–66 Zeichen, Monospace nur für Labels, Zahlen und Bezeichner. Zwei Größen mit weniger als 20 % Unterschied sind meist ein Fehler.
- **Farbe als Material.** Ein Grund, der weder `#fff` noch neutralgrau ist, eine Tinte, die nicht `#000` ist, ein Akzent aus einem Material (Ton, Glasur, Mineral, Tinte) statt des Standard-UI-Oranges. Ein semantisches Paar für Aufmerksamkeit und Erfolg, kein dritter Akzent. Kein Verlauf als einzige Idee.
- **Drückbar heißt drückbar.** Alles, was ein Finger erreicht, wirkt erhaben und sinkt beim Drücken ein: `scale(.97)` mit 1 px nach unten und engerem Schatten, 120–160 ms. Hover hebt 1–2 px in 180 ms. Bewegung nutzt eine Feder oder `cubic-bezier(.22,1,.36,1)` zwischen 180 und 260 ms; respektiere `prefers-reduced-motion` und animiere nichts, was den Fokus verschiebt.
- **Abstandsrhythmus.** Eine Skala mit fünf bis sieben Stufen (4, 8, 12, 20, 32, 52). Nähe liest sich nur, wenn die Abstände zwischen Gruppen größer sind als die innerhalb, also halte dieses Verhältnis bei mindestens 2:1.

### Regel gegen Konvergenz

Liste vor der Auslieferung die Voreinstellungen auf, die dieses Briefing ohne Entscheidung produzieren würde — bei einer Landingpage meist: geteilter Hero mit Demo-Panel rechts, drei Feature-Karten, eine Gradient-Pille als Handlungsaufruf, cremefarbener Grund mit kursivem Serif-Akzent, eine Zahlenreihe ohne Quelle. Markiere, welche unverändert überleben. Überleben zwei oder mehr, ist der Bildschirm eine Vorlage mit neuen Worten und die Richtung braucht eine echte strukturelle Entscheidung aus Abschnitt 3. Eine überlebende Voreinstellung ist nur mit einem Satz über die Arbeit erlaubt, die sie hier leistet und eine schlichtere Alternative nicht leisten könnte; ein bewusstes Ornament, das den Ton des Produkts trägt, ist ein gültiger Grund, und ein Bedienelement, das wirklich eine Pille ist, ebenso.

**Standardmuster von KI.** Vier Muster erscheinen auf KI-Seiten weit häufiger als auf menschlich gestalteten Seiten. Liefere keines davon aus, ohne in einem Satz die Arbeit zu benennen, die es hier leistet und eine schlichtere Alternative nicht leisten könnte.

- **Label über der Überschrift (Eyebrow).** Eine kleine, weit gesperrte Zeile in Großbuchstaben über einer Überschrift, die wiederholt, was die Überschrift schon sagt. Im Slop-Trainingsset des Frontier-Design-Benchmarks von Contra Labs nutzen 93 % der KI-Seiten ein solches Label in mindestens der Hälfte ihrer Abschnitte, gegenüber 11 % der menschlichen Seiten. Trägt das Label echte Information — ein Datum, eine filterbare Kategorie, einen laufenden Zustand —, nimm es in die Überschrift auf oder setze es in Lesegröße.
- **Kursives Wort in der Überschrift.** Ein Wort oder eine Wendung der Hauptüberschrift kursiv in Serif zur Betonung. Keines der menschlichen Golden Designs dieses Benchmarks tut das. Betonung entsteht aus Formulierung, Gewicht, Größe oder einem Zeilenumbruch.
- **Dekorative Abschnittsnummern.** `01, 02, 03` vor unabhängigen Abschnitten, die so wie Schritte oder Seiten wirken. Keine menschliche Seite des Benchmarks nummeriert ihre Abschnitte. Behalte eine Nummer nur, wenn sie ein echtes Objekt, eine Reihenfolge oder einen Zustand bezeichnet.
- **Pfeile an Schaltflächen und Links.** `→` oder `↗` am Ende einer Aktion. Der Pfeil verrät die Modellfamilie: eine setzt `→` auf 96 % ihrer Seiten gegenüber 46 % anderswo, eine andere `↗` auf 94 % gegenüber 12 %. Nutze `↗` nur an Links, die wirklich einen neuen Tab öffnen, mit barrierefreiem Hinweis, und `→` nur, wenn die Richtung selbst die Aktion ist.

Quelle: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (November 2026).

Behalte genau ein unverwechselbares visuelles Mittel pro Bildschirm, abgeleitet vom eigenen Objekt, Material oder den Daten des Produkts. Es muss bedienbar oder informativ sein, keine aufgesetzte Dekoration. Beurteile dann Handwerk und Nutzbarkeit getrennt: Typografierhythmus, Ausrichtung, Zurückhaltung und Konsistenz über Zustände hinweg für das Handwerk; Hierarchie, Klarheit der Aktionen, Barrierefreiheit und Aufgabenfluss für die Nutzbarkeit. Ein visuell aufregender Kandidat, der eine kritische Aufgabe bricht, gewinnt nicht — behalte seine eine starke Idee für eine Überarbeitung, statt den ganzen Entwurf auszuliefern.

## 5. Die gewählte Richtung überprüfen

Durchlaufe bei umfangreicher visueller Arbeit die verpflichtende [visuelle Prüfschleife](references/visual-review.md): Sieh dir die Referenzbildschirme tatsächlich an, rendere zwei strukturelle Richtungen mit angeglichenem Inhalt, verwirf rein kosmetische Änderungen, überarbeite und rendere erneut. Lassen sich Bilder oder ein Browser nicht prüfen, kennzeichne die visuelle Prüfung als ungeprüft; Quelltext, DOM-Prüfungen und erzeugte Screenshots genügen nicht. Bevor ein umfangreiches Design oder ein Durchgang gegen das Generische als abgeschlossen gilt, wende das Abschluss-Gate dieser Referenz an. Ein bestandener Funktionstest, ein sauberer Detektor oder ein gespeicherter Screenshot passieren das visuelle Gate nicht allein.

- Probiere die Kernaufgabe, den Weg zurück oder rückgängig sowie die relevanten Leer-, Lade-, Fehler- und Abschlusszustände aus. Prüfe die gerenderte Seite, nicht nur ihren Quelltext. Prüfe eine schmale Breite und vergrößerten Text; suche nach festen Bedienelementen, die Inhalte verdecken, nach Umbruch- oder Scrollfallen und nach verlorenem Fokus. Teste Tastaturbedienung, deutlich sichtbaren Fokus, farbunabhängige Hinweise und, wo relevant, reduzierte Bewegung. Ein Fokusring in Grundfarbe auf einer dunklen Fußzeile ist ein gescheiterter Ring.
- Stelle eine beobachtbare Frage: „Welche Aktion wirkt als nächste?“, „Zu welchem Bedienelement gehört dieser Zustand?“, „Kann ich die Aufgabe abschließen, ohne die Wiederherstellung zu verpassen?“. Vergleiche bei angeglichenem Inhalt, Zustand und Fenstergröße. Berichte Beobachtetes getrennt von der Einschätzung der prüfenden Person oder einem vorgeschlagenen Nutzertest. Ohne unabhängige Nutzer nenne die Gegenüberstellung nicht Usability-Studie und behaupte keinen gemessenen Nutzen.
- Erhalte bestehende Produktidentität, Barrierefreiheit und Verhalten, sofern die Anfrage keine Änderung verlangt. Erhalte bei hardwaregekoppelten Oberflächen die Geometrie und das Timing des funktionalen Signals, soweit zutreffend, und berichte visuelle Prüfung sowie Prüfung am echten Gerät getrennt. Veröffentliche oder bearbeite eine bestehende Website nicht allein wegen eines Design-Audits.

Falls hilfreich, gib zurück: Problem im Ausgangsentwurf → zwei Richtungen und ihr Kompromiss → Empfehlung → Prüfungen und Grenzen. Für einen zustandsabhängigen Bildschirm siehe [Praxisbeispiel und Quellen](references/example.md).

Nutze für quellenbasierte Auswahl visueller Referenzen, Sichtbarkeit von Aktionen und Fokusübergaben den [Review-Leitfaden](references/review-playbook.md). Halte externe Recherche bei engen Korrekturen und bei Arbeit an einem bestehenden System ohne offene visuelle Frage optional.

Eine ordentliche Komposition kann trotzdem generisch wirken. Bei einem geschmacksgeleiteten Briefing nutze die Prüfung generischer Ausgaben aus dem Leitfaden, um austauschbare Texte oder Motive, wiederkehrende Container und unfertige Zustände zu prüfen. Behalte bewussten Schmuck, wenn er die einfachere Alternative schlägt.
