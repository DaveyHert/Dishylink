import type { Dictionary } from "./en";

export const es: Dictionary = {
  meta: {
    homeTitle: "Dishylink — App de escritorio de Starlink para Mac y Windows",
    homeDescription:
      "Dishylink es una app de escritorio gratuita y de código abierto para Starlink. Mira en vivo velocidad, latencia, alineación, consumo y obstrucciones, y qué pasó en un corte.",
    shareAlt:
      "Dishylink: monitorea el rendimiento y el estado de tu Starlink, mostrado en el panel de la aplicación.",
    organizationDescription:
      "Proyecto independiente de código abierto que desarrolla Dishylink, una aplicación de monitoreo para Starlink que funciona en local. Sin afiliación, respaldo ni patrocinio de SpaceX o Starlink.",
    rssTitle: "Blog de Dishylink",
    close: "Cerrar",
  },

  language: {
    label: "Idioma",
  },

  nav: {
    primary: "Principal",
    features: "Funciones",
    reviews: "Opiniones",
    blog: "Blog",
    faq: "Preguntas frecuentes",
    more: "Más",
    privacy: "Privacidad",
    changelog: "Registro de cambios",
    contribute: "Colaborar",
    orderStarlink: "Pedir Starlink",
    github: "Dishylink en GitHub",
    githubStars: "Dishylink en GitHub, {count} estrellas",
    x: "@daveyhert en X",
    theme: "Cambiar el tema de color",
    menu: "Menú",
  },

  sponsor: {
    coffee: "Invítame a un café",
    github: "Patrocina en GitHub",
    patreon: "Hazte mecenas en Patreon",
  },

  jobmate: {
    new: "Nuevo",
    pitch:
      "Acabamos de lanzar Jobmate, tu copiloto con IA para buscar empleo de forma más rápida e inteligente.",
    cta: "Échale un vistazo",
    hide: "Ocultar este aviso",
  },

  footer: {
    label: "Pie de página",
    features: "Funciones",
    reviews: "Opiniones",
    privacy: "Privacidad",
    changelog: "Registro de cambios",
    faq: "Preguntas frecuentes",
    github: "GitHub",
    bug: "Informar de un error",
    notice:
      "Dishylink es un proyecto no oficial e independiente. No está afiliado, respaldado ni vinculado a SpaceX o Starlink, y Starlink es una marca comercial de Space Exploration Technologies Corp.",
  },

  figure: {
    open: "Abrir esta imagen a tamaño completo",
    play: "Reproducir",
  },

  hero: {
    line1: "Tu experiencia **Starlink**.",
    line2: "¡Ahora en el **escritorio**!",
    line3:
      "...porque el internet de la era espacial merece algo más que una **app** para el celular.",
    intro:
      "Monitorea el rendimiento y el estado de tu Starlink. Incluye telemetría en vivo, mapa de obstrucciones, prueba de velocidad, latencia, pings correctos, consumo, seguimiento de satélites, registro de eventos y cortes, alertas y uso de datos por dispositivo.",
    mac: "Descargar para Mac",
    windows: "Descargar para Windows",
    browser: "Descargar para navegador",
    note: "Gratis y de código abierto · Nada sale de tu equipo · Sin afiliación con SpaceX",
    dashboardAlt:
      "El panel de Dishylink: indicadores de descarga, subida, latencia, consumo, pings correctos y cielo obstruido encima de los gráficos en vivo de velocidad, latencia y consumo, junto a la cúpula 3D de obstrucciones y un registro de eventos y cortes.",
  },

  featured: "Destacado en",
  features: "Funciones",

  sections: {
    alignment: {
      label: "Alineación",
      title: "Una alineación de la antena con la que puedes actuar.",
      body: [
        "Dishylink te muestra la rotación y la inclinación que busca tu antena para que puedas ajustarla con precisión y conseguir la mejor señal posible. Lo ves de forma visual, así que sabes de un vistazo si está alineada y, si no lo está, cuántos grados exactos tienes que corregir.",
      ],
      bullets: [],
      alts: [
        "El panel de alineación de Dishylink: diales de rotación e inclinación con agujas naranjas dentro de sus márgenes de tolerancia, además de la rotación actual, el error de puntería, la incertidumbre de orientación, los satélites a la vista y el rango de elevación aceptable.",
      ],
    },
    speedtest: {
      label: "Prueba de velocidad",
      title: "Sal de dudas con una prueba de velocidad de verdad",
      body: [
        "Una prueba de velocidad completa integrada en la aplicación, cuando quieras, para que veas lo que da de sí el enlace. Mide contra Cloudflare, así que la cifra es honesta, no complaciente.",
      ],
      bullets: [
        {
          term: "Descarga, subida y latencia",
          detail:
            "Las tres que importan, además del jitter y la pérdida de paquetes para tener una imagen completa de la salud del enlace.",
        },
        {
          term: "Dos formas de verla",
          detail:
            "Una animación al estilo Starlink o un indicador tradicional: los mismos números, con la lectura que prefieras.",
        },
        {
          term: "Repítela cuando quieras",
          detail:
            "Un toque y la prueba vuelve a empezar, para que veas cómo aguanta el enlace minuto a minuto.",
        },
      ],
      alts: [
        "La prueba de velocidad de Dishylink: 267.1 Mbps de bajada, 37.6 Mbps de subida y 20 ms de latencia, con el jitter y la pérdida de paquetes debajo, una animación de la antena al estilo Starlink y un botón para repetirla. Medida contra Cloudflare.",
      ],
    },
    network: {
      label: "Red y nodos",
      title: "Ve todos los dispositivos conectados a tu red",
      body: [
        "Dishylink lista todos los clientes que ve el router, en vivo y actualizados cada cinco segundos, cada uno con su nombre, su fabricante y la banda en la que está. Abre uno para verlo todo: estado, intensidad de la señal y relación señal/ruido, a qué nodo está conectado y su propio historial en vivo de descarga y subida.",
      ],
      bullets: [],
      alts: [
        "El panel Red de Dishylink: doce dispositivos en vivo desde el router, actualizados cada cinco segundos (un MacBook Pro, una PS5, varios iPhone, un HomePod, una televisión Hisense y varias lámparas Govee), cada uno con su fabricante y su banda Wi-Fi, junto a una pestaña Nodos.",
        "El detalle de un dispositivo en Dishylink: estado, función, el router al que está conectado, fabricante, banda de conexión, intensidad de la señal y relación señal/ruido, encima de sus propios gráficos en vivo de velocidad de descarga y subida.",
      ],
    },
    data: {
      label: "Uso de datos",
      title: "Visibilidad detallada del uso de datos.",
      body: [
        "Cada byte que pasa por la antena, separado en descarga y subida, en cualquier intervalo desde una hora hasta un mes. Los totales por dispositivo señalan qué lo está gastando de verdad: cada cliente identificado por su nombre, fabricante y tipo, con su propio desglose del mes de facturación.",
      ],
      bullets: [],
      alts: [
        "El panel de uso de datos de Dishylink en la pestaña Sesión local: 13.1 GB de bajada, 2.4 GB de subida y 15.5 GB en total, barras apiladas por hora a lo largo de doce horas y una lista de uso por dispositivo con un MacBook Pro en 819.22 GB, dos iPhone y otros clientes con su desglose de descarga y subida de agosto de 2026.",
        "El mismo panel en la pestaña de facturación de Starlink: 3.05 TB de datos residenciales de una asignación ilimitada de 100 TB, con barras diarias a lo largo del ciclo de facturación del 6 de marzo al 6 de abril y pestañas mensuales de febrero a agosto.",
      ],
    },
    power: {
      label: "Consumo de energía",
      title: "Visibilidad completa del consumo de energía.",
      body: [
        "Monitorea en tiempo real el consumo de tu terminal y el desglose histórico de la energía con gráficos detallados y en vivo. Tu terminal solo recuerda los últimos minutos, así que Dishylink registra día y noche y guarda el total.",
        "Cada total indica qué parte de su periodo se registró realmente, para que un hueco nunca infle la cifra sin que te enteres.",
      ],
      bullets: [],
      alts: [
        "El panel de consumo de Dishylink: 59 W de media y 46 W actuales, un gráfico en vivo de 15 minutos con un pico cercano a 90 W, 0.015 kWh usados en ese intervalo y 0.421 kWh de energía total repartidos en barras por hora a lo largo de las últimas doce horas.",
      ],
    },
    latency: {
      label: "Análisis de latencia",
      title: "Descubre si el retraso viene de Starlink o de tu router",
      body: [
        "La antena y el router miden cada uno su propio viaje de ida y vuelta a internet. Dishylink lee ambos y los muestra en el mismo gráfico, así que un pico te dice si el retraso viene de Starlink o de la red de tu router.",
      ],
      bullets: [],
      alts: [
        "El detalle de latencia de Dishylink: 30 ms de media y 23 ms actuales, un gráfico de 15 minutos que compara la latencia de Starlink y la del router, histogramas de distribución de latencia de cada uno y una nota en lenguaje sencillo que explica qué es la latencia.",
      ],
    },
    rules: {
      label: "Reglas de red",
      title: "Pon reglas a los dispositivos de tu red.",
      body: [
        "Fija un límite de datos, un horario o un temporizador para cualquier dispositivo, o para todo un grupo a la vez. Cuando se acaban los datos o el tiempo, Dishylink lo pausa por ti y vuelve a darle acceso cuando se abre el siguiente periodo.",
        "Conecta tu cuenta de Starlink y la pausa se hace sola.",
      ],
      bullets: [
        {
          term: "Límites de datos",
          detail:
            "Limita lo que puede usar un dispositivo por día, semana, mes o ciclo de facturación. Comparte una asignación entre un grupo o da a cada dispositivo la suya.",
        },
        {
          term: "Horarios",
          detail:
            "Deja las tabletas de los niños en línea de 4 a 9 los días de escuela y más tiempo los fines de semana, todo en una sola regla.",
        },
        {
          term: "Temporizadores",
          detail: "Da una hora de acceso, o hasta un día entero, y se desconecta solo.",
        },
      ],
      alts: [
        "La pestaña Reglas de Dishylink: un límite de datos compartido entre un grupo de dispositivos con su barra de uso y su hora de reinicio, un horario de lunes a viernes para los dispositivos de los niños con las horas en que pueden estar en línea y un temporizador de una hora en cuenta atrás, junto a un botón para crear una regla nueva.",
      ],
    },
    alerts: {
      label: "Alertas y registro de eventos",
      title: "Entérate en cuanto algo falle",
      body: [
        "Dishylink lanza una alerta en el momento en que la antena o el router dejan de responder, se sobrecalientan o se topan con mal tiempo, y la retira cuando el problema pasa. Cada evento queda en un registro que puedes recorrer hacia atrás, y una lista de estado en vivo muestra la salud de cada componente a medida que cambia.",
      ],
      bullets: [],
      alts: [
        "Las alertas de Dishylink: alertas activas por una antena y un router que han dejado de responder y por interferencias del tiempo; un registro de eventos y cortes con cambios de banda Wi-Fi, arranques de Starlink, una interrupción de ping y un cambio de IP pública; un historial de alertas que muestra cuánto duró cada fallo y cuándo se resolvió; y listas de estado por componente de la antena y el router que cubren la temperatura, la entrada de agua, los motores, la velocidad de Ethernet y la salud de la red mesh.",
      ],
    },
    controls: {
      label: "Ajustes de control",
      title: "Control directo de tu hardware Starlink.",
      body: [
        "Gestiona la configuración de tu antena y de tu red local. Controla con facilidad el mantenimiento rutinario, las actualizaciones de software y la gestión de energía en las versiones de firmware compatibles.",
      ],
      bullets: [],
      alts: [
        "La configuración de Dishylink en la pestaña Starlink: derretir nieve, horario de reposo, una franja de actualizaciones de software fijada de madrugada hacia las 3:00, aplazamiento del firmware, un botón para copiar los datos de depuración y acciones de mantenimiento para restablecer el mapa de obstrucciones, reiniciar la antena o restablecerla de fábrica.",
        "La pestaña Router del mismo panel de configuración: la red StarL X con sus bandas de 2 GHz, 5 GHz y 5 GHz alta, un nodo mesh de confianza, el firmware y el país del router, acciones de reinicio y restablecimiento de fábrica, y una sección Avanzado con la dirección IP del router y el DNS personalizado.",
      ],
    },
    notifications: {
      label: "Notificaciones del sistema y velocidad en vivo",
      title: "Velocidad en vivo y notificaciones que funcionan con la aplicación cerrada",
      body: [
        "Activa la velocidad en vivo y verás la velocidad de descarga y de subida en la barra de menús de macOS, o en un widget flotante que puedes colocar donde quieras en Windows. Activa las notificaciones y las alertas te llegarán de macOS, Windows o tu navegador con la aplicación cerrada: una cuando algo falla y otra cuando se resuelve.",
      ],
      bullets: [],
      alts: [
        "Dishylink en macOS: la velocidad de bajada y subida en vivo en la barra de menús, y el Centro de notificaciones lleno de alertas de Dishylink (la antena y el router sin responder, pings fallidos a la red de Starlink) y las notificaciones de resolución correspondientes a medida que cada uno se recuperaba.",
      ],
    },
    satellite: {
      label: "Satélites y mapa de obstrucciones",
      title: "La constelación de satélites en vivo y la evolución de las obstrucciones",
      body: [
        "Ve todos los satélites Starlink que pasan sobre ti, y con cuál se está comunicando tu antena, en una escena 3D interactiva en tiempo real, además de dónde exactamente las obstrucciones le tapan el cielo y la señal a tu antena.",
      ],
      bullets: [],
      alts: [
        "La vista de satélites en vivo de Dishylink: satélites Starlink cruzando el cielo sobre una cúpula 3D de obstrucciones, con un haz entre el satélite en servicio y la antena, un panel que indica un 0.17 % de cielo obstruido en 4.1 horas y 258 satélites sobre ti, y un control deslizante de la evolución de las obstrucciones.",
      ],
    },
  },

  reviews: {
    badge: "Opiniones",
    heading: "Los usuarios de Starlink la adoran.",
    rated: "Valorada en {count} opiniones.",
    reviewers: "Autores de opiniones",
    reviewBy: "Opinión de {name}",
    stars: "{count} de 5 estrellas",
    translatedFrom: "Traducido del {language}",
    translated: "Traducido",
    showOriginal: "Mostrar original",
    showTranslation: "Mostrar traducción",
    supporter: "Colaborador",
    anonymous: "Anónimo",
    firefoxUser: "Usuario de Firefox",
    pause: "Pausar opiniones",
    play: "Reproducir opiniones",
    hint: "Cada cara es una persona real que ha opinado. Elige una para leer su opinión.",
    leave: "Deja una opinión en {stores}",
  },

  languages: {
    en: "inglés",
    es: "español",
    fr: "francés",
    de: "alemán",
    pt: "portugués",
    it: "italiano",
  },

  get: {
    title: "Elige dónde la quieres",
    intro:
      "El mismo panel, las mismas lecturas en vivo y las mismas alertas, la uses como la uses.",
    source: "O {link}: es de código abierto.",
    sourceLink: "compílala desde el código fuente",
  },

  download: {
    platform: "Plataforma",
    architecture: "Arquitectura de CPU",
    browser: "Navegador",
    version: "Versión:",
    file: "Archivo:",
    size: "Tamaño:",
    download: "Descargar",
    soon: "Próximamente",
    all: "Todas las descargas",
    universal: "Universal",
    store: "Tienda",
    platforms: {
      macos: "macOS",
      windows: "Windows",
      web: "Navegador",
    },
    requirements: {
      macos: "macOS 12 o posterior",
      windows: "Windows 10 o posterior",
      web: "Chrome 144+, Edge, Firefox",
    },
  },

  press: {
    heading: "En los medios",
    previous: "Anterior",
    next: "Siguiente",
    article: "Artículo",
    forum: "Publicación en un foro",
    short: "Short",
    views: "{count} visualizaciones",
    translatedFrom: "Traducido del {language}",
  },

  starlink: {
    title: "¿Todavía no tienes Starlink?",
    body: "Pídelo con mi enlace de referido. No te cuesta nada más y ayuda a que Dishylink siga siendo gratis.",
    order: "Pedir Starlink",
    qrAlt: "Código QR que abre la página de pedido de Starlink con el referido aplicado",
    scan: "Escanéalo para pedirlo desde el teléfono",
  },

  faq: {
    title: "Preguntas frecuentes",
    different: "¿Tienes otra pregunta?",
    shoot: "Escríbenos aquí",
    items: [
      {
        q: "¿Es una aplicación oficial de Starlink?",
        a: "No. Dishylink es un proyecto no oficial e independiente, sin ninguna afiliación con SpaceX ni Starlink. Starlink es una marca comercial de SpaceX.",
      },
      {
        q: "¿Necesita una cuenta o conexión a internet?",
        a: "No. Dishylink se comunica con tu antena y tu router directamente a través de tu red local, así que sigue funcionando durante un corte, que es justo cuando quieres ver qué ha pasado. Conectar una cuenta de Starlink es opcional, de solo lectura, y solo agrega los datos de tu plan y tu facturación desde la nube.",
      },
      {
        q: "¿Se envía mi telemetría a alguna parte?",
        a: "Nunca. Todo lo que registra se escribe en tu propio equipo y se queda ahí. Sin sincronización en la nube, sin analíticas, sin rastreo y sin informes de fallos.",
      },
      {
        q: "¿Funcionará con mi antena?",
        a: "Lee la API local estándar que los terminales Starlink ofrecen en tu red y muestra el hardware correcto para las generaciones Gen 1 a Gen 3, la Mini y los kits Performance. Los kits motorizados además pueden plegarse y desplegarse.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Nada. Es gratis y de código abierto, sin versión de pago ni nada reservado para una.",
      },
    ],
    thanks: "Si se gana su lugar en tu equipo, puedes {coffee} o {sponsor} para darme las gracias.",
    coffee: "invitarme a un café",
    sponsor: "patrocinar el proyecto",
    schema: [
      {
        q: "¿Dishylink es una aplicación oficial de Starlink?",
        a: "No. Dishylink es un proyecto no oficial e independiente y no está afiliado, respaldado ni vinculado a SpaceX o Starlink.",
      },
      {
        q: "¿Dishylink necesita una cuenta de Starlink o conexión a internet?",
        a: "No. Dishylink se comunica con tu antena y tu router directamente a través de tu red local, así que sigue funcionando durante un corte, que es justo cuando quieres ver qué ha pasado. Iniciar sesión en una cuenta de Starlink es opcional y de solo lectura, y solo agrega las cifras de tu plan y tu facturación.",
      },
      {
        q: "¿Se envía mi telemetría a alguna parte?",
        a: "Nunca. Todo lo que registra Dishylink se escribe en tu propio equipo y se queda ahí. No hay sincronización en la nube, ni analíticas, ni ningún tipo de rastreo.",
      },
      {
        q: "¿En qué plataformas funciona Dishylink?",
        a: "Una aplicación de escritorio nativa para macOS y Windows, y una extensión de navegador para Chrome, Edge y Firefox. La aplicación de escritorio es la que registra día y noche.",
      },
      {
        q: "¿Cuánto cuesta Dishylink?",
        a: "Nada. Dishylink es gratis y de código abierto, sin versión de pago ni ninguna función reservada para una.",
      },
    ],
  },

  blog: {
    name: "Blog de Dishylink",
    metaTitle: "Blog de Dishylink: guías y noticias de Starlink",
    description:
      "El blog de Dishylink: guías, tutoriales y noticias para usuarios de Starlink, desde las aplicaciones que puedes usar en cada plataforma hasta las novedades de Starlink.",
    eyebrow: "Blog",
    heading: "Guías y noticias de Starlink",
    intro:
      "Guías, tutoriales y noticias para usuarios de Starlink: las aplicaciones para cada plataforma, cómo interpretar los datos de tu antena y las novedades de Starlink.",
    search: "Buscar artículos",
    topics: "Temas",
    all: "Todos",
    articleOne: "{count} artículo",
    articleOther: "{count} artículos",
    shownOf: "{shown} de {total}",
    emptyTitle: "Ningún artículo coincide con esa búsqueda.",
    emptyBody: "Prueba con otra palabra o vuelve a verlo todo.",
    showAll: "Ver todos los artículos",
    showMore: "Ver más",
    topicNames: {
      Windows: "Windows",
      macOS: "macOS",
      Browser: "Navegador",
      Docker: "Docker",
      Phone: "Teléfono",
      Desktop: "Escritorio",
      Satellites: "Satélites",
      News: "Noticias",
    },
  },

  post: {
    titleSuffix: " — Dishylink",
    breadcrumb: "Ruta de navegación",
    updated: "Actualizado el {date}",
    minutes: "{count} min de lectura",
    draft: "Borrador",
    readArticle: "Leer artículo",
    imageCredit: "Imagen: {credit}",
    onThisPage: "En esta página",
    pitch:
      "La aplicación de Starlink gratuita y de código abierto para Mac, Windows y navegadores.",
    download: "Descargar",
    keepReading: "Sigue leyendo",
    allArticles: "Todos los artículos",
  },

  privacy: {
    title: "Política de privacidad — Dishylink",
    description:
      "Qué hace la aplicación Dishylink con tus datos: todo lo que mide se queda en tu equipo, y conectar una cuenta de Starlink es opcional.",
  },

  changelog: {
    title: "Registro de cambios — Dishylink",
    description: "Todas las versiones de Dishylink y qué cambió en cada una.",
    eyebrow: "Registro de cambios",
    heading: "Novedades de Dishylink",
    intro:
      "Todas las versiones, de la más reciente a la más antigua, con lo que cambió en cada una.",
  },

  review: {
    title: "Valora Dishylink",
    description: "Cuéntales a otros usuarios de Starlink qué te parece Dishylink.",
    heading: "¿Qué tal te está funcionando Dishylink?",
    intro:
      "Si Dishylink te ha resultado útil, deja una opinión rápida. Solo te llevará unos segundos y ayudará a otros usuarios de Starlink a encontrarla.",
    rating: "Tu valoración",
    starOne: "{count} estrella",
    starOther: "{count} estrellas",
    text: "Tu opinión",
    placeholder: "¿Qué es lo que más te gusta?",
    name: "Nombre",
    optionalHint: "Opcional, se muestra con tu opinión",
    anonymous: "Anónimo",
    country: "País",
    noCountry: "No mostrar ningún país",
    searchCountry: "Buscar país",
    noResults: "Sin resultados",
    send: "Enviar opinión",
    thanksTitle: "¡Gracias por tu opinión!",
    thanksBody: "Aparecerá en dishylink.com en cuanto se apruebe.",
    pickRating: "Elige una puntuación en estrellas.",
    writeWords: "Escribe unas palabras.",
    tooLong: "Escribe un máximo de {max} caracteres.",
    spam: "Falló la verificación antispam. Recarga la página e inténtalo de nuevo.",
    invalid: "Solicitud no válida.",
    failed: "No se pudo enviar tu opinión. Verifica tu conexión e inténtalo de nuevo.",
  },
};
