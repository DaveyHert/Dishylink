import type { Dictionary } from "./en";

export const fr: Dictionary = {
  meta: {
    homeTitle: "Dishylink — Application de bureau Starlink pour Mac et Windows",
    homeDescription:
      "Dishylink est une application de bureau gratuite et open source pour Starlink. Suivez débit, latence, alignement, consommation et obstructions en direct, et chaque panne.",
    shareAlt:
      "Dishylink : surveillez les performances et l'état de votre Starlink, affichés sur le tableau de bord de l'application.",
    organizationDescription:
      "Projet open source indépendant qui développe Dishylink, une application de surveillance pour Starlink qui fonctionne en local. Sans affiliation, approbation ni parrainage de SpaceX ou de Starlink.",
    rssTitle: "Blog Dishylink",
    close: "Fermer",
  },

  language: {
    label: "Langue",
  },

  nav: {
    primary: "Principale",
    features: "Fonctionnalités",
    reviews: "Avis",
    blog: "Blog",
    faq: "FAQ",
    more: "Plus",
    privacy: "Confidentialité",
    changelog: "Journal des modifications",
    contribute: "Contribuer",
    orderStarlink: "Commander Starlink",
    github: "Dishylink sur GitHub",
    githubStars: "Dishylink sur GitHub, {count} étoiles",
    x: "@daveyhert sur X",
    theme: "Changer le thème de couleur",
    menu: "Menu",
  },

  sponsor: {
    coffee: "Offrez-moi un café",
    github: "Devenir sponsor GitHub",
    patreon: "Devenir membre Patreon",
  },

  jobmate: {
    new: "Nouveau",
    pitch:
      "Nous venons de lancer Jobmate, votre copilote IA pour une recherche d'emploi plus rapide et plus efficace.",
    cta: "Découvrir",
    hide: "Masquer cette bannière",
  },

  footer: {
    label: "Pied de page",
    features: "Fonctionnalités",
    reviews: "Avis",
    privacy: "Confidentialité",
    changelog: "Journal des modifications",
    faq: "FAQ",
    github: "GitHub",
    bug: "Signaler un bug",
    notice:
      "Dishylink est un projet indépendant et non officiel. Il n'est ni affilié à SpaceX ou à Starlink, ni approuvé par eux, ni lié à eux, et Starlink est une marque de Space Exploration Technologies Corp.",
  },

  figure: {
    open: "Ouvrir cette image en taille réelle",
    play: "Lire",
  },

  hero: {
    line1: "Votre expérience **Starlink**.",
    line2: "Désormais sur **ordinateur** !",
    line3: "...parce qu'un Internet de l'ère spatiale mérite mieux qu'une simple **appli** mobile.",
    intro:
      "Surveillez les performances et l'état de votre Starlink. Télémétrie en direct, carte des obstructions, test de débit, latence, pings réussis, consommation, suivi des satellites, journal des événements et des pannes, alertes et utilisation des données par appareil.",
    mac: "Télécharger pour Mac",
    windows: "Télécharger pour Windows",
    browser: "Télécharger pour navigateur",
    note: "Gratuit et open source · Rien ne quitte votre machine · Non affilié à SpaceX",
    dashboardAlt:
      "Le tableau de bord de Dishylink : tuiles de téléchargement, d'envoi, de latence, de consommation, de pings réussis et d'obstruction du ciel au-dessus des graphiques en direct de débit, de latence et de consommation, avec le dôme d'obstructions en 3D et un journal des événements et des pannes à côté.",
  },

  featured: "À la une",
  features: "Fonctionnalités",

  sections: {
    alignment: {
      label: "Alignement",
      title: "Un alignement de l'antenne sur lequel agir.",
      body: [
        "Dishylink vous montre la rotation et l'inclinaison cibles de votre antenne pour l'ajuster avec précision et obtenir le meilleur signal possible. Tout est représenté visuellement : vous voyez d'un coup d'œil si elle est alignée et, si ce n'est pas le cas, de combien de degrés exactement la corriger.",
      ],
      bullets: [],
      alts: [
        "Le panneau d'alignement de Dishylink : cadrans de rotation et d'inclinaison avec des aiguilles orange dans leurs zones de tolérance, ainsi que la rotation actuelle, l'erreur de visée, l'incertitude d'attitude, les satellites en vue et la plage d'élévation acceptable.",
      ],
    },
    speedtest: {
      label: "Test de débit",
      title: "Tranchez avec un vrai test de débit",
      body: [
        "Un test de débit complet intégré à l'application, à la demande, pour voir ce que votre liaison peut encaisser. Il mesure vers Cloudflare, donc le résultat est honnête plutôt que flatteur.",
      ],
      bullets: [
        {
          term: "Téléchargement, envoi et latence",
          detail:
            "Les trois mesures qui comptent, plus la gigue et la perte de paquets pour un portrait complet de la santé de la liaison.",
        },
        {
          term: "Deux façons de le suivre",
          detail:
            "Une animation aux couleurs de Starlink ou une jauge classique : les mêmes chiffres, l'affichage de votre choix.",
        },
        {
          term: "Relancez-le quand vous voulez",
          detail:
            "Un seul geste relance le test, pour voir comment la liaison tient d'une minute à l'autre.",
        },
      ],
      alts: [
        "Le test de débit de Dishylink : 267,1 Mbit/s en téléchargement, 37,6 Mbit/s en envoi et 20 ms de latence, avec la gigue et la perte de paquets en dessous, une animation d'antenne aux couleurs de Starlink et un bouton pour relancer. Mesuré vers Cloudflare.",
      ],
    },
    network: {
      label: "Réseau et nœuds",
      title: "Voyez chaque appareil connecté à votre réseau",
      body: [
        "Dishylink liste tous les clients que le routeur voit, en direct et actualisés toutes les cinq secondes, chacun avec son nom, son fabricant et la bande sur laquelle il se trouve. Ouvrez-en un pour tout voir : état, puissance du signal et rapport signal/bruit, nœud auquel il est relié, et son propre historique de téléchargement et d'envoi en direct.",
      ],
      bullets: [],
      alts: [
        "Le panneau Réseau de Dishylink : douze appareils en direct depuis le routeur, actualisés toutes les cinq secondes (un MacBook Pro, une PS5, des iPhone, un HomePod, une TV Hisense et plusieurs lampes Govee), chacun avec son fabricant et sa bande Wi-Fi, à côté d'un onglet Nœuds.",
        "Le détail d'un appareil dans Dishylink : état, rôle, routeur auquel il est connecté, fabricant, bande de connexion, puissance du signal et rapport signal/bruit, au-dessus de ses propres graphiques de débit en direct en téléchargement et en envoi.",
      ],
    },
    data: {
      label: "Utilisation des données",
      title: "Une vision détaillée de l'utilisation des données.",
      body: [
        "Chaque octet qui passe par l'antenne, réparti entre téléchargement et envoi, sur n'importe quelle période d'une heure à un mois. Les totaux par appareil montrent ce qui consomme vraiment : chaque client est identifié par son nom, son fabricant et son type, avec sa propre répartition sur le mois de facturation.",
      ],
      bullets: [],
      alts: [
        "Le panneau Utilisation des données de Dishylink sur l'onglet Session locale : 13,1 Go en téléchargement, 2,4 Go en envoi et 15,5 Go au total, des barres horaires empilées sur douze heures, et une liste Utilisation par appareil montrant un MacBook Pro à 819,22 Go, deux iPhone et d'autres clients avec leur répartition téléchargement/envoi pour août 2026.",
        "Le même panneau sur l'onglet Facturation Starlink : 3,05 To de données résidentielles sur un forfait illimité de 100 To, avec des barres quotidiennes sur le cycle de facturation du 6 mars au 6 avril et des onglets mensuels de février à août.",
      ],
    },
    power: {
      label: "Consommation électrique",
      title: "Une vision complète de la consommation d'énergie.",
      body: [
        "Suivez la consommation en temps réel de votre terminal et l'historique détaillé de son énergie grâce à des graphiques précis et en temps réel. Votre terminal ne garde en mémoire que les dernières minutes, alors Dishylink enregistre en permanence et conserve le total.",
        "Chaque total indique quelle part de sa période a réellement été enregistrée, pour qu'un trou ne gonfle jamais le chiffre en douce.",
      ],
      bullets: [],
      alts: [
        "Le panneau Consommation de Dishylink : 59 W en moyenne et 46 W actuellement, un graphique de consommation en direct sur 15 minutes avec un pic proche de 90 W, 0,015 kWh consommés sur cette période, et 0,421 kWh d'énergie totale répartis en barres horaires sur les douze dernières heures.",
      ],
    },
    latency: {
      label: "Analyse de la latence",
      title: "Sachez si le retard vient de Starlink ou de votre routeur",
      body: [
        "L'antenne et le routeur mesurent chacun leur propre aller-retour vers Internet. Dishylink lit les deux et les trace ensemble, pour qu'un pic montre si le retard vient de Starlink ou du réseau de votre routeur.",
      ],
      bullets: [],
      alts: [
        "Le détail de la latence dans Dishylink : 30 ms en moyenne et 23 ms actuellement, un graphique sur 15 minutes comparant la latence Starlink et celle du routeur, des histogrammes de répartition de la latence pour chacun, et une note en langage clair expliquant ce qu'est la latence.",
      ],
    },
    rules: {
      label: "Règles réseau",
      title: "Fixez des règles pour les appareils de votre réseau.",
      body: [
        "Définissez une limite de données, un horaire ou un minuteur sur n'importe quel appareil, ou sur tout un groupe d'un coup. Quand les données ou le temps sont épuisés, Dishylink le met en pause pour vous, puis le laisse revenir à l'ouverture de la plage suivante.",
        "Connectez votre compte Starlink et la mise en pause se fait toute seule.",
      ],
      bullets: [
        {
          term: "Limites de données",
          detail:
            "Plafonnez ce qu'un appareil peut utiliser par jour, semaine, mois ou cycle de facturation. Partagez un quota entre un groupe, ou donnez à chaque appareil le sien.",
        },
        {
          term: "Horaires",
          detail:
            "Gardez les tablettes des enfants en ligne de 16 h à 21 h les soirs d'école et plus longtemps le week-end, le tout dans une seule règle.",
        },
        {
          term: "Minuteurs",
          detail:
            "Accordez une heure d'accès, ou jusqu'à une journée entière, et l'accès se coupe tout seul.",
        },
      ],
      alts: [
        "L'onglet Règles de l'écran Réseau de Dishylink : une limite de données partagée par un groupe d'appareils avec sa barre d'utilisation et son heure de réinitialisation, un horaire en semaine pour les appareils des enfants avec les heures où ils peuvent être en ligne, et un minuteur d'une heure en cours de décompte, à côté d'un bouton pour créer une nouvelle règle.",
      ],
    },
    alerts: {
      label: "Alertes et journal des événements",
      title: "Soyez prévenu dès que quelque chose lâche",
      body: [
        "Dishylink déclenche une alerte dès que l'antenne ou le routeur ne répond plus, surchauffe ou subit la météo, et la lève une fois le problème passé. Chaque événement est consigné dans un journal que vous pouvez remonter, et une liste d'état en direct montre la santé de chaque composant au fil de ses changements.",
      ],
      bullets: [],
      alts: [
        "Les alertes de Dishylink : des alertes actives pour une antenne et un routeur qui ne répondent plus et pour des interférences météo ; un journal des événements et des pannes listant des changements de bande Wi-Fi, des démarrages de Starlink, une interruption de ping et un changement d'adresse IP publique ; un historique des alertes indiquant combien de temps chaque panne a duré et quand elle a pris fin ; et des listes d'état par composant pour l'antenne et le routeur couvrant la température, les infiltrations d'eau, les moteurs, la vitesse Ethernet et la santé du maillage.",
      ],
    },
    controls: {
      label: "Paramètres de contrôle",
      title: "Un contrôle direct de votre matériel Starlink.",
      body: [
        "Gérez la configuration de votre antenne et de votre réseau local. Pilotez facilement la maintenance courante, les mises à jour logicielles et la gestion de l'alimentation sur les versions de micrologiciel prises en charge.",
      ],
      bullets: [],
      alts: [
        "Les paramètres de Dishylink sur l'onglet Starlink : fonte de la neige, horaire de veille, une plage de mise à jour logicielle réglée sur la nuit vers 3 h, le report du micrologiciel, un bouton pour copier les données de débogage, et des actions de maintenance pour réinitialiser la carte des obstructions, redémarrer l'antenne ou la réinitialiser aux réglages d'usine.",
        "L'onglet Routeur du même panneau de paramètres : le réseau StarL X avec ses bandes 2 GHz, 5 GHz et 5 GHz haute, un nœud maillé approuvé, le micrologiciel et le pays du routeur, les actions de redémarrage et de réinitialisation d'usine, et une section Avancé avec l'adresse IP du routeur et le DNS personnalisé.",
      ],
    },
    notifications: {
      label: "Notifications système et débit en direct",
      title: "Un débit en direct et des notifications qui fonctionnent application fermée",
      body: [
        "Activez le débit en direct et les débits de téléchargement et d'envoi s'affichent dans la barre des menus de macOS, ou dans un widget flottant que vous pouvez placer n'importe où sous Windows. Activez les notifications et les alertes arrivent de macOS, de Windows ou de votre navigateur quand l'application est fermée : une quand quelque chose lâche, une autre quand tout rentre dans l'ordre.",
      ],
      bullets: [],
      alts: [
        "Dishylink sous macOS : les débits de téléchargement et d'envoi en direct dans la barre des menus, et le Centre de notifications rempli d'alertes Dishylink (l'antenne et le routeur qui ne répondent plus, les pings vers le réseau Starlink qui échouent) puis des notifications de rétablissement correspondantes à mesure que chacun revenait.",
      ],
    },
    satellite: {
      label: "Satellites et carte des obstructions",
      title: "La constellation de satellites en direct et l'évolution des obstructions",
      body: [
        "Voyez chaque satellite Starlink au-dessus de vous, et celui avec lequel votre antenne communique, dans une scène 3D interactive en temps réel, ainsi que l'endroit exact où des obstructions bloquent la vue du ciel et le signal de votre antenne.",
      ],
      bullets: [],
      alts: [
        "La vue satellite en direct de Dishylink : des satellites Starlink traversent le ciel au-dessus d'un dôme d'obstructions en 3D, avec un faisceau entre le satellite en service et l'antenne, un panneau indiquant 0,17 % de ciel obstrué sur 4,1 heures et 258 satellites au-dessus de vous, et une barre de défilement de l'évolution des obstructions.",
      ],
    },
  },

  reviews: {
    badge: "Avis",
    heading: "Adopté par les utilisateurs de Starlink.",
    rated: "Noté d'après {count} avis.",
    reviewers: "Auteurs des avis",
    reviewBy: "Avis de {name}",
    stars: "{count} étoiles sur 5",
    translatedFrom: "Traduit {language}",
    translated: "Traduit",
    showOriginal: "Afficher l'original",
    showTranslation: "Afficher la traduction",
    supporter: "Soutien",
    anonymous: "Anonyme",
    firefoxUser: "Utilisateur de Firefox",
    pause: "Mettre les avis en pause",
    play: "Lire les avis",
    hint: "Chaque visage correspond à un vrai avis. Choisissez-en un pour le lire.",
    leave: "Laissez un avis sur {stores}",
  },

  /** Language names as a reader of this language would write them. */
  languages: {
    en: "de l'anglais",
    es: "de l'espagnol",
    fr: "du français",
    de: "de l'allemand",
    pt: "du portugais",
    it: "de l'italien",
  },

  get: {
    title: "Choisissez où l'installer",
    intro:
      "Le même tableau de bord, les mêmes mesures en direct, les mêmes alertes, quelle que soit la façon dont vous l'utilisez.",
    source: "Ou {link} : c'est open source.",
    sourceLink: "compilez-le depuis les sources",
  },

  download: {
    platform: "Plateforme",
    architecture: "Architecture du processeur",
    browser: "Navigateur",
    version: "Version :",
    file: "Fichier :",
    size: "Taille :",
    download: "Télécharger",
    soon: "Bientôt disponible",
    all: "Tous les téléchargements",
    universal: "Universal",
    store: "Boutique",
    platforms: {
      macos: "macOS",
      windows: "Windows",
      web: "Navigateur",
    },
    requirements: {
      macos: "macOS 12 ou version ultérieure",
      windows: "Windows 10 ou version ultérieure",
      web: "Chrome 144+, Edge, Firefox",
    },
  },

  press: {
    heading: "Dans la presse",
    previous: "Précédent",
    next: "Suivant",
    article: "Article",
    forum: "Message de forum",
    short: "Short",
    views: "{count} vues",
    translatedFrom: "Traduit {language}",
  },

  starlink: {
    title: "Vous n'avez pas encore Starlink ?",
    body: "Commandez-le via mon lien de parrainage. Cela ne vous coûte rien de plus et aide Dishylink à rester gratuit.",
    order: "Commander Starlink",
    qrAlt: "QR code qui ouvre la page de commande Starlink avec le parrainage appliqué",
    scan: "Scannez pour commander sur votre téléphone",
  },

  faq: {
    title: "Questions fréquentes",
    different: "Vous avez une autre question ?",
    shoot: "Posez-la ici",
    items: [
      {
        q: "S'agit-il d'une application Starlink officielle ?",
        a: "Non. Dishylink est un projet indépendant et non officiel, sans aucune affiliation à SpaceX ou à Starlink. Starlink est une marque de SpaceX.",
      },
      {
        q: "Faut-il un compte ou une connexion Internet ?",
        a: "Non. Dishylink communique directement avec votre antenne et votre routeur via votre réseau local, il continue donc de fonctionner pendant une panne, c'est-à-dire précisément quand vous voulez savoir ce qui s'est passé. Connecter un compte Starlink est facultatif, en lecture seule, et ajoute seulement les données de votre forfait et de votre facturation depuis le cloud.",
      },
      {
        q: "Ma télémétrie est-elle envoyée quelque part ?",
        a: "Jamais. Tout ce qu'il enregistre est écrit sur votre propre machine et y reste. Pas de synchronisation dans le cloud, pas d'outil d'analyse, pas de pistage, pas de rapports de plantage.",
      },
      {
        q: "Fonctionnera-t-il avec mon antenne ?",
        a: "Il lit l'API locale standard que les terminaux Starlink exposent sur votre réseau, et affiche le bon matériel pour les générations 1 à 3, la Mini et les kits Performance. Les kits motorisés bénéficient en plus du repli et du déploiement.",
      },
      {
        q: "Combien ça coûte ?",
        a: "Rien. Il est gratuit et open source, sans offre payante et sans rien de réservé à une telle offre.",
      },
    ],
    thanks:
      "S'il a gagné sa place sur votre machine, vous pouvez {coffee} ou {sponsor} pour dire merci !",
    coffee: "m'offrir un café",
    sponsor: "soutenir le projet",
    /** The FAQ as search engines read it (structured data on the home page). */
    schema: [
      {
        q: "Dishylink est-il une application Starlink officielle ?",
        a: "Non. Dishylink est un projet indépendant et non officiel ; il n'est ni affilié à SpaceX ou à Starlink, ni approuvé par eux, ni lié à eux.",
      },
      {
        q: "Dishylink a-t-il besoin d'un compte Starlink ou d'une connexion Internet ?",
        a: "Non. Dishylink communique directement avec votre antenne et votre routeur via votre réseau local, il continue donc de fonctionner pendant une panne, c'est-à-dire précisément quand vous voulez savoir ce qui s'est passé. Se connecter à un compte Starlink est facultatif et en lecture seule, et ajoute seulement les chiffres de votre forfait et de votre facturation.",
      },
      {
        q: "Ma télémétrie est-elle envoyée quelque part ?",
        a: "Jamais. Tout ce que Dishylink enregistre est écrit sur votre propre machine et y reste. Il n'y a ni synchronisation dans le cloud, ni outil d'analyse, ni pistage d'aucune sorte.",
      },
      {
        q: "Sur quelles plateformes Dishylink fonctionne-t-il ?",
        a: "Une application de bureau native pour macOS et Windows, et une extension de navigateur pour Chrome, Edge et Firefox. C'est l'application de bureau qui enregistre en permanence.",
      },
      {
        q: "Combien coûte Dishylink ?",
        a: "Rien. Dishylink est gratuit et open source, sans offre payante et sans aucune fonctionnalité réservée à une telle offre.",
      },
    ],
  },

  blog: {
    name: "Blog Dishylink",
    metaTitle: "Blog Dishylink : guides et actualités Starlink",
    description:
      "Le blog Dishylink : guides, tutoriels et actualités pour les utilisateurs de Starlink, des applications disponibles sur chaque plateforme aux nouveautés de Starlink.",
    eyebrow: "Blog",
    heading: "Guides et actualités Starlink",
    intro:
      "Guides, tutoriels et actualités pour les utilisateurs de Starlink : les applications pour chaque plateforme, comment lire les données de votre antenne, et les nouveautés de Starlink.",
    search: "Rechercher des articles",
    topics: "Thèmes",
    all: "Tous",
    articleOne: "{count} article",
    articleOther: "{count} articles",
    shownOf: "{shown} sur {total}",
    emptyTitle: "Aucun article ne correspond à cette recherche.",
    emptyBody: "Essayez un autre mot, ou affichez de nouveau tous les articles.",
    showAll: "Afficher tous les articles",
    showMore: "Afficher plus",
    topicNames: {
      Windows: "Windows",
      macOS: "macOS",
      Browser: "Navigateur",
      Docker: "Docker",
      Phone: "Téléphone",
      Desktop: "Ordinateur",
      Satellites: "Satellites",
      News: "Actualités",
    },
  },

  post: {
    titleSuffix: " — Dishylink",
    breadcrumb: "Fil d'Ariane",
    updated: "Mis à jour le {date}",
    minutes: "{count} min de lecture",
    draft: "Brouillon",
    readArticle: "Lire l'article",
    imageCredit: "Crédit image : {credit}",
    onThisPage: "Sur cette page",
    pitch: "L'application Starlink gratuite et open source pour Mac, Windows et navigateurs.",
    download: "Télécharger",
    keepReading: "À lire aussi",
    allArticles: "Tous les articles",
  },

  privacy: {
    title: "Politique de confidentialité — Dishylink",
    description:
      "Ce que l'application Dishylink fait de vos données : tout ce qu'elle mesure reste sur votre machine, et la connexion d'un compte Starlink est facultative.",
  },

  changelog: {
    title: "Journal des modifications — Dishylink",
    description: "Chaque version de Dishylink et ce qui a changé.",
    eyebrow: "Journal des modifications",
    heading: "Les nouveautés de Dishylink",
    intro:
      "Toutes les versions, de la plus récente à la plus ancienne, avec ce qui a changé à chacune.",
  },

  review: {
    title: "Donner votre avis sur Dishylink",
    description: "Dites aux autres utilisateurs de Starlink ce que vous pensez de Dishylink.",
    heading: "Comment se passe Dishylink pour vous ?",
    intro:
      "Si Dishylink vous a été utile, merci de laisser un petit avis. Cela ne prend que quelques secondes et aide d'autres utilisateurs de Starlink à le découvrir.",
    rating: "Votre note",
    starOne: "{count} étoile",
    starOther: "{count} étoiles",
    text: "Votre avis",
    placeholder: "Qu'est-ce qui vous plaît ?",
    name: "Nom",
    optionalHint: "Facultatif, affiché avec votre avis",
    anonymous: "Anonyme",
    country: "Pays",
    noCountry: "Ne pas afficher de pays",
    searchCountry: "Rechercher un pays",
    noResults: "Aucun résultat",
    send: "Envoyer l'avis",
    thanksTitle: "Merci pour votre avis !",
    thanksBody: "Il apparaîtra sur dishylink.com une fois approuvé.",
    pickRating: "Choisissez une note.",
    writeWords: "Écrivez quelques mots.",
    tooLong: "Écrivez {max} caractères au maximum.",
    spam: "La vérification anti-spam a échoué. Rechargez la page et réessayez.",
    invalid: "Requête invalide.",
    failed: "Impossible d'envoyer votre avis. Vérifiez votre connexion et réessayez.",
  },
};
