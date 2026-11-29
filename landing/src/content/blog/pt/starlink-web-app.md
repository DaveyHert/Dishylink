---
title: "Starlink pelo navegador: como usar a Starlink na web"
description: "O Dishylink coloca um painel completo da Starlink no Chrome, no Edge ou no Firefox. Veja como instalar e o que as próprias páginas web da Starlink conseguem ou não fazer."
publishDate: 2026-11-10T06:00:00Z
cover: ../../../assets/blog/starlink-web-app.jpg
coverAlt: 'O teste de velocidade do Dishylink em uma janela do navegador, ao lado dos logotipos do Chrome, do Edge e do Firefox e das palavras "Starlink in your browser".'
tags: [Browser]
sourceHash: "b3204652ae1f"
---

Você pode usar um painel completo da Starlink no seu navegador. O Dishylink é uma extensão gratuita para Chrome, Edge e Firefox que mostra a velocidade, a latência, o mapa de obstruções e os dispositivos conectados da sua Starlink.

A Starlink também tem duas páginas web próprias: a página de status embutida na antena e a sua conta em starlink.com. Este guia explica como instalar a extensão do Dishylink e para que serve cada uma das páginas da Starlink.

O Dishylink é o nosso aplicativo. As informações sobre as páginas da própria Starlink foram verificadas em novembro de 2026.

## Resumo rápido

- A extensão do Dishylink oferece um painel completo da Starlink no Chrome, no Edge ou no Firefox, com o mesmo monitoramento, os mesmos controles e as mesmas regras de rede do aplicativo de desktop.
- A página de status da antena em `192.168.100.1` mostra apenas o status básico.
- O starlink.com serve para faturamento, mudanças de plano e suporte.
- Você também pode rodar o painel do Dishylink por conta própria, a partir do código-fonte com `npm run dev` ou no Docker.

## 4 formas de usar a Starlink no navegador

| Método                                  | O que é                                                   | Ideal para                            |
| :-------------------------------------- | :-------------------------------------------------------- | :------------------------------------ |
| 1. Extensão do Dishylink para navegador | Um painel no Chrome, no Edge ou no Firefox                | Monitoramento e controle no navegador |
| 2. A página de status da antena         | Uma página que sua antena oferece em `192.168.100.1`      | Verificar se a antena está online     |
| 3. Sua conta Starlink                   | starlink.com                                              | Faturamento, plano e suporte          |
| 4. Um painel auto-hospedado             | O Dishylink rodando a partir do código-fonte ou no Docker | Rodar o painel por conta própria      |

## 1. A extensão do Dishylink para navegador (recomendado)

O [Dishylink](/pt/) é um aplicativo gratuito e de código aberto para Starlink. A extensão para navegador é o mesmo painel do aplicativo de desktop, aberto pela barra de ferramentas do navegador. Ela lê sua antena e seu roteador diretamente pela sua rede doméstica.

### Como instalar a extensão

1. Abra a página da loja do seu navegador:
   - [Chrome Web Store](https://chromewebstore.google.com/detail/dishylink/pljgamnkfokhbchiiommnblkjffffnna)
   - [Complementos do Edge](https://microsoftedge.microsoft.com/addons/detail/pknccegejhlgmeiojalenedmkbcaimdo)
   - [Complementos do Firefox](https://addons.mozilla.org/addon/dishylink/)
2. Adicione a extensão ao seu navegador.
3. Conecte seu computador à sua rede Starlink.
4. Clique no ícone do Dishylink na barra de ferramentas.

O painel abre em uma janela própria. Ele também pode abrir em uma aba comum do navegador.

### O que a extensão mostra

- Velocidade de download e upload, latência, consumo de energia, pings bem-sucedidos e céu obstruído, atualizados ao vivo
- Histórico gravado de cada um desses dados
- Todos os dispositivos da sua rede, com a banda Wi-Fi, a intensidade do sinal e o uso de dados de cada um
- Seu mapa de obstruções e uma vista ao vivo dos satélites acima de você
- Um teste de velocidade integrado
- Alertas, com notificações do navegador mesmo com o painel fechado
- O número de alertas ativos, como um indicador no ícone da barra de ferramentas

![O teste de velocidade do Dishylink, mostrando download, upload e latência medidos contra a Cloudflare.](../../../assets/shots/speedtest-dark.png)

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

Alguns controles, como pausar dispositivos e as regras de rede, exigem que você entre na sua conta Starlink. O monitoramento funciona sem conta. A extensão também pergunta qual dispositivo da lista é o seu, para nunca pausar o computador em que está rodando.

### Limitações

- A extensão só grava o histórico enquanto o navegador está aberto. Os períodos em que o navegador ficou fechado aparecem como lacunas.
- O Chrome precisa estar na versão 144 ou posterior. Versões anteriores têm um bug de rede local que impede a extensão de coletar dados.

Para gravação contínua, use o [aplicativo de desktop do Dishylink](/pt/#get) ou um painel auto-hospedado, descrito abaixo.

## 2. A página de status da antena (192.168.100.1)

As antenas Starlink costumavam oferecer um portal web completo neste endereço. A Starlink o abandonou em 2024. Só restou uma pequena página de diagnóstico.

### Como abrir

1. Conecte-se à sua rede Starlink.
2. Abra um navegador.
3. Acesse `http://192.168.100.1`.

### O que a página mostra

Em uma antena com o software de outubro de 2026, a página mostra:

- Se a antena está online
- O tempo ativo
- O alinhamento
- O mapa de obstruções
- A versão do software
- Um botão Reboot

A página também exibe uma mensagem recomendando o aplicativo da Starlink para ter mais recursos. Ela não mostra velocidade, latência, uso de dados, histórico nem configurações de Wi-Fi.

## 3. Sua conta Starlink (starlink.com)

Entre em starlink.com para gerenciar seu plano, faturamento e dados de pagamento, pedidos e suporte. As páginas da conta não mostram informações ao vivo sobre sua antena nem sobre sua rede doméstica.

## 4. Um painel auto-hospedado

O Dishylink é de código aberto, então você pode rodar o painel por conta própria e abri-lo em qualquer navegador. Há duas formas de fazer isso. Nos dois casos, o computador precisa estar na sua rede Starlink.

### Rodar a partir do código-fonte

1. Instale o Node.js 22.
2. Clone o repositório e instale as dependências:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   npm install
   ```

3. Inicie o painel:

   ```sh
   npm run dev
   ```

4. Abra `http://localhost:5173` no seu navegador.

### Rodar no Docker

O Docker empacota o mesmo painel com o gravador de histórico em um único contêiner. Isso é ideal para um computador que fica sempre ligado, como um Raspberry Pi, porque ele grava continuamente e qualquer dispositivo da sua rede pode abrir o painel.

Veja o nosso [guia para monitorar a Starlink no Docker](/pt/blog/starlink-monitoring-docker/) para o passo a passo da configuração.

## Perguntas frequentes

### Existe um aplicativo web da Starlink?

Sim. A extensão do Dishylink oferece um painel completo no Chrome, no Edge e no Firefox. As páginas web da própria Starlink são o site da conta em starlink.com e a página de status básica embutida na antena.

### Dá para configurar a Starlink pelo navegador?

A configuração inicial foi pensada para o aplicativo da Starlink em um celular ou tablet. O navegador serve para monitorar e gerenciar uma antena que já está configurada.

### Por que o 192.168.100.1 não abre?

A página só funciona de dentro da sua rede Starlink. Verifique se você não está conectado a outra rede Wi-Fi ou ao hotspot do celular, e desative qualquer VPN. Se você usa seu próprio roteador com a Starlink em modo bypass, talvez o roteador precise de uma rota para o endereço da antena.

### A extensão do Dishylink me rastreia?

Não. A extensão não tem telemetria, análises nem rastreamento. Ela lê sua antena e seu roteador na sua própria rede, e os dados que ela registra ficam no seu navegador. O código está disponível no [GitHub](https://github.com/DaveyHert/dishylink).
