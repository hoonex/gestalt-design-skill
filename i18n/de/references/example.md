# Praxisbeispiel: Luma Link

**Umfang:** Vergleiche Gestaltungsrichtungen für einen Bildschirm zur optischen Übertragung. Bei diesem Audit geht es weder um die Veröffentlichung von Code noch um die Änderung der Signalform. Die Person vor dem Sender und die Empfängerkamera sind unterschiedliche Adressaten.

| Zustand | Was die Person erkennen soll | Was gleich bleibt |
| --- | --- | --- |
| Vor dem Senden | Nachricht und Sendeaktion gehören zusammen; Empfangen ist ein eigener Modus | Bearbeitung, Einstellungen und Empfangsbedienung |
| Während der Übertragung | Die Leuchtfläche steht im Vordergrund; Stopp bleibt sichtbar und bedienbar | Position, Fläche, Farbe und Takt des Senders; Stoppmöglichkeit |
| Erster Durchlauf endet | „Erster Durchlauf gesendet“ ist nicht „Empfangen“ | Prüfregeln und Zugriff auf die Bedienelemente für die Empfangsbestätigung |
| Empfang bestätigt | Ein geprüftes Ergebnis unterscheidet sich von einer unvollständigen oder hängen gebliebenen Erkennung | Bedeutung der Statusangaben; Fehleranzeige und erneuter Versuch |

Vergleiche (A) einen durchgängig gebrandeten Entwurf mit weniger animierter Dekoration und (B) einen ruhigen Sendezustand mit zurückhaltender Umgebung und einer statischen Beschriftung zum ersten Durchlauf. Inhalte und Trägersignal bleiben gleich. In B hebt sich das optische Signal als Figur vom ruhigen Grund ab, während Stopp gut erkennbar bleibt. Erkunde eine dritte Richtung nur, wenn ihre Struktur anders ist und die Geometrie des Senders gleich bleiben kann. Unterstelle nicht, dass eine für Menschen besser erkennbare Oberfläche auch der Kamera hilft.

**Schneller Trade-off-Check:** Bricht die vergrößerte englische Beschriftung um und überdeckt eine fixierte Stopp-Leiste den Status ganz unten im Scrollbereich, scheitert der Entwurf trotz seiner ruhigen Hierarchie. Vergleiche eine kürzere Beschriftung mit der langen und genügend Scrollraum. Zusätzlicher Rand oder Scrollleiste dürfen die Leuchtfläche bei üblichen Größen nicht verengen. Melde einen Browser-Mockup-Test nicht als Test auf einem echten Handy. „Erster Durchlauf gesendet“ bedeutet niemals zugestellt. Farbe, Bewegungsrichtung und Häkchen, die einen geprüften Empfang suggerieren könnten, sind kein Ersatz für eindeutigen Text.

**Optionales Vergleichsprotokoll:** Rendere Ausgangsentwurf und Änderung bei gleichen Fenstergrößen und Zuständen. Zeige der prüfenden Person nach Möglichkeit den Variantennamen nicht und frage zunächst nach nächster Aktion und Bedeutung des Status. Notiere konkrete Fehler. Das ist ein Review und keine randomisierte Nutzungsstudie; ein klarer Aufgabenfehler rechtfertigt eine Überarbeitung ohne Behauptung statistischer Verbesserung.

## Quellen

- [Wagemans et al., Wahrnehmungsgruppierung und Figur-Grund-Organisation](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/): Überblick über klassische und neuere Gruppierungsfaktoren und die Bedeutung des Kontexts.
- [Palmer, gemeinsamer Bereich](https://doi.org/10.1016/0010-0285(92)90014-S): Experimente dazu, wie ein umschließender Bereich mit Nähe und Ähnlichkeit konkurrieren kann.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/): Barrierefreiheitskriterien sind von Gestaltpsychologie zu unterscheiden; wende die einschlägigen Kriterien an, bevor du Konformität behauptest.
- [Ben Souths Ankündigung von Gestalt](https://x.com/bnj/status/2128237377483350340): Der Entwickler beschreibt Exploration und die Steuerung von Coding-Modellen. Das regt die Rollentrennung an, ist aber kein Beleg für ein bestimmtes Training, Bewertungsraster, eine Verifikationsarchitektur oder Gestaltprinzipien im Modell.
- [Contra Labs × BenchFlow, Frontier Design Benchmark](https://contralabs.com/frontierdesign): Designpräferenzen im Benchmark ersetzen keine umfassende Prüfung von Barrierefreiheit, Bedienbarkeit oder Technik.
