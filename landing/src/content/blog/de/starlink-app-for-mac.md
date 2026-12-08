---
title: "Starlink-App für Mac: alle Möglichkeiten, Ihre Antenne unter macOS zu verwalten"
description: "Dishylink ist eine kostenlose, native Starlink-Desktop-App für den Mac, mit Ihren Live-Geschwindigkeiten in der Menüleiste. Hier erfahren Sie, was sie kann und wie sie im Vergleich zu allen anderen Optionen unter macOS abschneidet."
publishDate: 2026-11-10T07:00:00Z
cover: ../../../assets/blog/starlink-app-for-mac.jpg
coverAlt: "Dishylinks Live-Geschwindigkeiten in der macOS-Menüleiste und seine Warnungen in der Mitteilungszentrale, neben dem Schriftzug „Starlink desktop app for Mac“."
tags: [macOS]
sourceHash: "e15bf7c9b816"
---

Es gibt eine Starlink-Desktop-App für den Mac. Sie heißt Dishylink und ist kostenlos. Sie zeigt Ihre aktuellen Starlink-Geschwindigkeiten in der Menüleiste an, sendet Warnungen an die Mitteilungszentrale und zeichnet einen Verlauf Ihrer Verbindung auf.

SpaceX bietet keine native Mac-App an. Die offizielle Starlink-App ist für Smartphones und Tablets gemacht. Dieser Ratgeber erklärt, wie Sie Dishylink auf dem Mac nutzen, und stellt die anderen Möglichkeiten vor, Starlink unter macOS zu verwalten.

Dishylink ist unsere App. Die Angaben zu Starlinks eigenen Seiten und zum Eintrag im App Store wurden im November 2026 geprüft.

## Kurzüberblick

- Dishylink ist eine kostenlose Starlink-Desktop-App für macOS 12 und neuer. Sie läuft auf Macs mit Apple Silicon und mit Intel-Prozessor.
- Die offizielle Starlink-App für das iPad lässt sich auf Macs mit Apple Silicon ab macOS 26 installieren.
- Ihre Antenne hat unter `192.168.100.1` eine einfache Statusseite.
- Abrechnung, Tarifwechsel und Support laufen über starlink.com.

## 5 Wege, Starlink auf dem Mac zu verwalten

| Methode                        | Plattform                                    | Ideal für                                            |
| :----------------------------- | :------------------------------------------- | :--------------------------------------------------- |
| 1. Dishylink                   | macOS 12 oder neuer, Apple Silicon und Intel | Überwachung, Verlauf und Steuerung                   |
| 2. Die offizielle iPad-App     | Macs mit Apple Silicon ab macOS 26           | Einrichtung und Einstellungen in der offiziellen App |
| 3. Die Statusseite der Antenne | Jeder Browser                                | Prüfen, ob die Antenne online ist                    |
| 4. Ihr Starlink-Konto          | Jeder Browser                                | Abrechnung, Tarif und Support                        |
| 5. Kommandozeilen-Tools        | Terminal                                     | Eigene Dashboards bauen                              |

## 1. Dishylink (empfohlen)

[Dishylink](/de/) ist eine kostenlose Open-Source-App für macOS. Sie verbindet sich über Ihr Heimnetzwerk direkt mit Antenne und Router. Sie braucht kein Konto, und die aufgezeichneten Daten bleiben auf Ihrem Mac.

### Live-Durchsatz in der Menüleiste

Dishylink kann Ihre aktuelle Download- und Upload-Geschwindigkeit in der macOS-Menüleiste neben der Uhr anzeigen. Klicken Sie in der Menüleiste auf das Dishylink-Symbol und wählen Sie „Durchsatz in der Menüleiste anzeigen“. Die Anzeige wird weiter aktualisiert, auch wenn das App-Fenster geschlossen ist.

![Dishylinks aktuelle Download- und Upload-Geschwindigkeit in der macOS-Menüleiste, darunter seine Warnungen in der Mitteilungszentrale.](../../../assets/shots/os-notifications-dark.png)

### Mac-Funktionen

- Warnungen in der Mitteilungszentrale, wenn Antenne oder Router nicht mehr reagieren, überhitzen oder vom Wetter beeinträchtigt werden
- Zeichnet im Hintergrund weiter auf, nachdem Sie das Fenster geschlossen haben
- Kann bei der Anmeldung starten
- Eigene Builds für Apple Silicon und Intel

### Was Dishylink anzeigt

- Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg und verdeckter Himmel, live und nach Tag, Woche oder Monat
- Starlink-Latenz und Router-Latenz im selben Diagramm
- Jedes Gerät in Ihrem Netzwerk, mit WLAN-Band, Signalstärke und Datennutzung
- Ihre Hinderniskarte und eine Live-3D-Ansicht der Satelliten über Ihnen

![Dishylinks Bereich „Datennutzung“ mit den Summen für Download und Upload und der Nutzung pro Gerät.](../../../assets/shots/data-usage-dark.png)

### Was Sie steuern können

- Schneeschmelze: automatisch, immer an oder aus
- Ruhezeitplan: die Antenne für einen Teil jedes Tages ausschalten
- Softwareupdates: das Zeitfenster für Update-Neustarts wählen oder Updates bis zu 3 Tage aufschieben
- Wartung: die Antenne neu starten, die Hinderniskarte zurücksetzen, motorisierte Kits ein- oder ausklappen und auf Werkseinstellungen zurücksetzen
- Router: WLAN-Namen und -Bänder, eigenes DNS, Bypass-Modus, Router-Neustart und Werksreset
- Geräte: jedes Gerät in Ihrem Netzwerk pausieren und fortsetzen

![Dishylinks Starlink-Einstellungen: Schneeschmelze, Ruhezeitplan, Softwareupdates und Wartungsaktionen.](../../../assets/shots/settings-starlink-dark.png)

### Netzwerkregeln

- Datenlimits für ein Gerät oder eine Gruppe von Geräten
- Zeitpläne, die ein Gerät nur zu festgelegten Zeiten online lassen
- Timer, die einem Gerät für eine bestimmte Dauer Zugang geben

![Dishylinks Tab „Regeln“ im Bereich „Netzwerk“, mit einem Datenlimit, einem Zeitplan und einem Timer.](../../../assets/shots/network-rules-dark.png)

### So installieren Sie Dishylink auf dem Mac

1. [Laden Sie Dishylink für Mac herunter](/de/#get). Wählen Sie `arm64` für Apple Silicon (M1 und neuer) oder `x64` für Intel.
2. Öffnen Sie die heruntergeladene Datei und ziehen Sie Dishylink in Ihren Programme-Ordner.
3. Öffnen Sie Dishylink. macOS blockiert die App beim ersten Mal, weil der Mac-Build noch nicht mit einer Apple Developer ID signiert ist.
4. Schließen Sie die Warnung und öffnen Sie dann Systemeinstellungen › Datenschutz & Sicherheit.
5. Scrollen Sie zum Abschnitt „Sicherheit“ und klicken Sie neben der Meldung zu Dishylink auf „Dennoch öffnen“.

Sie müssen die App nur einmal erlauben.

### Einschränkungen

- Für die Ersteinrichtung eines neuen Starlink-Kits brauchen Sie weiterhin die offizielle Starlink-App.
- Einige Funktionen, darunter das Pausieren von Geräten und die Netzwerkregeln, erfordern eine Anmeldung bei Ihrem Starlink-Konto. Die Überwachung funktioniert ohne Konto.

## 2. Die offizielle Starlink-App für das iPad

Im App Store ist die offizielle Starlink-App nicht nur für iPhone und iPad, sondern auch für den Mac gelistet. Es handelt sich um die iPad-Version der App. Apple kennzeichnet sie mit „Für iPad entwickelt. Nicht für macOS verifiziert.“

### Voraussetzungen

- Ein Mac mit M1-Chip oder neuer
- macOS 26 oder neuer

Auf Intel-Macs läuft sie nicht.

### Was Sie erwartet

- Sie melden sich mit Ihrem Starlink-Konto an und erhalten dieselbe App wie auf dem iPad, einschließlich der Einrichtung.
- Die App ist für die Bedienung per Touch ausgelegt und öffnet sich in einem Fenster in iPad-Größe.
- Sie fügt der Menüleiste nichts hinzu.

## 3. Die Statusseite der Antenne (192.168.100.1)

Starlink-Antennen boten unter dieser Adresse früher ein vollständiges Webportal. Starlink hat es 2024 eingestellt. Übrig ist nur eine kleine Diagnoseseite.

### So öffnen Sie sie

1. Verbinden Sie Ihren Mac mit Ihrem Starlink-Netzwerk.
2. Öffnen Sie Safari oder einen anderen Browser.
3. Rufen Sie `http://192.168.100.1` auf.

### Was die Seite zeigt

Auf einer Antenne mit der Software vom Oktober 2026 zeigt die Seite, ob die Antenne online ist, sowie ihre Betriebszeit, Ausrichtung, Hinderniskarte und Softwareversion. Außerdem gibt es eine Schaltfläche zum Neustarten und einen Hinweis, der die Starlink-App empfiehlt.

Geschwindigkeit, Latenz, Datennutzung und Verlauf zeigt die Seite nicht.

## 4. Ihr Starlink-Konto (starlink.com)

Melden Sie sich auf starlink.com an, um Ihren Tarif, Abrechnung und Zahlungsdaten, Bestellungen und Support zu verwalten. Die Kontoseiten zeigen keine Live-Informationen zu Ihrer Antenne oder Ihrem Netzwerk.

## 5. Kommandozeilen-Tools

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) ist eine Sammlung von Open-Source-Python-Skripten, die die lokalen Daten der Antenne im Terminal auslesen. Die Skripte können Text oder CSV ausgeben oder die Daten an InfluxDB, SQLite, MQTT oder Prometheus senden.

Die Tools haben keine grafische Oberfläche. Die Diagramme bauen Sie selbst, meist mit Grafana.

## Welche Option ist die beste?

- Für die tägliche Überwachung und Steuerung auf dem Mac nutzen Sie Dishylink.
- Für die Einrichtung oder eine Einstellung, die es nur in der offiziellen App gibt, nutzen Sie die offizielle iPad-App, sofern Ihr Mac sie unterstützt. Andernfalls nutzen Sie die App auf Ihrem Smartphone.
- Um zu prüfen, ob die Antenne online ist, öffnen Sie `192.168.100.1`.
- Für Abrechnung, Tarifwechsel und Support nutzen Sie starlink.com.

## Häufige Fragen

### Gibt es eine Starlink-Desktop-App für den Mac?

Ja. Dishylink ist eine kostenlose Desktop-App für macOS 12 und neuer, auf Macs mit Apple Silicon und mit Intel. Die offizielle App von SpaceX ist eine iPad-App, die sich auch auf Macs mit Apple Silicon ab macOS 26 installieren lässt.

### Funktioniert Starlink auf dem Mac auch ohne App?

Ja. Ein Mac verbindet sich per WLAN oder Ethernet mit Starlink wie mit jedem anderen Netzwerk. Eine App brauchen Sie nur, um die Verbindung zu überwachen oder Einstellungen zu ändern.

### Warum meldet macOS, dass Dishylink nicht geöffnet werden kann?

Der Mac-Build ist noch nicht mit einer Apple Developer ID signiert. Öffnen Sie die App einmal und erlauben Sie sie dann unter Systemeinstellungen › Datenschutz & Sicherheit. Die genauen Schritte finden Sie oben im Abschnitt zur Installation.

### Verfolgt mich Dishylink?

Nein. Dishylink hat keine Telemetrie, keine Analysen und kein Tracking. Die App liest Ihre Antenne und Ihren Router in Ihrem eigenen Netzwerk aus, und die aufgezeichneten Daten bleiben auf Ihrem Mac. Der Code ist auf [GitHub](https://github.com/DaveyHert/dishylink) verfügbar.
