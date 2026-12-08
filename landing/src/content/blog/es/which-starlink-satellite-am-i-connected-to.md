---
title: Cómo saber a qué satélite Starlink estás conectado
description: La vista de satélites en vivo de Dishylink muestra el satélite Starlink que probablemente está usando tu antena, con su nombre y en 3D. Te explicamos cómo verlo y cómo se calcula.
publishDate: 2026-11-10T04:00:00Z
cover: ../../../assets/blog/which-starlink-satellite-am-i-connected-to.jpg
coverAlt: La vista de satélites en vivo de Dishylink con un haz hacia el satélite en servicio probable, junto al texto "Which Starlink satellite?".
tags: [Satellites]
sourceHash: "bd55b84a5f45"
---

Con Dishylink puedes saber a qué satélite Starlink está conectada tu antena. Su vista de satélites en vivo muestra en 3D el cielo sobre tu antena y marca, con su nombre, el satélite que tu antena probablemente está usando.

Starlink no muestra esta información. La aplicación oficial de Starlink muestra las estadísticas de tu conexión y el mapa de obstrucciones, pero no el satélite en uso. La página de estado de la antena tampoco lo muestra.

En esta guía te explicamos por qué cuesta identificar el satélite y te describimos tres formas de encontrarlo. Dishylink es nuestra aplicación.

## Resumen rápido

- Una antena Starlink cambia de satélite aproximadamente cada 15 segundos.
- La antena no informa de qué satélite está usando, así que la respuesta hay que calcularla.
- La vista de satélites en vivo de Dishylink calcula el satélite probable y lo muestra en tiempo real.
- También puedes estimarlo con un mapa de satélites en vivo o deducirlo a partir del mapa de obstrucciones.

## Por qué Starlink no muestra el satélite

### El satélite cambia cada 15 segundos

Un satélite Starlink cruza tu cielo en pocos minutos. La red pasa cada antena de un satélite al siguiente según un calendario común de 15 segundos.

### La antena no lo comunica

Los datos que una antena comparte en tu red incluyen la velocidad, la latencia, las obstrucciones, la alineación y las alertas. No incluyen el satélite en uso.

Cualquier herramienta que te diga el nombre de tu satélite lo calcula a partir de tres cosas: tu ubicación, la posición de cada satélite y las zonas de tu cielo que están obstruidas.

## 3 formas de encontrar tu satélite Starlink

| Método                                     | Precisión                 | Esfuerzo                       |
| :----------------------------------------- | :------------------------ | :----------------------------- |
| 1. Vista de satélites en vivo de Dishylink | Una estimación cuidadosa  | Abrir la aplicación            |
| 2. Un mapa de satélites en vivo            | Una estimación aproximada | Comparar el mapa con tu antena |
| 3. El método del mapa de obstrucciones     | El más preciso            | Capturas repetidas y cotejo    |

## 1. Vista de satélites en vivo de Dishylink (recomendado)

[Dishylink](/es/) es una aplicación de Starlink gratuita y de código abierto para Mac, Windows y navegadores. Su vista de satélites muestra los satélites que hay sobre tu antena e identifica el que más probablemente te está dando servicio.

![La vista de satélites en vivo de Dishylink: satélites cruzando el cielo sobre una cúpula 3D de obstrucciones, con un haz hacia el satélite en servicio probable.](../../../assets/shots/satellite.png)

### Cómo abrir la vista de satélites

1. [Descarga Dishylink](/es/#get) y ábrelo mientras estás conectado a tu red Starlink.
2. En el panel, haz clic en Vista de satélites en vivo, en el panel Obstrucciones.
3. Fija tu ubicación. Puedes pegar unas coordenadas, usar la ubicación de tu navegador o usar una estimación a nivel de ciudad.

### Qué muestra la vista de satélites

- Todos los satélites Starlink que están ahora mismo sobre ti, moviéndose en tiempo real
- Un haz desde tu antena hasta el satélite en servicio probable, con su nombre (por ejemplo, `STARLINK-31437`)
- La elevación y la distancia del satélite
- El número de satélites sobre ti y cuántos podría usar tu antena
- Tus obstrucciones, dibujadas en la misma cúpula
- Los datos del paso de cualquier satélite en el que hagas clic

### Cómo identifica Dishylink el satélite

1. Carga la órbita de cada satélite Starlink. SpaceX proporciona estos datos y CelesTrak los publica.
2. Usa tu ubicación para calcular dónde está cada satélite en tu cielo.
3. Descarta los satélites que están demasiado bajos. Una antena usa satélites por encima de unos 25 grados de elevación.
4. Descarta los satélites que quedan detrás de una obstrucción en tu mapa de obstrucciones.
5. Elige el satélite más alto de los que quedan.
6. Repite la selección cada 15 segundos, siguiendo el calendario de traspasos de Starlink.

La aplicación etiqueta el resultado como "Satélite en servicio probable" porque es una estimación. La antena no confirma qué satélite está usando.

### Por qué Dishylink necesita tu ubicación

Desde mayo de 2026, las antenas con planes residenciales ya no comparten su posición GPS con las aplicaciones de tu red. Dishylink te pide tu ubicación una vez y la guarda en tu computadora.

## 2. Un mapa de satélites en vivo

Puedes hacer una estimación aproximada sin instalar nada.

### Pasos

1. Abre un mapa de satélites en vivo, como [satellitemap.space](https://satellitemap.space), y busca tu ubicación.
2. Observa los satélites Starlink que pasan sobre ti.
3. Verifica hacia dónde mira tu antena. La alineación aparece en la aplicación de Starlink y en la página de estado de la antena, en `http://192.168.100.1`.
4. Busca el satélite más alto en la parte del cielo hacia la que mira tu antena.

### Limitaciones

- El mapa muestra dónde están los satélites, no cuál está usando tu antena.
- El mapa no conoce tus obstrucciones.
- El satélite cambia cada 15 segundos.

## 3. El método del mapa de obstrucciones

Este método es preciso, pero lento. Es el método que [han usado investigadores](https://arxiv.org/abs/2307.00402) para estudiar cómo asigna Starlink los satélites.

Mientras un satélite le da servicio, la antena registra la trayectoria que ha seguido por el cielo. Esa trayectoria aparece como un nuevo rastro en el mapa de obstrucciones. Si comparas el rastro con las órbitas publicadas de los satélites, puedes identificar el satélite.

Para usar este método, tienes que capturar el mapa de obstrucciones repetidamente y hacer el cotejo tú mismo. [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) puede guardar el mapa de obstrucciones como imágenes.

## Preguntas frecuentes

### ¿La aplicación de Starlink muestra a qué satélite estoy conectado?

No. La aplicación de Starlink muestra las estadísticas de conexión y tu mapa de obstrucciones, pero no el satélite en uso.

### ¿Cada cuánto cambia de satélite una antena Starlink?

Aproximadamente cada 15 segundos. Los cambios siguen un calendario común a todas las antenas.

### ¿Cuántos satélites Starlink hay sobre mí?

El número depende de tu ubicación y cambia constantemente. La vista de satélites de Dishylink muestra cuántos satélites hay sobre ti y cuántos están lo bastante altos para que tu antena los use.

### ¿Saber cuál es el satélite ayuda a arreglar una mala conexión?

No directamente, porque no puedes elegir tu satélite. Sí te ayuda a entender las obstrucciones. Si tu conexión se corta cada vez que el satélite probable pasa por detrás del mismo árbol, ya sabes qué podar o adónde mover la antena.
