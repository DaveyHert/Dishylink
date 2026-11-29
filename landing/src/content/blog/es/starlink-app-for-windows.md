---
title: "Aplicación de Starlink para Windows: las mejores formas de gestionar tu antena desde la PC"
description: Dishylink es una aplicación de escritorio de Starlink gratuita para Windows 10 y 11. Te contamos qué hace y cómo se compara con el resto de formas de gestionar Starlink desde una PC.
publishDate: 2026-11-10T08:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: El panel de latencia de Dishylink junto al texto "Starlink desktop app for Windows".
tags: [Windows]
sourceHash: "2bffb213397b"
---

Existe una aplicación de escritorio de Starlink para Windows. Se llama Dishylink y es gratuita. Funciona en Windows 10 y Windows 11 y muestra en tu PC la velocidad, la latencia, los cortes, el uso de datos y los dispositivos conectados de tu Starlink.

SpaceX no tiene una aplicación para Windows. La aplicación oficial de Starlink solo está disponible para iPhone, iPad y Android. En esta guía te explicamos cómo usar Dishylink en Windows y repasamos las demás formas de gestionar Starlink desde una computadora.

Dishylink es nuestra aplicación. Los datos sobre las páginas de Starlink se verificaron en una antena Starlink en noviembre de 2026.

## Resumen rápido

- La aplicación oficial de Starlink no está disponible para Windows.
- Dishylink es una aplicación de escritorio de Starlink gratuita para Windows 10 y 11. Funciona a través de tu red local y no necesita una cuenta de Starlink.
- Tu antena tiene una página de estado básica en `192.168.100.1`.
- La facturación, los cambios de plan y el soporte se gestionan en starlink.com.

## 5 formas de gestionar Starlink en Windows

| Método                                     | Qué es                                                     | Ideal para                                     |
| :----------------------------------------- | :--------------------------------------------------------- | :--------------------------------------------- |
| 1. Dishylink                               | Una aplicación de escritorio gratuita para Windows 10 y 11 | Monitoreo, historial y control                 |
| 2. La página de estado de la antena        | Una página que tu antena ofrece en `192.168.100.1`         | Verificar que la antena está en línea          |
| 3. Tu cuenta de Starlink                   | starlink.com en cualquier navegador                        | Facturación, plan y soporte                    |
| 4. La aplicación de Android en un emulador | La aplicación del teléfono en una ventana                  | Un ajuste que solo tiene la aplicación oficial |
| 5. Herramientas de línea de comandos       | Scripts de código abierto                                  | Crear tus propios paneles                      |

## 1. Dishylink (recomendado)

[Dishylink](/es/) es una aplicación de escritorio gratuita y de código abierto para Windows. Se conecta directamente a tu antena y a tu router a través de tu red doméstica. No necesita ninguna cuenta y los datos que registra se quedan en tu PC.

Una antena Starlink solo guarda los últimos minutos de su propio historial. Dishylink registra de forma continua, así que puedes revisar tu conexión por día, semana o mes.

### Qué muestra Dishylink

- Velocidad de descarga y de subida, latencia, consumo, pings correctos y cielo obstruido, actualizados en vivo
- Historial registrado de cada uno de ellos, por día, semana y mes
- La latencia de Starlink y la del router en el mismo gráfico, para que veas de dónde viene un retraso
- Todos los dispositivos de tu red, con su banda Wi-Fi, la intensidad de la señal y el uso de datos del mes de facturación
- Alertas cuando la antena o el router dejan de responder, se sobrecalientan o se ven afectados por el tiempo
- Tu mapa de obstrucciones y una vista en vivo de los satélites que pasan sobre ti

![El panel de latencia de Dishylink, que compara la latencia de Starlink y la del router durante quince minutos.](../../../assets/shots/latency-dark.png)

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

### Funciones para Windows

- Notificaciones de Windows para las alertas, incluso con la ventana de la aplicación cerrada
- Velocidad de descarga y de subida en vivo en una pequeña ventana que se mantiene encima de las demás. Actívala con Mostrar velocidad en la barra de tareas, en el menú del icono de la bandeja.
- Se ejecuta en la bandeja del sistema y sigue registrando después de cerrar la ventana
- Puede abrirse al iniciar Windows
- Se actualiza sola

### Cómo instalar Dishylink en Windows

1. [Descarga Dishylink para Windows](/es/#get). Elige el instalador Universal, salvo que necesites la versión x64 o ARM64.
2. Ejecuta el instalador.
3. Conecta tu PC a tu red Starlink.
4. Abre Dishylink.

### Limitaciones

- La primera configuración de un kit de Starlink nuevo sigue necesitando la aplicación oficial de Starlink.
- Algunos controles, como pausar dispositivos y las reglas de red, requieren iniciar sesión en tu cuenta de Starlink. El monitoreo funciona sin cuenta.

## 2. La página de estado de la antena (192.168.100.1)

Las antenas Starlink ofrecían antes un portal web completo en esta dirección. Starlink lo abandonó en 2024. Solo queda una pequeña página de diagnóstico.

### Cómo abrirla

1. Conecta tu PC a tu red Starlink.
2. Abre un navegador.
3. Ve a `http://192.168.100.1`.

### Qué muestra la página

En una antena con el software de octubre de 2026, la página muestra:

- Si la antena está en línea
- El tiempo activo
- La alineación (rotación e inclinación)
- El mapa de obstrucciones
- La versión de software
- Un botón Reboot

La página también muestra un mensaje que recomienda la aplicación de Starlink para tener más funciones.

### Qué no muestra la página

- La velocidad ni la latencia
- El uso de datos
- El historial
- Los ajustes del Wi-Fi

Si usas tu propio router con Starlink en modo bypass, es posible que tengas que agregar una ruta a `192.168.100.1` en ese router para que la página se abra.

## 3. Tu cuenta de Starlink (starlink.com)

Puedes iniciar sesión en tu cuenta de Starlink en starlink.com desde cualquier navegador en Windows. Las páginas de la cuenta cubren tu plan, la facturación y los datos de pago, los pedidos y el soporte.

Las páginas de la cuenta no muestran información en vivo sobre tu antena ni sobre tu red doméstica.

## 4. La aplicación de Android en un emulador

Los emuladores de Android, como BlueStacks, ejecutan aplicaciones de Android en Windows. Algunas personas usan un emulador para ejecutar la aplicación oficial de Starlink en una PC. No hemos probado este método.

### Ten en cuenta que

- La aplicación mantiene su diseño de teléfono dentro de una ventana.
- El emulador debe configurarse para que la aplicación pueda llegar a tu antena a través de la red local.
- Un emulador es un programa pesado de instalar para una sola aplicación.

SpaceX no publica ningún instalador de Starlink para Windows. Desconfía de los sitios web que lo ofrecen.

## 5. Herramientas de línea de comandos

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) es un conjunto de scripts de Python de código abierto que leen los datos locales de la antena. Los scripts pueden generar texto o CSV, o enviar los datos a InfluxDB, SQLite, MQTT o Prometheus.

Las herramientas no tienen interfaz gráfica. Los gráficos los creas tú, normalmente con Grafana. Esta opción es adecuada para quien ya tiene su propio sistema de monitoreo.

## ¿Qué opción es la mejor?

- Para el monitoreo y el control del día a día en una PC, usa Dishylink.
- Para verificar que la antena está en línea, abre `192.168.100.1`.
- Para la facturación, los cambios de plan y el soporte, usa starlink.com.
- Para un ajuste que solo está en la aplicación oficial, usa la aplicación de Starlink en un teléfono o una tableta.

## Preguntas frecuentes

### ¿Existe una aplicación de escritorio de Starlink para Windows?

Sí. Dishylink es una aplicación de escritorio gratuita para Windows 10 y 11. La aplicación oficial de Starlink de SpaceX solo está disponible para iPhone, iPad y Android.

### ¿Necesito una aplicación para usar Starlink en una PC?

No. Una PC se conecta a Starlink por Wi-Fi o Ethernet como a cualquier otra red. Solo necesitas una aplicación para monitorear la conexión o cambiar ajustes.

### ¿Por qué no se abre 192.168.100.1?

La página solo funciona desde dentro de tu red Starlink. Verifica que tu PC no esté conectada a otra red Wi-Fi o a un punto de acceso móvil, y desactiva cualquier VPN. Si usas tu propio router con Starlink en modo bypass, puede que el router necesite una ruta a la dirección de la antena.

### ¿Es seguro instalar Dishylink?

Dishylink es de código abierto y el código está disponible en [GitHub](https://github.com/DaveyHert/dishylink). Se comunica con tu antena y tu router en tu propia red y no envía telemetría.
