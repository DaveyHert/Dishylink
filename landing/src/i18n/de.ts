import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    homeTitle: "Dishylink — Starlink-Desktop-App für Mac und Windows",
    homeDescription:
      "Dishylink ist eine kostenlose Open-Source-Desktop-App für Starlink. Geschwindigkeit, Latenz, Ausrichtung, Verbrauch und Hindernisse live sehen und Ausfälle nachvollziehen.",
    shareAlt:
      "Dishylink: Leistung und Zustand Ihres Starlink im Blick, dargestellt im Dashboard der App.",
    organizationDescription:
      "Unabhängiges Open-Source-Projekt hinter Dishylink, einer lokal arbeitenden Überwachungs-App für Starlink. Nicht mit SpaceX oder Starlink verbunden, nicht von ihnen unterstützt oder gesponsert.",
    rssTitle: "Dishylink-Blog",
    close: "Schließen",
  },

  language: {
    label: "Sprache",
  },

  nav: {
    primary: "Hauptnavigation",
    features: "Funktionen",
    reviews: "Bewertungen",
    blog: "Blog",
    faq: "FAQ",
    more: "Mehr",
    privacy: "Datenschutz",
    changelog: "Änderungsprotokoll",
    contribute: "Mitwirken",
    orderStarlink: "Starlink bestellen",
    github: "Dishylink auf GitHub",
    githubStars: "Dishylink auf GitHub, {count} Sterne",
    x: "@daveyhert auf X",
    theme: "Farbschema umschalten",
    menu: "Menü",
  },

  sponsor: {
    coffee: "Spendieren Sie mir einen Kaffee",
    github: "GitHub-Sponsor werden",
    patreon: "Auf Patreon unterstützen",
  },

  jobmate: {
    new: "Neu",
    pitch:
      "Wir haben gerade Jobmate gestartet, Ihren KI-Copiloten für eine schnellere, smartere Jobsuche.",
    cta: "Jetzt ansehen",
    hide: "Dieses Banner ausblenden",
  },

  footer: {
    label: "Fußzeile",
    features: "Funktionen",
    reviews: "Bewertungen",
    privacy: "Datenschutz",
    changelog: "Änderungsprotokoll",
    faq: "FAQ",
    github: "GitHub",
    bug: "Fehler melden",
    notice:
      "Dishylink ist ein inoffizielles, unabhängiges Projekt. Es ist nicht mit SpaceX oder Starlink verbunden, wird nicht von ihnen unterstützt und steht in keiner Beziehung zu ihnen. Starlink ist eine Marke der Space Exploration Technologies Corp.",
  },

  figure: {
    open: "Dieses Bild in voller Größe öffnen",
    play: "Abspielen",
  },

  hero: {
    line1: "Ihr **Starlink**-Erlebnis.",
    line2: "Jetzt auf dem **Desktop**!",
    line3: "...denn Internet aus dem All verdient mehr als nur eine **App** fürs Handy.",
    intro:
      "Überwachen Sie Leistung und Zustand Ihres Starlink. Mit Live-Telemetrie, Hinderniskarte, Geschwindigkeitstest, Latenz, Ping-Erfolg, Leistungsaufnahme, Satellitenverfolgung, Ereignis- und Ausfallprotokoll, Warnungen und Datennutzung pro Gerät.",
    mac: "Für Mac herunterladen",
    windows: "Für Windows herunterladen",
    browser: "Für den Browser herunterladen",
    note: "Kostenlos und Open Source · Nichts verlässt Ihren Rechner · Nicht mit SpaceX verbunden",
    dashboardAlt:
      "Das Dishylink-Dashboard: Kacheln für Download, Upload, Latenz, Leistungsaufnahme, Ping-Erfolg und verdeckten Himmel über Live-Diagrammen für Durchsatz, Latenz und Leistung, daneben die 3D-Hinderniskuppel und ein Ereignis- und Ausfallprotokoll.",
  },

  featured: "Bekannt aus",
  features: "Funktionen",

  sections: {
    alignment: {
      label: "Ausrichtung",
      title: "Antennenausrichtung, mit der Sie arbeiten können.",
      body: [
        "Dishylink zeigt Ihnen die angestrebte Drehung und Neigung Ihrer Antenne, damit Sie sie für das bestmögliche Signal genau nachjustieren können. Alles ist visualisiert, sodass Sie auf einen Blick sehen, ob sie richtig ausgerichtet ist, und wenn nicht, um wie viel Grad genau Sie sie bewegen müssen.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Ausrichtungsbereich: Skalen für Drehung und Neigung mit orangefarbenen Zeigern innerhalb ihrer Toleranzkeile, dazu aktuelle Drehung, Zielachsenfehler, Lageunsicherheit, sichtbare Satelliten und der zulässige Elevationsbereich.",
      ],
    },
    speedtest: {
      label: "Geschwindigkeitstest",
      title: "Klarheit mit einem echten Geschwindigkeitstest",
      body: [
        "Ein vollständiger Geschwindigkeitstest direkt in der App, jederzeit abrufbar, damit Sie sehen, was die Verbindung leistet. Gemessen wird gegen Cloudflare, sodass der Wert ehrlich ist und nicht geschönt.",
      ],
      bullets: [
        {
          term: "Download, Upload und Latenz",
          detail:
            "Die drei Werte, auf die es ankommt, dazu Jitter und Paketverlust für das vollständige Bild vom Zustand der Verbindung.",
        },
        {
          term: "Zwei Ansichten zur Wahl",
          detail:
            "Eine Animation im Starlink-Stil oder eine klassische Anzeige – dieselben Werte, Sie wählen die Darstellung.",
        },
        {
          term: "Jederzeit erneut ausführen",
          detail:
            "Ein Klick startet den Test erneut, sodass Sie verfolgen können, wie sich die Verbindung von Minute zu Minute hält.",
        },
      ],
      alts: [
        "Dishylinks Geschwindigkeitstest: 267,1 Mbit/s Download, 37,6 Mbit/s Upload und 20 ms Latenz, darunter Jitter und Paketverlust, eine Antennenanimation im Starlink-Stil und eine Schaltfläche zum erneuten Ausführen. Gemessen gegen Cloudflare.",
      ],
    },
    network: {
      label: "Netzwerk & Knoten",
      title: "Sehen Sie jedes verbundene Gerät in Ihrem Netzwerk",
      body: [
        "Dishylink listet jedes Gerät auf, das der Router sieht, live und alle fünf Sekunden aktualisiert – jedes mit Namen, Hersteller und dem Band, in dem es funkt. Öffnen Sie ein Gerät für das vollständige Bild: Status, Signalstärke und Signal-Rausch-Abstand, mit welchem Knoten es verbunden ist, und sein eigener Live-Verlauf für Download und Upload.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Bereich „Netzwerk“: zwölf Geräte live vom Router, alle fünf Sekunden aktualisiert – ein MacBook Pro, eine PS5, iPhones, ein HomePod, ein Hisense-Fernseher und mehrere Govee-Lampen –, jeweils mit Hersteller und WLAN-Band, daneben ein Tab „Knoten“.",
        "Die Detailansicht eines einzelnen Geräts in Dishylink: Status, Rolle, der Router, mit dem es verbunden ist, Hersteller, Verbindungsband, Signalstärke und Signal-Rausch-Abstand, darüber seine eigenen Live-Diagramme für den Download- und Upload-Durchsatz.",
      ],
    },
    data: {
      label: "Datennutzung",
      title: "Datennutzung bis ins Detail.",
      body: [
        "Jedes Byte, das durch die Antenne geht, aufgeteilt nach Download und Upload, für jeden Zeitraum von einer Stunde bis zu einem Monat. Die Summen pro Gerät zeigen, wer die Daten tatsächlich verbraucht – jedes Gerät mit Namen, Hersteller und Typ, mit seiner eigenen Aufteilung für den Abrechnungsmonat.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Bereich „Datennutzung“ im Tab „Lokale Sitzung“: 13,1 GB Download, 2,4 GB Upload und 15,5 GB insgesamt, gestapelte Stundenbalken über zwölf Stunden und eine Liste „Nutzung pro Gerät“ mit einem MacBook Pro bei 819,22 GB, zwei iPhones und weiteren Geräten mit ihrer Aufteilung nach Download und Upload für August 2026.",
        "Derselbe Bereich im Tab „Starlink-Abrechnung“: 3,05 TB Privatkundendaten bei einem unbegrenzten Kontingent von 100 TB, mit Tagesbalken über den Abrechnungszeitraum vom 6. März bis 6. April und Monats-Tabs von Februar bis August.",
      ],
    },
    power: {
      label: "Stromverbrauch",
      title: "Vollständiger Überblick über den Energieverbrauch.",
      body: [
        "Überwachen Sie die Leistungsaufnahme Ihres Terminals in Echtzeit und die Aufschlüsselung des Energieverbrauchs über die Zeit, mit präzisen Echtzeitdiagrammen. Ihr Terminal merkt sich nur die letzten paar Minuten, deshalb zeichnet Dishylink rund um die Uhr auf und führt die Summe.",
        "Jede Summe gibt an, wie viel ihres Zeitraums tatsächlich aufgezeichnet wurde, sodass eine Lücke die Zahl nie unbemerkt verfälscht.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Bereich „Leistungsaufnahme“: 59 W im Durchschnitt und 46 W aktuell, ein Live-Diagramm über 15 Minuten mit Spitzen nahe 90 W, 0,015 kWh in diesem Zeitraum verbraucht und 0,421 kWh Gesamtenergie, aufgeteilt in Stundenbalken über die letzten zwölf Stunden.",
      ],
    },
    latency: {
      label: "Latenzanalyse",
      title: "Sehen Sie, ob die Verzögerung von Starlink oder Ihrem Router kommt",
      body: [
        "Antenne und Router messen jeweils ihre eigene Umlaufzeit ins Internet. Dishylink liest beide aus und stellt sie gemeinsam dar, sodass eine Spitze zeigt, ob die Verzögerung von Starlink oder aus Ihrem Router-Netzwerk kommt.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Latenzdetails: 30 ms im Durchschnitt und 23 ms aktuell, ein Diagramm über 15 Minuten, das die Latenz von Starlink und Router vergleicht, Histogramme der Latenzverteilung für beide und ein verständlicher Hinweis, was Latenz ist.",
      ],
    },
    rules: {
      label: "Netzwerkregeln",
      title: "Legen Sie Regeln für die Geräte in Ihrem Netzwerk fest.",
      body: [
        "Legen Sie für jedes Gerät oder eine ganze Gruppe auf einmal ein Datenlimit, einen Zeitplan oder einen Timer fest. Sind Daten oder Zeit aufgebraucht, pausiert Dishylink das Gerät für Sie und lässt es wieder online, sobald das nächste Zeitfenster beginnt.",
        "Verbinden Sie Ihr Starlink-Konto, und das Pausieren geschieht ganz von selbst.",
      ],
      bullets: [
        {
          term: "Datenlimits",
          detail:
            "Begrenzen Sie, was ein Gerät pro Tag, Woche, Monat oder Abrechnungszeitraum verbrauchen darf. Teilen Sie ein Kontingent in einer Gruppe, oder geben Sie jedem Gerät sein eigenes.",
        },
        {
          term: "Zeitpläne",
          detail:
            "Lassen Sie die Tablets der Kinder vor Schultagen von 16 bis 21 Uhr online und am Wochenende länger, alles in einer Regel.",
        },
        {
          term: "Timer",
          detail:
            "Geben Sie eine Stunde Zugang frei, oder bis zu einem ganzen Tag, und danach schaltet er sich von selbst ab.",
        },
      ],
      alts: [
        "Dishylinks Tab „Regeln“: ein Datenlimit, das sich eine Gruppe von Geräten teilt, mit Verbrauchsbalken und Rücksetzzeit, ein Zeitplan für die Geräte der Kinder an Wochentagen mit den Zeiten, in denen sie online sein dürfen, und ein ablaufender Ein-Stunden-Timer, daneben eine Schaltfläche zum Erstellen einer neuen Regel.",
      ],
    },
    alerts: {
      label: "Warnungen & Ereignisprotokoll",
      title: "Erfahren Sie sofort, wenn etwas ausfällt",
      body: [
        "Dishylink gibt eine Warnung aus, sobald Antenne oder Router nicht mehr antworten, überhitzen oder mit dem Wetter zu kämpfen haben, und hebt sie wieder auf, wenn das Problem vorbei ist. Jedes Ereignis landet in einem Protokoll, durch das Sie zurückblättern können, und eine Live-Statusliste zeigt den Zustand jeder Komponente, sobald er sich ändert.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Warnungen: aktive Warnungen für eine Antenne und einen Router, die nicht mehr antworten, und für Wetterstörungen; ein Ereignis- und Ausfallprotokoll mit WLAN-Bandwechseln, Starlink-Neustarts, einer Ping-Unterbrechung und einer Änderung der öffentlichen IP; ein Warnungsverlauf, der zeigt, wie lange jede Störung dauerte und wann sie aufgehoben wurde; und Statuslisten pro Komponente für Antenne und Router zu Temperatur, eindringendem Wasser, Motoren, Ethernet-Geschwindigkeit und Mesh-Zustand.",
      ],
    },
    controls: {
      label: "Steuerung",
      title: "Direkte Kontrolle über Ihre Starlink-Hardware.",
      body: [
        "Verwalten Sie die Konfiguration Ihrer Antenne und Ihres lokalen Netzwerks. Steuern Sie Wartung, Softwareupdates und Energieverwaltung ganz einfach, auf unterstützten Firmware-Versionen.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Einstellungen im Tab „Starlink“: Schneeschmelze, Ruhezeitplan, ein Zeitfenster für Softwareupdates nachts gegen 3 Uhr, das Aufschieben von Firmware-Updates, eine Schaltfläche zum Kopieren der Debugdaten und Wartungsaktionen, um die Hinderniskarte zurückzusetzen, die Antenne neu zu starten oder auf Werkseinstellungen zurückzusetzen.",
        "Der Tab „Router“ desselben Einstellungsbereichs: das Netzwerk StarL X mit seinen Bändern 2 GHz, 5 GHz und 5 GHz hoch, ein vertrauenswürdiger Mesh-Knoten, Router-Firmware und Land, Aktionen für Neustart und Werksreset sowie ein Abschnitt „Erweitert“ mit der IP-Adresse des Routers und eigenem DNS.",
      ],
    },
    notifications: {
      label: "Systembenachrichtigungen & Live-Durchsatz",
      title: "Live-Durchsatz und Benachrichtigungen, auch bei geschlossener App",
      body: [
        "Schalten Sie den Live-Durchsatz ein, und die aktuelle Download- und Upload-Rate erscheint in der macOS-Menüleiste oder unter Windows in einem schwebenden Widget, das Sie überall platzieren können. Schalten Sie Benachrichtigungen ein, und Warnungen kommen von macOS, Windows oder Ihrem Browser, wenn die App geschlossen ist – eine, wenn etwas ausfällt, und eine weitere, wenn es wieder läuft.",
      ],
      bullets: [],
      alts: [
        "Dishylink unter macOS: die aktuelle Download- und Upload-Rate in der Menüleiste und die Mitteilungszentrale voller Dishylink-Warnungen – Antenne und Router antworten nicht, Pings zum Starlink-Netzwerk schlagen fehl – und die passenden Entwarnungen, als sich alles wieder erholt hatte.",
      ],
    },
    satellite: {
      label: "Satelliten & Hinderniskarte",
      title: "Live-Satellitenkonstellation und Hindernis-Zeitraffer",
      body: [
        "Sehen Sie jeden Starlink-Satelliten über Ihnen und mit welchem Ihre Antenne kommuniziert, in einer interaktiven 3D-Szene in Echtzeit – und genau, wo Hindernisse die Himmelssicht und das Signal Ihrer Antenne blockieren.",
      ],
      bullets: [],
      alts: [
        "Dishylinks Live-Satellitenansicht: Starlink-Satelliten ziehen über eine 3D-Hinderniskuppel, der versorgende Satellit ist per Strahl mit der Antenne verbunden, ein Bereich zeigt 0,17 % verdeckten Himmel über 4,1 Stunden und 258 Satelliten über Ihnen, dazu ein Schieberegler für den Hindernis-Zeitraffer.",
      ],
    },
  },

  reviews: {
    badge: "Bewertungen",
    heading: "Beliebt bei Starlink-Nutzern.",
    rated: "Bewertet in {count} Rezensionen.",
    reviewers: "Rezensenten",
    reviewBy: "Bewertung von {name}",
    stars: "{count} von 5 Sternen",
    translatedFrom: "Aus dem {language} übersetzt",
    translated: "Übersetzt",
    showOriginal: "Original anzeigen",
    showTranslation: "Übersetzung anzeigen",
    supporter: "Unterstützer",
    anonymous: "Anonym",
    firefoxUser: "Firefox-Nutzer",
    pause: "Bewertungen anhalten",
    play: "Bewertungen abspielen",
    hint: "Jedes Gesicht ist ein echter Rezensent. Wählen Sie eines aus, um die Bewertung zu lesen.",
    leave: "Hinterlassen Sie eine Bewertung bei {stores}",
  },

  languages: {
    en: "Englischen",
    es: "Spanischen",
    fr: "Französischen",
    de: "Deutschen",
    pt: "Portugiesischen",
    it: "Italienischen",
  },

  get: {
    title: "Wählen Sie, wo Sie es nutzen möchten",
    intro:
      "Dasselbe Dashboard, dieselben Live-Werte, dieselben Warnungen, ganz gleich, wie Sie es betreiben.",
    source: "Oder {link} – es ist Open Source.",
    sourceLink: "aus dem Quellcode bauen",
  },

  download: {
    platform: "Plattform",
    architecture: "CPU-Architektur",
    browser: "Browser",
    version: "Version:",
    file: "Datei:",
    size: "Größe:",
    download: "Herunterladen",
    soon: "Demnächst",
    all: "Alle Downloads",
    universal: "Universal",
    store: "Store",
    platforms: {
      macos: "macOS",
      windows: "Windows",
      web: "Browser",
    },
    requirements: {
      macos: "macOS 12 oder neuer",
      windows: "Windows 10 oder neuer",
      web: "Chrome 144+, Edge, Firefox",
    },
  },

  press: {
    heading: "In der Presse",
    previous: "Zurück",
    next: "Weiter",
    article: "Artikel",
    forum: "Forenbeitrag",
    short: "Short",
    views: "{count} Aufrufe",
    translatedFrom: "Aus dem {language} übersetzt",
  },

  starlink: {
    title: "Noch kein Starlink?",
    body: "Bestellen Sie es über meinen Empfehlungslink. Es kostet Sie nichts extra und hilft, Dishylink kostenlos zu halten.",
    order: "Starlink bestellen",
    qrAlt: "QR-Code, der die Starlink-Bestellseite mit hinterlegter Empfehlung öffnet",
    scan: "Scannen, um auf dem Smartphone zu bestellen",
  },

  faq: {
    title: "Häufige Fragen",
    different: "Haben Sie eine andere Frage?",
    shoot: "Hier stellen",
    items: [
      {
        q: "Ist das eine offizielle Starlink-App?",
        a: "Nein. Dishylink ist ein inoffizielles, unabhängiges Projekt ohne Verbindung zu SpaceX oder Starlink. Starlink ist eine Marke von SpaceX.",
      },
      {
        q: "Braucht es ein Konto oder eine Internetverbindung?",
        a: "Nein. Dishylink kommuniziert über Ihr lokales Netzwerk direkt mit Antenne und Router und funktioniert daher auch während eines Ausfalls weiter – genau dann, wenn Sie sehen möchten, was passiert ist. Das Verbinden eines Starlink-Kontos ist optional, rein lesend und ergänzt nur Ihre Tarif- und Abrechnungsdaten aus der Cloud.",
      },
      {
        q: "Werden meine Telemetriedaten irgendwohin gesendet?",
        a: "Niemals. Alles, was die App aufzeichnet, wird auf Ihrem eigenen Rechner gespeichert und bleibt dort. Keine Cloud-Synchronisierung, keine Analysen, kein Tracking, keine Absturzberichte.",
      },
      {
        q: "Funktioniert es mit meiner Antenne?",
        a: "Die App liest die standardmäßige lokale API, die Starlink-Terminals in Ihrem Netzwerk bereitstellen, und zeigt die passende Hardware für Gen 1 bis Gen 3, Mini und die Performance-Kits an. Bei motorisierten Kits kommen zusätzlich Einklappen und Ausklappen hinzu.",
      },
      {
        q: "Was kostet es?",
        a: "Nichts. Es ist kostenlos und Open Source, ohne kostenpflichtige Stufe und ohne etwas, das hinter einer zurückgehalten wird.",
      },
    ],
    thanks:
      "Wenn es sich auf Ihrem Rechner bewährt, können Sie mir als Dankeschön {coffee} oder {sponsor}!",
    coffee: "einen Kaffee spendieren",
    sponsor: "das Projekt sponsern",
    schema: [
      {
        q: "Ist Dishylink eine offizielle Starlink-App?",
        a: "Nein. Dishylink ist ein inoffizielles, unabhängiges Projekt und ist nicht mit SpaceX oder Starlink verbunden, wird nicht von ihnen unterstützt und steht in keiner Beziehung zu ihnen.",
      },
      {
        q: "Braucht Dishylink ein Starlink-Konto oder eine Internetverbindung?",
        a: "Nein. Dishylink kommuniziert über Ihr lokales Netzwerk direkt mit Antenne und Router und funktioniert daher auch während eines Ausfalls weiter – genau dann, wenn Sie sehen möchten, was passiert ist. Die Anmeldung bei einem Starlink-Konto ist optional und rein lesend und ergänzt nur Ihre Tarif- und Abrechnungszahlen.",
      },
      {
        q: "Werden meine Telemetriedaten irgendwohin gesendet?",
        a: "Niemals. Alles, was Dishylink aufzeichnet, wird auf Ihrem eigenen Rechner gespeichert und bleibt dort. Es gibt keine Cloud-Synchronisierung, keine Analysen und keinerlei Tracking.",
      },
      {
        q: "Auf welchen Plattformen läuft Dishylink?",
        a: "Als native Desktop-App für macOS und Windows und als Browsererweiterung für Chrome, Edge und Firefox. Die Desktop-App ist diejenige, die rund um die Uhr aufzeichnet.",
      },
      {
        q: "Was kostet Dishylink?",
        a: "Nichts. Dishylink ist kostenlos und Open Source, ohne kostenpflichtige Stufe und ohne Funktion, die hinter einer zurückgehalten wird.",
      },
    ],
  },

  blog: {
    name: "Dishylink-Blog",
    metaTitle: "Dishylink-Blog: Starlink-Ratgeber und News",
    description:
      "Der Dishylink-Blog: Ratgeber, Anleitungen und News für Starlink-Nutzer, von den Apps für jede Plattform bis zu den Neuheiten von Starlink.",
    eyebrow: "Blog",
    heading: "Starlink-Ratgeber und News",
    intro:
      "Ratgeber, Anleitungen und News für Starlink-Nutzer: die Apps für jede Plattform, wie Sie die Werte Ihrer Antenne lesen und was es Neues von Starlink gibt.",
    search: "Artikel durchsuchen",
    topics: "Themen",
    all: "Alle",
    articleOne: "{count} Artikel",
    articleOther: "{count} Artikel",
    shownOf: "{shown} von {total}",
    emptyTitle: "Keine Artikel passen zu dieser Suche.",
    emptyBody: "Versuchen Sie ein anderes Wort, oder lassen Sie sich wieder alles anzeigen.",
    showAll: "Alle Artikel anzeigen",
    showMore: "Mehr anzeigen",
    topicNames: {
      Windows: "Windows",
      macOS: "macOS",
      Browser: "Browser",
      Docker: "Docker",
      Phone: "Smartphone",
      Desktop: "Desktop",
      Satellites: "Satelliten",
      News: "News",
    },
  },

  post: {
    titleSuffix: " — Dishylink",
    breadcrumb: "Brotkrümelnavigation",
    updated: "Aktualisiert am {date}",
    minutes: "{count} Min. Lesezeit",
    draft: "Entwurf",
    readArticle: "Artikel lesen",
    imageCredit: "Bildnachweis: {credit}",
    onThisPage: "Auf dieser Seite",
    pitch: "Die kostenlose Open-Source-App für Starlink auf Mac, Windows und im Browser.",
    download: "Herunterladen",
    keepReading: "Weiterlesen",
    allArticles: "Alle Artikel",
  },

  privacy: {
    title: "Datenschutzerklärung — Dishylink",
    description:
      "Was die Dishylink-App mit Ihren Daten macht: Alles, was sie misst, bleibt auf Ihrem Rechner, und das Verbinden eines Starlink-Kontos ist optional.",
  },

  changelog: {
    title: "Änderungsprotokoll — Dishylink",
    description: "Jede Dishylink-Version und was sich in ihr geändert hat.",
    eyebrow: "Änderungsprotokoll",
    heading: "Neu in Dishylink",
    intro: "Alle Versionen, die neueste zuerst, mit den Änderungen in jeder.",
  },

  review: {
    title: "Dishylink bewerten",
    description: "Sagen Sie anderen Starlink-Nutzern, was Sie von Dishylink halten.",
    heading: "Wie gefällt Ihnen Dishylink?",
    intro:
      "Wenn Dishylink Ihnen nützlich war, hinterlassen Sie bitte eine kurze Bewertung. Das dauert nur ein paar Sekunden und hilft anderen Starlink-Nutzern, die App zu finden.",
    rating: "Ihre Bewertung",
    starOne: "{count} Stern",
    starOther: "{count} Sterne",
    text: "Ihre Rezension",
    placeholder: "Was gefällt Ihnen daran?",
    name: "Name",
    optionalHint: "Optional, wird mit Ihrer Bewertung angezeigt",
    anonymous: "Anonym",
    country: "Land",
    noCountry: "Kein Land anzeigen",
    searchCountry: "Land suchen",
    noResults: "Keine Treffer",
    send: "Bewertung senden",
    thanksTitle: "Danke für Ihre Bewertung!",
    thanksBody: "Sie erscheint auf dishylink.com, sobald sie freigegeben ist.",
    pickRating: "Wählen Sie eine Sternebewertung.",
    writeWords: "Schreiben Sie ein paar Worte.",
    tooLong: "Schreiben Sie höchstens {max} Zeichen.",
    spam: "Spamprüfung fehlgeschlagen. Laden Sie die Seite neu und versuchen Sie es erneut.",
    invalid: "Ungültige Anfrage.",
    failed:
      "Ihre Bewertung konnte nicht gesendet werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
  },
};
