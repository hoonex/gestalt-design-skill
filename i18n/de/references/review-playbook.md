# Praxisleitfaden fürs Review

Nutze ihn, um Konzepte zu vergleichen, visuelle Referenzen auszuwerten oder UI-Änderungen zu prüfen. Er ist keine Liste von Stilen, die das Modell nachahmen soll.

## Unter gleichen Bedingungen vergleichen

Halte Aufgabe, erforderliches Verhalten, repräsentative Inhalte, Fenstergröße und Bildschirmzustand vor dem Vergleich fest. Ein gutes Briefing für einen größeren Neuentwurf benennt die anstehende Entscheidung und den Schritt zur Wiederherstellung. Vergleiche zunächst Miniaturansichten nebeneinander und prüfe dann die Oberfläche in voller Größe. Verwende Graustufen nur, um zu prüfen, ob der Farbton allein Bedeutung vermittelt. Übernimm genügend Originaltext und Inhalte, damit Umbruch- und Dichteprobleme auffallen.

Notiere Suchbegriff oder Fundweg, geöffnete URL, Beobachtung und welche Entscheidung du übernommen oder verworfen hast. Ein Suchauszug genügt nicht. Übertrage eine Beziehung, nicht das gesamte Aussehen. Entwickle zwei strukturelle Entwürfe und eine produktspezifische Idee, begründe die Wahl und setze sie erst dann um. Prüfe die gewählte Absicht statt der Ähnlichkeit zur Vorlage.

## Regeln, Belege und Browserprüfung

- Halte vor der Umsetzung Produktcharakter, Aufgabe, Zustände, vorhandene Komponenten und Tokens fest. Fehlt ein System, definiere wenige lokale Regeln. Begründe Abweichungen und vergleiche Layouts unter denselben Regeln.
- Prüfe Herkunft und Nutzungsrechte externer Bilder, Icons und Schriften. Erfinde keine Bild-URLs, Logos, Erfahrungsberichte, Nutzerzahlen oder Preise. Kennzeichne Demodaten. Zeige bei ungültigen oder fehlenden Werten einen verständlichen Zustand statt `NaN`, defekter Bilder oder erfundener Werte.
- Frage, was das Element vermittelt oder zum Produktcharakter beiträgt. ↗ kann Links kennzeichnen, die tatsächlich einen neuen Tab öffnen, wenn der Hinweis konsistent und barrierefrei ist. An jedem internen Link kann er in die Irre führen. Behalte bewusste Dekoration; verbiete ein Element nicht allein aufgrund seines Namens.
- Prüfe gerenderte Vorher- und Nachher-Ansichten mit gleicher Breite, gleichem Inhalt und Zustand. Teste Aktion und Fehlerbehebung. Notiere **Ansicht und Zustand → sichtbares Problem → gezielte Änderung → erneute Prüfung**. Suche nach verdecktem Text, kaputten Medien, ungültigen Zahlen, doppelten Bedienelementen und falschen Zuständen. Ohne Rendering bleibt die Prüfung offen.

Anregung zum Ablauf (eine Vorführung, keine kontrollierte Studie) und Lizenzbeispiele: [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Apps-in-Toss Figma UI Kit license](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Visuelle Referenzen und Trends

Wenn das Briefing einen zeitgemäßen Ansatz verlangt und du im Web recherchieren kannst, wähle zwei bis vier aktuelle, direkt beobachtete Referenzen, die ähnliche Probleme lösen. Dokumentiere Quelle und Abrufdatum. Benenne eine übertragbare Entscheidung zu Komposition, Typografie, Rhythmus oder Interaktion, den beabsichtigten Nutzen sowie das, was du nicht übernehmen würdest. Vergleiche eine aktuelle Referenz mit einem kontrastierenden oder bewährten Muster. Leite aus wenigen Beispielen keine Popularität ab und kopiere keine Markenressourcen oder visuelle Markenidentität. Ohne Webzugriff nutze bereitgestellte Referenzen oder kennzeichne Entscheidungen als Hypothesen, nicht als aktuelle Trends.

## An den Schwachstellen testen

- **Ruhe- oder Leerzustand:** Ist die nächste Aktion klar? Wird bei einem leeren oder ungültigen Feld erklärt, was zu tun ist?
- **Verarbeitung:** Lässt sich erkennen, was geschieht, und ggf. abbrechen? Prüfe, ob sich die Navigation beim Wechsel der Absicht ausdrücklich definiert verhält. Prüfe, ob das aktive Hauptbedienelement beim Scrollen und mit vergrößertem Text sichtbar bleibt oder auf einem klar erkennbaren, bedienbaren Weg zu erreichen ist.
- **Abschluss oder Fehler:** Prüfe, was tatsächlich geschehen ist und wer es bestätigt hat. Teste Wiederholung und Abbruch, damit danach keine veralteten Ergebnisse erscheinen.
- **Fokus:** Bediene die Oberfläche per Tastatur in visueller Reihenfolge. Wenn das fokussierte Bedienelement verschwindet oder deaktiviert wird, setze den Fokus ausdrücklich auf die nächste logische Aktion oder Statusmeldung. Überprüfe sichtbaren Fokus, nicht nur, ob ein Klick funktioniert.
- **Hardware:** Prüfe das physische Verhalten getrennt von der gerenderten Oberfläche. Eine simulierte Kamera und ein Browser-Screenshot belegen keinen realen optischen Datendurchsatz.

Notiere pro Befund **Zustand → sichtbarer Beleg → Folge → vorgeschlagene Änderung**. Unterscheide Messbeobachtungen, Review-Einschätzungen und ungetestete Hypothesen. Ein Präferenzwert ersetzt keinen Nachweis zu Verhalten oder Barrierefreiheit.

## Austauschbare KI-Ergebnisse prüfen

Eine Gestaltung kann Informationen gut gruppieren und trotzdem austauschbar wirken. Beurteile vier Dimensionen getrennt:

1. **Komposition:** Wird jeder Abschnitt zur Karte, frage, welche Abgrenzung eine echte Zugehörigkeit zeigt. Vergleiche denselben Inhalt stattdessen mit Abständen, Trennlinien oder Ausrichtung.
2. **Produktspezifik:** Entferne oder überarbeite Texte, die auf jedes Produkt passen. Jede Überschrift sollte das Objekt, die Handlung oder das Ergebnis benennen, das die Person braucht. Bevorzuge ein zum Produktbereich passendes visuelles Motiv gegenüber mehreren austauschbaren Verzierungen.
3. **Handwerk:** Prüfe typografischen Rhythmus, Ausrichtung, Abstände und Kontrast über verschiedene Zustände hinweg. Farbverläufe, Leuchteffekte, Pillenformen und dekorative Bewegung sind nicht automatisch verkehrt. Behalte sie nur, wenn sie gegenüber einer einfacheren Variante eine klare Funktion erfüllen. Lege zusätzlich die vier Standardmuster aus SKILL.md §4 — Label über der Überschrift, Kursivwort im Titel, `01, 02, 03`, `→`/`↗` am Ende — über denselben Bildschirm: ohne bildschirmeigenen Grund entfällt es.
4. **Ausarbeitung:** Prüfe leere Zustände, Verarbeitung, Fehler und Wiederherstellung. Ein ansprechendes Standardbild macht eine fehlende Fehlermeldung oder ein funktionsloses Bedienelement nicht akzeptabel.

Halte eine konkrete Änderung und ein bewusst beibehaltenes Element fest. Optimiere nicht auf einen angeblich universellen „von Menschen gemachten“ Stil und verwende die Zahl der Motive nicht als Qualitätswert.

### Verwandte Projekte

[Impeccable](https://github.com/pbakaus/impeccable) bietet Designvokabular und Prüfwerkzeuge.  [Interface Craft](https://github.com/Barncore/interface-craft) erkundet unterschiedliche Designrichtungen. Beide sind Referenzen, keine Abhängigkeiten.
