---
title: "Starlink-App für Windows: die besten Wege, Ihre Antenne vom PC aus zu verwalten"
description: "Dishylink ist eine kostenlose Starlink-Desktop-App für Windows 10 und 11. Hier erfahren Sie, was sie kann und wie sie im Vergleich zu allen anderen Möglichkeiten abschneidet, Starlink vom PC aus zu verwalten."
publishDate: 2026-11-10T08:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "Dishylinks Latenzbereich neben dem Schriftzug „Starlink desktop app for Windows“."
tags: [Windows]
sourceHash: "2bffb213397b"
---

Es gibt eine Starlink-Desktop-App für Windows. Sie heißt Dishylink und ist kostenlos. Sie läuft unter Windows 10 und Windows 11 und zeigt Ihnen auf dem PC die Geschwindigkeit, Latenz, Ausfälle, Datennutzung und verbundenen Geräte Ihres Starlink-Anschlusses.

SpaceX bietet keine Windows-App an. Die offizielle Starlink-App gibt es nur für iPhone, iPad und Android. Dieser Ratgeber erklärt, wie Sie Dishylink unter Windows nutzen, und stellt die anderen Möglichkeiten vor, Starlink vom Computer aus zu verwalten.

Dishylink ist unsere App. Die Angaben zu Starlinks eigenen Seiten wurden im November 2026 an einer Starlink-Antenne geprüft.

## Kurzüberblick

- Die offizielle Starlink-App ist für Windows nicht verfügbar.
- Dishylink ist eine kostenlose Starlink-Desktop-App für Windows 10 und 11. Sie arbeitet über Ihr lokales Netzwerk und braucht kein Starlink-Konto.
- Ihre Antenne hat unter `192.168.100.1` eine einfache Statusseite.
- Abrechnung, Tarifwechsel und Support laufen über starlink.com.

## 5 Wege, Starlink unter Windows zu verwalten

| Methode                              | Was es ist                                                      | Ideal für                                           |
| :----------------------------------- | :-------------------------------------------------------------- | :-------------------------------------------------- |
| 1. Dishylink                         | Eine kostenlose Desktop-App für Windows 10 und 11               | Überwachung, Verlauf und Steuerung                  |
| 2. Die Statusseite der Antenne       | Eine Seite, die Ihre Antenne unter `192.168.100.1` bereitstellt | Prüfen, ob die Antenne online ist                   |
| 3. Ihr Starlink-Konto                | starlink.com in einem beliebigen Browser                        | Abrechnung, Tarif und Support                       |
| 4. Die Android-App in einem Emulator | Die Smartphone-App in einem Fenster                             | Eine Einstellung, die nur die offizielle App bietet |
| 5. Kommandozeilen-Tools              | Open-Source-Skripte                                             | Eigene Dashboards bauen                             |

## 1. Dishylink (empfohlen)

[Dishylink](/de/) ist eine kostenlose Open-Source-Desktop-App für Windows. Sie verbindet sich über Ihr Heimnetzwerk direkt mit Antenne und Router. Sie braucht kein Konto, und die aufgezeichneten Daten bleiben auf Ihrem PC.

Eine Starlink-Antenne speichert nur die letzten paar Minuten ihres eigenen Verlaufs. Dishylink zeichnet durchgehend auf, sodass Sie Ihre Verbindung nach Tag, Woche oder Monat auswerten können.

### Was Dishylink anzeigt

- Download- und Upload-Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg und verdeckter Himmel, live aktualisiert
- Aufgezeichneter Verlauf für jeden dieser Werte, nach Tag, Woche und Monat
- Starlink-Latenz und Router-Latenz im selben Diagramm, damit Sie sehen, woher eine Verzögerung kommt
- Jedes Gerät in Ihrem Netzwerk, mit WLAN-Band, Signalstärke und Datennutzung im Abrechnungsmonat
- Warnungen, wenn Antenne oder Router nicht mehr reagieren, überhitzen oder vom Wetter beeinträchtigt werden
- Ihre Hinderniskarte und eine Live-Ansicht der Satelliten über Ihnen

![Dishylinks Latenzbereich, der die Latenz von Starlink und Router über fünfzehn Minuten vergleicht.](../../../assets/shots/latency-dark.png)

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

### Windows-Funktionen

- Windows-Benachrichtigungen für Warnungen, auch wenn das App-Fenster geschlossen ist
- Aktuelle Download- und Upload-Geschwindigkeit in einer kleinen Anzeige, die über anderen Fenstern bleibt. Sie schalten sie im Menü des Infobereich-Symbols mit „Durchsatz in der Taskleiste anzeigen“ ein.
- Läuft im Infobereich der Taskleiste und zeichnet weiter auf, nachdem Sie das Fenster geschlossen haben
- Kann mit Windows starten
- Aktualisiert sich selbst

### So installieren Sie Dishylink unter Windows

1. [Laden Sie Dishylink für Windows herunter](/de/#get). Wählen Sie den Universal-Installer, sofern Sie nicht den x64- oder ARM64-Build brauchen.
2. Führen Sie den Installer aus.
3. Verbinden Sie Ihren PC mit Ihrem Starlink-Netzwerk.
4. Öffnen Sie Dishylink.

### Einschränkungen

- Für die Ersteinrichtung eines neuen Starlink-Kits brauchen Sie weiterhin die offizielle Starlink-App.
- Einige Funktionen, darunter das Pausieren von Geräten und die Netzwerkregeln, erfordern eine Anmeldung bei Ihrem Starlink-Konto. Die Überwachung funktioniert ohne Konto.

## 2. Die Statusseite der Antenne (192.168.100.1)

Starlink-Antennen boten unter dieser Adresse früher ein vollständiges Webportal. Starlink hat es 2024 eingestellt. Übrig ist nur eine kleine Diagnoseseite.

### So öffnen Sie sie

1. Verbinden Sie Ihren PC mit Ihrem Starlink-Netzwerk.
2. Öffnen Sie einen Browser.
3. Rufen Sie `http://192.168.100.1` auf.

### Was die Seite zeigt

Auf einer Antenne mit der Software vom Oktober 2026 zeigt die Seite:

- Ob die Antenne online ist
- Die Betriebszeit
- Die Ausrichtung (Drehung und Neigung)
- Die Hinderniskarte
- Die Softwareversion
- Eine Schaltfläche zum Neustarten

Außerdem zeigt die Seite einen Hinweis, der für weitere Funktionen die Starlink-App empfiehlt.

### Was die Seite nicht zeigt

- Geschwindigkeit oder Latenz
- Datennutzung
- Verlauf
- WLAN-Einstellungen

Wenn Sie Starlink im Bypass-Modus mit Ihrem eigenen Router nutzen, müssen Sie auf diesem Router eventuell eine Route zu `192.168.100.1` anlegen, bevor sich die Seite öffnet.

## 3. Ihr Starlink-Konto (starlink.com)

Sie können sich unter Windows in jedem Browser auf starlink.com bei Ihrem Starlink-Konto anmelden. Die Kontoseiten umfassen Ihren Tarif, Abrechnung und Zahlungsdaten, Bestellungen und Support.

Live-Informationen zu Ihrer Antenne oder Ihrem Heimnetzwerk zeigen die Kontoseiten nicht.

## 4. Die Android-App in einem Emulator

Android-Emulatoren wie BlueStacks führen Android-Apps unter Windows aus. Manche nutzen einen Emulator, um die offizielle Starlink-App auf dem PC laufen zu lassen. Wir haben diese Methode nicht getestet.

### Was Sie bedenken sollten

- Die App behält im Fenster ihr Smartphone-Layout.
- Der Emulator muss so eingerichtet sein, dass die App Ihre Antenne im lokalen Netzwerk erreicht.
- Ein Emulator ist ein großes Programm, das Sie für eine einzige App installieren.

SpaceX veröffentlicht keinen Starlink-Installer für Windows. Seien Sie vorsichtig bei Websites, die einen anbieten.

## 5. Kommandozeilen-Tools

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) ist eine Sammlung von Open-Source-Python-Skripten, die die lokalen Daten der Antenne auslesen. Die Skripte können Text oder CSV ausgeben oder die Daten an InfluxDB, SQLite, MQTT oder Prometheus senden.

Die Tools haben keine grafische Oberfläche. Die Diagramme bauen Sie selbst, meist mit Grafana. Diese Option eignet sich für alle, die bereits ein eigenes Monitoring-System betreiben.

## Welche Option ist die beste?

- Für die tägliche Überwachung und Steuerung am PC nutzen Sie Dishylink.
- Um zu prüfen, ob die Antenne online ist, öffnen Sie `192.168.100.1`.
- Für Abrechnung, Tarifwechsel und Support nutzen Sie starlink.com.
- Für eine Einstellung, die es nur in der offiziellen App gibt, nutzen Sie die Starlink-App auf dem Smartphone oder Tablet.

## Häufige Fragen

### Gibt es eine Starlink-Desktop-App für Windows?

Ja. Dishylink ist eine kostenlose Desktop-App für Windows 10 und 11. Die offizielle Starlink-App von SpaceX gibt es nur für iPhone, iPad und Android.

### Brauche ich eine App, um Starlink am PC zu nutzen?

Nein. Ein PC verbindet sich per WLAN oder Ethernet mit Starlink wie mit jedem anderen Netzwerk. Eine App brauchen Sie nur, um die Verbindung zu überwachen oder Einstellungen zu ändern.

### Warum öffnet sich 192.168.100.1 nicht?

Die Seite funktioniert nur innerhalb Ihres Starlink-Netzwerks. Prüfen Sie, dass Ihr PC nicht mit einem anderen WLAN oder einem mobilen Hotspot verbunden ist, und schalten Sie jedes VPN aus. Wenn Sie Starlink im Bypass-Modus mit Ihrem eigenen Router nutzen, braucht der Router eventuell eine Route zur Adresse der Antenne.

### Ist Dishylink sicher zu installieren?

Dishylink ist Open Source, und der Code ist auf [GitHub](https://github.com/DaveyHert/dishylink) verfügbar. Die App kommuniziert in Ihrem eigenen Netzwerk mit Antenne und Router und sendet keine Telemetrie.
