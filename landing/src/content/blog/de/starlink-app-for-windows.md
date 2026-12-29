---
title: "Starlink-App für Windows-PC: die besten Wege, Ihre Antenne zu verwalten"
description: "Für Windows 11 und 10 gibt es keine offizielle Starlink-App, deshalb haben wir eine kostenlose entwickelt. So laden Sie Dishylink herunter, und so verwalten Sie Starlink sonst noch vom PC aus."
hideSubtitle: true
publishDate: 2026-11-10T08:00:00Z
updatedDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "Das Dishylink-Dashboard auf einem Monitor am Fenster, draußen auf dem Dach eine Starlink-Antenne und dahinter die Skyline einer Stadt."
tags: [Windows]
sourceHash: "0e33c0454820"
---

Wenn Sie Starlink haben und am PC arbeiten, kennen Sie das wahrscheinlich. Ein Videoanruf friert ein oder eine Seite lädt ewig. Also unterbrechen Sie Ihre Arbeit, suchen Ihr Smartphone, öffnen die Starlink-App und versuchen, aus einem kleinen Diagramm abzulesen, was gerade passiert ist. Das funktioniert zwar, ist aber eine umständliche Art, die Verbindung zu prüfen, die Ihr Computer nutzt, während Sie direkt vor diesem Computer sitzen.

Der Grund dafür ist, dass SpaceX die Starlink-App nur für iPhone, iPad und Android anbietet. Eine offizielle Starlink-App für Windows 11 oder Windows 10 gibt es nicht. Deshalb suchen so viele Menschen danach und landen stattdessen in alten Forenbeiträgen. Diese Lücke hat uns dazu gebracht, [Dishylink](/de/) zu entwickeln, eine kostenlose Starlink-Desktop-App, die auf beiden läuft.

Es ist allerdings nicht die einzige Möglichkeit, Starlink vom PC aus zu verwalten. Ihre Antenne hat eine eigene kleine Webseite, Ihr Starlink-Konto öffnet sich in jedem Browser, und für alle, die gern basteln, gibt es noch ein paar weitere Optionen. Wir beginnen mit Dishylink, weil wir es am besten kennen, und gehen dann die anderen durch und erklären, wann welche sinnvoll ist.

## Dishylink: eine vollständige Starlink-Desktop-App für Ihren Windows-PC

Dishylink kommuniziert über Ihr Heimnetzwerk direkt mit Antenne und Router. Sie müssen also kein Konto anlegen, bevor Sie loslegen können. Beim Öffnen sehen Sie, was Ihre Verbindung in diesem Moment macht: Download- und Upload-Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg und wie viel vom Himmel verdeckt ist.

![Dishylink unter Windows 11, mit Live-Kacheln über Diagrammen für Durchsatz, Latenz und Leistungsaufnahme und einer 3D-Hinderniskarte.](../../../assets/blog/dishylink-windows-dashboard.png)

### Geschwindigkeit, Latenz und Ausfallverlauf Ihres Starlink-Anschlusses ansehen

Diese Live-Werte helfen allerdings nur, solange gerade etwas schiefläuft, und die meisten Probleme sind vorbei, bis Sie danach suchen. Auch die Antenne hilft kaum weiter, denn sie merkt sich nur die letzten Minuten. Deshalb zeichnet Dishylink im Hintergrund weiter auf und baut einen eigenen Ausfallverlauf auf. Wenn Ihnen jemand erzählt, dass gestern Abend das Internet weg war, können Sie Tag, Woche oder Monat zurückgehen und nachsehen, wann es passiert ist und wie lange es gedauert hat. Den größeren Überblick gibt der Bereich zur Verfügbarkeit, mit einem Kalender der letzten 12 Monate, der zeigt, wie gut oder schlecht jeder Tag war.

Wenn Sie wissen, wann es passiert ist, stellt sich die nächste Frage: Woran lag es? Dafür zeichnet Dishylink die Verzögerung zu Starlink und die Verzögerung zu Ihrem Router in dasselbe Diagramm. Sind beide Linien ruhig und ein Video ruckelt trotzdem, liegt es vermutlich an der Website. Springt die Linie des Routers, steckt das Problem in Ihrem Haus, und näher an den Router zu gehen hilft mehr als eine Nachricht an den Support.

![Dishylinks Latenzbereich mit dem Vergleich von Starlink- und Router-Latenz über fünfzehn Minuten.](../../../assets/shots/latency-dark.png)

Wenn Sie lieber eine einfache Zahl als ein Diagramm möchten, ist auch ein Geschwindigkeitstest eingebaut. Er misst Download, Upload und Latenz über die Starlink-Verbindung.

![Dishylinks Geschwindigkeitstest mit Download, Upload und Latenz, gemessen gegen Cloudflare.](../../../assets/shots/speedtest-dark.png)

### Ausrichtung und Hindernisse Ihrer Starlink-Antenne prüfen

Springt dagegen die Starlink-Linie, sollten Sie sich als Nächstes die Antenne selbst ansehen. Viele Starlink-Antennen haben keine Motoren. Sie müssen sie also selbst richtig ausrichten, und eine Antenne, die im Sommer perfekt stand, kann durch Wind oder eine ungeschickt angelehnte Leiter verrutschen, ohne dass es jemand merkt. Der Bereich „Ausrichtung“ zeigt, wohin Ihre Antenne zeigt und wohin sie zeigen möchte, sowohl bei der Drehung als auch bei der Neigung. Stimmt beides nicht überein, erfahren Sie, um wie viel Grad und in welche Richtung Sie die Antenne drehen oder neigen müssen, und die Anzeigen bewegen sich beim Nachjustieren mit.

![Dishylinks Bereich „Ausrichtung“ mit Anzeigen für Drehung und Neigung, die zeigen, wohin die Antenne zeigt und wohin sie zeigen sollte.](../../../assets/shots/alignment-dark.png)

Auch einer gut ausgerichteten Antenne kann ein Baum oder ein Schornstein im Weg sein. Dafür stellt Dishylink Ihre Hinderniskarte als 3D-Kuppel des Himmels dar, mit den verdeckten Stellen in Rot. So sehen Sie, auf welcher Seite das Problem liegt, bevor Sie hinaufklettern, um es zu beheben. Die Live-Satellitenansicht geht noch einen Schritt weiter und zeigt die Starlink-Satelliten, die über Ihr Zuhause ziehen, und welchen davon Ihre Antenne höchstwahrscheinlich gerade nutzt.

![Dishylinks Live-Satellitenansicht: Satelliten ziehen über einer 3D-Hinderniskuppel über den Himmel, ein Strahl führt zum wahrscheinlich genutzten Satelliten.](../../../assets/shots/satellite.png)

### Sehen, welche Geräte Ihre Starlink-Daten verbrauchen

Manchmal ist die Antenne gut ausgerichtet, der Himmel frei und das Internet trotzdem langsam. Dann verbraucht möglicherweise etwas bei Ihnen zu Hause die ganze Bandbreite. Dishylink listet jedes Gerät in Ihrem Netzwerk mit WLAN-Band, Signalstärke und dem Datenverbrauch in diesem Monat auf, sodass der Schuldige meist leicht zu finden ist.

![Dishylinks Bereich „Datennutzung“ mit den Summen für Download und Upload und der Nutzung pro Gerät.](../../../assets/shots/data-usage-dark.png)

### Den Stromverbrauch Ihrer Starlink-Antenne verfolgen

Eine Antenne verbraucht nicht nur Daten. Sie läuft Tag und Nacht, und wenn Sie netzunabhängig leben, mit dem Wohnmobil reisen oder einfach wissen möchten, was sie zu Ihrer Stromrechnung beiträgt, kommt es auf die Leistungsaufnahme an. Die Antenne führt keine laufende Summe, also übernimmt Dishylink das für Sie. Sie sehen die aktuelle Leistung in Watt, den Durchschnitt und die gesamte Energie über Tag, Woche oder Monat in kWh. Mit dieser Zahl können Sie ausrechnen, was der Betrieb kostet oder wie groß Ihr Akku sein muss.

![Dishylinks Bereich „Leistungsaufnahme“ mit dem aktuellen Verbrauch und der über die Zeit genutzten Energie.](../../../assets/shots/power-dark.png)

### Starlink-Einstellungen vom PC aus ändern

Wenn Sie wissen, was Ihre Antenne macht, möchten Sie vermutlich auch etwas ändern. Deshalb finden Sie hier auch die Einstellungen, für die Sie sonst die App auf dem Smartphone öffnen würden. Sie können Ruhezeiten für die Antenne festlegen, um über Nacht Strom zu sparen, vor einer kalten Nacht die Schneeschmelze einschalten, bestimmen, wann Updates sie neu starten dürfen, oder sie vom Schreibtisch aus neu starten. Der Router hat eine eigene Seite, auf der Sie WLAN-Namen und -Bänder ändern, eigenes DNS verwenden oder in den Bypass-Modus wechseln können.

![Dishylinks Starlink-Einstellungen: Schneeschmelze, Ruhezeitplan, Softwareupdates und Wartungsaktionen.](../../../assets/shots/settings-starlink-dark.png)

Haben Sie das Gerät gefunden, das Ihre Daten verschlingt, können Sie auch dagegen etwas tun. Dishylink kann es sofort pausieren, oder Sie legen eine Regel fest und müssen nicht mehr daran denken. Eine Regel kann den Datenverbrauch eines Geräts begrenzen, es nur zu bestimmten Zeiten online lassen oder ihm für eine festgelegte Dauer Zugang geben. Das ist praktisch für die Spielkonsole an einem Schulabend.

![Dishylinks Tab „Regeln“ im Netzwerkbereich, mit einem Datenlimit, einem Zeitplan und einem Timer.](../../../assets/shots/network-rules-dark.png)

Geräte pausieren, Regeln festlegen und WLAN-Netzwerke ändern läuft über Ihr Starlink-Konto, deshalb bittet Dishylink Sie dafür, sich anzumelden. Alles, was Sie davor gelesen haben, von den Live-Werten bis zum Verlauf, funktioniert ohne Konto.

### Starlink-Ausfallwarnungen unter Windows erhalten

Für all das muss kein Fenster den ganzen Tag offen sein. Wenn Sie Dishylink schließen, wandert es in den Infobereich der Taskleiste und zeichnet weiter auf. Geht die Antenne offline, überhitzt sie oder gerät sie in schlechtes Wetter, erhalten Sie eine normale Windows-Benachrichtigung. Wenn Sie Ihre Geschwindigkeit bei der Arbeit im Blick behalten möchten, öffnen Sie das Menü im Infobereich und wählen Sie „Durchsatz in der Taskleiste anzeigen“. Eine kleine Live-Anzeige bleibt dann über Ihren anderen Fenstern. Dishylink kann außerdem mit Windows starten und aktualisiert sich selbst, sodass Sie sich danach um kaum etwas kümmern müssen.

### So installieren Sie Dishylink unter Windows

Die Einrichtung dauert nur ein paar Minuten:

1. [Laden Sie Dishylink für Windows herunter](/de/#get). Für die meisten ist der Universal-Installer die richtige Wahl.
2. Führen Sie das Installationsprogramm aus.
3. Stellen Sie sicher, dass Ihr PC mit Ihrem Starlink-Netzwerk verbunden ist, und öffnen Sie dann Dishylink.

Wenn Sie vorher wissen möchten, was Sie installieren: Das gesamte Projekt ist Open Source, und Sie können den Code auf [GitHub](https://github.com/DaveyHert/dishylink) lesen. Was Dishylink aufzeichnet, bleibt auf Ihrem PC.

Eines kann es nicht: ein brandneues Starlink-Kit einrichten. Für diese erste Einrichtung brauchen Sie weiterhin die offizielle App auf einem Smartphone oder Tablet. Den Rest können Sie danach vom PC aus erledigen.

## Prüfen Sie Ihre Starlink-Antenne unter 192.168.100.1

Manchmal ist das alles mehr, als Sie brauchen. Wenn Sie nur wissen möchten, ob die Antenne online ist, können Sie sie direkt fragen, denn jede Starlink-Antenne hat eine eigene kleine Webseite. Verbinden Sie sich mit Ihrem Starlink-Netzwerk, öffnen Sie einen beliebigen Browser und rufen Sie `http://192.168.100.1` auf.

Die Seite zeigt, ob die Antenne online ist, wie lange sie schon läuft, wie gut sie ausgerichtet ist und ob ihr etwas die Sicht versperrt. Außerdem können Sie sie dort neu starten. Viel mehr bietet sie allerdings nicht. Früher hatte die Antenne eine deutlich umfangreichere Seite, doch Starlink hat sie 2024 eingestellt, und der verbliebenen fehlen Geschwindigkeit, Latenz, Verlauf und WLAN-Einstellungen.

Wenn sie nicht lädt, ist Ihr PC meist nicht wirklich mit dem Starlink-Netzwerk verbunden, entweder weil ein VPN aktiv ist oder weil er sich mit einem anderen WLAN verbunden hat. Wer Starlink im Bypass-Modus mit einem eigenen Router nutzt, muss eventuell auch eine Route zu dieser Adresse anlegen, bevor sich die Seite öffnet.

## Starlink-Rechnung und -Tarif auf starlink.com verwalten

Weder Dishylink noch die Seite der Antenne können ändern, was Sie bezahlen. Dafür melden Sie sich auf starlink.com an. Das funktioniert in jedem Browser, und dort finden Sie Ihren Tarif, Rechnungen, Zahlungsdaten, Bestellungen und den Support. Es ist das genaue Gegenstück zu den beiden anderen: Die Website weiß alles über Ihr Konto, zeigt Ihnen aber nicht, was Ihre Antenne oder Ihr Heimnetzwerk gerade macht.

## Lässt sich die offizielle Starlink-App unter Windows nutzen?

Bleibt noch die offizielle App selbst. Es gibt Programme, sogenannte Emulatoren wie BlueStacks, die Android-Apps unter Windows ausführen, und manche nutzen einen davon, um die Starlink-App am PC zu öffnen. Wir haben es nicht selbst ausprobiert, und es hat einige Nachteile. Sie installieren ein großes Programm für eine einzige App, bekommen am Ende trotzdem nur einen Smartphone-Bildschirm in einem Fenster, und der Emulator muss so eingerichtet sein, dass die App Ihre Antenne erreicht.

Wenn Sie nach der App suchen, achten Sie darauf, wo Sie sie herunterladen. SpaceX veröffentlicht kein Starlink-Installationsprogramm für Windows. Eine Website, die eines anbietet, gibt Ihnen also nicht das Original.

## Starlink-Kommandozeilen-Tools für Ihre eigene Überwachung

Am anderen Ende stehen diejenigen, die lieber die Rohdaten haben und eigene Diagramme bauen. Für sie gibt es [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools), eine Sammlung quelloffener Python-Skripte, die dieselben lokalen Daten von der Antenne lesen und in eine Textdatei oder eine Datenbank wie InfluxDB oder SQLite schreiben. Eine Oberfläche gibt es nicht, deshalb kombiniert man sie normalerweise mit etwas wie Grafana. Das passt gut, wenn Sie bereits eine eigene Überwachung betreiben, und ist viel Arbeit, wenn nicht.

## Welche Starlink-App für den PC sollten Sie nutzen?

Die meisten nutzen am Ende zwei davon. Dishylink deckt den Alltag ab, also die Verbindung beobachten, auf Probleme zurückblicken und Einstellungen ändern, und starlink.com ist für die Rechnungen da. Die übrigen sind für bestimmte Situationen gedacht:

| Wenn Sie Folgendes möchten                      | Nutzen Sie                            |
| :---------------------------------------------- | :------------------------------------ |
| Geschwindigkeit, Verlauf und Geräte sehen       | Dishylink                             |
| Prüfen, ob die Antenne online ist               | `http://192.168.100.1`                |
| Tarif ändern oder eine Rechnung finden          | starlink.com                          |
| Ein neues Kit einrichten                        | Die Starlink-App auf Ihrem Smartphone |
| Die Daten in Ihre eigene Überwachung einspeisen | starlink-grpc-tools                   |

Wofür Sie sich auch entscheiden: Wenn das nächste Mal ein Anruf einfriert, müssen Sie nicht erst Ihr Smartphone suchen.
