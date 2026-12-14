---
title: "So finden Sie heraus, mit welchem Starlink-Satelliten Sie verbunden sind"
description: "Dishylinks Live-Satellitenansicht zeigt den Starlink-Satelliten, den Ihre Antenne am wahrscheinlichsten nutzt, mit Namen und in 3D. So sehen Sie ihn, und so wird er ermittelt."
publishDate: 2026-11-10T04:00:00Z
cover: ../../../assets/blog/which-starlink-satellite-am-i-connected-to.jpg
coverAlt: "Dishylinks Live-Satellitenansicht mit einem Strahl zum wahrscheinlich versorgenden Satelliten, neben dem Schriftzug „Which Starlink satellite?“."
tags: [Satellites]
sourceHash: "bd55b84a5f45"
---

Mit Dishylink finden Sie heraus, mit welchem Starlink-Satelliten Ihre Antenne verbunden ist. Die Live-Satellitenansicht zeigt den Himmel über Ihrer Antenne in 3D und markiert den Satelliten, den Ihre Antenne am wahrscheinlichsten nutzt, mit seinem Namen.

Starlink zeigt diese Information nicht an. Die offizielle Starlink-App zeigt Ihre Verbindungsstatistiken und die Hinderniskarte, aber nicht den genutzten Satelliten. Auch die Statusseite der Antenne zeigt ihn nicht.

Dieser Ratgeber erklärt, warum der Satellit schwer zu bestimmen ist, und beschreibt drei Wege, ihn zu finden. Dishylink ist unsere App.

## Kurzüberblick

- Eine Starlink-Antenne wechselt etwa alle 15 Sekunden zu einem anderen Satelliten.
- Die Antenne meldet nicht, welchen Satelliten sie nutzt, daher muss die Antwort berechnet werden.
- Dishylinks Live-Satellitenansicht berechnet den wahrscheinlichen Satelliten und zeigt ihn in Echtzeit an.
- Sie können ihn auch mit einer Live-Satellitenkarte schätzen oder aus der Hinderniskarte ableiten.

## Warum Starlink den Satelliten nicht anzeigt

### Der Satellit wechselt alle 15 Sekunden

Ein Starlink-Satellit überquert Ihren Himmel in wenigen Minuten. Das Netz übergibt jede Antenne nach einem gemeinsamen 15-Sekunden-Takt von einem Satelliten zum nächsten.

### Die Antenne meldet ihn nicht

Die Daten, die eine Antenne in Ihrem Netzwerk bereitstellt, umfassen Geschwindigkeit, Latenz, Hindernisse, Ausrichtung und Warnungen. Der genutzte Satellit gehört nicht dazu.

Jedes Tool, das Ihren Satelliten benennt, berechnet ihn aus drei Dingen: Ihrem Standort, der Position jedes Satelliten und den Bereichen Ihres Himmels, die verdeckt sind.

## 3 Wege, Ihren Starlink-Satelliten zu finden

| Methode                              | Genauigkeit                | Aufwand                            |
| :----------------------------------- | :------------------------- | :--------------------------------- |
| 1. Dishylinks Live-Satellitenansicht | Eine sorgfältige Schätzung | App öffnen                         |
| 2. Eine Live-Satellitenkarte         | Eine grobe Schätzung       | Karte mit Ihrer Antenne abgleichen |
| 3. Die Hinderniskarten-Methode       | Am genauesten              | Wiederholte Aufnahmen und Abgleich |

## 1. Dishylinks Live-Satellitenansicht (empfohlen)

[Dishylink](/de/) ist eine kostenlose Open-Source-App für Starlink auf Mac, Windows und im Browser. Ihre Satellitenansicht zeigt die Satelliten über Ihrer Antenne und ermittelt den, der Sie am wahrscheinlichsten versorgt.

![Dishylinks Live-Satellitenansicht: Satelliten ziehen über eine 3D-Hinderniskuppel, mit einem Strahl zum wahrscheinlich versorgenden Satelliten.](../../../assets/shots/satellite.png)

### So öffnen Sie die Satellitenansicht

1. [Laden Sie Dishylink herunter](/de/#get) und öffnen Sie es, während Sie mit Ihrem Starlink-Netzwerk verbunden sind.
2. Klicken Sie im Dashboard im Bereich „Hindernisse“ auf „Live-Satellitenansicht“.
3. Legen Sie Ihren Standort fest. Sie können Koordinaten einfügen, den Standort Ihres Browsers verwenden oder eine Schätzung auf Ortsebene nutzen.

### Was die Satellitenansicht zeigt

- Jeden Starlink-Satelliten, der gerade über Ihnen ist, in Echtzeit in Bewegung
- Einen Strahl von Ihrer Antenne zum wahrscheinlich versorgenden Satelliten, mit dessen Namen (zum Beispiel `STARLINK-31437`)
- Die Elevation und Entfernung des Satelliten
- Die Anzahl der Satelliten über Ihnen und wie viele davon Ihre Antenne nutzen könnte
- Ihre Hindernisse, auf derselben Kuppel dargestellt
- Überflugdetails für jeden Satelliten, den Sie anklicken

### Wie Dishylink den Satelliten ermittelt

1. Es lädt die Umlaufbahn jedes Starlink-Satelliten. SpaceX liefert diese Daten, und CelesTrak veröffentlicht sie.
2. Es berechnet anhand Ihres Standorts, wo sich jeder Satellit an Ihrem Himmel befindet.
3. Es schließt Satelliten aus, die zu tief stehen. Eine Antenne nutzt Satelliten oberhalb von etwa 25 Grad Elevation.
4. Es schließt Satelliten aus, die laut Ihrer Hinderniskarte hinter einem Hindernis liegen.
5. Es wählt den höchsten verbleibenden Satelliten.
6. Es wiederholt die Auswahl alle 15 Sekunden, passend zum Übergabetakt von Starlink.

Die App bezeichnet das Ergebnis als „Wahrscheinlich versorgender Satellit“, weil es sich um eine Schätzung handelt. Die Antenne bestätigt nicht, welchen Satelliten sie nutzt.

### Warum Dishylink Ihren Standort braucht

Seit Mai 2026 geben Antennen mit Privatkundentarifen ihre GPS-Position nicht mehr an Apps in Ihrem Netzwerk weiter. Dishylink fragt einmal nach Ihrem Standort und speichert ihn auf Ihrem Computer.

## 2. Eine Live-Satellitenkarte

Eine grobe Schätzung bekommen Sie auch, ohne etwas zu installieren.

### Schritte

1. Öffnen Sie eine Live-Satellitenkarte wie [satellitemap.space](https://satellitemap.space) und suchen Sie Ihren Standort.
2. Sehen Sie sich die Starlink-Satelliten an, die über Sie hinwegziehen.
3. Prüfen Sie, in welche Richtung Ihre Antenne zeigt. Die Ausrichtung sehen Sie in der Starlink-App und auf der Statusseite der Antenne unter `http://192.168.100.1`.
4. Suchen Sie den höchsten Satelliten in dem Bereich des Himmels, in den Ihre Antenne zeigt.

### Einschränkungen

- Die Karte zeigt, wo die Satelliten sind, nicht welchen davon Ihre Antenne nutzt.
- Die Karte kennt Ihre Hindernisse nicht.
- Der Satellit wechselt alle 15 Sekunden.

## 3. Die Hinderniskarten-Methode

Diese Methode ist genau, aber langsam. Es ist die Methode, mit der [Forschende untersucht haben](https://arxiv.org/abs/2307.00402), wie Starlink Satelliten zuweist.

Während ein Satellit Ihre Antenne versorgt, zeichnet die Antenne die Bahn auf, der sie am Himmel gefolgt ist. Diese Bahn erscheint als neue Spur in der Hinderniskarte. Gleicht man die Spur mit den veröffentlichten Satellitenbahnen ab, lässt sich der Satellit bestimmen.

Für diese Methode müssen Sie die Hinderniskarte wiederholt erfassen und den Abgleich selbst durchführen. [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) kann die Hinderniskarte als Bilder speichern.

## Häufige Fragen

### Zeigt die Starlink-App, mit welchem Satelliten ich verbunden bin?

Nein. Die Starlink-App zeigt Verbindungsstatistiken und Ihre Hinderniskarte, aber nicht den genutzten Satelliten.

### Wie oft wechselt eine Starlink-Antenne den Satelliten?

Etwa alle 15 Sekunden. Die Wechsel folgen einem Takt, den alle Antennen teilen.

### Wie viele Starlink-Satelliten sind über mir?

Die Anzahl hängt von Ihrem Standort ab und ändert sich ständig. Dishylinks Satellitenansicht zeigt, wie viele Satelliten über Ihnen sind und wie viele hoch genug stehen, damit Ihre Antenne sie nutzen kann.

### Hilft es bei einer schlechten Verbindung, den Satelliten zu kennen?

Nicht direkt, denn Sie können Ihren Satelliten nicht auswählen. Es hilft Ihnen aber, Hindernisse zu verstehen. Wenn Ihre Verbindung jedes Mal abbricht, wenn der wahrscheinliche Satellit hinter demselben Baum verschwindet, wissen Sie, was Sie zurückschneiden oder wohin Sie die Antenne stellen sollten.
