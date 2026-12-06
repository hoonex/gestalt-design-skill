# Prüfleitfaden

Nutze ihn beim Vergleichen von Konzepten, beim Ziehen aus visuellen Referenzen oder beim Testen einer UI-Änderung. Er ist keine Liste von Stilen, die das Modell nachahmen soll.

## Auf gleichem Boden vergleichen

Friere Aufgabe, erforderliches Verhalten, repräsentativen Inhalt, Viewport und Bildschirmzustand vor dem Vergleich ein. Ein vernünftiges Briefing für ein substanzielles Redesign nennt die nächste Entscheidung und den Wiederherstellungsschritt. Vergleiche Miniaturen zusammen, dann prüfe die ganze UI; konvertiere nur in Graustufen, um zu testen, ob der Farbton allein Bedeutung trägt. Behalte genug Originalsprache und -inhalt, damit Umbruch- und Dichteprobleme sichtbar werden.

Notiere für jede Referenz die Suche oder den Entdeckungsweg, die geöffnete URL, was du tatsächlich gesehen hast und welche Entscheidung sie verändert hat oder nicht. Ein Suchsnippet oder eine Linkliste ist kein Beleg für Prüfung. Übernimm eine Beziehung, keine Oberfläche: etwa wie ein Bedienelement Zugehörigkeit signalisiert, nicht Kartenlayout, Farben und Schrift der Quelle in einem Stück. Schreibe zwei konkurrierende Strukturkonzepte und eine eigene, an das Produkt gebundene Idee; wähle und dokumentiere die Abwägung, bevor ein Coding-Agent implementiert. Prüfe die Umsetzung gegen dieses Briefing, nicht gegen die Ähnlichkeit mit der Referenz.

## Einen Gestaltungsvertrag aufstellen

Schreibe vor dem Coden Produktidentität, Aufgabe und Kernzustände, erlaubte Komponenten, einen kleinen Satz Rollen für Schrift, Abstand und Farbe sowie die zu prüfenden Belege auf. Erzwinge Verhalten und Barrierefreiheit als Zwänge; behandle Geschmacksentscheidungen als Hypothesen. Hat das Projekt ein Designsystem, prüfe die installierte Version und die dokumentierte Anatomie der Komponenten, Tokens und Zustände. Nutze, was passt; halte jede bewusste Abweichung fest. Sonst definiere bescheidene lokale Regeln statt ein fremdes System zu importieren. Lass die Struktur unter denselben Regeln frei variieren.

Nutze Projekt-Assets, selbst gemachte oder mit geprüfter Erlaubnis; halte Quelle und erlaubte Nutzung für jedes externe Bild, Icon oder jede Schrift fest. Erfinde keine URL-Pfade, Logos, Testimonials, Nutzerzahlen oder Preise. Lass unbelegte Aussagen weg. Nutze klar gekennzeichnete Fixture-Daten in Demos und stelle fehlende oder ungültige Werte als bedeutungsvollen Nicht-verfügbar-Zustand dar, nicht als `NaN`, kaputtes Bild oder erfundenen Wert.

## Wahrnehmung messen, nicht Meinung

In diesem Ablauf wird eine Gestaltungsentscheidung durch eines von vier Dingen begründet, und der Bericht nennt, welches:

1. **Eine Messung auf diesem Bildschirm** — Suchzeit in einer Prototyp-Aufgabe, Länge eines Klickpfads, selbst gestoppte Verzögerung von Druck zu Feedback, Anzahl von Regionen oder Betonungen, aus Tokens gerechnetes Kontrastverhältnis.
2. **Eine veröffentlichte Messung an Oberflächen** — Brumby & Zhuang (CHI 2015) zu Gruppierungskosten, Burch et al. (VINCI 2025) zu Mauspfaden, Zheng et al. (ICCE-Asia 2025) zu kombinierten Gestalt-Hinweisen, Cockburn et al. (CHI 2015) zu Peak–End, Ma (Applied Sciences 2025) zu Überlappung und Hierarchie.
3. **Ein Laborbefund, per Inferenz angewendet** — Hick, Fitts, Miller/Cowan, von Restorff, Treisman, serielle Position, Zeigarnik. Nenne die Inferenz: „Hick sagt, diese Liste kostet eine Entscheidung pro Element; ich wende das an, indem ich den ersten Bildschirm auf vier Optionen reduziere."
4. **Eine Konvention** — 44-px-Ziele, 400-ms-Feedback, 4,5:1 für Fließtext, 2:1-Abstandsverhältnis. Nützlich, aber eine Untergrenze, keine Entdeckung.

Lass nie zu, dass (3) oder (4) als (1) geschrieben wird. „Das wird 28 % schneller" ist eine Aussage über eine Studie, nicht über deine Seite. Brauchst du statt eines Arguments eine Zahl zur kognitiven Last, nutze ein validiertes Instrument — subjektive Skalen, Doppelaufgaben- oder physiologische Maße — und nenne es; die Methodenübersicht von Darejeh, Marcus, Mohammadi und Sweller (2026, *Human Factors*) legt dar, welche für die Bewertung von Oberflächen vertretbar sind und was jedes zeigen kann und nicht.

## Entscheiden, ob ein Element seinen Platz verdient

Frage, was dieses Element kommuniziert oder zur Stimme dieses Produkts beiträgt. Würde Entfernen oder Ersetzen eine Unterscheidung verwischen, die Hierarchie einebnen oder eine bewusste Markenentscheidung auslöschen? Bleibt es, weckt es dann eine falsche Erwartung? Prüfe den Vergleich im Kontext, statt Motive beim Namen zu verbieten.

- Ein Pfeil nach rechts oben kann Links unterscheiden, die wirklich einen neuen Tab öffnen, wenn er konsistent und mit barrierefreiem Hinweis genutzt wird. Derselbe Pfeil auf jedem internen Link erzeugt Lärm und kann ein Verhalten suggerieren, das der Link nicht hat.
- Eine Pille kann den aktiven Filter in einer dichten Leiste kennzeichnen. Wiederholte Pillen auf unverwandten Überschriften suggerieren Bedienelemente oder Kategorien, die es nicht gibt. Eine dekorative Pille oder Serif kann sich durch eine produktnahe visuelle These verdienen; Funktionalität ist nicht der einzige gültige Grund, ein Element zu behalten.
- Eine Karte oder ein Panel kann eine echte Gruppe von Elementen markieren, die eine Bedeutung teilen. Eine Karte um Elemente ohne gemeinsame Bedeutung ist messbar eine Verlangsamung der Suche, also zieh die Grenze nur, wo Zugehörigkeit wahr ist.

## Die Schleife im Browser schließen

Rendere vorher und nachher bei gleichem Viewport, Inhalt und Zustand. Klicke dich durch die nächste Aktion und Fehler/Wiederherstellung, statt dich auf den Screenshot zu verlassen. Notiere **Bildschirm + Zustand → sichtbares Problem → begrenzte Änderung → erneuter Lauf**. Zum Beispiel: „Bei 390 px im Fehlerzustand des Checkouts überdeckt der feste Fuß Retry; ändere nur den Fußabstand dieses Zustands, dann fahre Fehler, erneuten Versuch und den benachbarten Ladezustand erneut." Prüfe von Overlays verdeckten Text, kaputte Assets, ungültige Zahlen, doppelte Bedienelemente und falsche Designsystem-Zustände. Ist kein Rendering möglich, markiere die visuelle Prüfung als ausstehend.

Anregung zum Ablauf (eine Demonstration, kein kontrollierter Beleg) und Beispiele projektbezogener Lizenzen: [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Apps-in-Toss Figma UI Kit Lizenz](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Visuelle Referenzen und Trends

Wenn ein Briefing eine zeitgenössische Richtung verlangt und du browsen kannst, wähle zwei bis vier aktuelle, direkt betrachtete Referenzen, die benachbarte Probleme lösen. Halte Quelle und Betrachtungszeitpunkt fest. Nenne eine übertragbare Entscheidung in Komposition, Typografie, Rhythmus oder Interaktion, den beabsichtigten Nutzen und was du zurücklässt. Vergleiche eine aktuelle Referenz mit einem kontrastierenden oder dauerhaften Muster. Schließe nicht aus zwei, drei Beispielen auf Beliebtheit und kopiere keine Marken-Assets oder visuelle Identität. Kannst du nicht browsen, nutze gelieferte Referenzen oder markiere deine Wahl als Hypothese; behaupte nicht, es seien aktuelle Trends.

## Prüfen, wo Designs brechen

- **Leer oder ruhend:** Ist die nächste Aktion offensichtlich? Erklärt ein leeres oder ungültiges Feld, was zu tun ist? Gibt es eine Figur oder drei konkurrierende?
- **Beschäftigt:** Lässt sich erkennen, was passiert, und abbrechen, wenn die Aufgabe es unterstützt? Prüfe, ob absichtsändernde Navigation ein explizites Verhalten hat. Teste, ob das aktive Hauptbedienelement beim Scrollen und bei vergrößertem Text sichtbar bleibt oder ein klar bedienbarer Weg dorthin besteht. Bestätige, dass der beschäftigte Zustand den Druck innerhalb der 400-ms-Schwelle quittiert, statt still einzufrieren.
- **Abschluss oder Fehler:** Bestätige, was tatsächlich geschah und wer es prüfte. Teste erneuten Versuch und Abbruch, damit keine veralteten Ergebnisse danach erscheinen. Behandle Abschluss- und Wiederherstellungsbildschirme als das „Ende" der Peak–End-Kurve: Sie wiegen in der Erinnerung mehr als ihr Anteil an Bildschirmzeit.
- **Fokus:** Bediene die Tastatur in visueller Reihenfolge. Verschwindet ein fokussiertes Bedienelement oder wird es deaktiviert, verschiebe den Fokus ausdrücklich auf die nächste logische Aktion oder den nächsten Status. Prüfe sichtbaren Fokus, nicht nur, dass ein Klick funktioniert.
- **Hardware:** Prüfe physisches Verhalten getrennt von der gerenderten UI. Eine simulierte Kamera und ein Browser-Screenshot belegen nichts über den realen optischen Durchsatz.

Halte für jeden Befund fest: **Zustand → sichtbarer Beleg → Folge → vorgeschlagene Änderung**. Unterscheide gemessene Beobachtungen, Urteile der Prüferin und ungetestete Hypothesen. Ein Präferenzwert ersetzt keinen Beleg zu Verhalten oder Barrierefreiheit.

## Generische KI-Ausgabe auditieren

Ein Design kann Information gut gruppieren und trotzdem generisch wirken. Prüfe vier Dimensionen getrennt:

1. **Komposition:** Wird jeder Abschnitt eine Karte, frag, welche Grenze echte Zugehörigkeit stiftet — und zähle, wie viele Regionen der Bildschirm trägt. Vergleiche denselben Inhalt mit Abstand, Linien oder Ausrichtung.
2. **Spezifik:** Entferne oder schreibe Text um, der zu jedem Produkt passen würde. Jede Überschrift soll das Objekt, die Aktion oder das Ergebnis nennen, das die Nutzerin braucht. Zieh ein domänengebundenes visuelles Motiv mehreren austauschbaren Floskeln vor.
3. **Handwerk:** Prüfe Typorythmus, Ausrichtung, Abstand und Kontrast über Zustände. Verläufe, Glows, Pillen und dekorative Bewegung sind nicht automatisch falsch; behalte eines nur, wenn seine Rolle den Vergleich mit einer einfacheren Alternative übersteht. Wende die vier Standard-Tells aus SKILL.md §6 auf denselben Bildschirm an — Eyebrow über der Überschrift, kursives Wort, `01, 02, 03`-Präfixe, abschließendes `→` oder `↗` — und entferne jedes, das du für diesen Bildschirm nicht in einem Satz rechtfertigen kannst.
4. **Abschluss:** Prüfe leere, beschäftigte, Fehler- und Wiederherstellungszustände. Ein attraktiver Standard-Screenshot macht einen fehlenden Fehler oder ein totes Bedienelement nicht akzeptabel.

Halte eine konkrete Änderung und ein bewusstes Behalten fest. Optimiere nicht auf einen angeblich universellen „menschlich aussehenden" Stil und nutze Motivzählungen nicht als Qualitätsnote.

### Verwandte Projekte

[Impeccable](https://github.com/pbakaus/impeccable) bietet ein breiteres Designvokabular und Kritik-/Audit-Werkzeuge. [Interface Craft](https://github.com/Barncore/interface-craft) erkundet andere Richtungen. Nützliche Vergleiche, keine Abhängigkeiten. Dieser Leitfaden nutzt eine Evidenzschleife: Struktur vergleichen, einen Aufgabenfehler finden, das Kleinste ändern, das ihn behebt, denselben Zustand erneut fahren. Behalte einen gescheiterten Vergleich, wenn er die Überarbeitung erklärt.
