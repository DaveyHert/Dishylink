---
title: "dishy.starlink.com funktioniert nicht? Nutzen Sie stattdessen diese Adresse"
description: "dishy.starlink.com lässt sich nicht mehr öffnen. Nutzen Sie 192.168.100.1 für einen schnellen Blick auf den Status oder holen Sie sich mit Dishylink kostenlos ein vollständiges Starlink-Dashboard zurück."
hideSubtitle: true
publishDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-dish-on-lawn.jpg
coverAlt: "Eine weiße, rechteckige Starlink-Antenne auf ihrem Ständer auf einem Rasen, das Kabel verläuft durch das Gras."
coverCredit: BugWarp, Wikimedia Commons, CC BY-SA 4.0
tags: [Browser]
sourceHash: "84432dcc6070"
---

Jahrelang konnten Starlink-Nutzer dishy.starlink.com in den Browser eingeben und sehen, wie es ihrer Antenne ging. Es gab keine App zu installieren, keine Anmeldung und kein Passwort. Das war der einfachste Weg, am Computer die Geschwindigkeit zu prüfen oder einem Ausfall nachzugehen, und viele alte Anleitungen und Forenbeiträge empfehlen die Adresse noch immer.

Wenn Sie es heute versuchen, warten Sie höchstwahrscheinlich eine Weile und bekommen dann eine Fehlermeldung oder eine leere Seite. Das heißt nicht, dass mit Ihrer Antenne etwas nicht stimmt. Starlink hat die alte Seite 2024 eingestellt, und unter dem Namen öffnet sich nichts Brauchbares mehr.

Es gibt zwei Wege, diese Ansicht auf den Computer zurückzuholen. Die Antenne hat unter einer anderen Adresse noch immer eine kleine Statusseite, die für einen kurzen Blick ausreicht. Für die Live-Werte und den Verlauf, für die die alte Seite gut war, gibt es [Dishylink](/de/), das kostenlose Starlink-Dashboard, das wir entwickelt haben. So nutzen Sie beides.

## Prüfen Sie Ihre Antenne unter 192.168.100.1

Ihre Antenne hat nach wie vor eine eigene Seite, und Sie erreichen sie über eine Nummer statt über einen Namen:

`http://192.168.100.1`

Geben Sie die Adresse genau so ein, mit dem `http://`, während Sie mit Ihrem Starlink-Netzwerk verbunden sind. Die Seite kommt von der Antenne selbst und öffnet sich deshalb auch dann, wenn Ihr Internet ausgefallen ist.

![Die Statusseite der Starlink-Antenne: Sie zeigt, dass die Antenne online ist, dazu Softwareversion, Betriebszeit und Ausrichtung.](../../../assets/blog/starlink-dish-status-page.jpg)

Die Seite verrät Ihnen, ob die Antenne online ist, wie lange sie schon läuft, ob sie richtig ausgerichtet ist und ob ihr etwas die Sicht zum Himmel versperrt. Außerdem gibt es eine Schaltfläche, um die Antenne neu zu starten. Mehr kann sie allerdings nicht. Geschwindigkeit, Latenz, Ausfallverlauf und Einstellungen fehlen, und genau dafür haben die meisten die alte Seite geöffnet.

## Warum dishy.starlink.com nicht mehr funktioniert

dishy.starlink.com war nie eine normale Website. Es ist ein Name, der auf `192.168.100.1` verweist, die Adresse, die jede Starlink-Antenne in Ihrem eigenen Netzwerk verwendet. Dahinter steckte ein vollständiges Webportal, das in die Antenne eingebaut war und in dem Sie auch ohne Smartphone Einstellungen ändern konnten.

Starlink hat [dieses Portal](https://www.dishytech.com/starlink-dish-web-portal-is-no-longer-working/) gegen Ende März 2024 abgeschaltet. Inzwischen ist die einfachere Statusseite an seine Stelle getreten, der alte Name blieb dabei auf der Strecke.

Wir haben es im Dezember 2026 an einer Antenne mit der Softwareversion 2026.12.09 getestet, und zwei Dinge stehen im Weg.

Das erste ist Ihr Browser. Wenn Sie einen Namen eingeben, versucht Chrome es zuerst mit der sicheren Variante `https://`. Auf `https://` antwortet die Antenne nicht, also warten Sie und bekommen dann eine Fehlermeldung.

Das zweite ist die Antenne. Selbst wenn sich der Name über einfaches `http://` öffnet, enthält die Seite eine Sicherheitsregel mit den Adressen, von denen sie laden darf, und dishy.starlink.com steht nicht auf dieser Liste. Ihr Browser hält sich an die Regel, blockiert den Rest der Seite und zeigt Ihnen nichts an.

Mit der Nummer umgehen Sie beide Probleme, deshalb sollten Sie diese als Lesezeichen speichern. Ihr Browser wird sie als „Nicht sicher“ kennzeichnen. Das ist normal, denn die Seite kommt von der Antenne in Ihrem eigenen Netzwerk und verwendet kein `https://`.

## Wenn sich auch 192.168.100.1 nicht öffnet

**Achten Sie auf https.** Steht in der Adressleiste `https://`, löschen Sie es und geben Sie die vollständige Adresse mit `http://` am Anfang ein.

**Prüfen Sie Ihre Verbindung.** Die Seite öffnet sich nur innerhalb Ihres Starlink-Netzwerks. Schalten Sie ein VPN aus und stellen Sie sicher, dass Sie nicht über mobile Daten oder ein anderes WLAN verbunden sind.

**Sie nutzen einen eigenen Router?** Im Bypass-Modus weiß Ihr Router möglicherweise nicht, wo er die Antenne findet. Meist hilft eine statische Route zu `192.168.100.1` über den Anschluss, an dem Starlink hängt.

Wenn nichts davon hilft, ziehen Sie den Stecker der Antenne, warten Sie 30 Sekunden und stecken Sie ihn wieder ein.

## Dishylink: ein besseres Starlink-Dashboard als dishy.starlink.com

Sobald sich die Seite öffnet, fällt Ihnen auf, wie wenig im Vergleich zur alten darauf zu sehen ist. Deshalb haben wir Dishylink entwickelt. Es liest dieselbe Antenne unter derselben Adresse über Ihr eigenes Netzwerk aus, macht aus ihren Daten aber ein vollständiges Dashboard. Sie öffnen es und sehen Download- und Upload-Geschwindigkeit, Latenz, Leistungsaufnahme, Ping-Erfolg und Hindernisse, alles live.

![Das Dishylink-Dashboard mit Live-Diagrammen für Geschwindigkeit, Latenz und Leistungsaufnahme, einer 3D-Hinderniskarte und einer Liste der letzten Ausfälle.](../../../assets/blog/dishylink-browser-dashboard.png)

Es reicht auch weiter zurück als die alte Seite. Die Antenne selbst behält nur die Messwerte der letzten Minuten, und wenn Sie nach einem Problem suchen, sind die Spuren meist schon weg. Dishylink zeichnet im Hintergrund weiter auf. Fällt nachts das Internet aus, sehen Sie am Morgen, wann es passiert ist und wie lange es gedauert hat.

Von dort aus können Sie der Ursache nachgehen. Dishylink zeigt, um wie viel Grad Sie eine falsch ausgerichtete Antenne drehen oder neigen müssen, stellt Ihre Hindernisse als 3D-Karte des Himmels dar und listet jedes Gerät in Ihrem Netzwerk mit seinem Datenverbrauch auf. Einstellungen wie Schneeschmelze und Ruhezeitplan ändern Sie im selben Fenster, und wenn die Antenne offline geht, erhalten Sie eine Benachrichtigung.

| Was Sie sehen oder tun möchten              | 192.168.100.1           | Dishylink                  |
| :------------------------------------------ | :---------------------- | :------------------------- |
| Ob die Antenne online ist                   | Ja                      | Ja, mit Warnungen          |
| Live-Geschwindigkeit und Latenz             | Nein                    | Ja                         |
| Ausfallverlauf                              | Nein                    | Ja                         |
| Ausrichtung                                 | Ausgerichtet oder nicht | Grad zum Drehen und Neigen |
| Hindernisse                                 | Verdeckt oder nicht     | 3D-Karte des Himmels       |
| Stromverbrauch und Datenverbrauch pro Gerät | Nein                    | Ja                         |
| Antenneneinstellungen                       | Nur Neustart            | Ja                         |

Wenn Sie die alte Seite mochten, weil sie sich im Browser öffnete, kommt die [Browsererweiterung](/de/blog/starlink-web-app/) für Chrome, Edge und Firefox ihr am nächsten. Damit ist das ganze Dashboard nur einen Klick entfernt. Es gibt außerdem eine App für [Windows](/de/blog/starlink-app-for-windows/) und [Mac](/de/blog/starlink-app-for-mac/), die weiter aufzeichnet, nachdem Sie das Fenster geschlossen haben. Alle sind kostenlos und Open Source, und um Ihre Verbindung zu überwachen, brauchen Sie kein Konto. Nur für wenige Dinge, etwa um ein Gerät zu pausieren oder Ihre WLAN-Netzwerke zu ändern, müssen Sie sich bei Starlink anmelden.

[Holen Sie sich Dishylink](/de/#get), während Sie mit Ihrem Starlink-Netzwerk verbunden sind, und öffnen Sie es. Ihre Antenne sollte es von selbst finden. Wenn sich `192.168.100.1` in Ihrem Browser öffnet, kann auch Dishylink die Antenne erreichen.
