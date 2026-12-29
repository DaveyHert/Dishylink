---
title: "dishy.starlink.com não funciona? Use este endereço no lugar"
description: "O dishy.starlink.com não abre mais. Use 192.168.100.1 para uma verificação rápida ou tenha de volta, de graça, um painel completo da Starlink no computador com o Dishylink."
hideSubtitle: true
publishDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-dish-on-lawn.jpg
coverAlt: "Uma antena Starlink branca e retangular em seu suporte sobre um gramado, com o cabo passando pela grama."
coverCredit: BugWarp, Wikimedia Commons, CC BY-SA 4.0
tags: [Browser]
sourceHash: "84432dcc6070"
---

Durante anos, quem tinha Starlink podia digitar dishy.starlink.com no navegador e ver como a antena estava. Não havia aplicativo para instalar, nem login, nem senha. Era o jeito mais fácil de conferir a velocidade ou investigar uma queda pelo computador, e muitos guias antigos e posts de fóruns ainda recomendam esse endereço.

Se você tentar hoje, o mais provável é esperar um pouco e receber um erro ou uma página em branco. Isso não quer dizer que há algo errado com a sua antena. A Starlink aposentou a página antiga em 2024, e o nome não abre mais nada de útil.

Existem duas formas de ter essa visão de volta no computador. A antena ainda tem uma pequena página de status em outro endereço, que resolve para uma verificação rápida. Para os números ao vivo e o histórico, que eram o melhor da página antiga, existe o [Dishylink](/pt/), o painel gratuito da Starlink que nós criamos. Veja como usar os dois.

## Verifique sua antena em 192.168.100.1

Sua antena ainda tem uma página própria, e você chega a ela com um número em vez de um nome:

`http://192.168.100.1`

Digite exatamente assim, com o `http://`, enquanto estiver conectado à sua rede Starlink. A página vem da própria antena, então ela abre mesmo quando a internet está fora do ar.

![A página de status da antena Starlink, mostrando que a antena está online, a versão do software, há quanto tempo está ligada e o alinhamento.](../../../assets/blog/starlink-dish-status-page.jpg)

A página informa se a antena está online, há quanto tempo está ligada, se está alinhada e se algo bloqueia a visão do céu. Ela também tem um botão para reiniciar a antena. Mas é só isso. Não há velocidade, latência, histórico de quedas nem configurações, justamente o que levava a maioria das pessoas a abrir a página antiga.

## Por que o dishy.starlink.com parou de funcionar

O dishy.starlink.com nunca foi um site comum. É um nome que aponta para `192.168.100.1`, o endereço que toda antena Starlink usa dentro da sua própria rede. Por trás dele havia um portal web completo embutido na antena, onde também dava para mudar configurações sem um celular.

A Starlink [desativou esse portal](https://www.dishytech.com/starlink-dish-web-portal-is-no-longer-working/) por volta do fim de março de 2024. Desde então, a página de status, mais simples, assumiu o lugar dele, mas o nome antigo ficou para trás.

Testamos em dezembro de 2026, em uma antena com a versão de software 2026.12.09, e duas coisas atrapalham.

A primeira é o seu navegador. Quando você digita um nome, o Chrome tenta primeiro a versão segura, `https://`. A antena não responde em `https://`, então você espera e depois recebe um erro.

A segunda é a antena. Mesmo que o nome abra com `http://`, a página tem uma regra de segurança que lista os endereços de onde ela pode ser carregada, e dishy.starlink.com não está nessa lista. Seu navegador segue a regra, bloqueia o resto da página e não mostra nada.

O número evita os dois problemas, então é ele que vale salvar nos favoritos. Seu navegador vai marcá-lo como "Não seguro". Isso é esperado, porque a página vem da antena na sua própria rede e não usa `https://`.

## Se o 192.168.100.1 também não abrir

**Confira o https.** Se a barra de endereços mostrar `https://`, apague e digite o endereço completo com `http://` no começo.

**Confira sua conexão.** A página só abre dentro da sua rede Starlink. Desligue a VPN e verifique se você não está nos dados móveis ou em outra rede Wi-Fi.

**Usa seu próprio roteador?** Com a Starlink em modo bypass, seu roteador pode não saber onde encontrar a antena. Adicionar uma rota estática para `192.168.100.1` pela porta em que a Starlink está conectada costuma resolver.

Se nada disso ajudar, tire a antena da tomada, espere 30 segundos e ligue de novo.

## Dishylink: um painel da Starlink melhor que o dishy.starlink.com

Quando a página abrir, você vai notar como ela tem pouca coisa em comparação com a antiga. Foi por isso que criamos o Dishylink. Ele lê a mesma antena, no mesmo endereço, pela sua própria rede, mas transforma tudo o que a antena sabe em um painel completo. Ao abrir, você vê a velocidade de download e de upload, a latência, o consumo de energia, os pings bem-sucedidos e as obstruções, tudo ao vivo.

![O painel do Dishylink, com gráficos ao vivo de velocidade, latência e consumo de energia, um mapa 3D de obstruções e uma lista de quedas recentes.](../../../assets/blog/dishylink-browser-dashboard.png)

Ele também vai mais longe no tempo do que a página antiga. A antena guarda só as leituras dos últimos minutos, então, quando você vai procurar um problema, as provas geralmente já sumiram. O Dishylink continua registrando em segundo plano. Se a internet cair durante a noite, de manhã você vê quando aconteceu e quanto tempo durou.

A partir daí, dá para descobrir a causa. O Dishylink mostra quantos graus girar ou inclinar uma antena desalinhada, desenha as obstruções como um mapa 3D do céu e lista cada dispositivo da sua rede com os dados que ele usou. Na mesma janela você muda configurações como o derretimento de neve e a programação de repouso, e recebe uma notificação quando a antena fica offline.

| O que você quer ver ou fazer               | 192.168.100.1    | Dishylink                   |
| :----------------------------------------- | :--------------- | :-------------------------- |
| Se a antena está online                    | Sim              | Sim, com alertas            |
| Velocidade e latência ao vivo              | Não              | Sim                         |
| Histórico de quedas                        | Não              | Sim                         |
| Alinhamento                                | Alinhada ou não  | Graus para girar e inclinar |
| Obstruções                                 | Bloqueada ou não | Mapa 3D do céu              |
| Consumo de energia e dados por dispositivo | Não              | Sim                         |
| Configurações da antena                    | Só reiniciar     | Sim                         |

Se você gostava da página antiga porque ela abria no navegador, o mais parecido é a [extensão](/pt/blog/starlink-web-app/) para Chrome, Edge e Firefox, que deixa o painel inteiro a um clique. Também há um aplicativo para [Windows](/pt/blog/starlink-app-for-windows/) e [Mac](/pt/blog/starlink-app-for-mac/), que continua registrando depois que você fecha a janela. Todos são gratuitos e de código aberto, e você não precisa de conta para monitorar sua conexão. Só algumas coisas, como pausar um dispositivo ou mudar suas redes Wi-Fi, pedem que você entre na sua conta da Starlink.

[Baixe o Dishylink](/pt/#get) enquanto estiver conectado à sua rede Starlink e abra o programa: ele deve encontrar sua antena sozinho. Se o `192.168.100.1` abre no seu navegador, o Dishylink também consegue chegar à antena.
