# Mehragenten-Orchestrator

Vier Stufen, drei Gates. Der Einzelagenten-Ablauf in SKILL.md verlangt von einem Modell, das Design zu entscheiden, seine Kanten zu spezifizieren, es zu animieren und sich selbst zu beurteilen — in einem Zug. Unter dieser Last fällt es auf die Mitte seines Trainings zurück: geteilter Hero, drei Karten, ein Akzent, jede Band am gleichen linken Rand, ein Fade auf allem und eine Überschrift, die zu jedem Produkt passen würde. Wahrnehmung, Spezifikation, Bewegung und Urteil zu trennen hält jedes davon scharf und lässt die Entscheidung fallen, bevor Auszeichnung existiert.

Nutze diesen Modus, wenn das Ziel eine ganze Seite oder eine App-Hülle ist, wenn mehrere Abschnitte einen Rhythmus halten müssen und wenn zwei oder mehr Bauende oder Modelle zur Verfügung stehen. Für eine Komponente, einen engen Textfix oder einen Bildschirm, den niemand rendern kann, ist der Einzelagentenweg billiger — und Gate A kann ohne Rendern nicht bestehen, also fang hier nicht an.

## Der Boden ist keine Uniform

Die Disziplinen in SKILL.md sind eine Liste in zwei Stärken, und sie zu mischen ist genau das, was einen disziplinierten Bau wie jeden anderen disziplinierten Bau aussehen lässt. Trenne sie zuerst.

| Harte Leitplanke (Gate A, keine Ausnahme) | Kreativfeld (Gate B, beurteilt, nie gedeckelt) |
| --- | --- |
| Die vier Standard-Tells, außer DESIGN_PLAN.md trägt den Satz, der eines verdient | Struktur: Spaltenzahl, Asymmetrie, Bandfolge, zentriert oder randlos, wie viele Bänder |
| Slop-Score unter 5 % (unten), samt Lexikon und Regeln gegen Layout-Wiederholung | Typografie: Skalenverhältnis, Weite eines Sprungs, Laufweite, eine zweite Familie, wenn das Produkt sie trägt |
| Fließtext ≥ 4.5:1, großer Text ≥ 3:1 | Grund, Material und Akzent: dunkel oder hell, satt oder still, Korn, Glasur, Papier |
| Ein sichtbarer Fokusring an jedem interaktiven Element | Textur: Linien oder keine, Schattentiefe, Verläufe, Illustration, Fotografie |
| Kein horizontaler Scroll bei 360, kein Element über die rechte Kante | Bewegung: Choreografie, Charakter der Zeit, Feder oder Easing, Scrollverhalten |
| Ziele ≥ 24 px, 44 px, wo der Daumen die Eingabe ist | Dichte: ein Satz bis zu einem Arbeitstisch mit zwölf Zeilen |
| Kein Übergang auf Layout-Eigenschaften | Das Signaturgerät, die Stimme des Textes, das eine, woran ein Besucher sich erinnert |
| `prefers-reduced-motion` zeigt den Endzustand | Eine echte UI-Fläche: Tabelle, Diagramm, Formular oder Board mit echten Daten |

Lies die Tabelle als Boden und Feld, nicht als lange und kurze Leine:

- Eine Leitplanke hält die Seite benutzbar. Sie entscheidet nie, wie die Seite aussieht, und ist nie ein Grund für eine blasse oder vertraute Wahl. „Besteht den Lint“ ist kein Design-Grund.
- Ein kreativer Zug kauft nie eine Ausnahme von einer Leitplanke. Zwei verschiedene Gates prüfen sie, und die Seite besteht nur, wenn beide bestehen.
- Eine harte Leitplanke hat genau einen Ausweg: einen Satz in DESIGN_PLAN.md, der die Arbeit des Musters auf diesem Bildschirm nennt — nur für die vier Tells und die 44-px-Konvention. Kontrast, Fokus, horizontaler Scroll, die 24-px-Untergrenze und der Slop-Score haben keinen.
- Teilen zwei Seiten desselben Agenten Grund, Schriftfamilie und Erstbildschirm-Skelett, ist das Konvergenz, nicht Konsistenz. Konsistenz innerhalb eines Produkts ist Pflicht; ein Hausstil über unverwandte Produkte ist der Fehler, für den das Referenzjournal existiert.
- Eine Richtung ohne riskanten Zug ist eine sichere Richtung, und sichere Richtungen konvergieren. Gate B schickt eine bloß saubere Seite zurück; Gate A nie.

### Slop-Score

Eine Zahl dafür, wie viel der Seite generisch ist, auf der Skala, die Slop-Detektoren veröffentlichen: Die Seite besteht **unter 5 %**, und die Zahl gehört zu Gate A, nicht zum Geschmack.

**Slop-Score = Σ Signalgewichte ÷ (3 × Abschnitte) × 100.** Abschnitte sind die Bänder der Bandkarte. Drei Slop-Punkte je Abschnitt sind die Kapazität; eine Seite mit acht Abschnitten trägt 24 Punkte und besteht unter 1,2.

| Signal | Gezählt als | Gewicht |
| --- | --- | --- |
| Label über der Überschrift, kursives Wort, dekorative `01/02/03`, Pfeil auf Button oder Link | jedes Vorkommen | 1 |
| Eine Überschrift oder ein Label aus dem generischen Lexikon (unten) | jedes Vorkommen | 2 |
| Vorlagentext: „Everything you need“, „Built for modern teams“, „Take it to the next level“ | jedes Vorkommen | 2 |
| Identische Dreispalten-Kartenraster, eines nach dem anderen | jede Wiederholung nach der ersten | 3 |
| Ein Innenabstand und ein Radius auf jeder Fläche, außerhalb der Token-Skala | jede Flächenfamilie | 2 |
| Verlaufsklecks, Glaspaneel oder Violettblau-Hero als Hauptgerät der Seite | jeweils | 3 |
| Eine Stock-Iconfamilie als Stellvertreter für jedes Konzept | jeder Abschnitt, der darauf baut | 1 |
| Fülltext: „Learn more“ ohne Objekt, „Get started“ ohne etwas zu starten, Lorem | jedes Vorkommen | 1 |
| Drei aufeinanderfolgende Bänder mit gleicher Überschriftsposition, Spaltenzahl und Dichte | jede Wiederholung | 2 |
| Dekorative Bewegung: ein Eintritt auf jedem Band, eine Endlosschleife | jeweils | 1 |

Rechenbeispiel: acht Abschnitte, Kapazität 24. Ein einzelner Pfeil auf einem Sekundärlink ergibt 4,2 % und besteht; ein Pfeil plus Klischee-Hero ergibt 8,3 % und fällt. Der Benchmark, aus dem dieses Ziel kommt, meldet 3 % für eine so gebaute Seite gegenüber 30 % für einen Standardmodell-Durchlauf, und ein Detektor, der die Seite sieht, kann nur zählen, was auf ihr ist: Der Score wird mit seinen Signalen berichtet, nie als nackte Zahl.

**Das generische Lexikon.** Verboten in jeder Überschrift, jedem Lead, Label oder Button, außer das Domänengebiet des Produkts benutzt das Wort wörtlich: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, best-in-class, „everything you need“, „built for modern teams“, „the future of X“, „X, reimagined“, „take it to the next level“. Die Liste ist ein Boden, nicht das ganze Feld: Jeder Satz, der unverändert auf die Seite eines Wettbewerbers passen würde, wiegt allein 2.

## Die Rollen

| Stufe | Rolle | Schreibt | Besitzt | Darf nicht |
| --- | --- | --- | --- | --- |
| 1 | Referenz-Scout | `REFERENCE_SCOUT.md` | was anderswo auf dem Bildschirm steht, in Zahlen | Layout vorschlagen, Richtung benennen, Code schreiben |
| 2 | Art Director | `DESIGN_PLAN.md` | Gruppierung, Hierarchie, These, Palette, Typografie, Textlexikon, Bandrhythmus, Zustände, Signatur, kreatives Risiko | Implementierungscode schreiben, Taktungen setzen, CSS-Arithmetik machen |
| 3 | Spezifikations-Verantwortlicher | `CONTRACT.md`, Tokens, Hülle | Tokens als Code, Kantenarithmetik, Breakpoints, Klassennamen, Semantik, Fixture | Komposition ändern, Bewegung erfinden, Text schreiben |
| 3 | Motion-Verantwortlicher (parallel) | `MOTION.md`, aller Bewegungscode | Übergänge, Scroll, Federn, Hover-Absicht, Mikrointeraktionen, reduzierte Bewegung | Layout, Tokens, Größen oder Text ändern |
| 4 | Bauende, zwei bis vier | Abschnittsdateien und ihr CSS | den Plan innerhalb von Vertrag und Bewegungsspezifikation umsetzen | Token, Farbe, Größe, Radius, Abhängigkeit, Keyframe oder Textzeile hinzufügen |
| A | Geometrie-Gate | `QA_REPORT.md` § A | Zählungen: Tells, Slop-Score, Kontrast, Ziele, Überlauf, Drift | Geschmack urteilen, umgestalten, einen Blocker annehmen |
| B | Wahrnehmungs-Gate | `QA_REPORT.md` § B | erster Blick, Unterscheidbarkeit, Signatur, Risiko, Konvergenz | eine Leitplanke oder ein Slop-Signal senken, statt einer Entscheidung eine Farbkorrektur verlangen |
| C | Nutzungs-Gate | `QA_REPORT.md` § C | Tastatur, Touch, Zoom, Zustände, Wiederherstellung, reduzierte Bewegung | visuelle Handwerklichkeit urteilen |

Stufe 3 hat zwei Verantwortliche, die parallel laufen und zwei Dokumente übergeben; der Vertrag friert ein, wenn beide geliefert haben, und erst dann beginnen die Bauenden. Jede Stufe endet mit ihrem Artefakt auf der Platte. Lege die Artefakte im Projekt neben der Seite ab (`design/`), nicht im Skill-Ordner.

## Stufe 1 — Referenz-Scout

Nur lesend, mit Browser. Seine Arbeit ist Extraktion, nicht Geschmack.

1. **Schreib zuerst die visuelle Frage**, aus dem einen Missverständnis des Briefings: „Woran sieht man auf einen Blick, dass dieses Blatt eine Abrechnung ist und kein Monatsbericht?“ Ein Scout ohne die Frage sammelt ein Moodboard.
2. **Lies das Referenzjournal** unter `design/REFERENCE_LOG.md`, bevor du etwas öffnest (siehe Antikonvergenzregeln).
3. **Sammle drei bis fünf Referenzen.** Mindestens eine benachbarte — dieselbe Arbeit in einem anderen Produkt —, mindestens eine ferne aus einem anderen Bereich, dessen Komposition du vermutest, und mindestens zwei neue für das Journal.
4. **Extrahiere Zahlen, keine Adjektive.**

   | Aufnahme | Was sie beantwortet |
   | --- | --- |
   | Spalten und maximale Breite bei 1280 | Raster |
   | sichtbare Zeilen oder Einträge bei 900 px Höhe, Zeilenhöhe | Dichte |
   | Verhältnis Display / Fließtext, Zeilenhöhe, Zeilenlänge in Zeichen | Typografie |
   | Grund-, Ink- und Akzentwerte, Kontrast des Fließtexts | Material |
   | die Verben, die der Bildschirm anbietet (drücken, umschalten, ziehen, scrollen, keine) | Interaktion |
   | ein tatsächlich gesehener Übergang mit Dauer und Auslöser | Bewegung |
   | drei Wörter aus dem Text dieses Bildschirms, die eine generische Seite nicht benutzen würde | Vokabular |
   | ein Mechanismus zum Übernehmen, eine Sache zum Verwerfen | Urteil |

   „Dicht“ ist keine Messung. „Zwölf 44-px-Zeilen sichtbar bei 900“ ist eine.
5. **Benenne, was alle teilen.** Dieser gemeinsame Teil ist die Konvergenz, die der Director brechen muss, und sie in Stufe 2 zu benennen ist billiger, als sie nach dem Bau zu entdecken.
6. **Keine Richtung, keine Layoutskizze, kein Code.** Ein Scout, der einen Hero empfiehlt, hat die Arbeit des Directors schon schlecht erledigt.

### Wo nachsehen

Öffne die Quellseite, nicht die Galeriekarte. Die Karte ist ein Vorschaubild ohne Hover, ohne Zustände und ohne mobiles Layout, ausgewählt von einem Kurator für einen anderen Zweck als dieses Briefing.

| Zweck | Öffnen | Was herausziehen |
| --- | --- | --- |
| Landing-, Produkt- und Marketingseiten | godly.website · land-book.com · lapa.ninja · minimal.gallery · siteinspire.com | Bandfolge, Hero-Komposition, wie viel Text ein Band trägt |
| Editorial, Typografie, Datenstorys | fontsinuse.com · typewolf.com · pudding.cool | Schriftpaarung, Zeilenlänge, wie ein langer Text Aufmerksamkeit hält |
| Bewegungs- und Interaktionshandwerk | motionsites.ai · tympanus.net/codrops · rauno.me/craft · emilkowal.ski | was sich wann wie lange bewegt; Hover-Absicht; Druckrückmeldung |
| Echte Produkt-UI und Abläufe | mobbin.com · component.gallery · ui.land | echte Zustände, leere und Fehlerbildschirme, Navigationsformen |
| Systeme und Komponentenspezifikationen | ariakit.com · vercel.com/design · polaris.shopify.com · atlassian.design | Kantenarithmetik, Tastaturverhalten, Tokenstruktur |
| Werkzeuge, Dashboards, datenreiche Bildschirme | observablehq.com · zwei oder drei echte Wettbewerber dieses Produkts | Dichte, Grammatik von Tabellen und Diagrammen, Ort der Filter |

Das vollständige Verzeichnis — sechzig am 9. und 10. Dezember 2026 geöffnete und geprüfte Orte, mit kostenloser Spanne, Rezepten je Situation und acht Regeln, damit eine Kopie nicht nach KI riecht — steht in [reference-directory.md](reference-directory.md). Beginne bei seiner Dreißig-Sekunden-Tabelle.

Drei Warnungen, weil ein Verzeichnis von Natur aus voreingenommen ist:

- **Zwei Verzeichnisse, eine Quelle.** Eine Referenz zählt einmal, und mindestens zwei müssen aus verschiedenen Verzeichnissen kommen. Galerien übergewichten den eigenen Geschmack: godly und land-book dasselbe minimale Portfolio, mobbin dieselbe SaaS-Hülle.
- **Zitiere nie eine Seite, die du in dieser Sitzung nicht geöffnet hast.** Eine erinnerte Seite ist der Mittelwert des Modells mit einer URL daran.
- **Galerien zeigen den fertigen Zustand.** Was sich zu holen lohnt, ist meist das Layout oder der Mechanismus, nicht die Palette; eine Palette aus einer Galerie ist der Weg, auf dem drei Projekte cremefarben enden.

### Antikonvergenzregeln

Das Journal ist absichtlich klein — eine Zeile pro ausgelieferter Seite, nur anhängen:

```markdown
# Referenzjournal
| Datum | Projekt | Grund / Ink / Akzent | Schriftfamilie | Erstbildschirm-Skelett | Geöffnete Referenzen |
| 2026-12-09 | Hanroll-Abrechnung | #fffdf8 / #1a1813 / #a63d25 | Instrument Sans + Mono | eine Spalte, Arbeitstisch darunter | rauno.me/craft, mobbin.com, ... |
```

- **NC-1, neue Referenzen.** Lies die letzten drei Zeilen, bevor du sammelst. Mindestens zwei der Referenzen, die du öffnest, dürfen in keiner vorkommen.
- **NC-2, eine andere Seite.** Grund-und-Akzent-Familie, Schriftfamilie und Erstbildschirm-Skelett müssen sich von der vorigen Zeile in mindestens zwei von drei unterscheiden. Wenn nicht, trägt DESIGN_PLAN.md den Satz, der die Wiederholung verdient — gleiches Markensystem, gleiche Produktfamilie —, oder die Richtung ändert sich.
- **NC-3, das Standardtrio.** Ein fast schwarzer Grund mit violettblauem Verlauf, ein geklontes Linear/Stripe/Vercel-Chrome und Creme mit Schwarz und einem Lehmakzent sind als Ausgangspunkt verboten. Ein Entwicklerwerkzeug darf legitim wie das zweite aussehen; eine Bäckerei nicht. Verboten heißt: nicht die erste Richtung, und höchstens eine von drei mit einem Satz.
- **NC-4, eine Familie pro Projekt.** Höchstens eine Referenz pro Firma oder Designsystem, damit ein Projekt nicht zur Komponentenrundfahrt eines Anbieters wird.

### Die Datei

```markdown
# Referenz-Scout
Visuelle Frage: <ein Satz, aus dem Missverständnis>
Journalprüfung: letzte Zeilen gelesen am <Datum>; neue Referenzen: <Namen>

## Geöffnet
| # | Quelle (URL) | Geöffnet | Viewport / Zustand | Verzeichnis | Raster | Dichte | Typografie | Material | Interaktion | Bewegung | Vokabular | Übernehmen | Verwerfen |
| 1 | | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | | |

## Was alle teilen
<Komposition, Grund oder Gerät, auf dem alle landeten; die zu brechende Konvergenz>

## Vokabular von den Quellen gehört
<fünf bis zehn Wörter, die dieses Gebiet benutzt und eine generische Seite nie würde>

## Ungeprüft
<die Referenz, die nicht geöffnet werden konnte, und was ersatzweise diente>
```

Ausgang: drei oder mehr geöffnet, jede mit einer Zahl und einem benannten Mechanismus; die Frage; die Zeile des Gemeinsamen; die Journalprüfung; die Vokabelliste. Ohne Browser sag es und hör auf — ein Plan aus erinnerten Seiten ist der Mittelwert des Modells, der Fehler, den dieser Modus verhindern soll.

## Stufe 2 — Art Director

Der Director schreibt keinen Implementierungscode: keine Komponente, keine Tokendatei, keine „schnelle Skizze in HTML“. In dem Moment, in dem er das Markup schreiben kann, beginnt er für das Markup zu gestalten, das er schreiben kann, und die Richtung fällt auf den Mittelwert zurück, den er schon kennt. Er setzt auch keine Bewegungstaktungen und keine CSS-Arithmetik — er erklärt Absicht, und Stufe 3 macht daraus Zahlen.

Lies `REFERENCE_SCOUT.md`, das Briefing und das vorhandene Designsystem des Projekts. Sonst nichts.

### Was der Plan enthalten muss

1. **Das Missverständnis und die eine Handlung.** Je ein Satz. Spätere Entscheidungen beantworten sie oder werden gestrichen.
2. **Referenzsynthese.** Was die Referenzen teilen, und das eine, was diese Richtung mit keiner von ihnen teilt — dazu die drei Extraktionen aus SKILL.md §1, Typoverhältnis, Skelett und lebende Technik, jede mit ihrer Quelle und dem Artefakt, in dem sie landet (Tokentabelle, Bandkarte, `MOTION.md`).
3. **Drei Richtungen, je eine These** — redaktionell, Instrument, taktil-flüssig oder eine Metapher aus diesem Produkt — und die Fünf-Achsen-Tabelle aus SKILL.md §4 für alle drei:

   | Achse | A | B | C |
   | --- | --- | --- | --- |
   | Spalten im ersten Bildschirm | | | |
   | Ort der Hauptaktion | | | |
   | Dichte über der Falz | | | |
   | Interaktionsmetapher | | | |
   | Containermodell | | | |

   Je zwei Richtungen unterscheiden sich in mindestens drei Achsen. Ein Paar, das nur umfärbt, umschriftet oder umrundet, ist eine Richtung, zweimal geschrieben.
4. **Ein riskanter Zug je Richtung**, mit dem Grund, warum dieses Produkt ihn trägt: ein gebrochenes Raster, ein ungewöhnlicher Größensprung, ein Material, das niemand in dieser Kategorie nutzt, ein Band, das die erwartete Reihenfolge verweigert. Eine Richtung ohne riskanten Zug ist sicher, und sichere Richtungen konvergieren.
5. **Der Kompromiss je Richtung** — was leichter zu sehen wird, was schwerer zu entdecken, und woran ein Betrachter den Unterschied erkennt.
6. **Die Wahl** mit Begründung und die eine Idee, die aus jeder verworfenen Richtung bleibt.
7. **Die Bandkarte**: eine Zeile pro Abschnitt, in Reihenfolge.

   | # | Abschnitt | Aufgabe | Position der Überschrift | Spalten bei 1280 | Spalten bei 360 | Dichte | Komposition | Bewegungsabsicht | Signatur oder keine |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

   Drei aufeinanderfolgende Zeilen mit gleicher Überschriftsposition, Spaltenzahl und Dichte bedeuten, dass eine davon eine Aufgabe erledigt, die ihre Komposition verneint, und jede Wiederholung kostet einen Slop-Punkt.
8. **Tokens**, je mit Wert und Untergrenze. Gate A prüft die Untergrenzen; die Werte sind die kreative Entscheidung des Directors.

   | Token | Wert | Untergrenze |
   | --- | --- | --- |
   | Grund, Ink, Ink-2, Ink-3 | | Fließtext ≥ 4.5:1 auf dem Grund |
   | Akzent, Aufmerksamkeit, Erfolg | | Akzent auf ≤ 2 gesättigten Flächen pro Ansicht |
   | Schriftskala (fünf bis sieben Stufen, Verhältnis Display / Fließtext) | | Display ≥ 2,5 × Fließtext |
   | Zeilenhöhe, Zeilenlänge | | 1,5–1,65, 42–66 Zeichen |
   | Abstandsskala (fünf bis sieben Stufen) | | Gruppenabstand ≥ 2 × Innenabstand |
   | Radien je Ebene | | inner = outer − padding − border |
   | Erhebung (höchstens zwei) | | gehoben, gesenkt |
   | Bewegungspersönlichkeit (Wörter, nicht Millisekunden) | | benannt, nicht „weich“ |
9. **Zustände**: jeder Zustand des Bildschirms — leer, Ladend, Fehler, blockierter Absenden, Erfolg, gedrückt, Fokus sichtbar, deaktiviert, reduzierte Bewegung. Was sich visuell ändert und in welcher Reihenfolge. Taktungen gehören dem Motion-Verantwortlichen.
10. **Das Signaturdetail und sein Mechanismus**: genau eines, aus dem Objekt, Material oder den Daten dieses Produkts, mit dem Satz, warum es bedienbar oder informativ ist. Wo die Seite den Mechanismus aus SKILL.md §5 verdient, ist dieser Mechanismus die Signatur und der Satz sagt, was er für den Nutzer ändert; ein Flächenzeichen ist der Rückfall, nicht der Standard.
11. **Der Text.** Drei Teile, und kein Abschnitt geht ohne sie hinaus:
    - Ein **Lexikon aus acht bis zwölf Wörtern**, die dieses Gebiet wirklich benutzt, aus dem Vokabular des Scouts, den Produktdokumenten, Wettbewerberseiten, Vorschriften oder von den Menschen, die die Arbeit tun. „Kassenabschluss“, „Bruchprotokoll“, „Auskehrrunde“, „Deckelwechsel“.
    - **Fünf generische Wendungen, auf dieser Seite verboten**, über die Liste oben hinaus: die, die dieses Briefing von selbst greifen würde.
    - **Die Stimme in einem Satz** — wer zu wem in welchem Register spricht — und woher jedes Wort jeder Überschrift kommt. Eine Überschrift, die sich weder auf das Lexikon noch auf das Briefing noch auf die Produktdaten zurückführen lässt, wird vor dem Einfrieren neu geschrieben.
12. **Das Layout-Wiederholungsbudget.** Höchstens ein gleichförmiges Kartenraster pro Seite; zwei aufeinanderfolgende Bänder teilen keine Komposition; ein Raster, dessen Karten sich nicht in Zustand, Anzahl oder Handlung unterscheiden, wird Tabelle, Liste oder Board; Innenabstand und Radien kommen aus der Skala und verschachteln sich, nie ein Wert auf jeder Fläche; und **mindestens eine echte UI-Fläche** — Tabelle, Diagramm, Formular, Editor, Karte, Beleg oder Kalender mit echten Daten — statt einer Illustration davon. Mindestens ein Band ist bewusst asymmetrisch, mit Begründung.
13. **Nicht-Ziele und verbotene Züge für Bauende**: die vier Standard-Tells, außer der Satz steht hier; keine Farbe außerhalb der Tokentabelle, kein neuer Radius, keine neue Abhängigkeit, kein erfundener Text, keine Überschrift aus dem generischen Lexikon.
14. **Die Konvergenz- und Slop-Prüfung.** Liste die Standardwerte, die dieses Briefing von selbst erzeugt (SKILL.md §6), markiere, welche mit dem verdienenden Satz überleben, und schätze den Slop-Score des Plans mit den Signalen, die er absichtlich meidet, und dem einen, das er behält.

### Regeln

- Tokens sind Spezifikation, nicht Implementierung. `--ground: #f4efe6` in einer Tabelle ist ein Wert; `:root { --ground: … }` im Codeblock ist Arbeit des Spezifikations-Verantwortlichen.
- Eine Richtung darf der aktuelle Ausgangsstand sein. Zwei nicht.
- Der Plan friert ein, wenn der Bau beginnt. Eine Änderung ist ein datierter Nachtrag am Dateiende, geschrieben vom Director mit Grund — nie eine stille Änderung im Zweig eines Bauenden.
- Braucht die gewählte Richtung eine Komponente, die es nicht gibt, beschreibe ihr Verhalten und ihre Zustände; schreib sie nicht.

Ausgang: Ein Bauender, der die Referenzen nie gesehen hat, kann jeden Abschnitt allein aus dem Plan bauen, und jede Überschrift im Plan lässt sich auf das Lexikon zurückführen. Test: Füge den Plan in einen frischen Agenten ein und lass den ersten Bildschirm in fünf Sätzen wiedergeben. Beschreibt er einen anderen Bildschirm, ist der Plan unterspezifiziert, nicht der Bauende.

## Stufe 3 — Spezifikations- und Motion-Verantwortlicher

Zwei Verantwortliche, eine Stufe, parallel nach dem Einfrieren des Plans. Sie übergeben gemeinsam; der Vertrag friert erst ein, wenn beide geliefert haben.

### Spezifikations-Verantwortlicher: Systeme und Kantenarithmetik

Er besitzt alles, was in jedem Abschnitt gleich sein muss, und jeden Wert, der Arithmetik und nicht Geschmack ist.

- **`CONTRACT.md`**: die Tokentabelle als Variablen, Abstands- und Radiusskala, Breakpoints (360, 430, 768, 900, 1280), Klassenbenennung, die Inhalts-Fixture und ein Absatz dazu, was ein Bauender erhält.
- **Der Tokenblock und die Hülle**: `:root`-Variablen, Grundtypografie, Raster, Container, Skip-Link, Landmarks, Überschriftsebenen, Definition des Fokusrings und die gemeinsamen Primitiven (Button, Feld, Fläche, Linie).
- **Die Kantenarithmetik**, an der Hülle angewandt und pro Datei dokumentiert: optischer Innenabstand aus `1lh`/`1cap`, konzentrische Radien, Trefferflächen über Lücken, Erhebung, Trennlinien. Rezepte: `recipes/optical-padding.css`, `recipes/nested-corners.css`, `recipes/nav-hit-area.css`, `recipes/folder-tabs.css`, `recipes/destructive-close.css`, `recipes/safe-polygon.js`.
- **Der Platz der Bewegungstokens**: die Variablennamen, die der Motion-Verantwortliche füllt (`--dur-1`, `--ease-spring`, `--hover-settle`), nicht ihre Werte.

Besitzt: Tokenwerte als Code, den gemessenen Kontrast jedes Tokenpaars, die Radiusverschachtelung, Zielgrößen der Hülle, das Breakpoint-Verhalten des gemeinsamen Layouts, die semantische Struktur und den Fokusring.

Darf nicht: die Bandkarte oder Komposition ändern, Bewegungstaktungen wählen, Abschnittsinhalt schreiben oder eine Farbe hinzufügen, die der Director nicht gesetzt hat. Ein Wert, den der Plan nicht vorgab, ist ein Nachtragsgesuch an den Director, keine stille Entscheidung.

### Motion-Verantwortlicher: Bewegung und Interaktion

Bewegung auf vier Bauende verteilt ergibt vier Fades; ein Verantwortlicher ergibt Choreografie. Diese Rolle besitzt jeden Übergang, jedes Keyframe, jeden scrollgebundenen Effekt, jede Feder und jede Hover-Absicht der Seite, und sonst nichts.

**`MOTION.md`**:

| Ereignis | Was sich bewegt | Von / nach | Dauer | Easing | Was sich nicht bewegen darf | Reduzierte Bewegung |
| --- | --- | --- | --- | --- | --- | --- |
| Tab- oder Filterwechsel | das Panel | tritt von der Seite ein, auf der es lebt | 180–260 ms | | Scrollposition, Fokus | sofortiger Wechsel, gleicher Endzustand |
| ein Druck | das Element | Skala .97, 1 px nach unten | 120–160 ms | | alles andere | keine Skalierung, bleibt Zustand |
| ein sich öffnendes Tor | seine Teile, in kausaler Reihenfolge | | insgesamt 300–500 ms | | die Seite dahinter | alle Teile auf einmal |
| eine Ablehnung | Feld und Nachricht | | unter 400 ms | | das umgebende Layout | Nachricht erscheint, kein Zittern |
| Seiteneintritt | das eine Objekt, um das es geht | | 180–260 ms | | Inhalt unter der Falz | kein Eintritt |

Dazu:

- **Eine benannte Persönlichkeit** — gedämpft mechanisch, gewichtig, flüssig, schnittig redaktionell — und der Satz, warum dieses Produkt sich so bewegt. „Weich“ ist keine Persönlichkeit.
- **Hover-Absicht**: das sichere Polygon aus `recipes/safe-polygon.js`, 50 ms Ruhe, bevor ein Hover-Panel antwortet, und kein destruktives Bedienelement, das nur beim Hover erscheint.
- **Scroll**: was an Scroll gebunden ist, und die Zusicherung, dass nichts unsichtbar bleibt, bis man dorthin scrollt.
- **Der `prefers-reduced-motion`-Zweig**, pro Ereignis, der den Endzustand zeigt statt den Zustand zu löschen.

Darf nicht: Layout, Tokens, Größen, Text ändern oder Bewegung hinzufügen, die die Bandkarte nicht verlangt hat. Kein Übergang auf `height`, `width`, `top`, `margin` oder `left`. Niemals den Fokus animieren.

### Ausgang der Stufe

`node scripts/audit.mjs` auf der Hülle ist auf statischer Ebene sauber; jedes Tokenpaar erreicht seine Untergrenze mit dem gemessenen Verhältnis in `CONTRACT.md`; die Hülle rendert bei 360 und 1280 ohne Überlauf; jeder Übergang der Hülle entspricht einer Zeile in `MOTION.md`; der Zweig für reduzierte Bewegung rendert jeden Zustand.

## Stufe 4 — Bauende parallel

Vertrag und Bewegungsspezifikation frieren ein, bevor jemand baut, weil parallele Arbeit alles vervielfacht, was der Vertrag offen lässt.

1. **Pilotabschnitt.** Baue den riskantesten Abschnitt allein — das Band, dessen sich der Plan am wenigsten sicher ist — und fahre den statischen Audit plus einen Render bei 360 und 1280. Ein Plan, der im Pilot scheitert, scheitert hier billig und teuer, nachdem vier Bauende ihm gefolgt sind.
2. **Verteile auf zwei bis vier Bauende**, je eine Abschnittsgruppe, mit demselben ausgefüllten Briefing:

   ```text
   Du baust <Abschnittsgruppe> von <Seite>. Lies DESIGN_PLAN.md, CONTRACT.md und MOTION.md; alle drei sind geschlossen.
   Verwende den Tokenblock und die Primitiven unverändert.
   Setze diese Zustände um, alle: <Liste>.
   Wende die Bewegungszeilen an, die deine Abschnitte per Klasse oder Datenattribut nennen; schreibe kein Keyframe.
   Schreibe nur diese Dateien: <Pfade>.
   Füge keine Farbe, keinen Radius, keine Schriftgröße, keinen Schatten, keine Abhängigkeit, keinen Übergang und keine Textzeile hinzu.
   Text kommt aus dem Lexikon in DESIGN_PLAN.md; keine Überschrift aus dem generischen Lexikon.
   Halte die DOM-Reihenfolge gleich der visuellen und den Fokusring sichtbar.
   Fahre vor der Übergabe `node scripts/audit.mjs <deine Datei>` und behebe deine eigenen Blocker.
   Berichte: berührte Dateien, umgesetzte Zustände, Audit-Zahlen, was die drei Dokumente nicht beantwortet haben.
   ```

3. **Überall derselbe Inhalt.** Eine Fixture mit echtem Text, echten Zahlen und echten Zuständen für jeden Bauenden. Ein Abschnitt, der nur mit Lorem gut aussieht, ist nicht gebaut.
4. **In einer Reihenfolge zusammenführen**, durch den Spezifikations-Verantwortlichen: kein Hex-Wert außerhalb des Tokenblocks, keine doppelte oder widersprüchliche Klasse, kein Übergang außerhalb von `MOTION.md`, kein gleichförmiges Raster zweimal hintereinander, und die Bänder wechseln weiter wie die Bandkarte sagt. Vier für sich richtige Abschnitte können noch wie vier zusammengeheftete Seiten lesen.

Ausgang: alle Abschnitte integriert, `grep` auf Hex-Werte außerhalb des Tokenblocks leer, der statische Audit jedes Bauenden sauber.

## Die drei Gates

Die Gates sind getrennt, weil sie sich widersprechen können, und die Seite besteht nur, wenn alle drei bestehen. Reihenfolge: Zahlen, echte Nutzung, Wahrnehmung zuletzt auf der beruhigten Seite.

```sh
node scripts/audit.mjs dist/index.html                      # statischer Lauf, ohne Abhängigkeiten
node scripts/audit.mjs dist/index.html --render --viewport 360x800
node scripts/audit.mjs dist/index.html --render --viewport 1280x900
```

Ohne Playwright oder ohne Node in der Umgebung: führe `scripts/measure.js` als Ausdruck in diesem Browser bei beiden Breiten aus, speichere jedes Ergebnis und führe es mit `--report qa/measured-360.json` zusammen.

### Gate A — Geometrie, Zahlen und Slop

| Prüfung | Besteht |
| --- | --- |
| Blocker aus `audit.mjs` | 0 |
| Slop-Score | unter 5 %, aus der Signaltabelle berechnet und mit den Signalen berichtet |
| Generisches Lexikon im Render | 0 Vorkommen, außer das Gebiet benutzt das Wort wörtlich und der Plan sagt es |
| Gleichförmige Raster und wiederholte Bandkompositionen | gezählt, im Budget des Plans |
| Die vier Standard-Tells | 0, außer DESIGN_PLAN.md trägt den verdienenden Satz |
| Textkontrast | 0 Elemente unter 4.5:1; großer Text unter 3:1 fällt ebenfalls |
| Ziele unter 24 px | 0 |
| Horizontaler Scroll bei 360 | `document.scrollingElement.scrollWidth ≤ innerWidth + 1`, kein Element über die rechte Kante |
| Palettendrift | verschiedene Hex-Werte ≤ Tokenzahl des Plans |
| Radien | nicht ein Radius auf jeder Box; verschachtelte Paare teilen ein Zentrum |
| Bewegung | kein Übergang auf Layout-Eigenschaften; `prefers-reduced-motion`-Zweig mit Endzustand |
| Fokus | an jedem interaktiven Element sichtbar |
| Nur-bei-Hover-Element | 0 destruktive oder schließende Bedienelemente, die nur beim Hover erscheinen |
| Zustände | leer, Fehler, Laden und Druck im Render ausgeführt, nicht nur im Markup |

### Gate B — Wahrnehmung und Kreativität

| Prüfung | Besteht |
| --- | --- |
| Erster Blick | ein Objekt, und es ist das Objekt der Aufgabe |
| Augen zusammenkneifen | die beabsichtigten Gruppen überleben die Unschärfe |
| Graustufen | die beabsichtigten Grenzen bleiben ohne Farbe |
| Zählung | Regionen, Betonungen, konkurrierende Akzente, Erstbildschirm-Wahlen benannt und im Plan |
| Signatur | ein Gerät, vorhanden, bedienbar oder informativ, keine Dekoration |
| Spannung | die drei aus SKILL.md §5 sind am Render messbar: Display bei 4× Fließtext, wo der Bildschirm eine Botschaft trägt, ein 8:2-Band gegen eine 9:1-Fläche, nach dem Umbruch noch ungleich, ein lebendes Medium mit benanntem Antrieb |
| Riskanter Zug | der in Stufe 2 gewählte Zug ist in der gebauten Seite sichtbar, nicht weggeglättet |
| Echte Fläche | die UI-Fläche des Plans trägt echte Daten und ist bedienbar, keine Illustration |
| Text | liest sich wie dieses Gebiet; ein Satz, der unverändert auf einer Wettbewerberseite stehen könnte, ist ein Signal |
| Zweck der Bewegung | jeder Übergang nennt ein vom Nutzer ausgelöstes Ereignis oder eine Entdeckung; nichts Dekoratives wiederholt sich pro Band |
| Konvergenz | liest sich nicht wie die Seite des letzten Projekts: Grund, Schrift und Skelett unterscheiden sich, oder der Satz steht im Plan |
| Unterscheidbarkeit | auf „Was ist dieses Produkt?“ antwortet jemand, der es zum ersten Mal sieht, mit diesem Produkt, nicht mit seiner Kategorie |
| Vorlagen-Varianten | ein dunkler Grund mit Neon-Akzent, eine durchscheinende Zahlenkarte rechts oder eine graue Skelettbox statt Inhalt fällt auf den ersten Blick durch, unabhängig vom Slop-Score |

Gate B senkt keine Leitplanke, um eine Seite interessanter zu machen, und verlangt keine Farbkorrektur, wo die Komposition das Problem ist. Sein Urteil ist besteht, fällt oder ungeprüft, mit einer konkreten Beobachtung pro Zeile; „fühlt sich gut an“ ist kein Urteil.

**Eine Variante ist keine Ausnahme.** Der dunkle Grund mit Neon-Akzent, die durchscheinende Zahlenkarte rechts und die graue Skelettbox (run 1 / run 2, gleiche graue Balken, wo Inhalt stehen sollte) sind dieselbe Vorlage in anderen Kleidern. Eine Seite mit auch nur einer davon fällt bei Gate B durch, selbst wenn Gate A einen Slop-Score von 0 % meldet; das Urteil benennt die Variante. Kein Score kauft sie zurück.

### Gate C — echte Nutzung, mobil und Tastatur

| Prüfung | Besteht |
| --- | --- |
| Tab-Reihenfolge | folgt der DOM-Reihenfolge, erreicht jedes Bedienelement, keine Falle |
| Fokus | an jedem Halt sichtbar, nicht von `overflow: hidden` beschnitten, nach einem Zustandswechsel nicht verloren |
| Touch bei 360 | Hauptaktion in Daumenreichweite, Ziele ≥ 44 px, wo der Daumen die Eingabe ist, keine versehentlichen Nachbarn |
| Zoom | 200 % Text und 200 % Seitenskalierung verlieren weder Inhalt noch Bedienelement |
| Zustände | leer, Fehler, Laden und Erfolg nur mit Tastatur bedienbar; Wiederherstellung erreichbar |
| Reduzierte Bewegung | die Einstellung wird respektiert und jeder Zustand weiter gezeigt |
| Eingabeparität | nichts verlangt Hover oder präzisen Zeiger ohne Tastatur- oder Touch-Äquivalent |

### Die Schleife

1. Sammle die Befunde aller drei Gates in einer Liste nach Schwere, je mit Element und Gate.
2. Behebe: A- und C-Befunde gehen an den Bauenden, dem die Datei gehört; ein Befund, der einen anderen Token, ein anderes Band oder eine andere Bewegungspersönlichkeit braucht, geht als Nachtrag an den Director; ein strukturelles Scheitern von B geht zurück in Stufe 2, nicht in eine Farbkorrektur.
3. Fahre dieselben Befehle bei denselben Breiten erneut, rendere neu, sieh beide Bilder an und wiederhole die Wahrnehmungsprüfungen und den Slop-Score. Ein Durchlauf verfällt mit der nächsten Änderung.
4. Drei Runden am selben Befund und er steht als offen im Bericht, mit dem, was versucht wurde. Ein Blocker wird nie geschlossen, indem eine Schwelle gesenkt, eine Ausnahme ergänzt oder das scheiternde Element gelöscht wird, und der Slop-Score nie, indem ein Signal aus der Tabelle fällt. Hat ein Ziel 20 px, weil der Plan 20 px sagte, ist der Plan falsch.

### `QA_REPORT.md`

```markdown
# Gate-Bericht
Seite: <Pfad>   Commit: <sha>
## A · Zahlen
| Runde | Befehl | Viewport | Slop | Blocker | Tells | Kontrast | < 24 px | Querüberlauf |
| 1 | audit statisch | | | | | | | |
| 2 | audit --render | 360x800 | | | | | | |
| 3 | audit --render | 1280x900 | | | | | | |

Slop-Signale: <Signal, Element, Gewicht> · Score: <%> · Lexikontreffer: <n>

## B · Wahrnehmung
Erster Blick: <Objekt> · Zusammenkneifen: <Gruppen> · Graustufen: <Grenzen>
Zählung: <Regionen, Betonungen, Akzente, Erstbildschirm-Wahlen> · Signatur: <Gerät, bedienbar?>
Riskanter Zug: <vorhanden oder geglättet> · Echte Fläche: <was und wo> · Text: <Gebiet oder generisch>
Konvergenz: <anders, oder der Satz> · Unterscheidbarkeit: <die Antwort eines Neulings>
Urteil: besteht / fällt / ungeprüft

## C · echte Nutzung
Tab-Reihenfolge: <Ergebnis> · Fokus: <Ergebnis> · Touch bei 360: <Ergebnis> · Zoom: <Ergebnis>
Zustände per Tastatur: <Ergebnis> · Reduzierte Bewegung: <Ergebnis> · Eingabeparität: <Ergebnis>

## Behoben
<Befund, Gate, Element, Änderung, erneut geprüfter Zustand>

## Offen
<Befund, was versucht wurde, warum noch offen>

## Ungeprüft
<Breiten und Zustände, die kein Gate gerendert hat, und was nötig wäre>
```

Die Gates zählen und vergleichen; keines ersetzt das Hinsehen. Ein sauberes Gate A mit ungeöffnetem Render oder ein Gate B, das auf einem Bild unterschrieben wurde, das niemand ansah, ist ungeprüft, und etwas anderes zu behaupten ist der einzige Fehler, den dieser Modus später nicht reparieren kann.

## Das Prompt

Füge dies mit Ziel und Briefing ein. Es läuft in einer Mehragenten-Umgebung als vier delegierte Stufen und drei Prüfdurchläufe und in einem Agenten als getrennte Durchläufe, die die Artefakte behalten.

```text
Führe einen Seitenbau unter dem Gestalt-Orchestrator aus.
Lies zuerst skills/gestalt-ui-review/SKILL.md und skills/gestalt-ui-review/references/orchestrator.md. Folge den vier Stufen in Reihenfolge, dann den drei Gates. Führe Stufen und Gates nicht zusammen und beginne keine Stufe, bevor das vorige Artefakt auf der Platte liegt.

Ziel: <Seite, Route oder Datei>
Briefing: <was der Bildschirm tun muss, für wen, das eine Missverständnis>
Breiten: 360 und 1280. Slop-Score-Ziel: unter 5 %.

Stufe 1 — Referenz-Scout. Lies design/REFERENCE_LOG.md und schreibe REFERENCE_SCOUT.md: die visuelle Frage, drei bis fünf wirklich geöffnete Referenzen (mindestens zwei neu im Journal, mindestens zwei Verzeichnisse), je mit Raster, Dichte, Typografie, Material, Interaktion, Bewegung, drei Gebietswörtern und einem Mechanismus zum Übernehmen und einem zum Verwerfen, und was alle teilen. Schlage kein Layout vor und schreibe keinen Code.

Stufe 2 — Art Director. Lies REFERENCE_SCOUT.md, das Briefing und das vorhandene System, nichts anderes. Schreibe DESIGN_PLAN.md mit drei Richtungen, der Fünf-Achsen-Tabelle, einem riskanten Zug je Richtung, dem Kompromiss und der Wahl, der Bandkarte, der Tokentabelle mit Untergrenzen, jedem Zustand, einem Signaturdetail, dem Textlexikon mit seinen fünf verbotenen Wendungen, dem Layout-Wiederholungsbudget, den verbotenen Zügen und der Konvergenz- und Slop-Prüfung. Schreibe keinen Implementierungscode, setze keine Bewegungstaktungen, mache keine CSS-Arithmetik.

Stufe 3 — Spezifikations- und Motion-Verantwortlicher parallel. CONTRACT.md, Tokenblock, Hülle und Primitive mit der Kantenarithmetik aus recipes/ und dem gemessenen Kontrast jedes Tokenpaars; MOTION.md für jedes Ereignis, mit jedem Übergang, Scroll-Effekt und jeder Hover-Absicht und dem Endzustand für reduzierte Bewegung. Friere beide zusammen ein.

Stufe 4 — Bauende. Baue den Pilotabschnitt und auditiere ihn, dann verteile auf höchstens vier Bauende, je eine Abschnittsgruppe, die alle drei Dokumente lesen. Text nur aus dem Lexikon. Integriere in Seitenreihenfolge und prüfe Hex-Werte außerhalb des Tokenblocks.

Gate A — Zahlen und Slop: statischer Audit, dann --render bei 360x800 und 1280x900, bis null Blocker, Slop-Score unter 5 %, null Lexikontreffer, null Tells ohne Satz, null Kontrastfehler, null Ziele unter 24 px, kein Querüberlauf, kein Übergang auf Layout-Eigenschaften.
Gate C — echte Nutzung: Tab-Reihenfolge und Fokus, Touch bei 360, 200 % Zoom, Zustände per Tastatur, reduzierte Bewegung, Eingabeparität.
Gate B — Wahrnehmung: erster Blick, Zusammenkneifen, Graustufen, Zählung, Spannung, Signatur, riskanter Zug, echte Fläche, Text, Zweck der Bewegung, Konvergenz gegen das Journal, Unterscheidbarkeit. Sieh dir beide Render an.

Schreibe QA_REPORT.md mit den drei Abschnitten und den Slop-Signalen, hänge die ausgelieferte Zeile an design/REFERENCE_LOG.md an und berichte: die Referenzen und was sie änderten, die drei Richtungen und warum eine gewann, die Gate-Ergebnisse, den Slop-Score, was offen ist, was du nicht prüfen konntest. Schreibe nie „geprüft“ für etwas, das du nicht gerendert hast.
```

Zwei Zusätze, die mehr zählen, als sie aussehen:

- **Frischer Kontext zwischen den Stufen.** In einem Agenten lösche das Stufentranskript vor der nächsten und behalte nur das Artefakt. Ein Bauender, der die Begründung des Directors erinnert, entscheidet sie neu.
- **Ein Verantwortlicher pro Datei.** Zwei Bauende an einem Stylesheet verschmelzen zu einem dritten Design, das keiner geplant hat, und Gate A meldet Fehler, die niemand geschrieben hat.

## Wenn eine Rolle nicht laufen kann

| Lage | Was tun |
| --- | --- |
| Kein Browser für Stufe 1 | Halt an und sag es. Ein Scout aus dem Gedächtnis ist der Mittelwert des Modells mit Zitaten, und NC-1 ist nicht prüfbar. |
| Kein Render für Gate A | Markiere das Gate als ungeprüft, liefere nichts als „bestanden“ und berichte, was fehlt. |
| Nur ein Modell | Fahre die vier Stufen und drei Gates als getrennte Durchläufe mit frischem Kontext und behalte die Artefakte. Die Trennung, nicht die Zahl der Modelle, ist der Mechanismus. |
| Vorhandenes Designsystem | Der Plan zitiert seine Tokens und der Spezifikations-Verantwortliche bildet sie ab; die Gates prüfen die Seite, nicht das System. |
| Kein Bewegungsbudget | Schreibe `MOTION.md` trotzdem, jedes Ereignis auf „sofortiger Zustandswechsel“ abgebildet, und sag es im Bericht. Unabgebildete Bewegung ist schlechter als keine. |
| Ein enger Fix | Überspringe den Modus. SKILL.md §1 und §7 genügen; vier Artefakte für einen Button sind Aufwand ohne Ertrag. |

## Was das nicht behauptet

Die Trennung ist eine funktionierende Struktur, kein gemessener Effekt: Keine Studie hier vergleicht Mehrebenen-Ausgabe mit einem einzigen Durchlauf beim selben Briefing. Sagen lässt sich, was die Artefakte prüfbar machen — die Referenzen wurden geöffnet und protokolliert, die Richtungen unterscheiden sich auf benannten Achsen, die Tokens haben eine Quelle, jeder Übergang entspricht einem Ereignis, der Text lässt sich auf ein Lexikon zurückführen, und der letzte Render wurde bei zwei Breiten gezählt und angesehen. Alles darüber hinaus ist ein Urteil, das jemand durch Hinsehen fällen muss, und der Bericht muss das sagen.
