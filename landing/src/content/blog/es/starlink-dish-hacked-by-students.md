---
title: "Dos estudiantes hackearon una antena Starlink a través de un cable de red: cómo comprobar que la tuya está a salvo"
description: "Dos estudiantes tomaron el control total de una antena Starlink a través de su propia red. SpaceX ya corrigió el fallo. Así fue el hackeo y así puedes comprobar que tu antena tiene la corrección."
hideSubtitle: true
publishDate: 2026-12-29T08:00:00Z
cover: ../../../assets/blog/starlink-dish-hacked.jpg
coverAlt: "Georg Felber y Johannes Berndorfer junto a una antena Starlink en un mástil sobre un tejado de Viena."
coverCredit: CySec TU Wien
tags: [News]
sourceHash: "53347fee59cf"
---

Dos estudiantes de Viena compraron un par de antenas Starlink de segunda mano, las desmontaron y acabaron con el control total del aparato que millones de personas tienen en su tejado. El 27 de diciembre, Georg Felber y Johannes Berndorfer, de la TU Wien, mostraron cómo lo hicieron en el Chaos Communication Congress, una de las conferencias de hackers más conocidas del mundo.

Es un titular alarmante si tienes una, así que primero la buena noticia: el agujero se cerró hace meses. Los estudiantes [avisaron a SpaceX en marzo de 2026](https://www.tuwien.at/en/tu-wien/news/news-articles/news/starlink-gehackt-studierende-der-tu-wien-uebernehmen-die-volle-kontrolle-ueber-die-satellitenantenne), y SpaceX lo corrigió antes de que terminara el día. Si tu antena ha estado conectada desde entonces, es casi seguro que ya se ha actualizado sola. Comprobarlo lleva alrededor de un minuto y te mostraremos cómo, pero antes ayuda saber qué encontraron.

## Cómo hackearon los estudiantes una antena Starlink

Ya se habían vulnerado antenas Starlink antes, pero solo abriéndolas y trabajando sobre su electrónica. Felber y Berndorfer querían saber si se podía hacer únicamente con software.

Aun así, tuvieron que abrir una antena para empezar. Copiaron el software de su chip de memoria y lo estudiaron en sus propias computadoras hasta encontrar un error en uno de los programas de SpaceX, un servicio llamado sxtftpd. Al enviarle datos del tipo equivocado, conseguían que la antena ejecutara su propio código. La antena mantiene sus programas encerrados en espacios separados justamente para evitar algo así, de modo que usaron un segundo fallo, ya conocido, de Linux para salir de ahí y hacerse con todo el dispositivo.

Una vez resuelto, ya no necesitaban abrir nada. Bastaba una conexión de red con la antena. Según cuentan, el ataque funcionó en tres antenas de dos generaciones del hardware de Starlink, y el fallo ya tiene un número oficial: CVE-2026-90478.

## ¿Podría alguien hackear tu antena Starlink de esta forma?

Aquí es donde algunos titulares van demasiado lejos. Nadie podía hacerte esto desde el otro lado de internet. Según [el resumen de los propios investigadores](https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/), el atacante necesitaba una conexión directa con la antena, y mencionan dos formas de conseguirla:

- un cable de red conectado a la antena
- el router que entrega Starlink, cuando está en modo bypass

El modo bypass es el ajuste que usan quienes prefieren que su propio router gestione la red, así que es el que debes tener en cuenta si compartes un edificio, una oficina o un campamento con gente que no conoces.

Además, todo se quedó en la antena. Los estudiantes tomaron el control de los aparatos que tenían delante. No afirman haber llegado a los satélites de Starlink ni a la conexión de otra persona.

## Cómo comprobar que tu antena Starlink tiene la corrección

Lo que importa es la versión de software de tu antena. Los investigadores dicen que la versión **2026.02.25**, de alrededor del 1 de marzo, ya incluye la corrección, así que necesitas esa o una más reciente. El número es una fecha que empieza por el año, por lo que es fácil de comparar.

La forma más rápida de verla es la página de la propia antena. Conéctate a tu red Starlink, abre `http://192.168.100.1` en un navegador y busca la versión de software. Si la página no carga, nuestra guía sobre [cómo usar 192.168.100.1](/es/blog/dishy-starlink-com-not-working/) explica los motivos más habituales.

Si usas [Dishylink](/es/), ya la tienes en pantalla. Abre el panel y busca la tarjeta "Terminal Starlink", donde la versión aparece como "Firmware", junto al modelo y el hardware de tu antena. Dishylink es una aplicación gratuita para [Windows](/es/blog/starlink-app-for-windows/) y [Mac](/es/blog/starlink-app-for-mac/), y también funciona como [extensión del navegador](/es/blog/starlink-web-app/), así que puedes tener la versión a la vista después de cada actualización en lugar de ir a buscarla.

## Qué hacer si el software de tu Starlink está desactualizado

Las antenas Starlink se actualizan solas y no puedes instalar una versión nueva a mano. Si la tuya va atrasada, lo más probable es que haya estado apagada. Una antena de repuesto en un armario, una Mini que solo llevas de campamento o una de segunda mano como las que compraron los estudiantes podrían seguir con un software antiguo.

Enchúfala, dale una vista despejada del cielo y déjala conectada. La antena descarga la actualización por sí sola y se reinicia para instalarla, normalmente durante la noche. Puedes ver a qué hora tiene permitido hacerlo, y asegurarte de que las actualizaciones no estén aplazadas, en la aplicación de Starlink o en los ajustes de Dishylink, en "Actualizaciones de software". Después, vuelve a mirar la versión al día siguiente.

Ya que estás, pon una contraseña de Wi-Fi segura y no dejes un cable de la antena o del router donde un desconocido pueda conectarse. Este fallo ya no existe, pero el próximo, sea cual sea, quizá necesite la misma vía de entrada.

## Qué hizo SpaceX al respecto

SpaceX sale bien parada de esta historia. Corrigió el problema el mismo día en que la avisaron y, a finales de agosto, invitó a los dos a Redmond, cerca de Seattle, para que explicaran a sus ingenieros lo que habían hecho. Felber y Berndorfer cuentan que desde entonces ha añadido más protecciones en sus dispositivos, incluidas algunas que recomendaron ellos.

También les pagaron. La TU Wien califica la recompensa de "sustancial" sin dar una cifra, mientras que [Notebookcheck informa](https://www.notebookcheck.net/Starlink-dish-hacked-by-two-students-over-a-network-cable.1490375.0.html) de que su grupo de investigación la sitúa en 100.000 dólares. Hoy los dos trabajan con Starlink para que sus dispositivos sean más difíciles de vulnerar, un final mejor que el de la mayoría de las historias que empiezan con una antena hackeada.
