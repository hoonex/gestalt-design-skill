# Gestalt Design Skill

[English](../../README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · **Deutsch**

Ein offener Skill für KI-Agenten zur Gestaltung von Oberflächen. Ausgangspunkt ist, was die Person sehen und tun soll: unterschiedliche Strukturen erkunden, mithilfe der Gestaltprinzipien eine auswählen und gleichwertige Zustände vergleichen. Handwerkliche Qualität und Bedienbarkeit werden getrennt beurteilt, und Kreativität bemisst sich nicht an Akzentfarben oder der Zahl der Ornamente.

Der Ablauf ist auf GPT ausgerichtet, aber nicht an einen Anbieter oder eine Umgebung gebunden. Es ist ein unabhängiges Projekt ohne Verbindung zu Variant, das weder die Gewichte noch die interne Funktionsweise des Gestalt-Modells veröffentlicht oder nachbildet.

## Was sich in dieser Revision ändert

Die vorige Fassung gruppierte, hierarchisierte und prüfte Zustände solide, aber zwei Läufe aus derselben Kurzbeschreibung landeten beim „gleichen Skelett in anderer Farbe“. Daher kommen zwei Mechanismen hinzu.

- **Pflichtprüfung der strukturellen Divergenz.** Fünf Achsen — Spalten im ersten Bildschirm, Ort der Hauptaktion, Dichte über der Falz, Interaktionsmetapher, Containermodell — werden für beide Richtungen vor dem Rendern ausgefüllt. Eine gemeinsame Achse gilt als ungestaltete Achse, und ein Graustufen-Blocktest bei 390 px und in Desktopbreite entscheidet, ob das Paar wirklich zwei Skelette sind.
- **Untergrenzen für visuelles Handwerk und Taktilität.** Flächenhierarchie über Ton und zwei Schattenebenen statt gestapelter Rahmen, konzentrische Radien, typografischer Kontrast mit echten Zahlen, ein Materialakzent auf einem Grund, der nicht weiß ist, und Bedienelemente, die sichtbar einsinken. Drei Thesen — redaktionell, Instrument, taktil — nennen, was sie an Schrift, Komposition, Dichte, Bildsprache und Interaktion ändern. Eine Regel gegen Konvergenz listet die Voreinstellungen, die das Briefing von selbst erzeugt, und verlangt für jede überlebende einen Satz Begründung.
- **Vier KI-Standardmuster standardmäßig verboten.** Das kleine Label über der Überschrift, das kursive Wort in der Überschrift, dekorative `01, 02, 03`-Abschnittsnummern und ein `→`/`↗` am Ende von Schaltflächen und Links erscheinen im Frontier-Design-Benchmark von Contra Labs weit häufiger auf KI-Seiten als auf menschlichen. Um zu bleiben, braucht jedes einen Satz über seine Aufgabe auf diesem Bildschirm.

Die Landingpage des Repositories wurde anschließend mit der überarbeiteten Skill neu gebaut. Ein Ausgangsentwurf und zwei Richtungen mit demselben Text und demselben Importfehler-Zustand, schon im Skelett verschieden. [Vergleich der Landingpage](../../docs/compare/site-revamp/index.html) · [Screenshots](../../screenshots/) · [Website öffnen](https://hoonex.github.io/gestalt-design-skill/)

![Die aktuelle Landingpage bei 1440 px: derselbe Einstellungsbildschirm mit zwölf Zeilen und vier umschaltbaren Wahrnehmungshinweisen](../../screenshots/desktop.png)

Das ist eine Demonstration, kein gemessener Befund: Derselbe Agent hat beide Richtungen gezeichnet und eine gewählt. Die aktuelle Seite ersetzt diese Import-Demo durch ein umschaltbares Gruppierungsbrett; die Screenshots zeigen daher den späteren Stand, der Vergleich den ersten Durchlauf.

Auch der Vergleich zu einem echten Arbeitsthema wurde neu gebaut: eine Abrechnungskonsole für vier Standorte, zweimal aus derselben Vorgabe geschrieben. Ohne die Skill bleibt es eine übliche KI-Landingpage; mit ihr lässt sich das Abschlussblatt tatsächlich bedienen. [Beide Seiten vergleichen](https://hoonex.github.io/gestalt-design-skill/compare/) · [Quellen und Prüfungen](../../docs/compare/notes.md)

## Einstieg

- Wenn dein Agent Agent Skills unterstützt, kopiere die übersetzte [SKILL.md](SKILL.md) und den Unterordner `references/` in einen Ordner namens `gestalt-ui-review` im Skill-Verzeichnis deines Agenten.
- Sonst füge den [Skill-Text](SKILL.md) zusammen mit der folgenden Anweisung sowie Aufgabenbeschreibung, Screenshots oder Code ein. Für eine Sichtprüfung braucht der Assistent Browserzugang oder vergleichbare Screenshots.

> Wende `gestalt-ui-review` auf diese Oberfläche an. Erhalte ihre Funktionen, vergleiche den Ausgangsentwurf mit zwei strukturell verschiedenen Richtungen und begründe deine Wahl und ihre Nachteile. Fülle zuerst die Tabelle mit den fünf Achsen aus und bestätige in Graustufen, dass die beiden Skelette wirklich verschieden sind. Überprüfe dieselben Zustände bei geringer Breite und vergrößertem Text. Trenne Beobachtetes von dem, was du nicht überprüfen konntest.

## Beispiele und Lizenz

- [Referenzrichtungen und Quellen](references/example.md)
- [Review-Leitfaden](references/review-playbook.md) · [Visuelle Prüfschleife](references/visual-review.md)
- [Vergleich mit und ohne Skill](../../benchmark/README.md)
- [MIT-Lizenz](../../LICENSE)

## Audit und Rezepte

Ein Prompt sagt, worauf man achten soll. Diese beiden sagen, was die Datei schon tut und was der Screen tatsächlich tut.

```sh
node scripts/audit.mjs page.html            # statischer Lauf, ohne Abhängigkeiten
node scripts/audit.mjs page.html --render   # gemessener Lauf (Playwright + Chromium)
```

Er zählt die vier Muster oben und dazu Paletten ohne Konvergenz, einen einzigen Radius überall, Typo-Skalen einen Schritt vor einer neuen Ebene, Transitions auf Layout-Eigenschaften, entfernte Fokusringe, erst bei Hover sichtbare Schließen-Buttons, Kontrast unter 4,5:1 und Ziele unter 24 und 44 px. Auf dem Benchmark dieses Repos reproduziert er die veröffentlichten Zahlen (7, 1, 3, 5; 0, 0, 0, 0 mit der Skill) und ergänzt, was der Benchmark nie gezählt hat. [`scripts/README.md`](../../scripts/README.md) listet jede Prüfung und ihre Grenzen; [`scripts/measure.js`](../../scripts/measure.js) ist die gemessene Hälfte für jeden Browser.

Die Kantendetails haben ausführbaren Code: [optisches Padding und Pillenenden](../../recipes/optical-padding.css), [genestete Ecken in drei Schritten](../../recipes/nested-corners.css), [Trefferflächen über Lücken und runden Enden](../../recipes/nav-hit-area.css), [Ordner-Tabs in reinem CSS](../../recipes/folder-tabs.css), [destruktive Controls, die nie verschwinden](../../recipes/destructive-close.css) und [ein sicheres Polygon mit den 50 ms](../../recipes/safe-polygon.js). Quellen und Arithmetik in der [Referenz](references/ariakit-patterns.md).

Keiner der beiden Läufe ersetzt den Blick auf das Rendering. Ein sauberer Lauf belegt nur die Prüfungen, die er ausgeführt hat.
