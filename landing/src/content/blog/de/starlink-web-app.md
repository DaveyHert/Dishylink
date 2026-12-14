---
title: "Starlink Web-App: So nutzen Sie Starlink im Browser"
description: "Dishylink bringt ein vollständiges Starlink-Dashboard in Chrome, Edge oder Firefox. So installieren Sie es, und das können die eigenen Webseiten von Starlink und das nicht."
publishDate: 2026-11-10T06:00:00Z
cover: ../../../assets/blog/starlink-web-app.jpg
coverAlt: "Dishylinks Geschwindigkeitstest in einem Browserfenster, neben den Logos von Chrome, Edge und Firefox und dem Schriftzug „Starlink in your browser“."
tags: [Browser]
sourceHash: "b3204652ae1f"
---

Sie können ein vollständiges Starlink-Dashboard in Ihrem Webbrowser nutzen. Dishylink ist eine kostenlose Browsererweiterung für Chrome, Edge und Firefox, die Geschwindigkeit, Latenz, Hinderniskarte und verbundene Geräte Ihres Starlink-Anschlusses anzeigt.

Starlink hat auch zwei eigene Webseiten: die in die Antenne eingebaute Statusseite und Ihr Konto auf starlink.com. Dieser Ratgeber erklärt, wie Sie die Dishylink-Erweiterung installieren und wofür die einzelnen Seiten von Starlink da sind.

Dishylink ist unsere App. Die Angaben zu Starlinks eigenen Seiten wurden im November 2026 geprüft.

## Kurzüberblick

- Die Dishylink-Erweiterung bietet Ihnen ein vollständiges Starlink-Dashboard in Chrome, Edge oder Firefox, mit denselben Überwachungsfunktionen, Steuerungen und Netzwerkregeln wie die Desktop-App.
- Die Statusseite der Antenne unter `192.168.100.1` zeigt nur den grundlegenden Status.
- starlink.com ist für Abrechnung, Tarifwechsel und Support da.
- Sie können das Dishylink-Dashboard auch selbst betreiben, aus dem Quellcode mit `npm run dev` oder in Docker.

## 4 Wege, Starlink im Browser zu nutzen

| Methode                            | Was es ist                                                      | Ideal für                            |
| :--------------------------------- | :-------------------------------------------------------------- | :----------------------------------- |
| 1. Dishylink-Browsererweiterung    | Ein Dashboard in Chrome, Edge oder Firefox                      | Überwachung und Steuerung im Browser |
| 2. Die Statusseite der Antenne     | Eine Seite, die Ihre Antenne unter `192.168.100.1` bereitstellt | Prüfen, ob die Antenne online ist    |
| 3. Ihr Starlink-Konto              | starlink.com                                                    | Abrechnung, Tarif und Support        |
| 4. Ein selbst gehostetes Dashboard | Dishylink aus dem Quellcode oder in Docker                      | Das Dashboard selbst betreiben       |

## 1. Die Dishylink-Browsererweiterung (empfohlen)

[Dishylink](/de/) ist eine kostenlose Open-Source-App für Starlink. Die Browsererweiterung ist dasselbe Dashboard wie die Desktop-App, geöffnet über die Symbolleiste Ihres Browsers. Sie liest Antenne und Router direkt über Ihr Heimnetzwerk aus.

### So installieren Sie die Erweiterung

1. Öffnen Sie die Store-Seite für Ihren Browser:
   - [Chrome Web Store](https://chromewebstore.google.com/detail/dishylink/pljgamnkfokhbchiiommnblkjffffnna)
   - [Edge-Add-ons](https://microsoftedge.microsoft.com/addons/detail/pknccegejhlgmeiojalenedmkbcaimdo)
   - [Firefox-Add-ons](https://addons.mozilla.org/addon/dishylink/)
2. Fügen Sie die Erweiterung Ihrem Browser hinzu.
3. Verbinden Sie Ihren Computer mit Ihrem Starlink-Netzwerk.
4. Klicken Sie in der Symbolleiste auf das Dishylink-Symbol.

Das Dashboard öffnet sich in einem eigenen Fenster. Es kann sich auch in einem normalen Browser-Tab öffnen.

### Was die Erweiterung anzeigt

- Download- und Upload-Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg und verdeckter Himmel, live aktualisiert
- Aufgezeichneter Verlauf für jeden dieser Werte
- Jedes Gerät in Ihrem Netzwerk, mit WLAN-Band, Signalstärke und Datennutzung
- Ihre Hinderniskarte und eine Live-Ansicht der Satelliten über Ihnen
- Einen eingebauten Geschwindigkeitstest
- Warnungen, mit Browser-Benachrichtigungen auch bei geschlossenem Dashboard
- Die Anzahl aktiver Warnungen als Badge auf dem Symbol in der Symbolleiste

![Dishylinks Geschwindigkeitstest mit Download, Upload und Latenz, gemessen gegen Cloudflare.](../../../assets/shots/speedtest-dark.png)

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

Einige Funktionen, darunter das Pausieren von Geräten und die Netzwerkregeln, erfordern eine Anmeldung bei Ihrem Starlink-Konto. Die Überwachung funktioniert ohne Konto. Die Erweiterung fragt außerdem, welches Gerät in der Liste Ihres ist, damit sie nie den Computer pausiert, auf dem sie läuft.

### Einschränkungen

- Die Erweiterung zeichnet den Verlauf nur auf, solange Ihr Browser läuft. Zeiträume, in denen der Browser geschlossen war, erscheinen als Lücken.
- Chrome muss Version 144 oder neuer sein. Frühere Versionen haben einen Fehler im lokalen Netzwerk, der die Erweiterung daran hindert, Daten zu erfassen.

Für eine durchgehende Aufzeichnung nutzen Sie die [Dishylink-Desktop-App](/de/#get) oder ein selbst gehostetes Dashboard, wie unten beschrieben.

## 2. Die Statusseite der Antenne (192.168.100.1)

Starlink-Antennen boten unter dieser Adresse früher ein vollständiges Webportal. Starlink hat es 2024 eingestellt. Übrig ist nur eine kleine Diagnoseseite.

### So öffnen Sie sie

1. Verbinden Sie sich mit Ihrem Starlink-Netzwerk.
2. Öffnen Sie einen Browser.
3. Rufen Sie `http://192.168.100.1` auf.

### Was die Seite zeigt

Auf einer Antenne mit der Software vom Oktober 2026 zeigt die Seite:

- Ob die Antenne online ist
- Die Betriebszeit
- Die Ausrichtung
- Die Hinderniskarte
- Die Softwareversion
- Eine Schaltfläche zum Neustarten

Außerdem zeigt die Seite einen Hinweis, der für weitere Funktionen die Starlink-App empfiehlt. Geschwindigkeit, Latenz, Datennutzung, Verlauf und WLAN-Einstellungen zeigt sie nicht.

## 3. Ihr Starlink-Konto (starlink.com)

Melden Sie sich auf starlink.com an, um Ihren Tarif, Abrechnung und Zahlungsdaten, Bestellungen und Support zu verwalten. Die Kontoseiten zeigen keine Live-Informationen zu Ihrer Antenne oder Ihrem Heimnetzwerk.

## 4. Ein selbst gehostetes Dashboard

Dishylink ist Open Source, daher können Sie das Dashboard selbst betreiben und in jedem Browser öffnen. Dafür gibt es zwei Wege. In beiden Fällen muss der Computer in Ihrem Starlink-Netzwerk sein.

### Aus dem Quellcode starten

1. Installieren Sie Node.js 22.
2. Klonen Sie das Repository und installieren Sie seine Abhängigkeiten:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   npm install
   ```

3. Starten Sie das Dashboard:

   ```sh
   npm run dev
   ```

4. Öffnen Sie `http://localhost:5173` in Ihrem Browser.

### In Docker betreiben

Docker verpackt dasselbe Dashboard zusammen mit dem Verlaufsrekorder in einem Container. Das eignet sich für einen Computer, der ständig läuft, etwa einen Raspberry Pi, denn er zeichnet durchgehend auf, und jedes Gerät in Ihrem Netzwerk kann das Dashboard öffnen.

Die Schritte zur Einrichtung finden Sie in unserem [Ratgeber zum Starlink-Monitoring in Docker](/de/blog/starlink-monitoring-docker/).

## Häufige Fragen

### Gibt es eine Starlink-Web-App?

Ja. Die Dishylink-Erweiterung bietet ein vollständiges Dashboard in Chrome, Edge und Firefox. Starlinks eigene Webseiten sind die Kontoseite auf starlink.com und die einfache Statusseite, die in die Antenne eingebaut ist.

### Kann ich Starlink im Browser einrichten?

Die Ersteinrichtung ist für die Starlink-App auf dem Smartphone oder Tablet gedacht. Im Browser überwachen und verwalten Sie eine Antenne, die bereits eingerichtet ist.

### Warum öffnet sich 192.168.100.1 nicht?

Die Seite funktioniert nur innerhalb Ihres Starlink-Netzwerks. Prüfen Sie, dass Sie nicht mit einem anderen WLAN oder einem mobilen Hotspot verbunden sind, und schalten Sie jedes VPN aus. Wenn Sie Starlink im Bypass-Modus mit Ihrem eigenen Router nutzen, braucht der Router eventuell eine Route zur Adresse der Antenne.

### Verfolgt mich die Dishylink-Erweiterung?

Nein. Die Erweiterung hat keine Telemetrie, keine Analysen und kein Tracking. Sie liest Ihre Antenne und Ihren Router in Ihrem eigenen Netzwerk aus, und die aufgezeichneten Daten bleiben in Ihrem Browser. Der Code ist auf [GitHub](https://github.com/DaveyHert/dishylink) verfügbar.
