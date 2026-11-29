---
title: Como descobrir a qual satélite Starlink você está conectado
description: "A vista de satélites ao vivo do Dishylink mostra o satélite Starlink que sua antena provavelmente está usando, pelo nome e em 3D. Veja como encontrá-lo e como ele é calculado."
publishDate: 2026-11-10T04:00:00Z
cover: ../../../assets/blog/which-starlink-satellite-am-i-connected-to.jpg
coverAlt: 'A vista de satélites ao vivo do Dishylink, com um feixe até o provável satélite em serviço, ao lado das palavras "Which Starlink satellite?".'
tags: [Satellites]
sourceHash: "bd55b84a5f45"
---

Você pode descobrir a qual satélite Starlink sua antena está conectada com o Dishylink. A vista de satélites ao vivo dele mostra o céu acima da sua antena em 3D e marca, com o nome, o satélite que sua antena provavelmente está usando.

A Starlink não mostra essa informação. O aplicativo oficial da Starlink exibe as estatísticas da sua conexão e o mapa de obstruções, mas não o satélite em uso. A página de status da antena também não mostra.

Este guia explica por que é difícil identificar o satélite e apresenta três formas de encontrá-lo. O Dishylink é o nosso aplicativo.

## Resumo rápido

- Uma antena Starlink muda de satélite mais ou menos a cada 15 segundos.
- A antena não informa qual satélite está usando, então a resposta precisa ser calculada.
- A vista de satélites ao vivo do Dishylink calcula o satélite provável e o mostra em tempo real.
- Você também pode estimá-lo com um mapa de satélites ao vivo ou deduzi-lo a partir do mapa de obstruções.

## Por que a Starlink não mostra o satélite

### O satélite muda a cada 15 segundos

Um satélite Starlink atravessa o seu céu em poucos minutos. A rede passa cada antena de um satélite para o próximo seguindo um cronograma compartilhado de 15 segundos.

### A antena não informa o satélite

Os dados que uma antena compartilha na sua rede incluem velocidade, latência, obstruções, alinhamento e alertas. Eles não incluem o satélite em uso.

Qualquer ferramenta que diga o nome do seu satélite o calcula a partir de três coisas: sua localização, a posição de cada satélite e as partes do seu céu que estão obstruídas.

## 3 formas de descobrir seu satélite Starlink

| Método                                     | Precisão                  | Esforço                          |
| :----------------------------------------- | :------------------------ | :------------------------------- |
| 1. Vista de satélites ao vivo do Dishylink | Uma estimativa cuidadosa  | Abrir o aplicativo               |
| 2. Um mapa de satélites ao vivo            | Uma estimativa aproximada | Comparar o mapa com a sua antena |
| 3. O método do mapa de obstruções          | O mais preciso            | Capturas repetidas e comparação  |

## 1. Vista de satélites ao vivo do Dishylink (recomendado)

O [Dishylink](/pt/) é um aplicativo gratuito e de código aberto para Starlink, disponível para Mac, Windows e navegadores. A vista de satélites dele mostra os satélites acima da sua antena e identifica aquele que provavelmente está atendendo você.

![A vista de satélites ao vivo do Dishylink: satélites cruzando o céu acima de um domo de obstruções em 3D, com um feixe até o provável satélite em serviço.](../../../assets/shots/satellite.png)

### Como abrir a vista de satélites

1. [Baixe o Dishylink](/pt/#get) e abra-o conectado à sua rede Starlink.
2. No painel, clique em Vista de satélites ao vivo, na seção Obstruções.
3. Defina sua localização. Você pode colar coordenadas, usar a localização do navegador ou usar uma estimativa no nível da cidade.

### O que a vista de satélites mostra

- Todos os satélites Starlink que estão acima de você no momento, se movendo em tempo real
- Um feixe da sua antena até o provável satélite em serviço, com o nome dele (por exemplo, `STARLINK-31437`)
- A elevação e a distância do satélite
- O número de satélites acima de você e quantos deles sua antena poderia usar
- Suas obstruções, desenhadas no mesmo domo
- Detalhes da passagem de qualquer satélite em que você clicar

### Como o Dishylink identifica o satélite

1. Ele carrega a órbita de cada satélite Starlink. A SpaceX fornece esses dados e o CelesTrak os publica.
2. Ele usa sua localização para calcular onde cada satélite está no seu céu.
3. Ele descarta os satélites baixos demais. Uma antena usa satélites acima de cerca de 25 graus de elevação.
4. Ele descarta os satélites que estão atrás de uma obstrução no seu mapa de obstruções.
5. Ele escolhe o satélite mais alto entre os que sobraram.
6. Ele repete a escolha a cada 15 segundos, acompanhando o cronograma de troca da Starlink.

O aplicativo identifica o resultado como "Satélite em serviço provável" porque é uma estimativa. A antena não confirma qual satélite está usando.

### Por que o Dishylink precisa da sua localização

Desde maio de 2026, as antenas em planos residenciais não compartilham mais a posição GPS com os aplicativos da sua rede. O Dishylink pede sua localização uma vez e a guarda no seu computador.

## 2. Um mapa de satélites ao vivo

Você pode fazer uma estimativa aproximada sem instalar nada.

### Passo a passo

1. Abra um mapa de satélites ao vivo, como o [satellitemap.space](https://satellitemap.space), e encontre sua localização.
2. Observe os satélites Starlink passando acima de você.
3. Verifique para que direção sua antena está voltada. O alinhamento aparece no aplicativo da Starlink e na página de status da antena em `http://192.168.100.1`.
4. Encontre o satélite mais alto na parte do céu para onde sua antena está voltada.

### Limitações

- O mapa mostra onde os satélites estão, não qual deles sua antena está usando.
- O mapa não conhece suas obstruções.
- O satélite muda a cada 15 segundos.

## 3. O método do mapa de obstruções

Este método é preciso, mas lento. É o método que [pesquisadores usaram](https://arxiv.org/abs/2307.00402) para estudar como a Starlink atribui os satélites.

Enquanto um satélite atende sua antena, a antena registra o caminho que acompanhou pelo céu. Esse caminho aparece como um novo rastro no mapa de obstruções. Comparar o rastro com as órbitas publicadas dos satélites identifica o satélite.

Para usar este método, você precisa capturar o mapa de obstruções repetidamente e fazer a comparação por conta própria. O [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) consegue salvar o mapa de obstruções como imagens.

## Perguntas frequentes

### O aplicativo da Starlink mostra a qual satélite estou conectado?

Não. O aplicativo da Starlink mostra as estatísticas da conexão e o seu mapa de obstruções, mas não o satélite em uso.

### Com que frequência uma antena Starlink troca de satélite?

Mais ou menos a cada 15 segundos. As trocas seguem um cronograma compartilhado por todas as antenas.

### Quantos satélites Starlink estão acima de mim?

O número depende da sua localização e muda o tempo todo. A vista de satélites do Dishylink mostra quantos satélites estão acima de você e quantos estão altos o bastante para sua antena usar.

### Saber o satélite ajuda a resolver uma conexão ruim?

Não diretamente, porque você não pode escolher o satélite. Mas ajuda a entender as obstruções. Se sua conexão cai toda vez que o satélite provável passa atrás da mesma árvore, você sabe o que podar ou para onde mudar a antena.
