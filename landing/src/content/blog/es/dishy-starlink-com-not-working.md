---
title: "¿dishy.starlink.com no funciona? Usa esta dirección en su lugar"
description: "dishy.starlink.com ya no se abre. Usa 192.168.100.1 para una consulta rápida o recupera gratis un panel completo de Starlink en tu computadora con Dishylink."
hideSubtitle: true
publishDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-dish-on-lawn.jpg
coverAlt: "Una antena Starlink blanca y rectangular sobre su soporte en un jardín, con el cable extendido por el césped."
coverCredit: BugWarp, Wikimedia Commons, CC BY-SA 4.0
tags: [Browser]
sourceHash: "84432dcc6070"
---

Durante años, los usuarios de Starlink podían escribir dishy.starlink.com en un navegador y ver cómo estaba su antena. No había que instalar ninguna aplicación, ni iniciar sesión, ni recordar una contraseña. Era la forma más fácil de comprobar la velocidad o investigar un corte desde una computadora, y muchas guías antiguas y mensajes de foros todavía la recomiendan.

Si lo intentas hoy, lo más probable es que esperes un rato y acabes viendo un error o una página en blanco. Eso no significa que tu antena tenga un problema. Starlink retiró la página antigua en 2024 y ese nombre ya no abre nada útil.

Tienes dos formas de recuperar esa vista en tu computadora. La antena conserva una pequeña página de estado en otra dirección, que sirve para una consulta rápida. Para los datos en vivo y el historial, que era lo bueno de la página antigua, está [Dishylink](/es/), el panel de Starlink gratuito que creamos. Te explicamos cómo usar ambas.

## Revisa tu antena en 192.168.100.1

Tu antena sigue teniendo una página propia, y se llega a ella con un número en lugar de un nombre:

`http://192.168.100.1`

Escríbela exactamente así, con el `http://`, mientras estás conectado a tu red Starlink. La página viene de la propia antena, así que se abre incluso cuando no tienes internet.

![La página de estado de la antena Starlink, que muestra que está en línea, su versión de software, el tiempo que lleva encendida y su alineación.](../../../assets/blog/starlink-dish-status-page.jpg)

La página te dice si la antena está en línea, cuánto tiempo lleva encendida, si está alineada y si algo le tapa la vista del cielo. También tiene un botón para reiniciarla. Pero no hace nada más. No hay velocidad, ni latencia, ni historial de cortes, ni ajustes, que es justo para lo que la mayoría abría la página antigua.

## Por qué dishy.starlink.com dejó de funcionar

dishy.starlink.com nunca fue un sitio web normal. Es un nombre que apunta a `192.168.100.1`, la dirección que usa toda antena Starlink dentro de tu propia red. Detrás había un portal web completo integrado en la antena, donde también podías cambiar ajustes sin necesidad de un teléfono.

Starlink [desactivó ese portal](https://www.dishytech.com/starlink-dish-web-portal-is-no-longer-working/) a finales de marzo de 2024. Desde entonces, la página de estado, más sencilla, ha ocupado su lugar, pero el nombre antiguo se quedó atrás.

Lo probamos en diciembre de 2026 en una antena con la versión de software 2026.12.09, y hay dos cosas que lo impiden.

La primera es tu navegador. Cuando escribes un nombre, Chrome prueba primero la versión segura, `https://`. La antena no responde por `https://`, así que esperas y luego recibes un error.

La segunda es la antena. Aunque el nombre llegue a abrirse con `http://`, la página tiene una regla de seguridad con las direcciones desde las que puede cargarse, y dishy.starlink.com no está en la lista. Tu navegador respeta la regla, bloquea el resto de la página y no te muestra nada.

El número evita ambos problemas, así que es el que conviene guardar en favoritos. Tu navegador lo marcará como "No seguro". Es normal, porque la página viene de la antena en tu propia red y no usa `https://`.

## Si 192.168.100.1 tampoco se abre

**Fíjate en el https.** Si la barra de direcciones muestra `https://`, bórralo y escribe la dirección completa con `http://` al principio.

**Revisa tu conexión.** La página solo se abre desde dentro de tu red Starlink. Desactiva cualquier VPN y asegúrate de no estar usando datos móviles u otra red Wi-Fi.

**¿Usas tu propio router?** Con Starlink en modo bypass, es posible que tu router no sepa dónde encontrar la antena. Suele resolverse añadiendo una ruta estática a `192.168.100.1` por el puerto al que está conectado Starlink.

Si nada de eso funciona, desenchufa la antena, espera 30 segundos y vuelve a enchufarla.

## Dishylink: un panel de Starlink mejor que dishy.starlink.com

Cuando se abra la página, notarás lo poco que tiene en comparación con la antigua. Por eso creamos Dishylink. Lee la misma antena, en la misma dirección y a través de tu propia red, pero convierte todo lo que la antena sabe en un panel completo. Al abrirlo ves la velocidad de descarga y de subida, la latencia, el consumo, los pings correctos y las obstrucciones, todo en vivo.

![El panel de Dishylink, con gráficos en vivo de velocidad, latencia y consumo, un mapa 3D de obstrucciones y una lista de cortes recientes.](../../../assets/blog/dishylink-browser-dashboard.png)

También llega más atrás que la página antigua. La antena solo guarda las lecturas de los últimos minutos, así que cuando vas a buscar un problema, las pruebas ya suelen haber desaparecido. Dishylink sigue registrando en segundo plano, de modo que si internet se cae durante la noche, por la mañana puedes ver cuándo pasó y cuánto duró.

A partir de ahí puedes averiguar la causa. Dishylink indica cuántos grados hay que girar o inclinar una antena mal alineada, dibuja las obstrucciones como un mapa 3D del cielo y muestra cada dispositivo de tu red con los datos que ha usado. Desde la misma ventana puedes cambiar ajustes como el derretimiento de nieve y el horario de reposo, y recibes una notificación cuando la antena se queda sin conexión.

| Lo que quieres ver o hacer                | 192.168.100.1  | Dishylink                    |
| :---------------------------------------- | :------------- | :--------------------------- |
| Si la antena está en línea                | Sí             | Sí, con alertas              |
| Velocidad y latencia en vivo              | No             | Sí                           |
| Historial de cortes                       | No             | Sí                           |
| Alineación                                | Alineada o no  | Grados de giro e inclinación |
| Obstrucciones                             | Tapada o no    | Mapa 3D del cielo            |
| Consumo eléctrico y datos por dispositivo | No             | Sí                           |
| Ajustes de la antena                      | Solo reiniciar | Sí                           |

Si te gustaba la página antigua porque se abría en el navegador, lo más parecido es la [extensión](/es/blog/starlink-web-app/) para Chrome, Edge y Firefox, que deja el panel completo a un clic. También hay una aplicación para [Windows](/es/blog/starlink-app-for-windows/) y [Mac](/es/blog/starlink-app-for-mac/), que sigue registrando después de cerrar la ventana. Todas son gratuitas y de código abierto, y no necesitas una cuenta para supervisar tu conexión. Solo algunas cosas, como pausar un dispositivo o cambiar tus redes Wi-Fi, te piden iniciar sesión en Starlink.

[Consigue Dishylink](/es/#get) mientras estás conectado a tu red Starlink y ábrelo: debería encontrar tu antena por sí solo. Si `192.168.100.1` se abre en tu navegador, Dishylink también puede llegar a la antena.
