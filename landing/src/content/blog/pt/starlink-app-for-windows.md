---
title: "Aplicativo da Starlink para Windows: as melhores formas de gerenciar sua antena pelo PC"
description: "O Dishylink é um aplicativo de desktop gratuito da Starlink para Windows 10 e 11. Veja o que ele faz e como se compara com todas as outras formas de gerenciar a Starlink pelo PC."
publishDate: 2026-11-10T08:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: 'A seção de latência do Dishylink ao lado das palavras "Starlink desktop app for Windows".'
tags: [Windows]
sourceHash: "2bffb213397b"
---

Existe um aplicativo de desktop da Starlink para Windows. Ele se chama Dishylink e é gratuito. Ele roda no Windows 10 e no Windows 11 e mostra no seu PC a velocidade, a latência, as interrupções, o uso de dados e os dispositivos conectados da sua Starlink.

A SpaceX não faz um aplicativo para Windows. O aplicativo oficial da Starlink está disponível apenas para iPhone, iPad e Android. Este guia explica como usar o Dishylink no Windows e apresenta as outras formas de gerenciar a Starlink pelo computador.

O Dishylink é o nosso aplicativo. As informações sobre as páginas da própria Starlink foram verificadas em uma antena Starlink em novembro de 2026.

## Resumo rápido

- O aplicativo oficial da Starlink não está disponível para Windows.
- O Dishylink é um aplicativo de desktop gratuito da Starlink para Windows 10 e 11. Ele funciona pela sua rede local e não precisa de conta Starlink.
- Sua antena tem uma página de status básica em `192.168.100.1`.
- Faturamento, mudanças de plano e suporte ficam em starlink.com.

## 5 formas de gerenciar a Starlink no Windows

| Método                               | O que é                                                | Ideal para                          |
| :----------------------------------- | :----------------------------------------------------- | :---------------------------------- |
| 1. Dishylink                         | Um aplicativo de desktop gratuito para Windows 10 e 11 | Monitoramento, histórico e controle |
| 2. A página de status da antena      | Uma página que sua antena oferece em `192.168.100.1`   | Verificar se a antena está online   |
| 3. Sua conta Starlink                | starlink.com em qualquer navegador                     | Faturamento, plano e suporte        |
| 4. O app para Android em um emulador | O app de celular rodando em uma janela                 | Um ajuste que só o app oficial tem  |
| 5. Ferramentas de linha de comando   | Scripts de código aberto                               | Montar seus próprios painéis        |

## 1. Dishylink (recomendado)

O [Dishylink](/pt/) é um aplicativo de desktop gratuito e de código aberto para Windows. Ele se conecta diretamente à sua antena e ao seu roteador pela sua rede doméstica. Não precisa de conta, e os dados que ele registra ficam no seu PC.

Uma antena Starlink guarda apenas os últimos minutos do próprio histórico. O Dishylink grava continuamente, então você pode rever sua conexão por dia, semana ou mês.

### O que o Dishylink mostra

- Velocidade de download e upload, latência, consumo de energia, pings bem-sucedidos e céu obstruído, atualizados ao vivo
- Histórico gravado de cada um desses dados, por dia, semana e mês
- A latência da Starlink e a latência do roteador no mesmo gráfico, para você ver de onde vem um atraso
- Todos os dispositivos da sua rede, com a banda Wi-Fi, a intensidade do sinal e o uso de dados no mês de faturamento
- Alertas quando a antena ou o roteador para de responder, superaquece ou é afetado pelo clima
- Seu mapa de obstruções e uma vista ao vivo dos satélites acima de você

![A seção de latência do Dishylink, comparando a latência da Starlink e a do roteador ao longo de quinze minutos.](../../../assets/shots/latency-dark.png)

### O que você pode controlar

- Derretimento de neve: automático, sempre ligado ou desligado
- Programação de repouso: desligue a antena durante parte de cada dia
- Atualizações de software: escolha o horário das reinicializações de atualização ou adie as atualizações por até 3 dias
- Manutenção: reinicie a antena, redefina o mapa de obstruções, recolha ou desdobre kits motorizados e faça a redefinição de fábrica
- Roteador: nomes e bandas das redes Wi-Fi, DNS personalizado, modo bypass, reinicialização e redefinição de fábrica do roteador
- Dispositivos: pause e retome qualquer dispositivo da sua rede

![As configurações da Starlink no Dishylink: derretimento de neve, programação de repouso, atualizações de software e ações de manutenção.](../../../assets/shots/settings-starlink-dark.png)

### Regras de rede

- Limites de dados para um dispositivo ou um grupo de dispositivos
- Horários que só deixam um dispositivo online em determinadas horas
- Temporizadores que liberam o acesso de um dispositivo por um tempo definido

![A aba Regras do Dishylink, com um limite de dados, um horário e um temporizador.](../../../assets/shots/network-rules-dark.png)

### Recursos no Windows

- Notificações do Windows para os alertas, mesmo com a janela do aplicativo fechada
- Velocidade de download e upload ao vivo em um pequeno mostrador que fica por cima das outras janelas. Ative-o com Mostrar taxa na barra de tarefas, no menu do ícone da bandeja.
- Fica na bandeja do sistema e continua gravando depois que você fecha a janela
- Pode iniciar junto com o Windows
- Atualiza-se sozinho

### Como instalar o Dishylink no Windows

1. [Baixe o Dishylink para Windows](/pt/#get). Escolha o instalador Universal, a menos que você precise da versão x64 ou ARM64.
2. Execute o instalador.
3. Conecte seu PC à sua rede Starlink.
4. Abra o Dishylink.

### Limitações

- A configuração inicial de um kit Starlink novo ainda exige o aplicativo oficial da Starlink.
- Alguns controles, como pausar dispositivos e as regras de rede, exigem que você entre na sua conta Starlink. O monitoramento funciona sem conta.

## 2. A página de status da antena (192.168.100.1)

As antenas Starlink costumavam oferecer um portal web completo neste endereço. A Starlink o abandonou em 2024. Só restou uma pequena página de diagnóstico.

### Como abrir

1. Conecte seu PC à sua rede Starlink.
2. Abra um navegador.
3. Acesse `http://192.168.100.1`.

### O que a página mostra

Em uma antena com o software de outubro de 2026, a página mostra:

- Se a antena está online
- O tempo ativo
- O alinhamento (rotação e inclinação)
- O mapa de obstruções
- A versão do software
- Um botão Reboot

A página também exibe uma mensagem recomendando o aplicativo da Starlink para ter mais recursos.

### O que a página não mostra

- Velocidade ou latência
- Uso de dados
- Histórico
- Configurações de Wi-Fi

Se você usa seu próprio roteador com a Starlink em modo bypass, talvez precise adicionar uma rota para `192.168.100.1` nesse roteador antes que a página abra.

## 3. Sua conta Starlink (starlink.com)

Você pode entrar na sua conta Starlink em starlink.com por qualquer navegador no Windows. As páginas da conta cobrem seu plano, faturamento e dados de pagamento, pedidos e suporte.

As páginas da conta não mostram informações ao vivo sobre sua antena nem sobre sua rede doméstica.

## 4. O aplicativo para Android em um emulador

Emuladores de Android, como o BlueStacks, rodam aplicativos Android no Windows. Algumas pessoas usam um emulador para rodar o aplicativo oficial da Starlink no PC. Nós não testamos esse método.

### Pontos a considerar

- O aplicativo mantém o layout de celular dentro de uma janela.
- O emulador precisa ser configurado para que o aplicativo consiga acessar sua antena na rede local.
- Um emulador é um programa grande para instalar por causa de um único aplicativo.

A SpaceX não publica um instalador da Starlink para Windows. Cuidado com sites que oferecem um.

## 5. Ferramentas de linha de comando

O [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) é um conjunto de scripts Python de código aberto que leem os dados locais da antena. Os scripts podem gerar texto ou CSV, ou enviar os dados para InfluxDB, SQLite, MQTT ou Prometheus.

As ferramentas não têm interface gráfica. Você monta os gráficos por conta própria, geralmente com o Grafana. Esta opção atende quem já mantém o próprio sistema de monitoramento.

## Qual é a melhor opção?

- Para monitorar e controlar no dia a dia em um PC, use o Dishylink.
- Para verificar se a antena está online, abra `192.168.100.1`.
- Para faturamento, mudanças de plano e suporte, use starlink.com.
- Para um ajuste que só existe no aplicativo oficial, use o aplicativo da Starlink em um celular ou tablet.

## Perguntas frequentes

### Existe um aplicativo de desktop da Starlink para Windows?

Sim. O Dishylink é um aplicativo de desktop gratuito para Windows 10 e 11. O aplicativo oficial da Starlink, da SpaceX, está disponível apenas para iPhone, iPad e Android.

### Preciso de um aplicativo para usar a Starlink no PC?

Não. O PC se conecta à Starlink por Wi-Fi ou Ethernet como a qualquer outra rede. Um aplicativo só é necessário para monitorar a conexão ou mudar configurações.

### Por que o 192.168.100.1 não abre?

A página só funciona de dentro da sua rede Starlink. Verifique se o seu PC não está conectado a outra rede Wi-Fi ou ao hotspot do celular, e desative qualquer VPN. Se você usa seu próprio roteador com a Starlink em modo bypass, talvez o roteador precise de uma rota para o endereço da antena.

### É seguro instalar o Dishylink?

O Dishylink é de código aberto, e o código está disponível no [GitHub](https://github.com/DaveyHert/dishylink). Ele se comunica com sua antena e seu roteador na sua própria rede e não envia telemetria.
