---
name: gestalt-ui-review
description: Web- oder App-Oberflächen gestalten, prüfen und verbessern, wenn Gruppierung, Priorität oder der nächste Schritt unklar sein können. Strukturell verschiedene Entwürfe vergleichen und den gewählten Ansatz in echten UI-Zuständen überprüfen. Nicht für reine Backend-Arbeit oder eine einzelne Textkorrektur.
---

# UI-Review mit Gestaltprinzipien

Gestalte danach, was eine Person wahrnehmen und tun soll, nicht danach, wie viele Regeln du anwenden kannst. Dies ist ein Ablauf für Review und Umsetzung, nicht Variants Gestalt-Modell oder eine Rekonstruktion seiner internen Funktionsweise.

## 1. Das Gestaltungsziel festlegen

Benenne Zielgruppe, Bildschirm und aktuellen Zustand, die wichtigste nächste Handlung und die Informationen, die eine Entscheidung oder Handlung ermöglichen. Unterscheide echte Vorgaben (Verhalten, Bedeutung der Texte, Sicherheit, Barrierefreiheit, Gerät) von verhandelbarer Gestaltung. Halte bei bestehenden Oberflächen den Ausgangszustand bei passender Fenstergröße fest und trenne Beobachtungen von Annahmen. Wähle bei Zustandswechseln einen tatsächlichen Ablauf, nicht nur den Startbildschirm.

Lege vor der Layoutsuche kurze Designregeln fest: Nutze das vorhandene System und zulässige Komponenten, oder definiere wenige produktspezifische Rollen für Schrift, Abstände und Farben. Prüfe Herkunft und Nutzungsrechte der Medien sowie Belege für öffentliche Aussagen. Nutze die Funktionsprüfung und die erneute Prüfung im Browser aus dem Leitfaden, statt Motive pauschal zu verbieten.

Suche bei größeren Gestaltungsaufgaben selbst nach Referenzen, bevor du eine Richtung wählst. Formuliere eine visuelle Frage, suche ein ähnliches und ein kontrastierendes Beispiel und öffne die Originalquellen. Halte Beobachtungen nach dem Leitfaden fest und entwickle eine eigene Idee vor der Umsetzung. Ohne Browserzugriff kennzeichne Ungeprüftes. Vorgegebene Links zählen nicht als eigene Recherche.

## 2. Entscheiden, was zusammengehört

Nutze nur Prinzipien, die einem konkreten Missverständnis entgegenwirken:

- **Nähe:** Platziere Beschriftung, Wert und zugehörige Hilfe oder Fehlermeldung nah beieinander und trenne unterschiedliche Gruppen deutlich. Lassen sich die vorgesehenen Gruppen in Graustufen einzeichnen, ohne Elemente anders zuzuordnen?
- **Ähnlichkeit:** Verwende dieselbe visuelle Sprache für dieselbe Funktion. Haben zwei gleich prominente Bedienelemente gegensätzliche Folgen, unterscheide sie durch sichtbare Beschriftungen und Hierarchie. Verlasse dich nie allein auf die Farbe.
- **Gemeinsamer Bereich und Verbundenheit:** Eine Fläche, ein Rahmen oder eine Verbindung zeigt Zugehörigkeit. Ergänze einen Bereich nur, wenn Abstand oder Ausrichtung nicht eindeutig sind. Ein Rahmen um die falschen Elemente festigt die falsche Gruppierung.
- **Figur und Grund:** Sorge dafür, dass das für die Aufgabe Wesentliche vor seinem Hintergrund lesbar ist. Reduziere erst konkurrierende Dekoration, bevor alles andere größer oder kontrastreicher wird. Verstecke keine wichtigen Aktionen.
- **Gute Fortsetzung:** Nutze Ausrichtung, Reihenfolge oder eine Verbindung, um den nächsten Schritt erkennbar zu machen. Visuelle Reihenfolge, Tastaturreihenfolge und Lesereihenfolge sollen übereinstimmen, auch bei Umbruch.
- **Gemeinsames Schicksal:** Koordinierte Bewegung kann einen gemeinsamen Zustand vermitteln. Nutze sie nur, wenn die Verbindung wirklich besteht und nützlich ist; Bewegung darf nicht der einzige Hinweis sein. Prüfe bei Live-Sensorik oder Optik getrennt, ob Animation das Gerät beeinflusst.
- **Geschlossenheit:** Unvollständige Muster können als Ganzes wahrgenommen werden. Setze den Effekt sparsam für erkennbare Symbole oder Vorschauen ein; lasse dafür keine funktionalen Beschriftungen, Zustände oder Hinweise weg.

Widersprechen sich Hinweise, priorisiere das Aufgabenziel. Gleiche Gestaltung darf klarere Gruppengrenzen nicht überlagern und Eleganz die Bedienbarkeit nicht verdrängen. Erzwinge keine einzige Hauptaktion, wenn zwei Optionen wirklich gleich wichtig sind.

## 3. Strukturen erkunden, bevor du programmierst

Vergleiche bei größeren Änderungen den Ausgangsentwurf und mindestens zwei plausible Alternativen mit **denselben** realen Inhalten und Zuständen. Variiere die Struktur (etwa Gruppierung durch Abstand statt durch eine gemeinsame Fläche), nicht bloß die Akzentfarbe. Bei kleinen Änderungen reicht ein gezielter Entwurf im Vergleich zur Ausgangslage. Benenne pro Kandidat, was besser erkennbar wird, was schwieriger auffindbar sein könnte und woran der Unterschied zu erkennen ist. Wähle eine Variante oder bleib beim Ausgangsentwurf; kombiniere nicht automatisch alle Ideen.

## Was bei einem Schwerpunkt auf Gestaltungsgespür wichtig ist

- Gib jeder Richtung eine eigene **Gestaltungsthese**, etwa eine redaktionelle Hierarchie, eine instrumentenartige Arbeitsfläche oder eine andere zum Produkt passende Metapher. Ersetze unpassende Beispiele. Erkläre die Auswirkungen auf Typografie, Komposition, Informationsdichte, Bildsprache und mindestens eine relevante Interaktion.
- Verlange eine eigenständige, produktspezifische visuelle Idee und einen klaren Grund, mindestens eine gängige Konvention zu entfernen (z. B. einen Farbverlauf im Kopfbereich, sich wiederholende Karten oder rein dekorative Pillen). Diese Mittel sind nicht verboten; nutze sie, wenn sie etwas vermitteln. Auch Schmuck ist berechtigt, wenn er zum beabsichtigten Ton beiträgt.
- Bewerte handwerkliche Qualität und Bedienbarkeit getrennt. Für die Gestaltung zählen Schriftgrößen, Rhythmus, bewusste Asymmetrie oder Ausrichtung, Zurückhaltung und Konsistenz zwischen Zuständen. Belohne keine Unruhe oder Neuheit um ihrer selbst willen. Für die Bedienbarkeit zählen Hierarchie, verständliche Aktionen, Barrierefreiheit und der Ablauf. Ein spannender Entwurf, der eine wichtige Aufgabe blockiert, gewinnt nicht. Bewahre seine beste Einzelidee für eine Überarbeitung.

Wenn Delegation erlaubt und sinnvoll ist, gib der umsetzenden Person die gewählte Struktur und die unveränderlichen Vorgaben. Lass die gerenderten Oberflächen bei gleichen Zuständen prüfen, ohne die bevorzugte Variante zu verraten. Andernfalls trenne die Rollen zeitlich. Prüfe die Artefakte, bevor du eine Verbesserung behauptest.

## 4. Die gewählte Richtung überprüfen

Bei größeren visuellen Änderungen ist die [visuelle Prüfschleife](references/visual-review.md) Pflicht: Referenzbilder ansehen, zwei Strukturen mit gleichem Inhalt rendern, rein kosmetische Varianten verwerfen, überarbeiten und erneut prüfen. Ohne sichtbare Bilder bleibt die Prüfung offen. Wende bei größeren Änderungen oder beim Entfernen von Schablonenmustern die Abschlussprüfung der Referenz an. Funktionstests, ein Detektor ohne Befunde und gespeicherte Screenshots allein belegen keine gestalterische Qualität.

- Erprobe die Kernaufgabe, Zurückgehen oder Rückgängigmachen sowie relevante Leer-, Lade-, Fehler- und Abschlusszustände. Sieh dir die gerenderte Oberfläche an, nicht nur ihren Quelltext. Prüfe geringe Breite und vergrößerten Text auf verdeckte Inhalte durch fixierte Bedienelemente, Umbruch- oder Scrollfallen und verlorenen Fokus. Teste Tastaturbedienung, sichtbaren Fokus, farbunabhängige Indikatoren und gegebenenfalls reduzierte Bewegung.
- Formuliere eine beobachtbare Frage: „Welche Aktion wirkt als nächste?“, „Zu welcher Bedienung gehört dieser Status?“, „Kann ich die Aufgabe beenden, ohne die Möglichkeit zur Wiederherstellung zu übersehen?“. Vergleiche bei gleichem Inhalt, Zustand und gleicher Fenstergröße. Trenne Beobachtungen von Wertungen und Vorschlägen für Nutzertests. Ohne unabhängige Testpersonen ist der Vergleich keine Usability-Studie und kein gemessener Nutzen.
- Bewahre Produktidentität, Barrierefreiheit und Verhalten, sofern keine Änderung verlangt ist. Erhalte bei hardwaregekoppelten Oberflächen je nach Bedarf Signalgeometrie und Timing und dokumentiere Sichtprüfung und reale Geräteprüfung getrennt. Veröffentliche oder bearbeite eine bestehende Website nicht allein aufgrund eines Design-Audits.

Falls hilfreich: Ausgangsproblem → zwei Richtungen mit ihren Trade-offs → Empfehlung → Prüfungen und Grenzen. Siehe [Praxisbeispiel und Quellen](references/example.md).

Für quellenbasierte Auswahl visueller Referenzen, sichtbare Aktionen und Fokuswechsel siehe den [Praxisleitfaden fürs Review](references/review-playbook.md).

Eine aufgeräumte Komposition kann trotzdem austauschbar wirken. Nutze bei gestalterischem Schwerpunkt die Prüfung im Leitfaden, um austauschbare Texte und Motive, wiederholte Container und unfertige Zustände zu erkennen. Behalte bewusste Gestaltungselemente bei, wenn sie besser funktionieren als eine einfachere Alternative.
