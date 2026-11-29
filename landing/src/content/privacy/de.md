# Datenschutzerklärung

Dishylink ist eine Open-Source-App, die die Leistung und den Zustand Ihres
Starlink überwacht. Diese Seite beschreibt, was die App mit Ihren Daten macht.

## Was auf Ihrem Rechner bleibt

Dishylink kommuniziert über Ihr eigenes LAN direkt mit Ihrer Antenne und Ihrem
Router, auch während das Fenster geschlossen ist. Alles, was die App misst –
Durchsatz, Latenz, Leistungsaufnahme, Hindernisse, Ausfälle, thermische
Ereignisse, Funktemperaturen, Gerätelisten –, wird in den lokalen Speicher auf
Ihrem Rechner geschrieben und nirgendwohin übertragen. Es gibt kein Backend,
keine Analysen und keine Erfassung von Telemetriedaten durch uns. Wir sehen
Ihre Daten nicht; wir erhalten sie nie.

## Die optionale Funktion „Konto verbinden“

Wenn Sie sich mit Ihrem eigenen Starlink-Konto anmelden (Tab „Cloud-Konto“),
öffnet die App ein Starlink-Anmeldefenster und speichert die daraus entstehende
Sitzung ausschließlich auf Ihrem Gerät:

- In der Desktop-App wird die Sitzung im lokalen Datenverzeichnis der App
  gespeichert, verschlüsselt über den Schlüsselbund Ihres Betriebssystems, wo
  dieser verfügbar ist.
- In der Browsererweiterung wird die Sitzung im eigenen Speicherbereich der
  Erweiterung innerhalb Ihres Browserprofils gespeichert. Keine Website und
  keine andere Erweiterung kann sie lesen. Sie wird im Ruhezustand nicht
  verschlüsselt, daher könnte alles, was Zugriff auf Ihr Browserprofil auf dem
  Datenträger hat, sie lesen.
- Die Sitzung wird ausschließlich dazu verwendet, in Ihrem Auftrag Ihre eigenen
  Tarif-, Abrechnungs- und Nutzungsdaten direkt von `starlink.com` abzurufen
  und Geräte in Ihrem eigenen Netzwerk zu pausieren und fortzusetzen, wenn eine
  von Ihnen eingerichtete Netzwerkregel dies vorsieht.
- Sie wird niemals an uns oder an Dritte gesendet – wir haben keinen Server,
  der sie empfangen könnte. Wenn Sie das Konto trennen, wird die gespeicherte
  Sitzung gelöscht. In der Erweiterung löscht das Trennen nur die Kopie von
  Dishylink – Ihre eigene Anmeldung bei starlink.com im Browser bleibt
  bestehen.

Diese Funktion ist vollständig optional. Wenn Sie sich nie anmelden, wird keine
Sitzung für ein Starlink-Konto erstellt oder gespeichert.

## Dritte

Die einzige Ausnahme von „verlässt nie Ihren Rechner“: Der Geschwindigkeitstest
in der App misst Ihre Verbindung über die öffentliche Speedtest-Infrastruktur
von Cloudflare, so wie jeder browserbasierte Geschwindigkeitstest. Diese Anfrage
enthält keine personenbezogenen Daten über das hinaus, was jede
Internetverbindung zu Cloudflare ohnehin mit sich bringt.

## Open Source

Der Quellcode von Dishylink ist öffentlich, sodass Sie alles oben Genannte
selbst überprüfen können – siehe den Code auf
[GitHub](https://github.com/DaveyHert/dishylink).

## Änderungen

Falls eine künftige Funktion ändert, was Ihren Rechner verlässt, wird dieses
Dokument aktualisiert, bevor diese Funktion veröffentlicht wird, und jede
solche Funktion erfordert eine eigene, ausdrückliche Zustimmung.

## Kontakt

Fragen zu dieser Datenschutzerklärung: hello@dishylink.com
