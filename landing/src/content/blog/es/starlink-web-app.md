---
title: "Starlink web: cómo usar Starlink desde tu navegador"
description: Dishylink lleva un panel completo de Starlink a Chrome, Edge o Firefox. Te explicamos cómo instalarlo y qué pueden y qué no pueden hacer las páginas web de Starlink.
publishDate: 2026-11-10T06:00:00Z
cover: ../../../assets/blog/starlink-web-app.jpg
coverAlt: La prueba de velocidad de Dishylink en una ventana del navegador, junto a los logotipos de Chrome, Edge y Firefox y el texto "Starlink in your browser".
tags: [Browser]
sourceHash: "b3204652ae1f"
---

Puedes usar un panel completo de Starlink en tu navegador web. Dishylink es una extensión gratuita para Chrome, Edge y Firefox que muestra la velocidad, la latencia, el mapa de obstrucciones y los dispositivos conectados de tu Starlink.

Starlink también tiene dos páginas web propias: la página de estado integrada en la antena y tu cuenta en starlink.com. En esta guía te explicamos cómo instalar la extensión de Dishylink y para qué sirve cada una de las páginas de Starlink.

Dishylink es nuestra aplicación. Los datos sobre las páginas de Starlink se verificaron en noviembre de 2026.

## Resumen rápido

- La extensión de Dishylink te da un panel completo de Starlink en Chrome, Edge o Firefox, con el mismo monitoreo, los mismos controles y las mismas reglas de red que la aplicación de escritorio.
- La página de estado de la antena en `192.168.100.1` solo muestra el estado básico.
- starlink.com sirve para la facturación, los cambios de plan y el soporte.
- También puedes ejecutar el panel de Dishylink por tu cuenta, desde el código fuente con `npm run dev` o en Docker.

## 4 formas de usar Starlink en un navegador

| Método                              | Qué es                                                 | Ideal para                            |
| :---------------------------------- | :----------------------------------------------------- | :------------------------------------ |
| 1. La extensión de Dishylink        | Un panel en Chrome, Edge o Firefox                     | Monitoreo y control en un navegador   |
| 2. La página de estado de la antena | Una página que tu antena ofrece en `192.168.100.1`     | Verificar que la antena está en línea |
| 3. Tu cuenta de Starlink            | starlink.com                                           | Facturación, plan y soporte           |
| 4. Un panel autoalojado             | Dishylink ejecutado desde el código fuente o en Docker | Ejecutar el panel por tu cuenta       |

## 1. La extensión de Dishylink para el navegador (recomendado)

[Dishylink](/es/) es una aplicación de Starlink gratuita y de código abierto. La extensión para el navegador es el mismo panel que la aplicación de escritorio, abierto desde la barra de herramientas del navegador. Lee tu antena y tu router directamente a través de tu red doméstica.

### Cómo instalar la extensión

1. Abre la página de la tienda de tu navegador:
   - [Chrome Web Store](https://chromewebstore.google.com/detail/dishylink/pljgamnkfokhbchiiommnblkjffffnna)
   - [Complementos de Edge](https://microsoftedge.microsoft.com/addons/detail/pknccegejhlgmeiojalenedmkbcaimdo)
   - [Complementos de Firefox](https://addons.mozilla.org/addon/dishylink/)
2. Agrega la extensión a tu navegador.
3. Conecta tu computadora a tu red Starlink.
4. Haz clic en el icono de Dishylink en la barra de herramientas.

El panel se abre en su propia ventana. También puede abrirse en una pestaña normal del navegador.

### Qué muestra la extensión

- Velocidad de descarga y de subida, latencia, consumo, pings correctos y cielo obstruido, actualizados en vivo
- Historial registrado de cada uno de ellos
- Todos los dispositivos de tu red, con su banda Wi-Fi, la intensidad de la señal y el uso de datos
- Tu mapa de obstrucciones y una vista en vivo de los satélites que pasan sobre ti
- Una prueba de velocidad integrada
- Alertas, con notificaciones del navegador incluso con el panel cerrado
- El número de alertas activas, como insignia en el icono de la barra de herramientas

![La prueba de velocidad de Dishylink, que muestra la descarga, la subida y la latencia medidas contra Cloudflare.](../../../assets/shots/speedtest-dark.png)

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

Algunos controles, como pausar dispositivos y las reglas de red, requieren iniciar sesión en tu cuenta de Starlink. El monitoreo funciona sin cuenta. La extensión también te pregunta cuál de los dispositivos de la lista es el tuyo, para no pausar nunca la computadora en el que se está ejecutando.

### Limitaciones

- La extensión solo registra el historial mientras el navegador está abierto. Los periodos en los que el navegador estuvo cerrado aparecen como huecos.
- Chrome debe ser la versión 144 o posterior. Las versiones anteriores tienen un error de red local que impide a la extensión recoger datos.

Para un registro continuo, usa la [aplicación de escritorio de Dishylink](/es/#get) o un panel autoalojado, que explicamos más abajo.

## 2. La página de estado de la antena (192.168.100.1)

Las antenas Starlink ofrecían antes un portal web completo en esta dirección. Starlink lo abandonó en 2024. Solo queda una pequeña página de diagnóstico.

### Cómo abrirla

1. Conéctate a tu red Starlink.
2. Abre un navegador.
3. Ve a `http://192.168.100.1`.

### Qué muestra la página

En una antena con el software de octubre de 2026, la página muestra:

- Si la antena está en línea
- El tiempo activo
- La alineación
- El mapa de obstrucciones
- La versión de software
- Un botón Reboot

La página también muestra un mensaje que recomienda la aplicación de Starlink para tener más funciones. No muestra la velocidad, la latencia, el uso de datos, el historial ni los ajustes del Wi-Fi.

## 3. Tu cuenta de Starlink (starlink.com)

Inicia sesión en starlink.com para gestionar tu plan, la facturación y los datos de pago, los pedidos y el soporte. Las páginas de la cuenta no muestran información en vivo sobre tu antena ni sobre tu red doméstica.

## 4. Un panel autoalojado

Dishylink es de código abierto, así que puedes ejecutar el panel por tu cuenta y abrirlo en cualquier navegador. Hay dos maneras de hacerlo. En ambos casos, la computadora tiene que estar en tu red Starlink.

### Ejecútalo desde el código fuente

1. Instala Node.js 22.
2. Clona el repositorio e instala sus dependencias:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   npm install
   ```

3. Inicia el panel:

   ```sh
   npm run dev
   ```

4. Abre `http://localhost:5173` en tu navegador.

### Ejecútalo en Docker

Docker empaqueta el mismo panel con el registrador de historial en un solo contenedor. Es una buena opción para una computadora que está siempre encendida, como una Raspberry Pi, porque registra de forma continua y cualquier dispositivo de tu red puede abrir el panel.

Consulta nuestra [guía para monitorear Starlink en Docker](/es/blog/starlink-monitoring-docker/) para ver los pasos de configuración.

## Preguntas frecuentes

### ¿Existe una aplicación web de Starlink?

Sí. La extensión de Dishylink ofrece un panel completo en Chrome, Edge y Firefox. Las páginas web propias de Starlink son el sitio de la cuenta en starlink.com y la página de estado básica integrada en la antena.

### ¿Puedo configurar Starlink desde un navegador?

La primera configuración está pensada para la aplicación de Starlink en un teléfono o una tableta. El navegador sirve para monitorear y gestionar una antena que ya está configurada.

### ¿Por qué no se abre 192.168.100.1?

La página solo funciona desde dentro de tu red Starlink. Verifica que no estés conectado a otra red Wi-Fi o a un punto de acceso móvil, y desactiva cualquier VPN. Si usas tu propio router con Starlink en modo bypass, puede que el router necesite una ruta a la dirección de la antena.

### ¿La extensión de Dishylink me rastrea?

No. La extensión no tiene telemetría, analíticas ni rastreo. Lee tu antena y tu router en tu propia red, y los datos que registra se quedan en tu navegador. El código está disponible en [GitHub](https://github.com/DaveyHert/dishylink).
