---
title: "Starlink in Docker: 3 Wege, Ihre Antenne aus einem Container zu überwachen"
description: "Dishylink betreibt ein vollständiges Starlink-Dashboard und einen dauerhaft laufenden Rekorder in einem einzigen Docker-Container. So richten Sie ihn ein, und so schneiden zwei andere Container-Optionen im Vergleich ab."
publishDate: 2026-11-10T05:00:00Z
cover: ../../../assets/blog/starlink-monitoring-docker.jpg
coverAlt: "Dishylinks Bereich „Leistungsaufnahme“ und der Befehl „docker compose up --build“, neben dem Schriftzug „Starlink in Docker“."
tags: [Docker]
sourceHash: "bab3f1c5fd08"
---

Sie können Starlink aus einem Docker-Container auf einem Raspberry Pi oder einem Heimserver überwachen. Dishylink betreibt ein vollständiges Starlink-Dashboard und einen Rekorder in einem einzigen Container, sodass Ihre Verbindung durchgehend aufgezeichnet wird.

Das ist wichtig, weil eine Starlink-Antenne nur die letzten paar Minuten ihres eigenen Verlaufs speichert. Um zu sehen, was über Nacht passiert ist, oder einen Monat mit einem anderen zu vergleichen, muss ein separater Rekorder ständig laufen.

Dieser Ratgeber erklärt, wie Sie Dishylink in Docker betreiben, und vergleicht es mit zwei anderen Container-Optionen. Dishylink ist unsere App. Die Angaben zu den beiden anderen stammen aus deren Dokumentation, Stand November 2026.

## Kurzüberblick

- Dishylink betreibt ein Starlink-Dashboard und einen Rekorder in einem Container.
- starlink-grpc-tools exportiert Starlink-Daten in eine Datenbank wie InfluxDB.
- Ein Prometheus-Exporter liefert Starlink-Metriken für Prometheus und Grafana.
- Bei allen dreien muss der Docker-Host in Ihrem Starlink-Netzwerk sein.

## Voraussetzungen

- Docker mit Docker Compose
- Ein Computer, der mit Ihrem Starlink-Netzwerk verbunden ist. Die Antenne antwortet unter `192.168.100.1` nur innerhalb dieses Netzwerks.
- Für einen Raspberry Pi: ein Pi 4 oder Pi 5 mit 64-Bit-Betriebssystem und 4 GB Arbeitsspeicher

## 3 Wege, Starlink mit Docker zu überwachen

| Methode                    | Was Sie bekommen                               | Ideal für                                        |
| :------------------------- | :--------------------------------------------- | :----------------------------------------------- |
| 1. Dishylink               | Ein Dashboard und einen Rekorder               | Ein fertiges Dashboard                           |
| 2. starlink-grpc-tools     | Skripte, die die Daten der Antenne exportieren | Eine bestehende InfluxDB- oder MQTT-Umgebung     |
| 3. Ein Prometheus-Exporter | Metriken für Prometheus                        | Eine bestehende Prometheus- und Grafana-Umgebung |

## 1. Dishylink (empfohlen)

[Dishylink](/de/) ist eine kostenlose Open-Source-App für Starlink. Ihr Container enthält das Web-Dashboard und den Verlaufsrekorder.

### So betreiben Sie Dishylink in Docker

1. Klonen Sie das Repository und starten Sie den Container:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   docker compose up --build
   ```

2. Öffnen Sie `http://localhost:8080` in einem Browser.
3. Um das Dashboard von einem anderen Gerät in Ihrem Netzwerk zu öffnen, verwenden Sie die IP-Adresse des Hosts mit Port 8080.

### Was Sie bekommen

- Das vollständige Dishylink-Dashboard: Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg, verdeckter Himmel, die Hinderniskarte und verbundene Geräte
- Dieselben Steuerungen für Antenne und Router wie in der Desktop-App
- Durchgehende Aufzeichnung, mit Verlauf nach Tag, Woche und Monat
- Verlauf in einem Docker-Volume gespeichert, sodass er Neustarts und Neubauten übersteht

![Dishylinks Dashboard mit Live-Kacheln über den Diagrammen für Durchsatz, Latenz und Leistungsaufnahme.](../../../assets/shots/dashboard-dark.png)

### Hinweise

- Es gibt kein vorgefertigtes Image. Docker Compose baut das Image auf Ihrem Rechner, was beim ersten Mal einige Minuten dauert.
- Das Image wird für amd64 und arm64 gebaut. Das deckt einen normalen PC, einen Mac mit Apple Silicon und einen 64-Bit-Raspberry-Pi ab.
- Aktivieren Sie unter Docker Desktop kein Host-Networking. Der veröffentlichte Port reicht aus.
- Betreiben Sie nur einen Rekorder pro Netzwerk. Wenn die Dishylink-Desktop-App bereits aufzeichnet, verdoppelt ein zweiter Rekorder die Anfragen an Ihren Router.

## 2. starlink-grpc-tools

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) ist eine Sammlung von Open-Source-Python-Skripten, die die lokalen Daten der Antenne auslesen. Das Projekt veröffentlicht ein Container-Image für amd64 und arm64:

```sh
docker pull ghcr.io/sparky8512/starlink-grpc-tools
```

### Was es tut

- Gibt den Status als Text oder CSV aus
- Sendet Daten an InfluxDB, SQLite, MQTT oder Prometheus
- Führt standardmäßig das InfluxDB-Skript aus, das einen InfluxDB-Server voraussetzt

Die Tools enthalten kein Dashboard. Die Diagramme bauen Sie selbst, meist mit Grafana.

## 3. Ein Prometheus-Exporter

[starlink_exporter](https://github.com/danopstech/starlink_exporter) ist ein Prometheus-Exporter für Starlink. Er liest die Antenne aus und stellt ihre Metriken auf Port 9817 bereit. Das Projekt bietet ein Container-Image, und seine Dokumentation verlinkt auf ein Grafana-Dashboard.

Prometheus und Grafana müssen Sie selbst betreiben. Prüfen Sie die jüngste Aktivität des Projekts, bevor Sie sich darauf verlassen, denn Starlink ändert seine lokalen Daten von Zeit zu Zeit.

## Welche Option ist die beste?

- Für ein fertiges Dashboard nutzen Sie Dishylink.
- Wenn Sie bereits InfluxDB oder MQTT betreiben, nutzen Sie starlink-grpc-tools.
- Wenn Sie bereits Prometheus und Grafana betreiben, nutzen Sie einen Prometheus-Exporter.

## Häufige Fragen

### Kann ich das Starlink-Monitoring auf einem Raspberry Pi betreiben?

Ja. Dishylink und starlink-grpc-tools laufen beide auf arm64. Für Dishylink verwenden Sie einen Pi 4 oder Pi 5 mit 64-Bit-Betriebssystem und 4 GB Arbeitsspeicher.

### Braucht der Container meine Starlink-Anmeldedaten?

Nein. Alle drei Optionen lesen die Antenne ohne Konto über Ihr lokales Netzwerk aus. Dishylink bietet eine optionale Anmeldung mit Ihrem Starlink-Konto, die Ihre Tarif- und Abrechnungsinformationen ergänzt.

### Warum zeigt der Container keine Daten?

Meist ist der Docker-Host nicht im Starlink-Netzwerk oder über ein VPN verbunden. Öffnen Sie `http://192.168.100.1` in einem Browser auf dem Host. Wenn die Seite nicht lädt, kann auch der Container die Antenne nicht erreichen.

### Bremst das mein Internet aus?

Nein. Diese Tools lesen kleine Statusmeldungen von Antenne und Router in Ihrem lokalen Netzwerk. Ihr Internetverkehr läuft nicht über sie.
