---
title: "Aplicativo da Starlink para PC com Windows: as melhores formas de gerenciar sua antena"
description: "Não existe um aplicativo oficial da Starlink para Windows 11 ou 10, então criamos um gratuito. Veja como baixar o Dishylink e as outras formas de gerenciar a Starlink pelo PC."
hideSubtitle: true
publishDate: 2026-11-10T08:00:00Z
updatedDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "O painel do Dishylink em um monitor perto da janela, com uma antena Starlink no telhado lá fora e os prédios de uma cidade ao fundo."
tags: [Windows]
sourceHash: "0e33c0454820"
---

Se você tem Starlink e trabalha no PC, provavelmente conhece a rotina. Uma chamada trava ou uma página demora uma eternidade para carregar, então você para o que está fazendo, procura o celular, abre o aplicativo da Starlink e tenta entender, em um gráfico pequeno, o que acabou de acontecer. Funciona, mas é um jeito estranho de verificar a conexão que o seu computador está usando enquanto você está sentado na frente dele.

O motivo é que a SpaceX só faz o aplicativo da Starlink para iPhone, iPad e Android. Não existe um aplicativo oficial da Starlink para Windows 11 ou Windows 10, e é por isso que tanta gente procura um e acaba em tópicos antigos de fóruns. Foi essa lacuna que nos levou a criar o [Dishylink](/pt/), um aplicativo de desktop gratuito da Starlink que roda nos dois.

Mas ele não é a única forma de gerenciar a Starlink pelo PC. Sua antena tem uma pequena página web própria, sua conta da Starlink abre em qualquer navegador e existem mais algumas opções para quem gosta de mexer. Vamos começar pelo Dishylink, que é o que conhecemos melhor, e depois passar pelos outros e por quando cada um faz sentido.

## Dishylink: um aplicativo de desktop completo da Starlink para o seu PC com Windows

O Dishylink conversa diretamente com a sua antena e o seu roteador pela rede da sua casa, então não é preciso criar conta para começar a usar. Ao abrir, você vê o que a sua conexão está fazendo naquele momento: a velocidade de download e de upload, a latência, o consumo de energia, os pings bem-sucedidos e quanto do céu está bloqueado.

![O Dishylink no Windows 11, com indicadores ao vivo acima dos gráficos de velocidade, latência e consumo de energia e um mapa 3D de obstruções.](../../../assets/blog/dishylink-windows-dashboard.png)

### Veja a velocidade, a latência e o histórico de quedas da sua Starlink

Só que esses números ao vivo ajudam apenas enquanto algo está dando errado, e a maioria dos problemas já passou quando você vai procurar. A antena também não ajuda muito, porque só se lembra dos últimos minutos. É por isso que o Dishylink continua registrando em segundo plano e monta o próprio histórico de quedas. Quando alguém disser que a internet caiu ontem à noite, você pode voltar no dia, na semana ou no mês e ver quando aconteceu e quanto tempo durou. O painel de disponibilidade mostra um período mais longo, com um calendário dos últimos 12 meses que indica se cada dia foi bom ou ruim.

Saber quando aconteceu leva à próxima pergunta: de quem foi a culpa? Para responder, o Dishylink desenha no mesmo gráfico o atraso até a Starlink e o atraso até o seu roteador. Se as duas linhas estão calmas e um vídeo continua travando, o problema provavelmente está no site que você está usando. Se a linha do roteador dispara, o problema está dentro de casa, e chegar mais perto do roteador vai ajudar mais do que falar com o suporte.

![O painel de latência do Dishylink, comparando a latência da Starlink e a do roteador ao longo de quinze minutos.](../../../assets/shots/latency-dark.png)

Quando você quiser um número simples em vez de um gráfico, também há um teste de velocidade integrado, que mede o download, o upload e a latência pela conexão da Starlink.

![O teste de velocidade do Dishylink, mostrando download, upload e latência medidos com a Cloudflare.](../../../assets/shots/speedtest-dark.png)

### Verifique o alinhamento e as obstruções da sua Starlink

Se é a linha da Starlink que dispara, o próximo passo é olhar para a própria antena. Muitas antenas Starlink não têm motores, então cabe a você apontá-las para o lado certo, e uma antena que estava perfeita no verão pode ser empurrada pelo vento ou por uma escada mal apoiada sem ninguém perceber. O painel de alinhamento mostra para onde a sua antena está apontando e para onde ela quer apontar, tanto na rotação quanto na inclinação. Se os dois não batem, ele diz quantos graus girar ou inclinar a antena e em que direção, e os mostradores se movem enquanto você ajusta.

![O painel de alinhamento do Dishylink, com mostradores de rotação e inclinação que indicam para onde a antena aponta e para onde deveria apontar.](../../../assets/shots/alignment-dark.png)

Uma antena bem apontada ainda pode ter uma árvore ou uma chaminé no caminho. Para isso, o Dishylink desenha o seu mapa de obstruções como uma cúpula 3D do céu, com as partes bloqueadas em vermelho, para você ver de que lado está o problema antes de subir para resolver. A vista de satélites ao vivo vai um passo além e mostra os satélites Starlink passando sobre a sua casa, junto com aquele que a sua antena provavelmente está usando.

![A vista de satélites ao vivo do Dishylink, com satélites cruzando o céu acima de uma cúpula 3D de obstruções e um feixe até o satélite provavelmente em uso.](../../../assets/shots/satellite.png)

### Veja quais dispositivos estão usando os dados da sua Starlink

Às vezes a antena está bem apontada, o céu está livre e a internet continua lenta. Nesse caso, pode ser que algo em casa esteja usando tudo. O Dishylink lista cada dispositivo da sua rede com a banda Wi-Fi, a intensidade do sinal e quantos dados ele usou neste mês, então geralmente é fácil achar o culpado.

![O painel de uso de dados do Dishylink, com os totais de download e upload e o uso por dispositivo.](../../../assets/shots/data-usage-dark.png)

### Acompanhe o consumo de energia da sua Starlink

Uma antena não consome só dados. Ela funciona dia e noite, e se você vive fora da rede elétrica, viaja de motorhome ou só quer saber quanto ela pesa na conta de luz, o consumo importa. A antena não mantém um total, então o Dishylink faz isso por você. Dá para ver os watts naquele momento, a média e a energia total usada no dia, na semana ou no mês em kWh, que é o número de que você precisa para calcular quanto custa ou o tamanho da bateria necessária.

![O painel de consumo de energia do Dishylink, com o consumo ao vivo e a energia usada ao longo do tempo.](../../../assets/shots/power-dark.png)

### Mude as configurações da Starlink pelo PC

Quando você souber o que a sua antena está fazendo, provavelmente vai querer mudar alguma coisa, então as configurações para as quais você normalmente abriria o aplicativo do celular também estão aqui. Você pode definir horários de repouso para a antena se quiser economizar energia à noite, ligar o derretimento de neve antes de uma noite fria, escolher quando as atualizações podem reiniciá-la ou reiniciar a antena da sua mesa. O roteador tem uma página própria, onde você pode mudar os nomes e as bandas do Wi-Fi, usar um DNS personalizado ou mudar para o modo bypass.

![As configurações da Starlink no Dishylink: derretimento de neve, programação de repouso, atualizações de software e ações de manutenção.](../../../assets/shots/settings-starlink-dark.png)

Depois de achar o dispositivo que está devorando seus dados, você também pode agir. O Dishylink pode pausá-lo na hora, ou você pode criar uma regra e parar de pensar nisso. Uma regra pode limitar quantos dados um dispositivo usa, restringi-lo a certos horários ou dar acesso por um tempo definido, o que é ótimo para um videogame em noite de aula.

![A aba Regras da rede no Dishylink, com um limite de dados, uma programação e um timer.](../../../assets/shots/network-rules-dark.png)

Pausar dispositivos, criar regras e mudar suas redes Wi-Fi passam pela sua conta da Starlink, por isso o Dishylink pede que você entre nela para essas ações. Tudo o que você leu antes disso, das velocidades ao vivo ao histórico, funciona sem conta.

### Receba alertas de queda da Starlink no Windows

Nada disso exige uma janela aberta o dia inteiro. Quando você fecha o Dishylink, ele vai para a bandeja do sistema e continua registrando, e se a antena ficar offline, superaquecer ou pegar mau tempo, você recebe uma notificação normal do Windows. Se você gosta de acompanhar a velocidade enquanto trabalha, abra o menu da bandeja e escolha "Mostrar taxa na barra de tarefas", que coloca uma pequena leitura ao vivo por cima das outras janelas. O Dishylink também pode iniciar com o Windows e se atualiza sozinho, então há muito pouco para cuidar depois que ele está rodando.

### Como instalar o Dishylink no Windows

A instalação leva alguns minutos:

1. [Baixe o Dishylink para Windows](/pt/#get). O instalador Universal é a escolha certa para a maioria das pessoas.
2. Execute o instalador.
3. Verifique se o seu PC está conectado à sua rede Starlink e abra o Dishylink.

Se você prefere saber antes o que está instalando, todo o projeto é de código aberto e você pode ler o código no [GitHub](https://github.com/DaveyHert/dishylink). O que ele registra fica no seu PC.

Há uma coisa que ele não faz: configurar um kit Starlink novinho. Você ainda precisa do aplicativo oficial em um celular ou tablet para essa primeira configuração, e depois pode fazer o resto pelo PC.

## Verifique sua antena Starlink em 192.168.100.1

Às vezes, tudo isso é mais do que você precisa. Se só quer saber se a antena está online, você pode perguntar direto a ela, porque toda antena Starlink tem uma pequena página web própria. Conecte-se à sua rede Starlink, abra qualquer navegador e acesse `http://192.168.100.1`.

A página informa se a antena está online, há quanto tempo está ligada, se está bem alinhada e se algo bloqueia a visão dela. Também tem um botão para reiniciá-la. Mas é praticamente só isso. A antena já teve uma página bem mais completa, só que a Starlink a aposentou em 2024, e a que restou não tem velocidade, latência, histórico nem configurações de Wi-Fi.

Se ela não carregar, o motivo mais comum é que o seu PC não está de fato na rede Starlink, seja porque há uma VPN ligada, seja porque ele entrou em outra rede Wi-Fi. Quem usa o próprio roteador com a Starlink em modo bypass também pode precisar adicionar uma rota para esse endereço antes que a página abra.

## Gerencie sua fatura e seu plano da Starlink em starlink.com

Nem o Dishylink nem a página da antena podem mudar o que você paga. Para isso, entre em starlink.com, que funciona em qualquer navegador e é onde ficam o seu plano, as faturas, os dados de pagamento, os pedidos e o suporte. É o oposto dos outros dois: ele sabe tudo sobre a sua conta, mas não mostra o que a sua antena ou a rede da sua casa está fazendo agora.

## Dá para usar o aplicativo oficial da Starlink no Windows?

Falta o próprio aplicativo oficial. Existem programas chamados emuladores, como o BlueStacks, que rodam aplicativos de Android no Windows, e algumas pessoas usam um deles para abrir o aplicativo da Starlink no PC. Nós não testamos, e isso tem algumas desvantagens. Você instala um programa grande para rodar um único aplicativo, continua com uma tela de celular dentro de uma janela, e o emulador precisa estar configurado para que o aplicativo alcance a sua antena.

Se você for procurar o aplicativo, tome cuidado com o lugar de onde baixa. A SpaceX não publica um instalador da Starlink para Windows, então um site que oferece um não está entregando o verdadeiro.

## Ferramentas de linha de comando para o seu próprio monitoramento da Starlink

No outro extremo estão as pessoas que preferem os números brutos e fazem os próprios gráficos. Para elas existe o [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools), um conjunto de scripts Python de código aberto que leem os mesmos dados locais da antena e os enviam para um arquivo de texto ou um banco de dados como InfluxDB ou SQLite. Não há nenhuma interface, então o normal é combiná-lo com algo como o Grafana. É uma boa opção se você já tem o seu próprio monitoramento, e muito trabalho se não tem.

## Qual aplicativo da Starlink para PC você deve usar?

A maioria das pessoas acaba usando dois deles. O Dishylink cuida do dia a dia, ou seja, acompanhar a conexão, rever problemas e mudar configurações, e o starlink.com cuida das faturas. Os outros servem para momentos específicos:

| Se você quer                                    | Use                                     |
| :---------------------------------------------- | :-------------------------------------- |
| Ver sua velocidade, histórico e dispositivos    | Dishylink                               |
| Conferir se a antena está online                | `http://192.168.100.1`                  |
| Mudar de plano ou achar uma fatura              | starlink.com                            |
| Configurar um kit novo                          | O aplicativo da Starlink no seu celular |
| Levar os dados para o seu próprio monitoramento | starlink-grpc-tools                     |

Seja qual for a sua escolha, você não vai precisar procurar o celular na próxima vez que uma chamada travar.
