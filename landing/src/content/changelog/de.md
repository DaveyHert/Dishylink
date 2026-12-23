# Änderungsprotokoll

Alle wichtigen Änderungen an Dishylink sind hier dokumentiert.

## [1.4.0] - 2026-12-23

### WLAN-Netzwerke

- Die Router-Einstellungen verwalten jetzt Ihre WLAN-Netzwerke, mit denselben
  Optionen wie die offizielle Starlink-App: Name, Passwort,
  „2,4- / 5-GHz-Netzwerke trennen“, „Verborgenes Netzwerk“, Netzwerkmodus
  (Standard, Gäste oder Auto) und Subnetz. Sie können Netzwerke hinzufügen
  und jedes Netzwerk außer dem Hauptnetzwerk löschen. Nach dem Speichern zählt
  Dishylink das Neuladen des WLAN herunter und bestätigt, ob der Router die
  Änderung übernommen hat. (#110)

### Verfügbarkeit

- Ein neuer Bereich „Verfügbarkeit & SLA“ zeigt Ihre Verfügbarkeit, die Zahl
  der Ausfälle, die mittlere Zeit zwischen Ausfällen und die mittlere
  Wiederherstellungszeit, mit einem 12-Monats-Kalender der täglichen
  Verbindungsqualität. Die Verfügbarkeit wird aus den Starlink-Ausfällen
  gemessen, bezogen auf die Zeit, in der der Verlaufsrekorder lief. (#94)
- Der Verlaufsrekorder bewahrt jetzt fortlaufend 12 Monate minütlicher
  Aufzeichnung auf.

### Geräte pausieren

- „Alle pausieren“ pausiert alle Geräte im Netzwerk auf einmal, und Sie
  wählen selbst, welche Geräte dazugehören. (#106)
- Eine geplante Pause sperrt ausgewählte Geräte über Nacht oder an den Tagen,
  die Sie festlegen, und erscheint als Regel, die Sie unter „Regeln“ bearbeiten
  oder löschen können. (#106)
- Keine der beiden pausiert jemals den Computer, auf dem Dishylink läuft.
- Vor dem Löschen einer Regel wird immer nachgefragt.

### Antenne und Router finden

- Die Adresse der Antenne lässt sich unter „Einstellungen“ ändern, etwa für
  ein Starlink Mini, das per Kabel hinter einem anderen Router hängt. Beide
  Adresseinstellungen haben eine Schaltfläche „Zurücksetzen“.
- Verlegt die Starlink-App den Router weg von 192.168.1.1, findet Dishylink
  ihn in den anderen Subnetzen von Starlink, ohne dass Sie die neue Adresse
  angeben müssen. (#120)
- In Docker kann `HOST_LAN_IP` eine Präfixlänge enthalten, damit auch ein
  verlegter Router gefunden wird. (#120)

### Schneller und schlanker

- Die Desktop-App braucht im Leerlauf deutlich weniger CPU und Arbeitsspeicher.
  (#114)
- Antwortet der Router nicht mehr, fragt Dishylink ihn seltener ab, statt
  Anfragen aufzustauen, und kehrt zum normalen Takt zurück, sobald er wieder
  antwortet. Anfragen an Antenne und Router geben nach 10 Sekunden auf.
  (#114, #116, #125)
- Das Fenster belegt nicht mehr immer mehr Speicher, solange es ausgeblendet
  ist. (#118)
- Das Schließen des Bereichs „Netzwerk“ oder „Einstellungen“ gibt dessen
  Geräteverlauf frei und beendet seine Router-Anfragen, auch wenn er
  geschlossen wird, bevor sie fertig sind. (#119, #121)
- Der Verlaufsrekorder schreibt nur noch etwa ein Zehntel so viel auf die
  Festplatte. (#115)

### Behoben

- Das Installationsprogramm für Windows ARM64 lässt Dishylink.exe und die
  zugehörigen Dateien nicht mehr weg. (#87)
- Ein Abrechnungszeitraum ohne Datenverbrauch zeigt „In diesem
  Abrechnungszeitraum wurden keine Daten verbraucht.“ statt eines leeren
  Diagramms.
- Ruht der Mauszeiger auf einem Diagramm, während sich dessen Messwerte
  ändern, stürzt das Dashboard nicht mehr ab. (#117)

## [1.3.1] - 2026-11-02

### Behoben

- Dishylink wird in stark genutzten Netzwerken nicht mehr langsam. Die
  Ereignisliste zeichnet nur noch, was auf dem Bildschirm sichtbar ist, und
  nicht mehr jede Sekunde neu. Ein Protokoll mit Hunderten von
  WLAN-Bandwechseln kostet so nichts, solange es nur angezeigt wird.
- Angemeldet bleiben bei Starlink funktioniert wieder. Starlink sendet sein
  Anmeldetoken jetzt in mehreren Teilen; Dishylink behielt nur einen davon und
  war beim nächsten Start abgemeldet. Jetzt behält es alle Teile und speichert
  jede Erneuerung.

### Ausrichtung

- Die Anzeige „Neigung“ markiert die ideale Neigung der Antenne mit einer
  gestrichelten Linie, auf die die Neigungsempfehlung hinarbeitet. (#86)

### Weitere Änderungen

- Die Browsererweiterung heißt jetzt „Dishylink: Starlink Desktop App
  (Unofficial)“.
- Der Update-Hinweis im Menü „Support & mehr“ öffnet dishylink.com, wo Sie den
  passenden Download für Ihren Computer auswählen.
- Die README erklärt, wie Sie die Mac-App beim ersten Mal öffnen, da sie noch
  nicht mit einer Apple Developer ID signiert ist.

## [1.3.0] - 2026-10-23

### Sprachen

- Dishylink gibt es jetzt auf Englisch, Spanisch, Französisch, Deutsch und
  Portugiesisch. Wählen Sie die Sprache unter Einstellungen › App; sie gilt
  auch für Benachrichtigungen und die Menüleiste. (#72)

### Post-Mortem-Berichte zu Ausfällen

- Wenn ein Ausfall endet, fasst der Verlaufsrekorder die fünf Minuten davor
  zusammen: Latenz, Durchsatz, Schneeschmelze, die von der Antenne selbst
  gemeldete Ursache und jede Überhitzung, die den Ausfall berührt. Öffnen Sie
  den Bericht per Klick auf den Ausfall im Ereignisprotokoll, und kopieren Sie
  ihn als Text oder JSON zum Teilen. Berichte werden 30 Tage aufbewahrt. (#28)

### Zeitformat

- Unter Einstellungen › App lässt sich das Zeitformat wählen: Automatisch,
  12 Stunden oder 24 Stunden. Automatisch folgt Ihrer Sprache. Die Wahl gilt
  für jede Uhrzeit in der App. (#84)

### Ereignisprotokoll

- Fahren Sie mit der Maus über die Uhrzeit eines Ereignisses, sehen Sie dessen
  Datum. (#36)
- Ein Bandwechsel zeigt das Gerät sowie die Bänder, die es verlassen und
  betreten hat. Ein Klick auf das Gerät öffnet es im Bereich „Netzwerk“. (#80)
- Der Punkt jedes Ereignisses trägt dieselbe Einstufung (Ausfall,
  Beeinträchtigt oder Info) wie seine Details, und die Zeilen stehen bündig,
  egal wie breit die jeweilige Uhrzeit ist. Eine Ping-, Downlink- oder
  unbekannte Unterbrechung unter acht Sekunden gilt als Beeinträchtigt. (#82)

### Weitere Neuerungen

- Nach einem Update zeigt Dishylink einmalig in einem Hinweis, was neu ist.

### Behoben

- Der Werksreset der Antenne unter Einstellungen › Starlink funktioniert
  wieder. Die Antenne hatte ihn mit „Unimplemented“ beantwortet. (#83)
- Unruhige Diagramme sind jetzt stabil: Diagramme zeichnen ihre älteren Punkte
  nicht mehr jede Sekunde neu. (#69)
- Eine unter „Einstellungen“ gespeicherte Router-Adresse erreicht die
  Router-Diagnose ohne Neuladen. (#79)
- Die Latenz-Beschriftung bleibt auch bei geringerer Breite einzeilig. (#53)

## [1.2.0] - 2026-09-18

### Gerätenutzung

- Dishylink rechnet seine eigenen Abfragen nicht mehr dem Gerät an, auf dem es
  läuft. Es misst, was seine Abfragen kosten, und zieht das ab, bevor ein Wert
  gespeichert wird. So zeigt der Rechner, auf dem es läuft, Ihre eigene
  Nutzung und nicht die des Beobachtens. Satellitenabfragen werden ihm
  ebenfalls nicht mehr angerechnet, und gespeicherte Zeilen behalten ihre
  Rohwerte.
- Der Hinweis, dass der Wert eines Geräts noch Dishylinks eigene Abfragen
  enthält, erscheint jetzt nur dort, wo Sie etwas dagegen tun können.

### Netzwerkregeln

- Ein kabelgebundenes Gerät wird in der Regelauswahl jetzt als solches
  angezeigt. Der Router führt für kabelgebundene Clients keine Bytezähler, ein
  Datenkontingent hätte dort also nichts zu messen. Die Nutzungszeit lässt
  sich weiterhin mit einem Zeitplan oder Timer regeln.
- Die Auswahl listet alle Geräte im Netzwerk auf, nicht nur die, für die ein
  Nutzungsdatensatz existiert.
- Eine Regel oder die Zugehörigkeit eines Geräts zu einer Gruppe geht nicht
  mehr verloren, während das Gerät abwesend ist. Abwesenheit wurde als
  Löschung gewertet. Eine Regel endet, wenn Sie die Regel oder den Datensatz
  des Geräts löschen.
- Ein Gerät, dessen Datensätze zusammengeführt wurden, öffnet wieder sein
  eigenes Limit statt eines leeren.

### Latenz

- Verlauf der Latenzqualität, mit minütlichen Histogrammen und einem eigenen
  Dashboard. (#34)

### Desktop, Browser und Hosting

- Das Menüleistensymbol unter macOS kann sich dem Rest der Menüleiste
  anpassen oder ausgeblendet werden, sodass nur die Durchsatzanzeige bleibt.
  (#38)
- Wird Dishylink geöffnet, während es bereits läuft, holt es das offene
  Fenster nach vorn, statt fehlzuschlagen. (#43)
- Mesh-Knoten lassen sich im Tab „Knoten“ umbenennen.
- Das Web-Dashboard und den Verlaufsrekorder gibt es als Docker-Images. (#16)
- Dishylink ist jetzt im Edge-Add-ons-Store erhältlich.

### Weitere Neuerungen

- Dishylink fragt einmal, ob Sie es bewerten möchten, und separat, ob Sie
  seine Finanzierung unterstützen möchten. „Vielleicht später“ fragt in zwei
  Tagen erneut, „Nicht mehr fragen“ beendet es, und wer einer der beiden
  Bitten nachkommt, wird nie wieder gefragt.

### Behoben

- Der Verlaufsrekorder stolpert nicht mehr über sein eigenes Datenverzeichnis,
  wenn eine zweite Instanz im selben Prozess startet.

## [1.1.0] - 2026-08-22

### Netzwerkregeln

- Legen Sie eine Regel für ein einzelnes Gerät oder eine Gerätegruppe fest, in
  einer von drei Formen: ein **Limit**, das pausiert, sobald eine bestimmte
  Datenmenge verbraucht ist, ein **Zeitplan**, der außerhalb der festgelegten
  Zeiten pausiert, oder ein **Timer**, der pausiert, sobald ein Countdown
  abgelaufen ist.
- Ein Limit gilt täglich, wöchentlich, monatlich, benutzerdefiniert, pro
  Starlink-Abrechnungszeitraum oder einmalig. Für eine Gruppe wird das
  Kontingent entweder zwischen den Geräten geteilt oder jedem einzeln
  zugewiesen.
- Ein Zeitplan umfasst mehrere Zeitfenster, sodass „werktags 16 bis 20 Uhr, am
  Wochenende 9 bis 21 Uhr“ eine Regel ist statt zwei. Zeitfenster gelten an
  gewählten Wochentagen oder zwischen gewählten Daten, dürfen über Mitternacht
  gehen und behalten die eingestellten Uhrzeiten über eine Zeitumstellung
  hinweg bei.
- Ein Timer zählt ab dem Speichern herunter und läuft höchstens 24 Stunden.
- Geräte werden automatisch pausiert, sobald eine Regel ausgeschöpft ist, und
  wieder freigegeben, wenn der nächste Zeitraum beginnt.
- Der Verbrauch eines Geräts wird korrekt übernommen, wenn sein Limit mitten im
  Zeitraum geändert wird, und übersteht einen Neustart von App oder Antenne
  ohne Doppelzählung.
- Der Nutzungsverlauf pro Gerät wird jetzt sechs Monate aufbewahrt.
- Ein Gerät mit Regel ist in der Netzwerkliste markiert; Regel und Status
  sind über die Detailansicht des Geräts erreichbar.
- Bytewerte ab einem Terabyte werden jetzt in TB angezeigt.

### Starlink-Konto und Cloud-Steuerung

- Verknüpfen Sie ein Starlink-Konto, um Client-Liste, Antennenkonfiguration und
  Gerätenamen über die Cloud zu lesen, wenn das LAN sie nicht liefern kann,
  mit automatischer Wiederholung und Umschaltung zwischen Edges, falls einer
  nicht mehr antwortet.
- Benennen und pausieren Sie Geräte über das verknüpfte Konto, auch aus der
  Browsererweiterung heraus.
- Dishylink weigert sich, das Gerät, auf dem es läuft, jemals zu pausieren,
  aus welchem Netzwerk auch immer.

### Bypass-Modus

- Schalten Sie den Router direkt in der App in den Bypass-Modus und wieder
  heraus.
- Ein Router im Bypass wird als im Bypass erkannt statt als fehlend. Die
  Bereiche sagen das klar, und seine Stille im Netzwerk löst keine Warnung aus.

### Router-Konfiguration

- Ändern Sie Subnetz und DNS-Server des Routers.
- Erreichen und verwalten Sie einen Router, der nicht unter der Standardadresse
  192.168.1.1 liegt.
- Setzen Sie den Router auf Werkseinstellungen zurück. Ein Router im Bypass
  antwortet im lokalen Netzwerk auf nichts, daher läuft sein Werksreset
  stattdessen über das verknüpfte Konto.

### Weitere Neuerungen

- Werksreset der Antenne, hinter derselben scharfgeschalteten Bestätigung wie
  beim Router.
- Der Status ausstehender Softwareupdates von Antenne und Router erscheint
  jetzt im Dashboard.
- Eine Zeitauswahl für den Ruhezeitplan.
- Live-Durchsatzanzeige in der Menüleiste von macOS, standardmäßig
  eingeblendet.
- Schweregrad-Symbole (Info/Warnung/Fehler) nutzen jetzt in der ganzen App
  eine gemeinsame Komponente und Farbskala.
- Wählen Sie, was das Symbolleisten-Badge der Browsererweiterung zählt: alle
  Warnungen, nur Fehler, die ein Gerät über sich selbst gemeldet hat, oder gar
  nichts. Wenn Sie nicht bei Ihrem Starlink sind, lässt sich das nicht von
  einem ausgefallenen Gerät unterscheiden, daher lässt die mittlere Option
  beides weg.

### Behoben

- Die Desktop-App zeigt nicht mehr „A JavaScript error occurred in the main
  process“, wenn ihr das Netzwerk wegbricht: beim Aufwachen aus dem
  Ruhezustand, beim Verbinden eines VPN oder wenn der Router in den Bypass
  geschaltet wird. Fehler, die kein Verbindungsverlust sind, erscheinen
  weiterhin genau wie zuvor.
- Eine Router-Änderung mit Zeitüberschreitung behauptet nicht mehr, Starlink
  habe sie abgelehnt. Es hat nichts geantwortet, und das ist keine Ablehnung.
- Ein Kit ohne Starlink-Router meldet nicht mehr „Router antwortet nicht“. Es
  gibt nichts zu erreichen, also wird die Stille weder gemeldet noch an der
  Glocke gezählt noch als Ausfall aufgezeichnet. Die Prüfung erscheint
  weiterhin in der Liste „Status“, da sie nicht ausgeführt wurde.
- Cross-Origin-Anfragen an die Cloud-Routen werden abgelehnt.
- Der Verlaufsrekorder wird nur für den Rechner bereitgestellt, auf dem er
  läuft.
- Dashboard-Layout: mehr Abstand unter der letzten Zeile, ein breiteres
  Standardfenster, ein gleichmäßigerer Kontrast der sekundären Schaltflächen
  in beiden Designs und eine Umbenennen-Schaltfläche, die ihre Breite behält,
  während gespeichert wird.
