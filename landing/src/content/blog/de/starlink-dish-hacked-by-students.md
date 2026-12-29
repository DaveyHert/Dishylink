---
title: "Zwei Studenten hackten eine Starlink-Antenne über ein Netzwerkkabel: So prüfen Sie, ob Ihre sicher ist"
description: "Zwei Studenten übernahmen über das Netzwerk die volle Kontrolle über eine Starlink-Antenne. SpaceX hat die Lücke geschlossen. So lief der Hack ab, und so prüfen Sie, ob Ihre Antenne das Update hat."
hideSubtitle: true
publishDate: 2026-12-29T08:00:00Z
cover: ../../../assets/blog/starlink-dish-hacked.jpg
coverAlt: "Georg Felber und Johannes Berndorfer neben einer Starlink-Antenne an einem Mast auf einem Dach in Wien."
coverCredit: CySec TU Wien
tags: [News]
sourceHash: "53347fee59cf"
---

Zwei Studenten in Wien kauften ein Paar gebrauchte Starlink-Antennen, zerlegten sie und hatten am Ende die volle Kontrolle über das Gerät, das Millionen Menschen auf dem Dach haben. Am 27. Dezember zeigten Georg Felber und Johannes Berndorfer von der TU Wien auf dem Chaos Communication Congress, einer der bekanntesten Hackerkonferenzen der Welt, wie sie das geschafft haben.

Wer selbst eine besitzt, erschrickt bei so einer Schlagzeile. Deshalb die gute Nachricht zuerst: Die Lücke ist seit Monaten geschlossen. Die Studenten [meldeten sie SpaceX im März 2026](https://www.tuwien.at/tu-wien/aktuelles/news/news/starlink-gehackt-studierende-der-tu-wien-uebernehmen-die-volle-kontrolle-ueber-die-satellitenantenne), und SpaceX behob sie noch am selben Tag. War Ihre Antenne seitdem online, hat sie sich mit ziemlicher Sicherheit schon selbst aktualisiert. Die Prüfung dauert etwa eine Minute, und wir zeigen Ihnen, wie es geht. Vorher hilft es aber zu wissen, was die beiden gefunden haben.

## So hackten die Studenten eine Starlink-Antenne

Starlink-Antennen wurden schon früher geknackt, allerdings nur, indem man sie öffnete und an der Elektronik arbeitete. Felber und Berndorfer wollten wissen, ob es auch allein mit Software geht.

Für den Anfang mussten sie trotzdem eine Antenne öffnen. Sie kopierten die Software vom Speicherchip und untersuchten sie auf ihren eigenen Rechnern, bis sie einen Fehler in einem Programm von SpaceX fanden, einem Dienst namens sxtftpd. Schickten sie ihm die falsche Art von Daten, führte die Antenne ihren eigenen Code aus. Genau um so etwas zu verhindern, sperrt die Antenne ihre Programme in getrennte Bereiche. Also nutzten die beiden eine zweite, bereits bekannte Lücke in Linux, um auszubrechen und das ganze Gerät zu übernehmen.

Danach mussten sie nichts mehr öffnen. Es genügte eine Netzwerkverbindung zur Antenne. Nach ihren Angaben funktionierte der Angriff bei drei Antennen aus zwei Generationen der Starlink-Hardware, und die Lücke hat inzwischen eine offizielle Nummer: CVE-2026-90478.

## Könnte jemand Ihre Starlink-Antenne auf diese Weise hacken?

Hier gehen manche Schlagzeilen zu weit. Niemand konnte das vom anderen Ende des Internets aus mit Ihnen machen. Laut [der Zusammenfassung der Forscher](https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/) brauchte ein Angreifer eine direkte Verbindung zur Antenne, und sie nennen zwei Wege dorthin:

- ein Netzwerkkabel, das mit der Antenne verbunden ist
- der mitgelieferte Starlink-Router, wenn er im Bypass-Modus läuft

Den Bypass-Modus nutzen Menschen, die ihr Netzwerk lieber mit einem eigenen Router betreiben. Auf ihn sollten Sie also achten, wenn Sie sich ein Gebäude, ein Büro oder einen Campingplatz mit Unbekannten teilen.

Außerdem war bei der Antenne Schluss. Die Studenten übernahmen die Geräte, die sie vor sich hatten. Sie behaupten nicht, die Satelliten von Starlink oder die Verbindung anderer Kunden erreicht zu haben.

## So prüfen Sie, ob Ihre Starlink-Antenne das Update hat

Entscheidend ist die Softwareversion Ihrer Antenne. Den Forschern zufolge enthält Version **2026.02.25**, die um den 1. März erschien, die Korrektur bereits. Sie brauchen also diese oder eine neuere. Die Nummer ist ein Datum, das mit dem Jahr beginnt, und lässt sich deshalb leicht vergleichen.

Am schnellsten sehen Sie die Version auf der eigenen Seite der Antenne. Verbinden Sie sich mit Ihrem Starlink-Netzwerk, öffnen Sie `http://192.168.100.1` im Browser und suchen Sie nach der Softwareversion. Falls die Seite nicht lädt, finden Sie die üblichen Gründe in unserem Ratgeber zu [192.168.100.1](/de/blog/dishy-starlink-com-not-working/).

Wenn Sie [Dishylink](/de/) nutzen, haben Sie die Version bereits auf dem Bildschirm. Öffnen Sie das Dashboard und suchen Sie die Karte „Starlink-Terminal“. Dort steht sie unter „Firmware“, neben Modell und Hardware Ihrer Antenne. Dishylink ist eine kostenlose App für [Windows](/de/blog/starlink-app-for-windows/) und [Mac](/de/blog/starlink-app-for-mac/) und läuft auch als [Browsererweiterung](/de/blog/starlink-web-app/). So behalten Sie die Version nach jedem Update im Blick, statt sie nachschlagen zu müssen.

## Was tun, wenn Ihre Starlink-Software veraltet ist?

Starlink-Antennen aktualisieren sich selbst, eine neue Version lässt sich nicht von Hand installieren. Hinkt Ihre hinterher, war sie wahrscheinlich ausgeschaltet. Eine Ersatzantenne im Schrank, eine Mini, die nur mit zum Camping kommt, oder eine gebrauchte wie die der Studenten könnten alle noch mit alter Software laufen.

Schließen Sie die Antenne an, geben Sie ihr freie Sicht zum Himmel und lassen Sie sie online. Sie lädt das Update selbst herunter und startet zur Installation neu, meist über Nacht. Wann sie das darf und ob Updates gerade aufgeschoben sind, sehen Sie in der Starlink-App oder in den Einstellungen von Dishylink unter „Softwareupdates“. Schauen Sie am nächsten Tag noch einmal nach der Version.

Wenn Sie schon dabei sind: Vergeben Sie ein starkes WLAN-Passwort und lassen Sie kein Kabel von Antenne oder Router dort liegen, wo Fremde sich anschließen können. Diese Lücke ist geschlossen, aber die nächste, wie auch immer sie aussieht, braucht vielleicht denselben Zugang.

## Was SpaceX unternommen hat

SpaceX macht dabei eine gute Figur. Das Unternehmen behob das Problem am Tag der Meldung und lud die beiden Ende August nach Redmond bei Seattle ein, damit sie den Entwicklern ihr Vorgehen erklären. Laut Felber und Berndorfer hat es seitdem weitere Schutzmaßnahmen auf seinen Geräten ergänzt, darunter einige, die sie selbst empfohlen hatten.

Bezahlt wurden sie auch. Die TU Wien nennt die Prämie „substanziell“, aber keine Summe. [Notebookcheck berichtet](https://www.notebookcheck.net/Starlink-dish-hacked-by-two-students-over-a-network-cable.1490375.0.html), dass die Forschungsgruppe der beiden sie mit 100.000 Dollar angibt. Heute arbeiten sie mit Starlink daran, dessen Geräte schwerer angreifbar zu machen. So gut gehen die wenigsten Geschichten aus, die mit einer gehackten Antenne beginnen.
