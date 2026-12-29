---
title: "Dois estudantes hackearam uma antena Starlink por um cabo de rede: veja como conferir se a sua está segura"
description: "Dois estudantes assumiram o controle total de uma antena Starlink pela própria rede dela. A SpaceX já corrigiu a falha. Veja como foi o ataque e como conferir se a sua antena tem a correção."
hideSubtitle: true
publishDate: 2026-12-29T08:00:00Z
cover: ../../../assets/blog/starlink-dish-hacked.jpg
coverAlt: "Georg Felber e Johannes Berndorfer ao lado de uma antena Starlink em um mastro no telhado de um prédio em Viena."
coverCredit: CySec TU Wien
tags: [News]
sourceHash: "53347fee59cf"
---

Dois estudantes de Viena compraram um par de antenas Starlink usadas, desmontaram as duas e acabaram com o controle total do aparelho que milhões de pessoas têm no telhado. Em 27 de dezembro, Georg Felber e Johannes Berndorfer, da TU Wien, mostraram como fizeram isso no Chaos Communication Congress, uma das conferências de hackers mais conhecidas do mundo.

É uma manchete assustadora para quem tem uma, então vamos primeiro à boa notícia: a brecha foi fechada há meses. Os estudantes [avisaram a SpaceX em março de 2026](https://www.tuwien.at/en/tu-wien/news/news-articles/news/starlink-gehackt-studierende-der-tu-wien-uebernehmen-die-volle-kontrolle-ueber-die-satellitenantenne), e a SpaceX corrigiu a falha antes do fim do dia. Se a sua antena ficou online desde então, é quase certo que ela já se atualizou sozinha. Conferir leva cerca de um minuto, e vamos mostrar como, mas antes ajuda saber o que eles encontraram.

## Como os estudantes hackearam uma antena Starlink

Antenas Starlink já tinham sido invadidas antes, mas só por quem abria o aparelho e mexia na parte eletrônica. Felber e Berndorfer queriam saber se dava para fazer isso apenas com software.

Mesmo assim, eles precisaram abrir uma antena para começar. Copiaram o software do chip de memória e o estudaram nos próprios computadores até achar um erro em um dos programas da SpaceX, um serviço chamado sxtftpd. Enviando a ele o tipo errado de dados, conseguiam fazer a antena executar o código deles. A antena mantém os programas trancados em espaços separados justamente para impedir esse tipo de coisa, então eles usaram uma segunda falha, já conhecida, do Linux para sair dali e tomar o aparelho inteiro.

Depois que descobriram como fazer, não precisavam abrir mais nada. Bastava uma conexão de rede com a antena. Eles dizem que o ataque funcionou em três antenas, de duas gerações do hardware da Starlink, e a falha agora tem um número oficial, CVE-2026-90478.

## Alguém poderia hackear a sua antena Starlink desse jeito?

É aqui que algumas manchetes exageram. Ninguém poderia fazer isso com você do outro lado da internet. Segundo [o resumo dos próprios pesquisadores](https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/), o invasor precisava de uma conexão direta com a antena, e eles citam duas formas de conseguir isso:

- um cabo de rede ligado à antena
- o roteador fornecido pela Starlink, quando está em modo bypass

O modo bypass é a configuração usada por quem prefere que o próprio roteador cuide da rede, então é nele que você deve pensar se divide um prédio, um escritório ou um camping com pessoas que não conhece.

Além disso, tudo parou na antena. Os estudantes assumiram o controle dos aparelhos que tinham na frente deles. Eles não afirmam ter chegado aos satélites da Starlink nem à conexão de outra pessoa.

## Como conferir se a sua antena Starlink tem a correção

O que importa é a versão do software da sua antena. Os pesquisadores dizem que a versão **2026.02.25**, de por volta de 1º de março, já tem a correção, então você precisa dela ou de uma mais nova. O número é uma data que começa pelo ano, o que facilita a comparação.

O jeito mais rápido de ver é a página da própria antena. Conecte-se à sua rede Starlink, abra `http://192.168.100.1` no navegador e procure a versão do software. Se a página não carregar, nosso guia sobre [como usar o 192.168.100.1](/pt/blog/dishy-starlink-com-not-working/) explica os motivos mais comuns.

Se você usa o [Dishylink](/pt/), ela já está na sua tela. Abra o painel e procure o cartão "Terminal Starlink", onde a versão aparece como "Firmware", ao lado do modelo e do hardware da antena. O Dishylink é um aplicativo gratuito para [Windows](/pt/blog/starlink-app-for-windows/) e [Mac](/pt/blog/starlink-app-for-mac/) e também funciona como [extensão do navegador](/pt/blog/starlink-web-app/), então você pode acompanhar a versão depois de cada atualização em vez de ter que procurar.

## O que fazer se o software da sua Starlink estiver desatualizado

As antenas Starlink se atualizam sozinhas, e não dá para instalar uma versão nova manualmente. Se a sua está atrasada, provavelmente ficou desligada. Uma antena reserva no armário, uma Mini que você só leva para acampar ou uma usada, como as que os estudantes compraram, podem ainda estar com um software antigo.

Ligue a antena, deixe-a com uma visão livre do céu e mantenha-a online. Ela baixa a atualização sozinha e reinicia para instalar, geralmente de madrugada. Você pode ver em que horário ela tem permissão para fazer isso, e conferir se as atualizações não estão adiadas, no aplicativo da Starlink ou nas configurações do Dishylink, em "Atualizações de software". Depois, olhe a versão de novo no dia seguinte.

Aproveite para definir uma senha forte no Wi-Fi e não deixe um cabo da antena ou do roteador onde estranhos possam se conectar. Essa falha acabou, mas a próxima, seja qual for, pode precisar da mesma porta de entrada.

## O que a SpaceX fez

A SpaceX sai bem dessa história. Ela corrigiu o problema no dia em que foi avisada e, no fim de agosto, convidou os dois para ir a Redmond, perto de Seattle, explicar aos engenheiros o que tinham feito. Felber e Berndorfer dizem que, desde então, a empresa acrescentou outras proteções aos seus aparelhos, incluindo algumas recomendadas por eles.

Eles também foram pagos por isso. A TU Wien chama a recompensa de "substancial", sem dar um valor, enquanto o [Notebookcheck informa](https://www.notebookcheck.net/Starlink-dish-hacked-by-two-students-over-a-network-cable.1490375.0.html) que o grupo de pesquisa deles fala em 100 mil dólares. Hoje os dois trabalham com a Starlink para deixar os aparelhos dela mais difíceis de invadir, um final melhor do que o da maioria das histórias que começam com uma antena hackeada.
