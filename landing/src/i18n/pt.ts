import type { Dictionary } from "./en";

export const pt: Dictionary = {
  meta: {
    homeTitle: "Dishylink — App de desktop da Starlink para Mac e Windows",
    homeDescription:
      "Dishylink é um app de desktop gratuito e de código aberto para a Starlink. Veja ao vivo velocidade, latência, alinhamento, consumo e obstruções, e o que houve em cada queda.",
    shareAlt:
      "Dishylink: monitore o desempenho e a saúde da sua Starlink, mostrados no painel do aplicativo.",
    organizationDescription:
      "Projeto independente de código aberto que desenvolve o Dishylink, um aplicativo de monitoramento local para a Starlink. Sem afiliação, endosso ou patrocínio da SpaceX ou da Starlink.",
    rssTitle: "Blog do Dishylink",
    close: "Fechar",
  },

  language: {
    label: "Idioma",
  },

  nav: {
    primary: "Principal",
    features: "Recursos",
    reviews: "Avaliações",
    blog: "Blog",
    faq: "Perguntas frequentes",
    more: "Mais",
    privacy: "Privacidade",
    changelog: "Registro de alterações",
    contribute: "Contribuir",
    orderStarlink: "Assinar a Starlink",
    github: "Dishylink no GitHub",
    githubStars: "Dishylink no GitHub, {count} estrelas",
    x: "@daveyhert no X",
    theme: "Alternar tema de cores",
    menu: "Menu",
  },

  sponsor: {
    coffee: "Me pague um café",
    github: "Patrocine no GitHub",
    patreon: "Apoie no Patreon",
  },

  jobmate: {
    new: "Novo",
    pitch:
      "Acabamos de lançar o Jobmate, seu copiloto de IA para uma busca de emprego mais rápida e inteligente.",
    cta: "Conheça",
    hide: "Ocultar este aviso",
  },

  footer: {
    label: "Rodapé",
    features: "Recursos",
    reviews: "Avaliações",
    privacy: "Privacidade",
    changelog: "Registro de alterações",
    faq: "Perguntas frequentes",
    github: "GitHub",
    bug: "Relatar um bug",
    notice:
      "O Dishylink é um projeto independente e não oficial. Ele não é afiliado, endossado nem ligado à SpaceX ou à Starlink, e Starlink é uma marca registrada da Space Exploration Technologies Corp.",
  },

  figure: {
    open: "Abrir esta imagem em tamanho real",
    play: "Reproduzir",
  },

  hero: {
    line1: "Sua experiência **Starlink**.",
    line2: "Agora no **desktop**!",
    line3: "...porque a internet da era espacial merece mais do que um **app** de celular.",
    intro:
      "Monitore o desempenho e a saúde da sua Starlink. Inclui telemetria ao vivo, mapa de obstruções, teste de velocidade, latência, pings bem-sucedidos, consumo de energia, rastreamento de satélites, registro de eventos e interrupções, alertas e uso de dados por dispositivo.",
    mac: "Baixar para Mac",
    windows: "Baixar para Windows",
    browser: "Baixar para navegador",
    note: "Gratuito e de código aberto · Nada sai da sua máquina · Sem afiliação com a SpaceX",
    dashboardAlt:
      "O painel do Dishylink: blocos de download, upload, latência, consumo de energia, pings bem-sucedidos e céu obstruído acima dos gráficos ao vivo de taxa de transferência, latência e energia, com o domo 3D de obstruções e um registro de eventos e interrupções ao lado.",
  },

  featured: "Em destaque",
  features: "Recursos",

  sections: {
    alignment: {
      label: "Alinhamento",
      title: "Um alinhamento da antena que você consegue ajustar.",
      body: [
        "O Dishylink mostra a rotação e a inclinação ideais da sua antena para você fazer o ajuste fino com precisão e conseguir o sinal mais forte possível. Tudo é visual, para você ver de relance se ela está alinhada e, quando não está, exatamente quantos graus falta corrigir.",
      ],
      bullets: [],
      alts: [
        "A seção de alinhamento do Dishylink: mostradores de rotação e inclinação com ponteiros laranja dentro das faixas de tolerância, além da rotação atual, do erro do eixo de apontamento, da incerteza de atitude, dos satélites visíveis e da faixa de elevação aceitável.",
      ],
    },
    speedtest: {
      label: "Teste de velocidade",
      title: "Tire a dúvida com um teste de velocidade de verdade",
      body: [
        "Um teste de velocidade completo integrado ao aplicativo, quando você quiser, para ver o que o link aguenta. Ele mede contra a Cloudflare, então o resultado é honesto, e não maquiado.",
      ],
      bullets: [
        {
          term: "Download, upload e latência",
          detail:
            "Os três que importam, mais jitter e perda de pacotes, para um retrato completo da saúde do link.",
        },
        {
          term: "Duas formas de acompanhar",
          detail:
            "Uma animação no estilo da Starlink ou um velocímetro tradicional — os mesmos números, você escolhe a exibição.",
        },
        {
          term: "Rode de novo quando quiser",
          detail: "Um toque refaz o teste, para você ver como o link se comporta minuto a minuto.",
        },
      ],
      alts: [
        "O teste de velocidade do Dishylink: 267,1 Mbps de download, 37,6 Mbps de upload e 20 ms de latência, com jitter e perda de pacotes logo abaixo, uma animação de antena no estilo da Starlink e um botão para rodar de novo. Medido contra a Cloudflare.",
      ],
    },
    network: {
      label: "Rede e nós",
      title: "Veja todos os dispositivos conectados à sua rede",
      body: [
        "O Dishylink lista todos os dispositivos que o roteador enxerga, ao vivo e atualizados a cada cinco segundos — cada um com nome, fabricante e a banda em que está. Abra um deles para ver tudo: status, intensidade do sinal e relação sinal-ruído, a qual nó está conectado e o próprio histórico de download e upload ao vivo.",
      ],
      bullets: [],
      alts: [
        "A seção Rede do Dishylink: doze dispositivos ao vivo do roteador, atualizados a cada cinco segundos — um MacBook Pro, um PS5, iPhones, um HomePod, uma TV Hisense e várias lâmpadas Govee —, cada um com seu fabricante e sua banda Wi-Fi, ao lado de uma aba Nós.",
        "Os detalhes de um único dispositivo no Dishylink: status, função, o roteador ao qual está conectado, fabricante, banda de conexão, intensidade do sinal e relação sinal-ruído, acima dos próprios gráficos ao vivo de taxa de download e upload.",
      ],
    },
    data: {
      label: "Uso de dados",
      title: "Uso de dados nos mínimos detalhes.",
      body: [
        "Cada byte que passa pela antena, separado em download e upload, em qualquer período de uma hora a um mês. Os totais por dispositivo mostram quem de fato está consumindo — cada um identificado por nome, fabricante e tipo, com a própria divisão no mês de faturamento.",
      ],
      bullets: [],
      alts: [
        "A seção de uso de dados do Dishylink na aba Sessão local: 13,1 GB de download, 2,4 GB de upload e 15,5 GB no total, barras empilhadas por hora ao longo de doze horas e uma lista de uso por dispositivo mostrando um MacBook Pro com 819,22 GB, dois iPhones e outros dispositivos com a divisão entre download e upload em agosto de 2026.",
        "A mesma seção na aba Faturamento da Starlink: 3,05 TB de dados residenciais de uma franquia ilimitada de 100 TB, com barras diárias ao longo do ciclo de faturamento de 6 de março a 6 de abril e abas de meses de fevereiro a agosto.",
      ],
    },
    power: {
      label: "Consumo de energia",
      title: "Visibilidade completa do consumo de energia.",
      body: [
        "Monitore o consumo de energia do seu terminal em tempo real e o histórico detalhado de energia em gráficos precisos e ao vivo. Seu terminal só se lembra dos últimos minutos, então o Dishylink grava 24 horas por dia e guarda o total.",
        "Cada total informa quanto do seu período foi realmente gravado, para que uma lacuna nunca infle o número sem você perceber.",
      ],
      bullets: [],
      alts: [
        "A seção de consumo de energia do Dishylink: média de 59 W e 46 W no momento, um gráfico ao vivo de 15 minutos com pico perto de 90 W, 0,015 kWh usados nesse período e 0,421 kWh de energia total divididos em barras por hora ao longo das últimas doze horas.",
      ],
    },
    latency: {
      label: "Análise de latência",
      title: "Descubra se o atraso vem da Starlink ou do seu roteador",
      body: [
        "A antena e o roteador medem, cada um, o próprio tempo de ida e volta até a internet. O Dishylink lê os dois e os mostra juntos no gráfico, então um pico revela se o atraso vem da Starlink ou da rede do seu roteador.",
      ],
      bullets: [],
      alts: [
        "Os detalhes de latência do Dishylink: média de 30 ms e 23 ms no momento, um gráfico de 15 minutos comparando a latência da Starlink e a do roteador, histogramas de distribuição de latência de cada um e uma nota em linguagem simples explicando o que é latência.",
      ],
    },
    rules: {
      label: "Regras de rede",
      title: "Defina regras para os dispositivos da sua rede.",
      body: [
        "Defina um limite de dados, um horário ou um temporizador para qualquer dispositivo, ou para um grupo inteiro de uma vez. Quando os dados ou o tempo acabam, o Dishylink pausa o dispositivo para você e o libera de novo quando o próximo período começa.",
        "Conecte sua conta Starlink e a pausa acontece sozinha.",
      ],
      bullets: [
        {
          term: "Limites de dados",
          detail:
            "Limite o que um dispositivo pode usar por dia, semana, mês ou ciclo de faturamento. Divida uma franquia entre um grupo ou dê a cada dispositivo a sua.",
        },
        {
          term: "Horários",
          detail:
            "Deixe os tablets das crianças online das 16h às 21h nas noites de aula e por mais tempo nos fins de semana, tudo em uma única regra.",
        },
        {
          term: "Temporizadores",
          detail: "Libere uma hora de acesso, ou até um dia inteiro, e ele se desliga sozinho.",
        },
      ],
      alts: [
        "A aba Regras do Dishylink: um limite de dados compartilhado por um grupo de dispositivos, com sua barra de uso e o horário de reinício, um horário de segunda a sexta para os dispositivos das crianças com as horas em que podem ficar online, e um temporizador de uma hora em contagem regressiva, ao lado de um botão para criar uma nova regra.",
      ],
    },
    alerts: {
      label: "Alertas e registro de eventos",
      title: "Saiba na hora quando algo dá errado",
      body: [
        "O Dishylink emite um alerta assim que a antena ou o roteador para de responder, superaquece ou enfrenta mau tempo, e o encerra quando o problema passa. Cada evento vai para um registro que você pode rolar para trás, e uma lista de status ao vivo mostra a saúde de cada componente conforme ela muda.",
      ],
      bullets: [],
      alts: [
        "Os alertas do Dishylink: alertas ativos para uma antena e um roteador que pararam de responder e para interferência climática; um registro de eventos e interrupções listando trocas de banda Wi-Fi, inicializações da Starlink, uma interrupção de ping e uma mudança de IP público; um histórico de alertas mostrando quanto tempo durou cada falha e quando foi resolvida; e listas de status por componente da antena e do roteador cobrindo temperatura, entrada de água, motores, velocidade Ethernet e saúde da rede mesh.",
      ],
    },
    controls: {
      label: "Configurações de controle",
      title: "Controle direto do seu hardware Starlink.",
      body: [
        "Gerencie as configurações da sua antena e da sua rede local. Controle a manutenção de rotina, as atualizações de software e o gerenciamento de energia com facilidade nas versões de firmware compatíveis.",
      ],
      bullets: [],
      alts: [
        "As configurações do Dishylink na aba Starlink: derretimento de neve, programação de repouso, uma janela de atualização de software definida para a madrugada, por volta das 3h, adiamento de firmware, um botão para copiar dados de depuração e ações de manutenção para redefinir o mapa de obstruções, reiniciar a antena ou redefini-la para o padrão de fábrica.",
        "A aba Roteador da mesma seção de configurações: a rede StarL X com as bandas de 2 GHz, 5 GHz e 5 GHz alta, um nó mesh confiável, o firmware e o país do roteador, ações de reinicialização e de redefinição de fábrica e uma seção Avançado com o endereço IP do roteador e o DNS personalizado.",
      ],
    },
    notifications: {
      label: "Notificações do sistema e taxa ao vivo",
      title: "Taxa de transferência ao vivo e notificações que funcionam com o app fechado",
      body: [
        "Ative a taxa ao vivo e as velocidades de download e upload ficam na barra de menus do macOS, ou em um widget flutuante que você pode deixar em qualquer lugar no Windows. Ative as notificações e os alertas chegam pelo macOS, pelo Windows ou pelo seu navegador quando o app está fechado — um quando algo dá errado, outro quando o problema é resolvido.",
      ],
      bullets: [],
      alts: [
        "O Dishylink no macOS: as taxas de download e upload ao vivo na barra de menus e a Central de Notificações cheia de alertas do Dishylink — a antena e o roteador sem responder, pings para a rede Starlink falhando e as notificações de resolução correspondentes à medida que cada um se recuperou.",
      ],
    },
    satellite: {
      label: "Satélites e mapa de obstruções",
      title: "Constelação de satélites ao vivo e evolução das obstruções",
      body: [
        "Veja todos os satélites Starlink acima de você, e com qual deles sua antena está se comunicando, em uma cena 3D interativa em tempo real — além de exatamente onde as obstruções estão bloqueando a visão do céu e o sinal da sua antena.",
      ],
      bullets: [],
      alts: [
        "A vista de satélites ao vivo do Dishylink: satélites Starlink cruzando o céu acima de um domo 3D de obstruções, com um feixe ligando o satélite em serviço à antena, uma seção indicando 0,17% de céu obstruído em 4,1 horas e 258 satélites acima de você, e um controle deslizante da evolução das obstruções.",
      ],
    },
  },

  reviews: {
    badge: "Avaliações",
    heading: "Adorado por quem tem Starlink.",
    rated: "Nota de {count} avaliações.",
    reviewers: "Avaliadores",
    reviewBy: "Avaliação de {name}",
    stars: "{count} de 5 estrelas",
    translatedFrom: "Traduzido do {language}",
    translated: "Traduzido",
    showOriginal: "Mostrar original",
    showTranslation: "Mostrar tradução",
    supporter: "Apoiador",
    anonymous: "Anônimo",
    firefoxUser: "Usuário do Firefox",
    pause: "Pausar avaliações",
    play: "Reproduzir avaliações",
    hint: "Cada rosto é uma pessoa real que avaliou. Escolha um para ler a avaliação.",
    leave: "Deixe uma avaliação em {stores}",
  },

  /** Language names as a reader of this language would write them. */
  languages: {
    en: "inglês",
    es: "espanhol",
    fr: "francês",
    de: "alemão",
    pt: "português",
    it: "italiano",
  },

  get: {
    title: "Escolha onde você quer usar",
    intro:
      "O mesmo painel, as mesmas leituras ao vivo, os mesmos alertas, seja qual for a forma de rodar.",
    source: "Ou {link} — é código aberto.",
    sourceLink: "compile a partir do código-fonte",
  },

  download: {
    platform: "Plataforma",
    architecture: "Arquitetura da CPU",
    browser: "Navegador",
    version: "Versão:",
    file: "Arquivo:",
    size: "Tamanho:",
    download: "Baixar",
    soon: "Em breve",
    all: "Todos os downloads",
    universal: "Universal",
    store: "Loja",
    platforms: {
      macos: "macOS",
      windows: "Windows",
      web: "Navegador",
    },
    requirements: {
      macos: "macOS 12 ou posterior",
      windows: "Windows 10 ou posterior",
      web: "Chrome 144+, Edge, Firefox",
    },
  },

  press: {
    heading: "Na imprensa",
    previous: "Anterior",
    next: "Próximo",
    article: "Artigo",
    forum: "Post em fórum",
    short: "Short",
    views: "{count} visualizações",
    translatedFrom: "Traduzido do {language}",
  },

  starlink: {
    title: "Ainda não tem Starlink?",
    body: "Assine pelo meu link de indicação. Você não paga nada a mais e ajuda a manter o Dishylink gratuito.",
    order: "Assinar a Starlink",
    qrAlt: "QR code que abre a página de pedido da Starlink com a indicação aplicada",
    scan: "Escaneie para assinar pelo celular",
  },

  faq: {
    title: "Perguntas frequentes",
    different: "Tem outra pergunta?",
    shoot: "Mande aqui",
    items: [
      {
        q: "Este é um aplicativo oficial da Starlink?",
        a: "Não. O Dishylink é um projeto independente e não oficial, sem nenhuma afiliação com a SpaceX ou a Starlink. Starlink é uma marca registrada da SpaceX.",
      },
      {
        q: "Ele precisa de conta ou de conexão com a internet?",
        a: "Não. O Dishylink se comunica diretamente com sua antena e seu roteador pela sua rede local, então continua funcionando durante uma interrupção — que é justamente quando você quer ver o que aconteceu. Conectar uma conta Starlink é opcional, somente leitura, e só acrescenta os dados do seu plano e do faturamento a partir da nuvem.",
      },
      {
        q: "Minha telemetria é enviada para algum lugar?",
        a: "Nunca. Tudo o que ele grava fica salvo na sua própria máquina e permanece lá. Sem sincronização na nuvem, sem análises, sem rastreamento, sem relatórios de falhas.",
      },
      {
        q: "Funciona com a minha antena?",
        a: "Ele lê a API local padrão que os terminais Starlink oferecem na sua rede e mostra o hardware certo da Gen 1 à Gen 3, da Mini e dos kits Performance. Os kits motorizados ganham ainda as opções de recolher e desdobrar.",
      },
      {
        q: "Quanto custa?",
        a: "Nada. É gratuito e de código aberto, sem plano pago e sem nada reservado para um.",
      },
    ],
    thanks:
      "Se ele merecer um lugar na sua máquina, você pode {coffee} ou {sponsor} como agradecimento!",
    coffee: "me pagar um café",
    sponsor: "patrocinar o projeto",
    /** The FAQ as search engines read it (structured data on the home page). */
    schema: [
      {
        q: "O Dishylink é um aplicativo oficial da Starlink?",
        a: "Não. O Dishylink é um projeto independente e não oficial e não é afiliado, endossado nem ligado à SpaceX ou à Starlink.",
      },
      {
        q: "O Dishylink precisa de uma conta Starlink ou de conexão com a internet?",
        a: "Não. O Dishylink se comunica diretamente com sua antena e seu roteador pela sua rede local, então continua funcionando durante uma interrupção — que é justamente quando você quer ver o que aconteceu. Entrar em uma conta Starlink é opcional e somente leitura, e só acrescenta os números do seu plano e do faturamento.",
      },
      {
        q: "Minha telemetria é enviada para algum lugar?",
        a: "Nunca. Tudo o que o Dishylink grava fica salvo na sua própria máquina e permanece lá. Não há sincronização na nuvem, análises nem rastreamento de nenhum tipo.",
      },
      {
        q: "Em quais plataformas o Dishylink funciona?",
        a: "Um aplicativo de desktop nativo para macOS e Windows e uma extensão para Chrome, Edge e Firefox. O aplicativo de desktop é o que grava 24 horas por dia.",
      },
      {
        q: "Quanto custa o Dishylink?",
        a: "Nada. O Dishylink é gratuito e de código aberto, sem plano pago e sem nenhum recurso reservado para um.",
      },
    ],
  },

  blog: {
    name: "Blog do Dishylink",
    metaTitle: "Blog do Dishylink: guias, dicas e notícias sobre a Starlink",
    description:
      "O blog do Dishylink: guias, tutoriais e notícias para quem tem Starlink, dos aplicativos que você pode usar em cada plataforma às novidades da Starlink.",
    eyebrow: "Blog",
    heading: "Guias e notícias sobre a Starlink",
    intro:
      "Guias, tutoriais e notícias para quem tem Starlink: os aplicativos para cada plataforma, como entender os dados da sua antena e as novidades da Starlink.",
    search: "Buscar artigos",
    topics: "Temas",
    all: "Todos",
    articleOne: "{count} artigo",
    articleOther: "{count} artigos",
    shownOf: "{shown} de {total}",
    emptyTitle: "Nenhum artigo corresponde a essa busca.",
    emptyBody: "Tente outra palavra ou veja tudo de novo.",
    showAll: "Mostrar todos os artigos",
    showMore: "Mostrar mais",
    topicNames: {
      Windows: "Windows",
      macOS: "macOS",
      Browser: "Navegador",
      Docker: "Docker",
      Phone: "Celular",
      Desktop: "Desktop",
      Satellites: "Satélites",
      News: "Notícias",
    },
  },

  post: {
    titleSuffix: " — Dishylink",
    breadcrumb: "Trilha de navegação",
    updated: "Atualizado em {date}",
    minutes: "{count} min de leitura",
    draft: "Rascunho",
    readArticle: "Ler artigo",
    imageCredit: "Crédito da imagem: {credit}",
    onThisPage: "Nesta página",
    pitch:
      "O aplicativo gratuito e de código aberto para Starlink no Mac, no Windows e no navegador.",
    download: "Baixar",
    keepReading: "Continue lendo",
    allArticles: "Todos os artigos",
  },

  privacy: {
    title: "Política de privacidade — Dishylink",
    description:
      "O que o aplicativo Dishylink faz com os seus dados: tudo o que ele mede fica na sua máquina, e conectar uma conta Starlink é opcional.",
  },

  changelog: {
    title: "Registro de alterações — Dishylink",
    description: "Todas as versões do Dishylink e o que mudou em cada uma.",
    eyebrow: "Registro de alterações",
    heading: "Novidades do Dishylink",
    intro: "Todas as versões, da mais recente para a mais antiga, com o que mudou em cada uma.",
  },

  review: {
    title: "Avalie o Dishylink",
    description: "Conte para outras pessoas que têm Starlink o que você acha do Dishylink.",
    heading: "Como o Dishylink está funcionando para você?",
    intro:
      "Se o Dishylink tem sido útil para você, deixe uma avaliação rápida. Leva só alguns segundos e ajuda outras pessoas que têm Starlink a encontrá-lo.",
    rating: "Sua nota",
    starOne: "{count} estrela",
    starOther: "{count} estrelas",
    text: "Sua avaliação",
    placeholder: "Do que você gosta nele?",
    name: "Nome",
    optionalHint: "Opcional, aparece com a sua avaliação",
    anonymous: "Anônimo",
    country: "País",
    noCountry: "Não mostrar o país",
    searchCountry: "Buscar país",
    noResults: "Nenhum resultado",
    send: "Enviar avaliação",
    thanksTitle: "Obrigado pela sua avaliação!",
    thanksBody: "Ela vai aparecer em dishylink.com assim que for aprovada.",
    pickRating: "Escolha uma nota em estrelas.",
    writeWords: "Escreva algumas palavras.",
    tooLong: "Escreva até {max} caracteres.",
    spam: "A verificação contra spam falhou. Recarregue a página e tente novamente.",
    invalid: "Solicitação inválida.",
    failed: "Não foi possível enviar sua avaliação. Verifique sua conexão e tente novamente.",
  },
};
