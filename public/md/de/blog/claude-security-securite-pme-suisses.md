# Claude Security für Schweizer KMU: Was der KI-Schwachstellenscanner kann

> Claude Security von Anthropic sucht Schwachstellen im Quellcode und schlägt Korrekturen vor. Was das für Schweizer KMU bedeutet, was das nDSG verlangt und wie Sie KI-Codeprüfung sicher einführen.

Source: https://iapmesuisse.ch/de/blog/claude-security-securite-pme-suisses

---

## Claude Security für Schweizer KMU: Was der KI-Schwachstellenscanner kann

Anthropic hat **Claude Security** am 30. April 2026 als öffentliche Beta vorgestellt. Das Werkzeug liest Quellcode, sucht darin nach Sicherheitslücken und schlägt Korrekturen vor. Für Schweizer KMU stellt sich damit eine praktische Frage: Hilft ein solcher KI-Schwachstellenscanner einem Betrieb mit zehn, fünfzig oder zweihundert Mitarbeitenden wirklich, und was muss man beachten, bevor man eigenen Code einem KI-Dienst anvertraut?

Dieser Leitfaden trennt drei Dinge sauber: was der Hersteller angekündigt hat, was KI-gestützte Codeprüfung generell leisten kann und was das Schweizer Recht von Ihnen verlangt. Wir nennen keine Erfolgszahlen, die wir nicht belegen können, und wir beschreiben keine Produktfunktionen, die über die offizielle Ankündigung hinausgehen.

> Für den Gesamtkontext empfehlen wir den [Praxisleitfaden zur KI-Automatisierung für Schweizer KMU](https://iapmesuisse.ch/de/automatisation-ia-pme-suisse).

## Kurzantwort

- **Was es ist:** Claude Security ist ein Dienst von Anthropic, der Codebasen auf Schwachstellen untersucht und Korrekturvorschläge erzeugt. Laut Hersteller entscheidet weiterhin ein Mensch, ob ein Vorschlag übernommen wird.

- **Für wen es gedacht ist:** Die öffentliche Beta richtet sich laut Ankündigung an Kundinnen und Kunden von Claude Enterprise. Für die Pläne Team und Max wurde der Zugang zum Zeitpunkt der Ankündigung erst in Aussicht gestellt.

- **Für wen es relevant ist:** Für KMU, die eigene Software entwickeln oder entwickeln lassen, also Webshops, Kundenportale, Schnittstellen, Apps oder interne Werkzeuge. Wer nur Standardsoftware nutzt, hat andere Prioritäten.

- **Was es nicht ersetzt:** Updates, Backups, Mehr-Faktor-Authentifizierung, geschulte Mitarbeitende und eine klare Verantwortung im Betrieb. Ein Code-Scanner schützt nicht vor Phishing und nicht vor einem ungepatchten Server.

- **Was rechtlich gilt:** Das nDSG verlangt angemessene technische und organisatorische Massnahmen. Wer Code mit Personendaten oder Zugangsdaten an einen Cloud-Dienst gibt, muss Auftragsbearbeitung und Auslandtransfer prüfen.

## Was Anthropic angekündigt hat

Die folgenden Punkte stammen aus der offiziellen Ankündigung von Anthropic und aus der Berichterstattung von heise online. Da es sich um eine Beta handelt, können sich Umfang, Zugang und Bedingungen ändern. Prüfen Sie vor einer Entscheidung immer den aktuellen Stand beim Hersteller.

- **Öffentliche Beta seit dem 30. April 2026.** Das Produkt war zuvor unter dem Namen Claude Code Security in einer eingeschränkten Vorschau verfügbar.

- **Analyse von Codebasen.** Claude Security untersucht Quellcode auf Schwachstellen. Der Hersteller beschreibt, dass das Werkzeug den Code liest und Datenflüsse nachvollzieht, statt nur bekannte Muster abzugleichen.

- **Korrekturvorschläge.** Zu gefundenen Problemen erzeugt das Werkzeug Vorschläge für eine Korrektur. Diese werden einem Menschen zur Prüfung vorgelegt.

- **Geplante und gezielte Prüfungen.** Laut Ankündigung lassen sich Prüfungen zeitlich planen und auf bestimmte Teile des Codes begrenzen.

- **Anbindung an bestehende Abläufe.** Ergebnisse sollen sich in Ticket- und Berichtssysteme übernehmen lassen.

- **Zugang über das Unternehmenskonto.** Die Freischaltung erfolgt laut Hersteller durch die Administration des Unternehmenskontos.

Was wir bewusst nicht behaupten: wie viele Lücken das Werkzeug findet, wie hoch die Fehlalarmquote ist oder wie es im Vergleich zu anderen Produkten abschneidet. Dazu gibt es Herstellerangaben und Presseberichte, aber keine unabhängige Messung, die wir für Schweizer KMU als gesichert darstellen könnten. Die einzige belastbare Antwort liefert ein Test am eigenen Code.

## Wie KI-gestützte Codeprüfung funktioniert

Um das Werkzeug einzuordnen, hilft ein Blick auf die Methoden, mit denen Software bisher auf Sicherheitslücken geprüft wird.

### Klassische statische Analyse

Programme zur statischen Analyse durchsuchen den Quellcode nach bekannten gefährlichen Mustern. Sie sind schnell, reproduzierbar und gut in Entwicklungsabläufe integrierbar. Ihre Schwäche ist bekannt: Sie melden viele Stellen, die in der Praxis harmlos sind, und sie übersehen Fehler, die sich erst aus dem Zusammenspiel mehrerer Programmteile ergeben, zum Beispiel eine fehlende Berechtigungsprüfung.

### Prüfung der Abhängigkeiten

Moderne Software besteht zu einem grossen Teil aus fremden Bibliotheken. Werkzeuge zur Abhängigkeitsprüfung vergleichen die verwendeten Versionen mit öffentlich bekannten Schwachstellen. Das ist eine der wirksamsten und einfachsten Massnahmen überhaupt, weil veraltete Bibliotheken ein häufiges Einfallstor sind.

### Manuelle Prüfung und Penetrationstest

Eine Fachperson liest den Code oder greift die laufende Anwendung kontrolliert an. Das liefert die verlässlichsten Ergebnisse, ist aber aufwendig und findet deshalb in vielen KMU selten statt, oft nur vor einem grossen Release oder auf Verlangen eines Kunden.

### Was Sprachmodelle hinzufügen

Ein Sprachmodell kann Code im Zusammenhang lesen. Es kann nachvollziehen, woher eine Eingabe kommt, durch welche Funktionen sie läuft und wo sie am Ende landet. Dadurch kann es Fehler in der Logik erkennen, die ein reiner Musterabgleich nicht sieht. Zudem kann es das Problem in verständlicher Sprache erklären und einen konkreten Korrekturvorschlag formulieren.

Diese Stärke hat eine Kehrseite:

- **Ergebnisse sind nicht vollständig reproduzierbar.** Zwei Durchläufe können unterschiedliche Befunde liefern.

- **Plausibel heisst nicht korrekt.** Ein Sprachmodell kann eine Lücke überzeugend beschreiben, die es nicht gibt, oder eine Korrektur vorschlagen, die das Problem nur verschiebt.

- **Kein Wissen über Ihren Betrieb.** Das Werkzeug kennt nur, was im Code steht. Ob eine Funktion aus geschäftlichen Gründen genau so gewollt ist, weiss es nicht.

- **Keine Garantie auf Vollständigkeit.** Ein Durchlauf ohne Befund bedeutet nicht, dass der Code sicher ist.

Die sinnvolle Rolle ist deshalb die einer zusätzlichen Prüfinstanz. KI-Codeprüfung ergänzt statische Analyse, Abhängigkeitsprüfung und menschliche Kontrolle. Sie ersetzt keine davon.

## Für welche KMU ist das Thema relevant?

Nicht jedes Unternehmen braucht einen Schwachstellenscanner für Quellcode. Die folgende Einordnung hilft bei der Entscheidung.

| Situation im Betrieb | Relevanz von KI-Codeprüfung | Wichtiger erster Schritt |
| --- | --- | --- |
| Eigenes Entwicklungsteam, eigenes Produkt | Hoch | Prüfung in den Entwicklungsablauf einbauen |
| Webshop oder Kundenportal, von einer Agentur entwickelt | Mittel bis hoch | Sicherheitsprüfung vertraglich mit der Agentur regeln |
| Individuelle Schnittstellen und Skripte rund um ERP oder CRM | Mittel | Inventar des eigenen Codes erstellen |
| Nur Standardsoftware und Cloud-Dienste | Gering | Updates, Zugänge und Backups in Ordnung bringen |
| Kritische Infrastruktur oder regulierte Branche | Hoch, aber mit zusätzlichen Pflichten | Branchenvorgaben und Meldepflichten klären |

### Softwarehersteller und Start-ups

Wer Software verkauft, wird von Kundinnen und Kunden zunehmend nach Sicherheitsnachweisen gefragt. Eine regelmässige, dokumentierte Codeprüfung ist dabei ein starkes Argument. KI-Werkzeuge können helfen, die Prüfung häufiger durchzuführen, als es mit rein manuellen Mitteln möglich wäre.

### KMU mit Agentur-Software

Viele KMU besitzen Code, den sie selbst nicht lesen können: den Webshop, das Buchungssystem, die Kunden-App. Hier stellt sich zuerst die Vertragsfrage. Wem gehört der Code? Wer ist für Sicherheitsupdates zuständig? Wie schnell werden gemeldete Lücken behoben? Ein Scanner nützt wenig, wenn niemand vertraglich verpflichtet ist, die Befunde zu bearbeiten.

### KMU mit eigenen Skripten und Automatisierungen

Makros, Schnittstellen zwischen ERP und Webshop, Auswertungsskripte: Solcher Code entsteht oft nebenbei, wird selten dokumentiert und fast nie geprüft. Gerade hier liegen Zugangsdaten häufig im Klartext. Ein Inventar dieser Skripte ist wertvoller als jedes Werkzeug.

### KMU ohne eigenen Code

Für eine Arztpraxis, ein Treuhandbüro oder einen Handwerksbetrieb, die ausschliesslich Standardsoftware nutzen, ist ein Code-Scanner kein Thema. Die Zeit ist besser in den Grundschutz investiert, den das Bundesamt für Cybersicherheit (BACS) empfiehlt.

## Was das Schweizer Recht verlangt

KI-Codeprüfung berührt zwei rechtliche Fragen. Erstens: Welche Sicherheit schulden Sie überhaupt? Zweitens: Was gilt, wenn Sie Code an einen externen KI-Dienst geben?

### Datensicherheit nach nDSG

Das revidierte Datenschutzgesetz (nDSG) ist seit dem 1. September 2023 in Kraft. Es verpflichtet Verantwortliche und Auftragsbearbeiter, durch geeignete technische und organisatorische Massnahmen eine dem Risiko angemessene Datensicherheit zu gewährleisten (Art. 8 nDSG). Die Datenschutzverordnung (DSV) konkretisiert die Anforderungen. Das Gesetz schreibt kein bestimmtes Werkzeug vor. Es verlangt, dass die Massnahmen zum Risiko passen. Für ein Unternehmen, das eine Webanwendung mit Kundendaten betreibt, gehört eine angemessene Prüfung dieser Anwendung zu den naheliegenden Massnahmen.

Das nDSG verlangt zudem Datenschutz durch Technik und datenschutzfreundliche Voreinstellungen (Art. 7 nDSG). Sicherheit soll also bereits bei der Planung einer Anwendung berücksichtigt werden und nicht erst nach einem Vorfall.

### Meldung von Verletzungen der Datensicherheit

Führt eine Verletzung der Datensicherheit voraussichtlich zu einem hohen Risiko für die Persönlichkeit oder die Grundrechte der betroffenen Personen, muss der Verantwortliche sie dem Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) so rasch als möglich melden (Art. 24 nDSG). Eine ausgenutzte Schwachstelle im eigenen Webshop kann genau einen solchen Fall auslösen. Eine dokumentierte Prüfpraxis hilft dann, den Vorfall einzugrenzen und gegenüber Behörden und Kunden nachvollziehbar zu erklären, was unternommen wurde.

### Strafbestimmungen

Das nDSG sieht empfindliche Bussen vor, unter anderem für die vorsätzliche Missachtung der Mindestanforderungen an die Datensicherheit (Art. 61 nDSG). Die Strafbestimmungen richten sich grundsätzlich gegen die verantwortlichen natürlichen Personen und nicht gegen das Unternehmen als solches. Für die Geschäftsleitung ist Datensicherheit damit auch ein persönliches Thema.

### Auftragsbearbeitung und Auslandtransfer

Wer Quellcode an einen Cloud-Dienst übermittelt, gibt unter Umständen Personendaten weiter. Das ist häufiger der Fall, als man denkt: Testdaten mit echten Kundennamen, Protokolldateien im Repository, E-Mail-Adressen in Konfigurationsdateien. In diesem Fall gelten zwei Regeln:

- **Auftragsbearbeitung (Art. 9 nDSG).** Die Bearbeitung darf einem Dritten übertragen werden, wenn ein Vertrag oder das Gesetz dies vorsieht und der Dritte die Daten nur so bearbeitet, wie der Verantwortliche es selbst dürfte. Der Verantwortliche muss sich vergewissern, dass der Auftragsbearbeiter die Datensicherheit gewährleisten kann.

- **Bekanntgabe ins Ausland (Art. 16 nDSG).** Personendaten dürfen ins Ausland bekanntgegeben werden, wenn der Bundesrat dem Staat einen angemessenen Schutz attestiert oder wenn andere Garantien bestehen, typischerweise Standardvertragsklauseln. Für die USA gilt seit dem 15. September 2024 das Swiss-U.S. Data Privacy Framework für entsprechend zertifizierte Unternehmen. Ob ein Anbieter zertifiziert ist und welche Garantien er vertraglich bietet, muss im Einzelfall geprüft werden.

### Meldepflicht für kritische Infrastrukturen

Seit dem 1. April 2025 müssen Betreiberinnen kritischer Infrastrukturen Cyberangriffe innert 24 Stunden nach der Entdeckung dem BACS melden. Grundlage ist das Informationssicherheitsgesetz (ISG). Betroffen sind unter anderem Energie- und Trinkwasserversorger, Transportunternehmen sowie Kantons- und Gemeindeverwaltungen. Die meisten KMU fallen nicht direkt darunter. Als Lieferanten solcher Organisationen werden sie aber zunehmend vertraglich zu Sicherheitsnachweisen und schnellen Meldungen verpflichtet.

### IKT-Minimalstandard

Der Bund stellt mit dem IKT-Minimalstandard eine Empfehlung bereit, die sich an Betreiber kritischer Infrastrukturen richtet, aber ausdrücklich auch anderen Unternehmen als Orientierung dient. Er gliedert Sicherheit in die Funktionen Identifizieren, Schützen, Erkennen, Reagieren und Wiederherstellen. Codeprüfung gehört in die Funktionen Identifizieren und Schützen. Sie ist also ein Baustein unter vielen.

### Geschäftsgeheimnisse und Kundenverträge

Quellcode ist oft das wertvollste Geschäftsgeheimnis eines Softwareunternehmens. Hinzu kommen Verträge: Wer Code im Auftrag von Kunden entwickelt, hat häufig Geheimhaltungsklauseln unterschrieben. Diese können die Weitergabe an Dritte untersagen oder von einer Zustimmung abhängig machen. Prüfen Sie Ihre Kundenverträge, bevor Sie fremden Code in einen externen Dienst laden.

## Quellcode an einen KI-Dienst geben: die Prüfpunkte

Bevor ein Repository mit einem externen KI-Dienst verbunden wird, sollten die folgenden Punkte schriftlich geklärt sein. Die Antworten finden sich in den Vertrags- und Datenschutzunterlagen des Anbieters und müssen zum Zeitpunkt der Einführung aktuell geprüft werden.

- **Vertragspartner und Vertragstyp.** Schliessen Sie einen Unternehmensvertrag ab, nicht ein privates Konto. Gibt es eine Vereinbarung zur Auftragsbearbeitung?

- **Verwendung der Daten.** Werden übermittelte Inhalte zum Training von Modellen verwendet? Unter welchen Bedingungen ist das ausgeschlossen?

- **Speicherort und Aufbewahrung.** Wo werden die Daten verarbeitet, wie lange werden sie gespeichert, und wie werden sie gelöscht?

- **Zugriff.** Wer beim Anbieter kann auf Inhalte zugreifen, und zu welchem Zweck?

- **Umfang der Berechtigung.** Erhält der Dienst Lesezugriff auf ein einzelnes Repository oder auf die gesamte Organisation? Kann er Code verändern oder nur vorschlagen?

- **Geheimnisse im Code.** Liegen Passwörter, API-Schlüssel oder Zertifikate im Repository? Diese gehören vor jeder Prüfung entfernt und ersetzt, unabhängig vom Werkzeug.

- **Personendaten im Repository.** Enthalten Testdaten, Datenbankauszüge oder Protokolle echte Personendaten? Dann zuerst bereinigen.

- **Kundencode.** Erlauben die Verträge mit Ihren Kunden die Weitergabe?

- **Protokollierung.** Lässt sich nachvollziehen, wer wann welche Prüfung ausgelöst hat?

- **Ausstieg.** Wie werden Daten und Befunde exportiert und gelöscht, wenn Sie den Dienst nicht mehr nutzen?

Kann ein Punkt nicht beantwortet werden, ist das kein Grund für ein endgültiges Nein. Es ist aber ein Grund, den Test auf unkritischen Code zu beschränken, bis die Antwort vorliegt.

## Einführung in sechs Schritten

Ein KMU sollte KI-Codeprüfung als begrenzten, messbaren Versuch einführen und nicht als flächendeckende Umstellung.

### Schritt 1: Inventar erstellen

Listen Sie auf, welchen Code Ihr Unternehmen besitzt oder verantwortet: Anwendungen, Schnittstellen, Skripte, Konfigurationen. Notieren Sie zu jedem Eintrag, wer zuständig ist, ob Personendaten bearbeitet werden und ob die Anwendung aus dem Internet erreichbar ist. Dieses Inventar ist unabhängig von jedem Werkzeug nützlich.

### Schritt 2: Grundhygiene herstellen

Entfernen Sie Zugangsdaten aus dem Code und ersetzen Sie die betroffenen Schlüssel. Aktualisieren Sie veraltete Bibliotheken. Schalten Sie für die Code-Plattform die Mehr-Faktor-Authentifizierung ein. Diese Arbeiten beseitigen oft mehr Risiko als jede spätere Analyse.

### Schritt 3: Pilot auswählen

Wählen Sie ein einzelnes Repository mit überschaubarem Umfang, ohne Kundengeheimnisse und ohne echte Personendaten. Legen Sie vorab fest, was Sie wissen wollen: Wie viele Befunde sind echt? Wie viel Zeit kostet die Prüfung der Befunde? Sind die Korrekturvorschläge brauchbar?

### Schritt 4: Befunde bewerten

Jeder Befund wird von einer fachkundigen Person eingeordnet: bestätigt, unklar oder falsch. Führen Sie darüber eine einfache Liste. Erst diese Liste zeigt, ob das Werkzeug in Ihrem Umfeld mehr Nutzen als Aufwand bringt.

### Schritt 5: Korrekturen kontrolliert übernehmen

Ein Korrekturvorschlag ist ein Entwurf. Er durchläuft denselben Weg wie jede andere Codeänderung: Prüfung durch eine zweite Person, automatische Tests, Freigabe. Übernehmen Sie nie einen Vorschlag ungelesen in die produktive Umgebung.

### Schritt 6: Entscheiden und verankern

Nach einigen Wochen entscheiden Sie anhand der Liste aus Schritt 4. Fällt die Entscheidung positiv aus, legen Sie fest, wie oft geprüft wird, wer die Befunde bearbeitet und innert welcher Frist kritische Lücken behoben sein müssen. Ohne diese Regeln entsteht nur eine weitere Liste, die niemand abarbeitet.

## Rollen und Verantwortung im KMU

In kleinen Betrieben scheitert Sicherheit selten an der Technik und häufig an der fehlenden Zuständigkeit. Klären Sie mindestens drei Rollen:

- **Auftraggeberin oder Auftraggeber:** Ein Mitglied der Geschäftsleitung, das über Prioritäten und Mittel entscheidet und das verbleibende Risiko bewusst trägt.

- **Fachverantwortliche Person:** Sie bewertet die Befunde und sorgt dafür, dass Korrekturen umgesetzt werden. Das kann eine interne Entwicklerin oder der externe Dienstleister sein.

- **Datenschutzkontakt:** Die Person, die beurteilt, ob ein Vorfall dem EDÖB zu melden ist und ob eine Weitergabe von Daten an einen Dienst zulässig ist.

Arbeiten Sie mit einer Agentur, gehören diese Rollen in den Vertrag. Halten Sie darin fest, wie oft der Code geprüft wird, wie Befunde gemeldet werden und innert welcher Frist kritische Lücken geschlossen werden.

## Grundschutz zuerst: was das BACS empfiehlt

Ein Schwachstellenscanner für Code setzt voraus, dass die Grundlagen stimmen. Das Bundesamt für Cybersicherheit richtet sich mit seinen Empfehlungen ausdrücklich auch an KMU. Die wichtigsten Punkte sind seit Jahren dieselben:

- **Updates zeitnah einspielen,** für Betriebssysteme, Anwendungen, Webshops und Netzwerkgeräte.

- **Datensicherungen erstellen und getrennt aufbewahren.** Eine Sicherung, die ständig mit dem Netzwerk verbunden ist, wird bei einem Angriff mitverschlüsselt. Die Wiederherstellung muss geübt werden.

- **Mehr-Faktor-Authentifizierung einschalten,** zuerst für E-Mail, Fernzugänge, Administrationskonten und die Code-Plattform.

- **Berechtigungen begrenzen.** Niemand arbeitet im Alltag mit Administratorrechten.

- **Mitarbeitende sensibilisieren.** Viele Vorfälle beginnen mit einer betrügerischen E-Mail oder einem Anruf.

- **Vorfälle vorbereiten.** Wer wird informiert, wer entscheidet, wo liegen die Kontaktdaten des IT-Dienstleisters, auch wenn das Netzwerk ausfällt?

- **Vorfälle melden.** Das BACS nimmt Meldungen entgegen. Für Unternehmen ausserhalb der kritischen Infrastrukturen ist die Meldung freiwillig, sie hilft aber, andere zu warnen.

Erst wenn diese Punkte erfüllt sind, lohnt sich der nächste Schritt. Ein KMU, das keine geprüften Backups hat, sollte sein Budget nicht für Codeanalyse verwenden.

## Typische Fehler bei der Einführung

- **Das Werkzeug als Nachweis missverstehen.** Ein Durchlauf ohne Befund ist kein Sicherheitszertifikat.

- **Befunde sammeln, aber nicht bearbeiten.** Eine bekannte, dokumentierte und nicht behobene Lücke ist im Ernstfall schwerer zu rechtfertigen als eine unbekannte.

- **Korrekturen ungeprüft übernehmen.** Automatisch erzeugte Änderungen können Funktionen beschädigen oder neue Fehler einführen.

- **Zu breite Berechtigungen vergeben.** Der Dienst erhält Zugriff auf alle Repositories, obwohl nur eines geprüft werden soll.

- **Geheimnisse im Code belassen.** Die Analyse findet den API-Schlüssel, aber er wurde dabei auch an einen weiteren Dienst übermittelt.

- **Kundenverträge übersehen.** Fremder Code wird ohne Zustimmung des Kunden hochgeladen.

- **Private Konten verwenden.** Mitarbeitende laden Code in ein persönliches KI-Konto. Dafür gelten andere Bedingungen als für einen Unternehmensvertrag.

- **Den Menschen einsparen wollen.** KI-Codeprüfung erhöht den Bedarf an Urteilsvermögen, weil mehr Befunde zu bewerten sind.

## Was sich messen lässt

Verzichten Sie auf allgemeine Versprechen und messen Sie im eigenen Betrieb. Geeignete Kennzahlen für einen Pilotversuch:

| Kennzahl | Was sie zeigt |
| --- | --- |
| Anteil bestätigter Befunde | Wie zuverlässig das Werkzeug in Ihrem Code arbeitet |
| Zeit pro bewertetem Befund | Den tatsächlichen Aufwand für Ihr Team |
| Zeit von der Meldung bis zur Behebung | Ob Ihr Ablauf funktioniert |
| Anzahl offener kritischer Befunde | Das verbleibende Risiko |
| Anteil übernommener Korrekturvorschläge | Die Qualität der Vorschläge |
| Befunde, die nur ein Mensch gefunden hat | Die Grenzen des Werkzeugs |

Wichtig ist der Vergleich mit dem Zustand davor. Wenn bisher gar nicht geprüft wurde, ist bereits eine regelmässige Prüfung mit dokumentierter Bearbeitung ein Fortschritt, den Sie gegenüber Kunden und Versicherern belegen können.

## KI im Unternehmen: der grössere Rahmen

Claude Security ist ein Beispiel dafür, wie KI vom Textassistenten zum Werkzeug in fachlichen Abläufen wird. Dieselben Fragen stellen sich bei jedem KI-Dienst: Welche Daten gehen hinaus? Wer prüft das Ergebnis? Wer trägt die Verantwortung? Der EDÖB hat festgehalten, dass das Datenschutzgesetz auf KI-gestützte Datenbearbeitungen direkt anwendbar ist. Eine eigene KI-Regulierung nach dem Vorbild der EU gibt es in der Schweiz bisher nicht. Schweizer Unternehmen, die Produkte oder Dienste in der EU anbieten, können aber von der europäischen KI-Verordnung betroffen sein.

Eine kurze interne Richtlinie zur KI-Nutzung schafft Klarheit. Sie regelt, welche Dienste zugelassen sind, welche Daten nicht eingegeben werden dürfen und dass Ergebnisse von Menschen geprüft werden. Mehr dazu finden Sie im [Vergleich der AI Tools für KMU](https://iapmesuisse.ch/de/blog/ai-tools-fuer-kmu-schweiz-vergleich-2026) und in den [IT-Trends für Schweizer KMU](https://iapmesuisse.ch/de/blog/it-trends-kmu-schweiz-2026).

## Checkliste vor dem Start

- Ein Inventar des eigenen Codes liegt vor, mit zuständiger Person pro Eintrag.

- Zugangsdaten wurden aus dem Code entfernt und ersetzt.

- Veraltete Bibliotheken sind aktualisiert.

- Die Code-Plattform ist mit Mehr-Faktor-Authentifizierung geschützt.

- Es besteht ein Unternehmensvertrag mit dem Anbieter, einschliesslich Auftragsbearbeitung.

- Verwendung, Speicherort und Löschung der Daten sind schriftlich geklärt.

- Das Pilot-Repository enthält keine echten Personendaten und keinen Kundencode ohne Zustimmung.

- Der Dienst hat nur Zugriff auf das Pilot-Repository.

- Eine fachkundige Person bewertet jeden Befund.

- Korrekturen laufen durch Prüfung, Tests und Freigabe.

- Fristen für die Behebung kritischer Lücken sind festgelegt.

- Ein Datum für die Auswertung des Pilotversuchs steht fest.

## FAQ: Claude Security und KI-Codeprüfung für KMU

### Was ist Claude Security?

Claude Security ist ein Dienst von Anthropic, der Quellcode auf Sicherheitslücken untersucht und Korrekturvorschläge erzeugt. Er wurde am 30. April 2026 als öffentliche Beta angekündigt und war zuvor unter dem Namen Claude Code Security in einer eingeschränkten Vorschau verfügbar.

### Können KMU Claude Security nutzen?

Die öffentliche Beta richtet sich laut Ankündigung an Kundinnen und Kunden von Claude Enterprise. Für weitere Pläne wurde der Zugang zum Zeitpunkt der Ankündigung in Aussicht gestellt. Den aktuellen Stand finden Sie beim Hersteller.

### Ersetzt ein KI-Scanner einen Penetrationstest?

Nein. Ein Penetrationstest prüft die laufende Anwendung samt Konfiguration und Infrastruktur durch eine Fachperson. KI-Codeprüfung untersucht den Quellcode. Beide Methoden ergänzen sich.

### Übernimmt die KI die Korrekturen automatisch?

Laut Hersteller werden Korrekturen vorgeschlagen und einem Menschen zur Prüfung vorgelegt. Unabhängig vom Werkzeug gilt: Keine Änderung sollte ohne menschliche Prüfung und Tests in die produktive Umgebung gelangen.

### Darf ich Quellcode an einen KI-Dienst in den USA übermitteln?

Reiner Code ohne Personendaten ist datenschutzrechtlich unproblematisch, kann aber ein Geschäftsgeheimnis sein oder Geheimhaltungsklauseln unterliegen. Enthält der Code Personendaten, gelten die Regeln zur Auftragsbearbeitung und zur Bekanntgabe ins Ausland. Für die USA ist zu prüfen, ob der Anbieter unter dem Swiss-U.S. Data Privacy Framework zertifiziert ist oder andere Garantien bietet.

### Verlangt das nDSG einen Schwachstellenscanner?

Nein. Das Gesetz verlangt angemessene technische und organisatorische Massnahmen, schreibt aber kein Werkzeug vor. Welche Massnahmen angemessen sind, hängt vom Risiko ab.

### Wir haben keinen eigenen Code. Betrifft uns das Thema?

Kaum. Konzentrieren Sie sich auf Updates, Backups, Mehr-Faktor-Authentifizierung und die Schulung der Mitarbeitenden. Fragen Sie Ihre Softwarelieferanten, wie sie ihre Produkte prüfen.

### Was tun, wenn eine Lücke bereits ausgenutzt wurde?

Ziehen Sie Ihren IT-Dienstleister bei, sichern Sie Spuren und klären Sie, ob Personendaten betroffen sind. Besteht voraussichtlich ein hohes Risiko für die betroffenen Personen, ist der EDÖB so rasch als möglich zu informieren. Eine Meldung an das BACS ist für die meisten KMU freiwillig, aber sinnvoll.

### Wie finde ich heraus, ob sich KI-Codeprüfung für uns lohnt?

Durch einen begrenzten Pilotversuch an einem unkritischen Repository mit vorab definierten Kennzahlen. Entscheidend ist der Anteil bestätigter Befunde im Verhältnis zum Prüfaufwand.

## Quellen

- Anthropic: [Claude Security is now in public beta](https://claude.com/blog/claude-security-public-beta) (Ankündigung vom 30. April 2026)

- heise online: [Claude Security – Anthropic bringt KI-Schwachstellenscanner für Unternehmen](https://www.heise.de/news/Claude-Security-Anthropic-bringt-KI-Schwachstellenscanner-fuer-Unternehmen-11279018.html)

- Bundesgesetz über den Datenschutz (nDSG), [Fedlex](https://www.fedlex.admin.ch/eli/cc/2022/491/de)

- Bundesamt für Cybersicherheit (BACS): [Informationen für Unternehmen und Meldepflicht](https://www.ncsc.admin.ch/ncsc/de/home.html)

- KMU-Portal des Bundes: [Cyberangriffe gegen kritische Infrastrukturen müssen künftig gemeldet werden](https://www.kmu.admin.ch/de/cyberangriffe-gegen-kritische-infrastrukturen-muessen-kuenftig-gemeldet-werden)

- Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB): [edoeb.admin.ch](https://www.edoeb.admin.ch/)

- Bundesamt für wirtschaftliche Landesversorgung (BWL): IKT-Minimalstandard

- Vertrags- und Datenschutzunterlagen des jeweiligen Anbieters (vor dem Einsatz aktuell prüfen)

## Fazit

Claude Security zeigt, wohin sich die Softwaresicherheit bewegt: KI liest Code im Zusammenhang, erklärt Schwachstellen und schlägt Korrekturen vor. Für Schweizer KMU mit eigener Software ist das eine ernstzunehmende Ergänzung zu statischer Analyse, Abhängigkeitsprüfung und menschlicher Kontrolle. Der Nutzen entsteht aber nicht durch das Werkzeug allein. Er entsteht durch ein sauberes Inventar, geklärte Verträge, eine Person, die Befunde bewertet, und feste Fristen für die Behebung. Wer diese Grundlagen schafft, erfüllt zugleich einen wichtigen Teil dessen, was das nDSG unter angemessener Datensicherheit versteht.

Weiterlesen:

- [KI-Beratung für KMU Schweiz](https://iapmesuisse.ch/de/ki-beratung-kmu-schweiz)

- [Prozessautomatisierung für Schweizer KMU](https://iapmesuisse.ch/de/blog/prozessautomatisierung-kmu-schweiz-guide-2026)

- [IT-Trends für Schweizer KMU](https://iapmesuisse.ch/de/blog/it-trends-kmu-schweiz-2026)

- [Kostenloses Audit anfragen](https://iapmesuisse.ch/de/contact)

## Methode und Verlässlichkeit

Dieser Leitfaden ist mit den IAPME-Suisse-Pillar-Seiten und den wichtigsten Quellen für Schweizer KMU verbunden.

- Schweizer Bundesquellen für Regulierung, Daten, Innovation und Cybersicherheit.

- Anerkannte Beratungsunternehmen für KI-Adoption, Agenten und Governance.

- Interne Verlinkung zu Fachleitfäden, damit die Lektüre im KMU-Kontext bleibt.

## Referenzquellen

- [KMU-Portal des Bundes - künstliche Intelligenz](https://www.kmu.admin.ch/en/opportunities-of-artificial-intelligence)Schweizer Bundesquelle zu KI-Chancen für KMU.

Bundesquelle

- [EDÖB - Datenschutzrecht gilt für KI](https://www.edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai)Schweizer Bundesbehörde zur Anwendbarkeit des Datenschutzrechts auf KI.

Bundesquelle

- [Innosuisse - Schweizerische Agentur für Innovationsförderung](https://www.innosuisse.admin.ch/en)Bundesquelle zu Innovation, Forschung und Wissenstransfer in der Schweiz.

Bundesquelle

- [NCSC - Nationales Zentrum für Cybersicherheit](https://www.ncsc.admin.ch/ncsc/en/home.html)Schweizer Bundesreferenz für Cybersicherheit, Phishing, Betrug und digitale Resilienz.

Bundesquelle

- [Google Search Central - hilfreiche, verlässliche Inhalte](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)Offizielle Referenz für hilfreiche, belegte und nutzerorientierte Inhalte.

Offizielle Quelle

- [Google Search Central - generative Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)Offizieller Google-Leitfaden für Sichtbarkeit in Search und generativen Erlebnissen.

Offizielle Quelle

- [Google Search Central - strukturierte Daten für Artikel](https://developers.google.com/search/docs/appearance/structured-data/article)Offizielle Referenz, damit Google Artikel, Titel, Bilder und Daten besser versteht.

Offizielle Quelle

- [McKinsey - State of AI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)Beratungsperspektive auf KI-Adoption, Skalierung und Governance-Praktiken.

Beratung

## Unsere KI-Agentur in Ihrer Stadt

Zürich

Zürich

Leistungen ansehen →

[ZürichZürichLeistungen ansehen →](https://iapmesuisse.ch/de/villes/zurich)

Bern

Bern

Leistungen ansehen →

[BernBernLeistungen ansehen →](https://iapmesuisse.ch/de/villes/berne)

Wallis

Sitten

Leistungen ansehen →

[WallisSittenLeistungen ansehen →](https://iapmesuisse.ch/de/villes/sion)

Genf

Genf

Leistungen ansehen →

[GenfGenfLeistungen ansehen →](https://iapmesuisse.ch/de/villes/geneve)

Kontakt

## Erzahlen Sie uns von Ihrem KI-Projekt

Beschreiben Sie Ihr Ziel, Ihren KMU-Kontext und die Workflows, die automatisiert werden sollen.

- 1Votre contexte

- 2Le besoin à traiter

- 3Une prochaine étape claire

[Zurück zum Blog](https://iapmesuisse.ch/de/blog)

<!-- geo-md-snapshot -->
