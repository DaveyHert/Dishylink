---
title: "Aplicativo da Starlink para Mac: todas as formas de gerenciar sua antena no macOS"
description: "O Dishylink é um aplicativo de desktop gratuito e nativo da Starlink para Mac, com suas velocidades ao vivo na barra de menus. Veja o que ele faz e como se compara com todas as outras opções no macOS."
publishDate: 2026-11-10T07:00:00Z
cover: ../../../assets/blog/starlink-app-for-mac.jpg
coverAlt: 'As velocidades ao vivo do Dishylink na barra de menus do macOS e seus alertas na Central de Notificações, ao lado das palavras "Starlink desktop app for Mac".'
tags: [macOS]
sourceHash: "e15bf7c9b816"
---

Existe um aplicativo de desktop da Starlink para Mac. Ele se chama Dishylink e é gratuito. Ele mostra suas velocidades da Starlink ao vivo na barra de menus, envia alertas para a Central de Notificações e guarda um histórico da sua conexão.

A SpaceX não faz um aplicativo nativo para Mac. O aplicativo oficial da Starlink foi feito para celulares e tablets. Este guia explica como usar o Dishylink no Mac e apresenta as outras formas de gerenciar a Starlink pelo macOS.

O Dishylink é o nosso aplicativo. As informações sobre as páginas da própria Starlink e sobre a página do app na App Store foram verificadas em novembro de 2026.

## Resumo rápido

- O Dishylink é um aplicativo de desktop gratuito da Starlink para macOS 12 ou posterior. Ele funciona em Macs com Apple silicon e com Intel.
- O aplicativo oficial da Starlink para iPad pode ser instalado em Macs com Apple silicon que rodam o macOS 26 ou posterior.
- Sua antena tem uma página de status básica em `192.168.100.1`.
- Faturamento, mudanças de plano e suporte ficam em starlink.com.

## 5 formas de gerenciar a Starlink no Mac

| Método                             | Funciona em                                     | Ideal para                            |
| :--------------------------------- | :---------------------------------------------- | :------------------------------------ |
| 1. Dishylink                       | macOS 12 ou posterior, Apple silicon e Intel    | Monitoramento, histórico e controle   |
| 2. O app oficial para iPad         | Macs com Apple silicon no macOS 26 ou posterior | Configuração e ajustes no app oficial |
| 3. A página de status da antena    | Qualquer navegador                              | Verificar se a antena está online     |
| 4. Sua conta Starlink              | Qualquer navegador                              | Faturamento, plano e suporte          |
| 5. Ferramentas de linha de comando | Terminal                                        | Montar seus próprios painéis          |

## 1. Dishylink (recomendado)

O [Dishylink](/pt/) é um aplicativo gratuito e de código aberto para macOS. Ele se conecta diretamente à sua antena e ao seu roteador pela sua rede doméstica. Não precisa de conta, e os dados que ele registra ficam no seu Mac.

### Taxa de transferência ao vivo na barra de menus

O Dishylink pode mostrar suas velocidades de download e upload ao vivo na barra de menus do macOS, ao lado do relógio. Clique no ícone do Dishylink na barra de menus e escolha Mostrar taxa na barra de menus. A leitura continua sendo atualizada mesmo com a janela do aplicativo fechada.

![Velocidades de download e upload ao vivo do Dishylink na barra de menus do macOS, acima dos seus alertas na Central de Notificações.](../../../assets/shots/os-notifications-dark.png)

### Recursos no Mac

- Alertas na Central de Notificações quando a antena ou o roteador para de responder, superaquece ou é afetado pelo clima
- Continua gravando em segundo plano depois que você fecha a janela
- Pode iniciar ao fazer login
- Versões separadas para Apple silicon e Intel

### O que o Dishylink mostra

- Velocidade, latência, consumo de energia, pings bem-sucedidos e céu obstruído, ao vivo e por dia, semana ou mês
- A latência da Starlink e a latência do roteador no mesmo gráfico
- Todos os dispositivos da sua rede, com a banda Wi-Fi, a intensidade do sinal e o uso de dados de cada um
- Seu mapa de obstruções e uma vista 3D ao vivo dos satélites acima de você

![A seção de uso de dados do Dishylink, com os totais de download e upload e o uso por dispositivo.](../../../assets/shots/data-usage-dark.png)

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

### Como instalar o Dishylink no Mac

1. [Baixe o Dishylink para Mac](/pt/#get). Escolha `arm64` para Apple silicon (M1 ou posterior) ou `x64` para Intel.
2. Abra o arquivo baixado e mova o Dishylink para a pasta Aplicativos.
3. Abra o Dishylink. Na primeira vez, o macOS vai bloqueá-lo, porque a versão para Mac ainda não é assinada com um Apple Developer ID.
4. Feche o aviso e vá em Ajustes do Sistema › Privacidade e Segurança.
5. Role até Segurança e clique em Abrir Mesmo Assim, ao lado da mensagem sobre o Dishylink.

Você só precisa liberar o aplicativo uma vez.

### Limitações

- A configuração inicial de um kit Starlink novo ainda exige o aplicativo oficial da Starlink.
- Alguns controles, como pausar dispositivos e as regras de rede, exigem que você entre na sua conta Starlink. O monitoramento funciona sem conta.

## 2. O aplicativo oficial da Starlink para iPad

A App Store lista o aplicativo oficial da Starlink para Mac, além de iPhone e iPad. Trata-se da versão para iPad do aplicativo. A Apple o identifica como "Projetado para iPad. Não verificado para macOS."

### Requisitos

- Um Mac com chip M1 ou posterior
- macOS 26 ou posterior

Macs com Intel não conseguem rodá-lo.

### O que esperar

- Você entra com sua conta Starlink e tem o mesmo aplicativo que no iPad, incluindo a configuração.
- O aplicativo foi feito para toque e abre em uma janela do tamanho de um iPad.
- Ele não adiciona nada à barra de menus.

## 3. A página de status da antena (192.168.100.1)

As antenas Starlink costumavam oferecer um portal web completo neste endereço. A Starlink o abandonou em 2024. Só restou uma pequena página de diagnóstico.

### Como abrir

1. Conecte seu Mac à sua rede Starlink.
2. Abra o Safari ou outro navegador.
3. Acesse `http://192.168.100.1`.

### O que a página mostra

Em uma antena com o software de outubro de 2026, a página mostra se a antena está online, o tempo ativo, o alinhamento, o mapa de obstruções e a versão do software. Ela também tem um botão Reboot e uma mensagem recomendando o aplicativo da Starlink.

A página não mostra velocidade, latência, uso de dados nem histórico.

## 4. Sua conta Starlink (starlink.com)

Entre em starlink.com para gerenciar seu plano, faturamento e dados de pagamento, pedidos e suporte. As páginas da conta não mostram informações ao vivo sobre sua antena nem sobre sua rede.

## 5. Ferramentas de linha de comando

O [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) é um conjunto de scripts Python de código aberto que leem os dados locais da antena pelo Terminal. Os scripts podem gerar texto ou CSV, ou enviar os dados para InfluxDB, SQLite, MQTT ou Prometheus.

As ferramentas não têm interface gráfica. Você monta os gráficos por conta própria, geralmente com o Grafana.

## Qual é a melhor opção?

- Para monitorar e controlar no dia a dia em um Mac, use o Dishylink.
- Para a configuração inicial, ou para um ajuste que só existe no aplicativo oficial, use o aplicativo oficial para iPad se o seu Mac for compatível. Caso contrário, use o aplicativo no celular.
- Para verificar se a antena está online, abra `192.168.100.1`.
- Para faturamento, mudanças de plano e suporte, use starlink.com.

## Perguntas frequentes

### Existe um aplicativo de desktop da Starlink para Mac?

Sim. O Dishylink é um aplicativo de desktop gratuito para macOS 12 ou posterior, em Macs com Apple silicon e com Intel. O aplicativo oficial da SpaceX é um app para iPad que também pode ser instalado em Macs com Apple silicon que rodam o macOS 26 ou posterior.

### A Starlink funciona no Mac sem um aplicativo?

Sim. O Mac se conecta à Starlink por Wi-Fi ou Ethernet como a qualquer outra rede. Um aplicativo só é necessário para monitorar a conexão ou mudar configurações.

### Por que o macOS diz que o Dishylink não pode ser aberto?

A versão para Mac ainda não é assinada com um Apple Developer ID. Abra o aplicativo uma vez e depois libere-o em Ajustes do Sistema › Privacidade e Segurança. O passo a passo completo está na seção de instalação acima.

### O Dishylink me rastreia?

Não. O Dishylink não tem telemetria, análises nem rastreamento. Ele lê sua antena e seu roteador na sua própria rede, e os dados que ele registra ficam no seu Mac. O código está disponível no [GitHub](https://github.com/DaveyHert/dishylink).
