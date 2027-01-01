// Every string the site shows, in English. The other languages are typed against
// this object, so a key missing from any of them fails `astro check`.
//
// `{name}` marks a value filled in at render time; keep it, in whatever position
// the sentence needs. `**text**` marks the words a heading emphasises.

export const en = {
  meta: {
    homeTitle: "Dishylink — Starlink desktop app for Mac and Windows",
    homeDescription:
      "Dishylink is a free, open-source Starlink desktop app. Monitor speed, latency, alignment, power draw and obstructions live, and see what happened during an outage.",
    shareAlt:
      "Dishylink — monitor your Starlink's performance and health, shown on the app's dashboard.",
    organizationDescription:
      "Independent open-source project building Dishylink, a local-first monitoring app for Starlink. Not affiliated with, endorsed by or sponsored by SpaceX or Starlink.",
    rssTitle: "Dishylink blog",
    close: "Close",
  },

  language: {
    label: "Language",
  },

  nav: {
    primary: "Primary",
    features: "Features",
    reviews: "Reviews",
    blog: "Blog",
    faq: "FAQ",
    more: "More",
    privacy: "Privacy",
    changelog: "Changelog",
    contribute: "Contribute",
    orderStarlink: "Order Starlink",
    github: "Dishylink on GitHub",
    githubStars: "Dishylink on GitHub, {count} stars",
    x: "@daveyhert on X",
    theme: "Toggle colour theme",
    menu: "Menu",
  },

  sponsor: {
    coffee: "Buy Me a Coffee",
    github: "Become a GitHub Sponsor",
    patreon: "Become a Patreon",
  },

  jobmate: {
    new: "New",
    pitch: "We just launched Jobmate, your AI copilot for a faster, smarter job search.",
    cta: "Check it out",
    hide: "Hide this banner",
  },

  footer: {
    label: "Footer",
    features: "Features",
    reviews: "Reviews",
    privacy: "Privacy",
    changelog: "Changelog",
    faq: "FAQ",
    github: "GitHub",
    bug: "Report a bug",
    notice:
      "Dishylink is an unofficial, independent project. It is not affiliated with, endorsed by, or connected to SpaceX or Starlink, and Starlink is a trademark of Space Exploration Technologies Corp.",
  },

  figure: {
    open: "Open this image full size",
    play: "Play",
  },

  hero: {
    line1: "Your **Starlink** experience.",
    line2: "Now on **desktop**!",
    line3: "...because space-age internet deserves more than a mobile **app**.",
    intro:
      "Monitor the performance and health of your Starlink. Features live telemetry, obstruction map, speed test, latency, ping success, power draw, satellite tracking, events and outages log, alerts, and per-device data usage.",
    mac: "Download for Mac",
    windows: "Download for Windows",
    browser: "Download for Browser",
    note: "Free and open source · Nothing leaves your machine · Not affiliated with SpaceX",
    dashboardAlt:
      "The Dishylink dashboard: download, upload, latency, power draw, ping success and sky-obstruction tiles above live throughput, latency and power charts, with the 3D obstruction dome and an events and outages log alongside.",
  },

  featured: "Featured",
  features: "Features",

  sections: {
    alignment: {
      label: "Alignment",
      title: "Dish alignment you can act on.",
      body: [
        "Dishylink lets you see the desired target rotation and tilt of your dish to accurately fine-tune it for the strongest possible signal. Its visualized so you can see at a glance whether it's aligned, and the exact nudge in degrees when it isn't.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's alignment panel: rotation and tilt dials with orange needles inside their tolerance wedges, plus current rotation, boresight error, attitude uncertainty, satellites in view and the acceptable elevation range.",
      ],
    },
    speedtest: {
      label: "Speed test",
      title: "Settle it with a real speed test",
      body: [
        "A full speed test built into the app, on demand, so you can see what the link can handle. It measures against Cloudflare, so the figure is honest rather than flattering.",
      ],
      bullets: [
        {
          term: "Download, upload and latency",
          detail:
            "The three that matter, plus jitter and loss for the full picture of the link's health.",
        },
        {
          term: "Two ways to watch it",
          detail:
            "A Starlink-styled animation or a traditional gauge — same numbers, your choice of readout.",
        },
        {
          term: "Run it again anytime",
          detail:
            "One tap re-runs the test, so you can watch how the link holds up minute to minute.",
        },
      ],
      alts: [
        "Dishylink's speed test: 267.1 Mbps down, 37.6 Mbps up and 20 ms latency, with jitter and packet loss beneath, a Starlink-styled dish animation, and a run-again button. Measured against Cloudflare.",
      ],
    },
    network: {
      label: "Network & Nodes",
      title: "See every connected client device on your network",
      body: [
        "Dishylink lists every client the router can see, live and refreshed every five seconds — each named, tagged with its vendor and the band it's on. Open one for the full picture: status, signal strength and signal-to-noise, which node it's joined to, and its own live download and upload history.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's Network panel: twelve devices live from the router, refreshed every five seconds — a MacBook Pro, PS5, iPhones, a HomePod, a Hisense TV and several Govee lamps — each with its vendor and WiFi band, alongside a Nodes tab.",
        "A single device's detail in Dishylink: status, role, the router it's connected to, manufacturer, connection band, signal strength and signal-to-noise, above its own live download and upload throughput charts.",
      ],
    },
    data: {
      label: "Data usage",
      title: "Granular data usage visibility.",
      body: [
        "Every byte through the dish, split by download and upload, over any window from an hour to a month. Per-device totals name what is actually spending it — each client identified by name, vendor and type, with its own split for the billing month.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's data usage panel on the Local Session tab: 13.1 GB down, 2.4 GB up and 15.5 GB total, stacked hourly bars across twelve hours, and a Devices Usage list showing a MacBook Pro at 819.22 GB, two iPhones and other clients with their download and upload split for August 2026.",
        "The same panel on the Starlink billing tab: 3.05 TB of residential data against a 100 TB unlimited allowance, with daily bars across the March 6 to April 6 billing cycle and month tabs from February to August.",
      ],
    },
    power: {
      label: "Power usage",
      title: "Complete energy usage visibility.",
      body: [
        "Monitor your terminal's real-time power draw and historical energy breakdowns with high-fidelity and real-time graphs. Your terminal only remembers the last few minutes, so Dishylink records around the clock and keeps the total.",
        "Every total says how much of its period was actually recorded, so a gap never quietly pads the number.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's power draw panel: 59 W average and 46 W current, a live 15-minute draw chart peaking near 90 W, 0.015 kWh used over that window, and 0.421 kWh of total energy split into hourly bars across the last twelve hours.",
      ],
    },
    latency: {
      label: "Latency Analytics",
      title: "See whether the lag is Starlink or your router",
      body: [
        "The dish and the router each time their own round trip to the internet. Dishylink reads both and charts them together, so a spike shows whether the delay is coming from Starlink or from your router network.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's latency detail: 30 ms average and 23 ms current, a 15-minute chart comparing Starlink and router latency, latency distribution histograms for each, and a plain-English note explaining what latency is.",
      ],
    },
    rules: {
      label: "Network rules",
      title: "Set rules for devices on your network.",
      body: [
        "Set a data limit, a schedule or a timer on any device, or on a whole group at once. When the data or time runs out, Dishylink pauses it for you, then lets it back on when the next window opens.",
        "Connect your Starlink account and the pausing happens on its own.",
      ],
      bullets: [
        {
          term: "Data limits",
          detail:
            "Cap what a device can use per day, week, month or billing cycle. Share one allowance across a group, or give each device its own.",
        },
        {
          term: "Schedules",
          detail:
            "Keep the kids' tablets online from 4 to 9 on school nights and longer at weekends, all in one rule.",
        },
        {
          term: "Timers",
          detail: "Hand out an hour of access, or up to a full day, and it switches off by itself.",
        },
      ],
      alts: [
        "Dishylink's Network Rules tab: a data limit shared across a group of devices with its usage bar and reset time, a weekday schedule for the kids' devices with the hours they can be online, and a one-hour timer counting down, beside a button to create a new rule.",
      ],
    },
    alerts: {
      label: "Alerts & Event Log",
      title: "Know the moment something breaks",
      body: [
        "Dishylink raises an alert the moment the dish or router stops answering, overheats or runs into weather, and clears it once the problem passes. Every event lands in a log you can scroll back through, and a live status list shows the health of each component as it changes.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's alerting: active alerts for a dish and router that have stopped answering and for weather interference; an events and outages log listing WiFi band switches, Starlink boots, a ping interruption and a public IP change; an alert history showing how long each fault lasted and when it cleared; and per-component status lists for the dish and router covering temperature, water ingress, motors, Ethernet speed and mesh health.",
      ],
    },
    controls: {
      label: "Control settings",
      title: "Direct control of your Starlink hardware.",
      body: [
        "Manage configuration for your dish and local network. Control routine maintenance, software updates, and power management with ease on supported firmware versions.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's settings on the Starlink tab: snow melt, sleep schedule, a software update window set to overnight around 3 AM, firmware deferral, a debug data copy button, and maintenance actions to reset the obstruction map, reboot the dish or factory reset it.",
        "The Router tab of the same settings panel: the StarL X network with its 2 GHz, 5 GHz and 5 GHz hi bands, a trusted mesh node, router firmware and country, reboot and factory reset actions, and an Advanced section with the router IP address and custom DNS.",
      ],
    },
    notifications: {
      label: "OS Notifications & Live Throughput",
      title: "Live throughput and notifications that work with the app closed",
      body: [
        "Turn live throughput on and the live download and upload rate sits in the macOS menu bar, or in a floating widget you can park anywhere on Windows. Turn notifications on and alerts come from macOS, Windows or your browser when app is closed — one when something breaks, another when it clears.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink in macOS: the live down and up rate in the menu bar, and Notification Center stacked with Dishylink alerts — the dish and router not answering, pings to the Starlink network failing, and the matching cleared notifications as each recovered.",
      ],
    },
    satellite: {
      label: "Satellite & Obstruction Map",
      title: "Live satellite constellation and obstruction time-lapse",
      body: [
        "See every Starlink satellite overhead, and which one your dish is communicating with, in a real-time interactive 3D scene — plus exactly where obstructions are blocking your dish's sky view and signal.",
      ],
      bullets: [] as { term: string; detail: string }[],
      alts: [
        "Dishylink's live satellite view: Starlink satellites drifting across the sky above a 3D obstruction dome, with the serving satellite beamed to the dish, a panel reading 0.17% sky obstructed over 4.1 hours and 258 satellites overhead, and an obstruction time-lapse scrubber.",
      ],
    },
  },

  reviews: {
    badge: "Reviews",
    heading: "Loved by Starlink owners.",
    rated: "Rated from {count} reviews.",
    reviewers: "Reviewers",
    reviewBy: "Review by {name}",
    stars: "{count} out of 5 stars",
    translatedFrom: "Translated from {language}",
    translated: "Translated",
    showOriginal: "Show original",
    showTranslation: "Show translation",
    supporter: "Supporter",
    anonymous: "Anonymous",
    firefoxUser: "Firefox user",
    pause: "Pause reviews",
    play: "Play reviews",
    hint: "Every face is a real reviewer. Pick one to read theirs.",
    leave: "Leave a review on {stores}",
  },

  /** Language names as a reader of this language would write them. */
  languages: {
    en: "English",
    es: "Spanish",
    fr: "French",
    de: "German",
    pt: "Portuguese",
    it: "Italian",
  },

  get: {
    title: "Pick where you want it",
    intro: "Same dashboard, same live readings, same alerts, either way you run it.",
    source: "Or {link} — it's open-source.",
    sourceLink: "build it from source",
  },

  download: {
    platform: "Platform",
    architecture: "CPU architecture",
    browser: "Browser",
    version: "Version:",
    file: "File:",
    size: "Size:",
    download: "Download",
    soon: "Coming soon",
    all: "All downloads",
    universal: "Universal",
    store: "Store",
    platforms: {
      macos: "macOS",
      windows: "Windows",
      web: "Browser",
    },
    requirements: {
      macos: "macOS 12 or later",
      windows: "Windows 10 or later",
      web: "Chrome 144+, Edge, Firefox",
    },
  },

  press: {
    heading: "In the press",
    previous: "Previous",
    next: "Next",
    article: "Article",
    forum: "Forum post",
    short: "Short",
    views: "{count} views",
    translatedFrom: "Translated from {language}",
  },

  starlink: {
    title: "Don't have a Starlink yet?",
    body: "Order one through my referral link. It costs you nothing extra and helps keep Dishylink free.",
    order: "Order Starlink",
    qrAlt: "QR code that opens the Starlink order page with the referral applied",
    scan: "Scan to order on your phone",
  },

  faq: {
    title: "Frequently asked questions",
    different: "Got a different question?",
    shoot: "Shoot here",
    items: [
      {
        q: "Is this an official Starlink app?",
        a: "No. Dishylink is an unofficial, independent project with no affiliation to SpaceX or Starlink. Starlink is a trademark of SpaceX.",
      },
      {
        q: "Does it need an account or an internet connection?",
        a: "No. Dishylink talks to your dish and router directly over your local network, so it keeps working during an outage — which is exactly when you want to see what happened. Connecting a Starlink account is optional, read-only, and only adds your plan and billing data from the cloud.",
      },
      {
        q: "Is my telemetry sent anywhere?",
        a: "Never. Everything it records is written to your own machine and stays there. No cloud sync, no analytics, no tracking, no crash reporting.",
      },
      {
        q: "Will it work with my dish?",
        a: "It reads the standard local API that Starlink terminals serve on your network, and renders the right hardware for Gen 1 through Gen 3, Mini and the Performance kits. Motorised kits additionally get stow and unstow.",
      },
      {
        q: "What does it cost?",
        a: "Nothing. It is free and open source, with no paid tier and nothing held back behind one.",
      },
    ],
    thanks: "If it earns its place on your machine, you can {coffee} or {sponsor} as a thank you!",
    coffee: "buy me a coffee",
    sponsor: "sponsor the project",
    /** The FAQ as search engines read it (structured data on the home page). */
    schema: [
      {
        q: "Is Dishylink an official Starlink app?",
        a: "No. Dishylink is an unofficial, independent project and is not affiliated with, endorsed by or connected to SpaceX or Starlink.",
      },
      {
        q: "Does Dishylink need a Starlink account or an internet connection?",
        a: "No. Dishylink talks to your dish and router directly over your local network, so it keeps working during an outage — which is exactly when you want to see what happened. Signing in to a Starlink account is optional and read-only, and only adds your plan and billing figures.",
      },
      {
        q: "Is my telemetry sent anywhere?",
        a: "Never. Everything Dishylink records is written to your own machine and stays there. There is no cloud sync, no analytics and no tracking of any kind.",
      },
      {
        q: "Which platforms does Dishylink run on?",
        a: "A native desktop app for macOS and Windows, and a browser extension for Chrome, Edge and Firefox. The desktop app is the one that records around the clock.",
      },
      {
        q: "How much does Dishylink cost?",
        a: "Nothing. Dishylink is free and open source, with no paid tier and no feature held back behind one.",
      },
    ],
  },

  blog: {
    name: "Dishylink Blog",
    metaTitle: "Dishylink Blog: Starlink guides and news",
    description:
      "The Dishylink blog: guides, how-tos and news for Starlink owners, from the apps you can use on every platform to what is new from Starlink.",
    eyebrow: "Blog",
    heading: "Starlink guides and news",
    intro:
      "Guides, how-tos and news for Starlink owners: the apps for every platform, how to read your dish, and what is new from Starlink.",
    search: "Search articles",
    topics: "Topics",
    all: "All",
    articleOne: "{count} article",
    articleOther: "{count} articles",
    shownOf: "{shown} of {total}",
    emptyTitle: "No articles match that search.",
    emptyBody: "Try a different word, or see everything again.",
    showAll: "Show all articles",
    showMore: "Show more",
    topicNames: {
      Windows: "Windows",
      macOS: "macOS",
      Browser: "Browser",
      Docker: "Docker",
      Phone: "Phone",
      Desktop: "Desktop",
      Satellites: "Satellites",
      News: "News",
    } as Record<string, string>,
  },

  post: {
    titleSuffix: " — Dishylink",
    breadcrumb: "Breadcrumb",
    updated: "Updated {date}",
    minutes: "{count} min read",
    draft: "Draft",
    readArticle: "Read article",
    imageCredit: "Image Credit: {credit}",
    onThisPage: "On this page",
    pitch: "The free, open-source Starlink app for Mac, Windows and browsers.",
    download: "Download",
    keepReading: "Keep reading",
    allArticles: "All articles",
  },

  privacy: {
    title: "Privacy policy — Dishylink",
    description:
      "What the Dishylink app does with your data: everything it measures stays on your machine, and connecting a Starlink account is optional.",
  },

  changelog: {
    title: "Changelog — Dishylink",
    description: "Every Dishylink release and what changed in it.",
    eyebrow: "Changelog",
    heading: "What's new in Dishylink",
    intro: "Every release, newest first, with what changed in each one.",
  },

  review: {
    title: "Review Dishylink",
    description: "Tell other Starlink owners what you think of Dishylink.",
    heading: "How's Dishylink working for you?",
    intro:
      "If Dishylink has been useful to you, please leave a quick review. It only takes a few seconds and helps other Starlink owners find it.",
    rating: "Your rating",
    starOne: "{count} star",
    starOther: "{count} stars",
    text: "Your review",
    placeholder: "What do you like about it?",
    name: "Name",
    optionalHint: "Optional, shown with your review",
    anonymous: "Anonymous",
    country: "Country",
    noCountry: "Don't show a country",
    searchCountry: "Search countries",
    noResults: "No results",
    send: "Send review",
    thanksTitle: "Thanks for your review!",
    thanksBody: "It will appear on dishylink.com once it's approved.",
    pickRating: "Pick a star rating.",
    writeWords: "Write a few words.",
    tooLong: "Write up to {max} characters.",
    spam: "Spam check failed. Reload and try again.",
    invalid: "Invalid request.",
    failed: "Couldn't send your review. Check your connection and try again.",
  },
};

export type Dictionary = typeof en;
