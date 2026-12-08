---
title: "Starlink no Docker: 3 formas de monitorar sua antena a partir de um contêiner"
description: "O Dishylink roda um painel completo da Starlink e um gravador sempre ligado em um único contêiner Docker. Veja como configurar e como ele se compara com outras duas opções em contêiner."
publishDate: 2026-11-10T05:00:00Z
cover: ../../../assets/blog/starlink-monitoring-docker.jpg
coverAlt: 'A seção de consumo de energia do Dishylink e o comando "docker compose up --build", ao lado das palavras "Starlink in Docker".'
tags: [Docker]
sourceHash: "bab3f1c5fd08"
---

Você pode monitorar a Starlink a partir de um contêiner Docker em um Raspberry Pi ou em um servidor doméstico. O Dishylink roda um painel completo da Starlink e um gravador em um único contêiner, então sua conexão é gravada continuamente.

Isso importa porque uma antena Starlink guarda apenas os últimos minutos do próprio histórico. Para ver o que aconteceu durante a noite ou comparar um mês com outro, um gravador separado precisa ficar rodando o tempo todo.

Este guia explica como rodar o Dishylink no Docker e o compara com outras duas opções em contêiner. O Dishylink é o nosso aplicativo. As informações sobre as outras duas vêm da documentação delas em novembro de 2026.

## Resumo rápido

- O Dishylink roda um painel e um gravador da Starlink em um único contêiner.
- O starlink-grpc-tools exporta os dados da Starlink para um banco de dados como o InfluxDB.
- Um exportador para Prometheus fornece métricas da Starlink para o Prometheus e o Grafana.
- Nos três casos, o host do Docker precisa estar na sua rede Starlink.

## Requisitos

- Docker com Docker Compose
- Um computador conectado à sua rede Starlink. A antena só responde em `192.168.100.1` de dentro dessa rede.
- Para Raspberry Pi: um Pi 4 ou Pi 5 com o sistema de 64 bits e 4 GB de memória

## 3 formas de monitorar a Starlink com Docker

| Método                           | O que você recebe                       | Ideal para                                         |
| :------------------------------- | :-------------------------------------- | :------------------------------------------------- |
| 1. Dishylink                     | Um painel e um gravador                 | Um painel pronto para usar                         |
| 2. starlink-grpc-tools           | Scripts que exportam os dados da antena | Uma instalação de InfluxDB ou MQTT que você já tem |
| 3. Um exportador para Prometheus | Métricas para o Prometheus              | Um Prometheus e um Grafana que você já tem         |

## 1. Dishylink (recomendado)

O [Dishylink](/pt/) é um aplicativo gratuito e de código aberto para Starlink. O contêiner dele inclui o painel web e o gravador de histórico.

### Como rodar o Dishylink no Docker

1. Clone o repositório e inicie o contêiner:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   docker compose up --build
   ```

2. Abra `http://localhost:8080` em um navegador.
3. Para abrir o painel em outro dispositivo da sua rede, use o endereço IP do host com a porta 8080.

### O que você recebe

- O painel completo do Dishylink: velocidade, latência, consumo de energia, pings bem-sucedidos, céu obstruído, o mapa de obstruções e os dispositivos conectados
- Os mesmos controles de antena e roteador do aplicativo de desktop
- Gravação contínua, com histórico por dia, semana e mês
- Histórico guardado em um volume do Docker, então ele é mantido entre reinicializações e recompilações

![O painel do Dishylink, com blocos ao vivo acima dos gráficos de taxa de transferência, latência e energia.](../../../assets/shots/dashboard-dark.png)

### Observações

- Não há imagem pronta. O Docker Compose compila a imagem na sua máquina, o que leva alguns minutos na primeira vez.
- A imagem é compilada para amd64 e arm64. Isso cobre um PC comum, um Mac com Apple silicon e um Raspberry Pi de 64 bits.
- No Docker Desktop, não ative a rede do host (host networking). A porta publicada é suficiente.
- Rode apenas um gravador por rede. Se o aplicativo de desktop do Dishylink já estiver gravando, um segundo gravador dobra as requisições ao seu roteador.

## 2. starlink-grpc-tools

O [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) é um conjunto de scripts Python de código aberto que leem os dados locais da antena. O projeto publica uma imagem de contêiner para amd64 e arm64:

```sh
docker pull ghcr.io/sparky8512/starlink-grpc-tools
```

### O que ele faz

- Gera o status como texto ou CSV
- Envia dados para InfluxDB, SQLite, MQTT ou Prometheus
- Roda o script do InfluxDB por padrão, o que exige um servidor InfluxDB

As ferramentas não incluem um painel. Você monta os gráficos por conta própria, geralmente com o Grafana.

## 3. Um exportador para Prometheus

O [starlink_exporter](https://github.com/danopstech/starlink_exporter) é um exportador da Starlink para o Prometheus. Ele lê a antena e expõe as métricas dela na porta 9817. O projeto fornece uma imagem de contêiner, e a documentação aponta para um painel do Grafana.

Você precisa rodar o Prometheus e o Grafana por conta própria. Verifique a atividade recente do projeto antes de depender dele, porque a Starlink muda seus dados locais de tempos em tempos.

## Qual é a melhor opção?

- Para um painel pronto para usar, use o Dishylink.
- Se você já roda InfluxDB ou MQTT, use o starlink-grpc-tools.
- Se você já roda Prometheus e Grafana, use um exportador para Prometheus.

## Perguntas frequentes

### Dá para monitorar a Starlink em um Raspberry Pi?

Sim. O Dishylink e o starlink-grpc-tools rodam em arm64. Para o Dishylink, use um Pi 4 ou Pi 5 com o sistema de 64 bits e 4 GB de memória.

### O contêiner precisa do meu login da Starlink?

Não. As três opções leem a antena pela sua rede local, sem conta. O Dishylink tem um login opcional na conta Starlink que acrescenta as informações do seu plano e do faturamento.

### Por que o contêiner não mostra dados?

Geralmente o host do Docker não está na rede Starlink, ou está conectado por uma VPN. Abra `http://192.168.100.1` em um navegador no host. Se a página não carregar, o contêiner também não consegue acessar a antena.

### Isso vai deixar minha internet mais lenta?

Não. Essas ferramentas leem pequenas mensagens de status da antena e do roteador pela sua rede local. Seu tráfego de internet não passa por elas.
