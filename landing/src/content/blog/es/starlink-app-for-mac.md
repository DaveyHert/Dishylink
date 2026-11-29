---
title: "Aplicación de Starlink para Mac: todas las formas de gestionar tu antena desde macOS"
description: Dishylink es una aplicación de escritorio de Starlink para Mac, nativa y gratuita, con tus velocidades en vivo en la barra de menús. Te contamos qué hace y cómo se compara con el resto de opciones en macOS.
publishDate: 2026-11-10T07:00:00Z
cover: ../../../assets/blog/starlink-app-for-mac.jpg
coverAlt: Las velocidades en vivo de Dishylink en la barra de menús de macOS y sus alertas en el Centro de notificaciones, junto al texto "Starlink desktop app for Mac".
tags: [macOS]
sourceHash: "e15bf7c9b816"
---

Existe una aplicación de escritorio de Starlink para Mac. Se llama Dishylink y es gratuita. Muestra tus velocidades de Starlink en vivo en la barra de menús, envía alertas al Centro de notificaciones y guarda un historial de tu conexión.

SpaceX no tiene una aplicación nativa para Mac. La aplicación oficial de Starlink está pensada para teléfonos y tabletas. En esta guía te explicamos cómo usar Dishylink en una Mac y repasamos las demás formas de gestionar Starlink desde macOS.

Dishylink es nuestra aplicación. Los datos sobre las páginas de Starlink y su ficha en la App Store se verificaron en noviembre de 2026.

## Resumen rápido

- Dishylink es una aplicación de escritorio de Starlink gratuita para macOS 12 o posterior. Funciona tanto en Mac con Apple silicon como en Mac con Intel.
- La aplicación oficial de Starlink para iPad se puede instalar en Mac con Apple silicon que tengan macOS 26 o posterior.
- Tu antena tiene una página de estado básica en `192.168.100.1`.
- La facturación, los cambios de plan y el soporte se gestionan en starlink.com.

## 5 formas de gestionar Starlink en una Mac

| Método                               | Funciona en                                  | Ideal para                                     |
| :----------------------------------- | :------------------------------------------- | :--------------------------------------------- |
| 1. Dishylink                         | macOS 12 o posterior, Apple silicon e Intel  | Monitoreo, historial y control                 |
| 2. La aplicación oficial de iPad     | Mac con Apple silicon y macOS 26 o posterior | Instalación y ajustes en la aplicación oficial |
| 3. La página de estado de la antena  | Cualquier navegador                          | Verificar que la antena está en línea          |
| 4. Tu cuenta de Starlink             | Cualquier navegador                          | Facturación, plan y soporte                    |
| 5. Herramientas de línea de comandos | Terminal                                     | Crear tus propios paneles                      |

## 1. Dishylink (recomendado)

[Dishylink](/es/) es una aplicación gratuita y de código abierto para macOS. Se conecta directamente a tu antena y a tu router a través de tu red doméstica. No necesita ninguna cuenta y los datos que registra se quedan en tu Mac.

### Velocidad en vivo en la barra de menús

Dishylink puede mostrar tu velocidad de descarga y de subida en vivo en la barra de menús de macOS, junto al reloj. Haz clic en el icono de Dishylink en la barra de menús y elige Mostrar velocidad en la barra de menús. La lectura se sigue actualizando aunque cierres la ventana de la aplicación.

![La velocidad de descarga y de subida en vivo de Dishylink en la barra de menús de macOS, encima de sus alertas en el Centro de notificaciones.](../../../assets/shots/os-notifications-dark.png)

### Funciones para Mac

- Alertas en el Centro de notificaciones cuando la antena o el router dejan de responder, se sobrecalientan o se ven afectados por el tiempo
- Sigue registrando en segundo plano después de cerrar la ventana
- Puede abrirse al iniciar sesión
- Versiones separadas para Apple silicon e Intel

### Qué muestra Dishylink

- Velocidad, latencia, consumo, pings correctos y cielo obstruido, en vivo y por día, semana o mes
- La latencia de Starlink y la del router en el mismo gráfico
- Todos los dispositivos de tu red, con su banda Wi-Fi, la intensidad de la señal y el uso de datos
- Tu mapa de obstrucciones y una vista 3D en vivo de los satélites que pasan sobre ti

![El panel de uso de datos de Dishylink, con los totales de descarga y subida y el uso por dispositivo.](../../../assets/shots/data-usage-dark.png)

### Qué puedes controlar

- Derretir nieve: automático, siempre activo o desactivado
- Horario de reposo: apaga la antena durante parte de cada día
- Actualizaciones de software: elige la franja horaria de los reinicios por actualización o aplaza las actualizaciones hasta 3 días
- Mantenimiento: reinicia la antena, restablece el mapa de obstrucciones, pliega o despliega los kits motorizados y restablece de fábrica
- Router: nombres y bandas de las redes Wi-Fi, DNS personalizado, modo bypass, reinicio del router y restablecimiento de fábrica
- Dispositivos: pausa y reanuda cualquier dispositivo de tu red

![La configuración de Starlink en Dishylink: derretir nieve, horario de reposo, actualizaciones de software y acciones de mantenimiento.](../../../assets/shots/settings-starlink-dark.png)

### Reglas de red

- Límites de datos para un dispositivo o un grupo de dispositivos
- Horarios que solo dejan a un dispositivo en línea durante unas horas concretas
- Temporizadores que dan acceso a un dispositivo durante un tiempo determinado

![La pestaña Reglas de Dishylink, con un límite de datos, un horario y un temporizador.](../../../assets/shots/network-rules-dark.png)

### Cómo instalar Dishylink en una Mac

1. [Descarga Dishylink para Mac](/es/#get). Elige `arm64` para Apple silicon (M1 y posteriores) o `x64` para Intel.
2. Abre el archivo descargado y mueve Dishylink a tu carpeta Aplicaciones.
3. Abre Dishylink. macOS lo bloqueará la primera vez, porque la versión para Mac todavía no está firmada con un Apple Developer ID.
4. Cierra el aviso y ve a Configuración del Sistema › Privacidad y seguridad.
5. Desplázate hasta Seguridad y haz clic en Abrir de todos modos junto al mensaje sobre Dishylink.

Solo tienes que autorizar la aplicación una vez.

### Limitaciones

- La primera configuración de un kit de Starlink nuevo sigue necesitando la aplicación oficial de Starlink.
- Algunos controles, como pausar dispositivos y las reglas de red, requieren iniciar sesión en tu cuenta de Starlink. El monitoreo funciona sin cuenta.

## 2. La aplicación oficial de Starlink para iPad

La App Store ofrece la aplicación oficial de Starlink para Mac, además de para iPhone y iPad. Es la versión para iPad de la aplicación. Apple la etiqueta como "Diseñada para iPad. No verificada para macOS".

### Requisitos

- Una Mac con chip M1 o posterior
- macOS 26 o posterior

Las Mac con Intel no pueden ejecutarla.

### Qué esperar

- Inicias sesión con tu cuenta de Starlink y obtienes la misma aplicación que en un iPad, incluida la instalación.
- La aplicación está pensada para pantallas táctiles y se abre en una ventana del tamaño de un iPad.
- No agrega nada a la barra de menús.

## 3. La página de estado de la antena (192.168.100.1)

Las antenas Starlink ofrecían antes un portal web completo en esta dirección. Starlink lo abandonó en 2024. Solo queda una pequeña página de diagnóstico.

### Cómo abrirla

1. Conecta tu Mac a tu red Starlink.
2. Abre Safari u otro navegador.
3. Ve a `http://192.168.100.1`.

### Qué muestra la página

En una antena con el software de octubre de 2026, la página muestra si la antena está en línea, su tiempo activo, la alineación, el mapa de obstrucciones y la versión de software. También tiene un botón Reboot y un mensaje que recomienda la aplicación de Starlink.

La página no muestra la velocidad, la latencia, el uso de datos ni el historial.

## 4. Tu cuenta de Starlink (starlink.com)

Inicia sesión en starlink.com para gestionar tu plan, la facturación y los datos de pago, los pedidos y el soporte. Las páginas de la cuenta no muestran información en vivo sobre tu antena ni sobre tu red.

## 5. Herramientas de línea de comandos

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) es un conjunto de scripts de Python de código abierto que leen los datos locales de la antena desde Terminal. Los scripts pueden generar texto o CSV, o enviar los datos a InfluxDB, SQLite, MQTT o Prometheus.

Las herramientas no tienen interfaz gráfica. Los gráficos los creas tú, normalmente con Grafana.

## ¿Qué opción es la mejor?

- Para el monitoreo y el control del día a día en una Mac, usa Dishylink.
- Para la instalación, o para un ajuste que solo está en la aplicación oficial, usa la aplicación oficial de iPad si tu Mac es compatible. Si no, usa la aplicación en tu teléfono.
- Para verificar que la antena está en línea, abre `192.168.100.1`.
- Para la facturación, los cambios de plan y el soporte, usa starlink.com.

## Preguntas frecuentes

### ¿Existe una aplicación de escritorio de Starlink para Mac?

Sí. Dishylink es una aplicación de escritorio gratuita para macOS 12 o posterior, tanto en Mac con Apple silicon como con Intel. La aplicación oficial de SpaceX es una aplicación de iPad que también se puede instalar en Mac con Apple silicon que tengan macOS 26 o posterior.

### ¿Funciona Starlink en una Mac sin aplicación?

Sí. Una Mac se conecta a Starlink por Wi-Fi o Ethernet como a cualquier otra red. Solo necesitas una aplicación para monitorear la conexión o cambiar ajustes.

### ¿Por qué macOS dice que Dishylink no se puede abrir?

La versión para Mac todavía no está firmada con un Apple Developer ID. Abre la aplicación una vez y luego autorízala en Configuración del Sistema › Privacidad y seguridad. Tienes los pasos completos en la sección de instalación de más arriba.

### ¿Dishylink me rastrea?

No. Dishylink no tiene telemetría, analíticas ni rastreo. Lee tu antena y tu router en tu propia red, y los datos que registra se quedan en tu Mac. El código está disponible en [GitHub](https://github.com/DaveyHert/dishylink).
