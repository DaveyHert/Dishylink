---
title: "Aplicación de Starlink para PC con Windows: las mejores formas de gestionar tu antena"
description: "No hay una aplicación oficial de Starlink para Windows 11 ni 10, así que creamos una gratuita. Descubre cómo descargar Dishylink y las otras formas de gestionar Starlink desde una PC."
hideSubtitle: true
publishDate: 2026-11-10T08:00:00Z
updatedDate: 2026-12-29T06:00:00Z
cover: ../../../assets/blog/starlink-app-for-windows.jpg
coverAlt: "El panel de Dishylink en un monitor junto a una ventana, con una antena Starlink en el tejado y el perfil de una ciudad al fondo."
tags: [Windows]
sourceHash: "0e33c0454820"
---

Si tienes Starlink y trabajas en una PC, seguramente conoces la rutina. Una llamada se congela o una página tarda una eternidad en cargar, así que dejas lo que estás haciendo, buscas el teléfono, abres la aplicación de Starlink e intentas descifrar en un gráfico pequeño qué acaba de pasar. Sirve, pero es una forma extraña de revisar la conexión que usa tu computadora cuando estás sentado delante de ella.

La razón es que SpaceX solo ofrece la aplicación de Starlink para iPhone, iPad y Android. No existe una aplicación oficial de Starlink para Windows 11 ni para Windows 10, y por eso tanta gente la busca y acaba en hilos antiguos de foros. Ese hueco es lo que nos llevó a crear [Dishylink](/es/), una aplicación de escritorio de Starlink gratuita que funciona en ambos.

Sin embargo, no es la única forma de gestionar Starlink desde una PC. Tu antena tiene una pequeña página web propia, tu cuenta de Starlink se abre en cualquier navegador y hay un par de opciones más para quienes disfrutan experimentando. Empezaremos con Dishylink, que es la que mejor conocemos, y luego repasaremos las demás y cuándo conviene cada una.

## Dishylink: una aplicación de escritorio completa de Starlink para tu PC con Windows

Dishylink se comunica directamente con tu antena y tu router a través de la red de tu casa, así que no tienes que crear ninguna cuenta para empezar a usarla. Al abrirla ves lo que hace tu conexión en ese momento: la velocidad de descarga y de subida, la latencia, el consumo, los pings correctos y qué parte del cielo está tapada.

![Dishylink en Windows 11, con indicadores en vivo sobre los gráficos de velocidad, latencia y consumo y un mapa 3D de obstrucciones.](../../../assets/blog/dishylink-windows-dashboard.png)

### Consulta la velocidad, la latencia y el historial de cortes de tu Starlink

Esos datos en vivo solo ayudan mientras algo va mal, y la mayoría de los problemas ya han pasado cuando vas a buscarlos. La antena tampoco ayuda mucho, porque solo recuerda los últimos minutos. Por eso Dishylink sigue registrando en segundo plano y crea su propio historial de cortes. Cuando alguien te dice que anoche se cayó internet, puedes retroceder por el día, la semana o el mes y ver cuándo pasó y cuánto duró. El panel de disponibilidad ofrece una visión más amplia, con un calendario de los últimos 12 meses que muestra lo bueno o malo que fue cada día.

Saber cuándo ocurrió lleva a la siguiente pregunta: de quién fue la culpa. Para responderla, Dishylink dibuja en el mismo gráfico el retraso hasta Starlink y el retraso hasta tu router. Si las dos líneas están tranquilas y un video sigue entrecortándose, lo más probable es que el problema esté en el sitio que usas. Si salta la línea del router, el problema está dentro de tu casa, y acercarte al router servirá más que escribir a soporte.

![El panel de latencia de Dishylink, que compara la latencia de Starlink y la del router durante quince minutos.](../../../assets/shots/latency-dark.png)

Cuando prefieras un número sencillo en lugar de un gráfico, también hay una prueba de velocidad integrada, que mide la descarga, la subida y la latencia a través del enlace de Starlink.

![La prueba de velocidad de Dishylink, con la descarga, la subida y la latencia medidas con Cloudflare.](../../../assets/shots/speedtest-dark.png)

### Revisa la alineación y las obstrucciones de tu Starlink

Si la que salta es la línea de Starlink, lo siguiente que hay que mirar es la propia antena. Muchas antenas Starlink no tienen motores, así que te toca a ti orientarlas bien, y una antena que estaba perfecta en verano puede moverse por el viento o por una escalera mal apoyada sin que nadie se dé cuenta. El panel de alineación muestra hacia dónde apunta tu antena y hacia dónde quiere apuntar, tanto en rotación como en inclinación. Si no coinciden, te dice cuántos grados girarla o inclinarla y en qué dirección, y los indicadores se mueven mientras la ajustas.

![El panel de alineación de Dishylink, con indicadores de rotación e inclinación que muestran hacia dónde apunta la antena y hacia dónde debería apuntar.](../../../assets/shots/alignment-dark.png)

Una antena bien orientada también puede tener un árbol o una chimenea delante. Para eso, Dishylink dibuja tu mapa de obstrucciones como una cúpula 3D del cielo, con las zonas tapadas en rojo, para que veas en qué lado está el problema antes de subir a arreglarlo. La vista de satélites en vivo va un paso más allá y muestra los satélites Starlink que pasan sobre tu casa, junto con el que probablemente está usando tu antena.

![La vista de satélites en vivo de Dishylink, con satélites cruzando el cielo sobre una cúpula 3D de obstrucciones y un haz hacia el satélite que probablemente da servicio.](../../../assets/shots/satellite.png)

### Mira qué dispositivos están usando los datos de tu Starlink

A veces la antena está bien orientada, el cielo está despejado e internet sigue lento. En ese caso, puede que algo en casa lo esté usando todo. Dishylink muestra cada dispositivo de tu red con su banda Wi-Fi, la intensidad de la señal y cuántos datos ha usado este mes, así que suele ser fácil encontrar al culpable.

![El panel de uso de datos de Dishylink, con los totales de descarga y subida y el uso por dispositivo.](../../../assets/shots/data-usage-dark.png)

### Controla el consumo eléctrico de tu Starlink

Los datos no son lo único que consume una antena. Funciona día y noche, y si vives sin conexión a la red eléctrica, viajas en autocaravana o simplemente quieres saber cuánto suma a tu factura de la luz, su consumo importa. La antena no lleva un total acumulado, así que Dishylink lo hace por ti. Puedes ver los vatios en este momento, el promedio y la energía total usada en el día, la semana o el mes en kWh, que es el dato que necesitas para calcular cuánto cuesta o qué tamaño de batería te hace falta.

![El panel de consumo de Dishylink, con el consumo en vivo y la energía usada a lo largo del tiempo.](../../../assets/shots/power-dark.png)

### Cambia los ajustes de Starlink desde tu PC

Cuando sepas qué hace tu antena, probablemente querrás cambiar algo, así que aquí también están los ajustes para los que normalmente abrirías la aplicación del teléfono. Puedes fijar horas de reposo para la antena si quieres ahorrar energía por la noche, activar el derretimiento de nieve antes de una noche fría, elegir cuándo pueden reiniciarla las actualizaciones o reiniciarla desde tu escritorio. El router tiene su propia página, donde puedes cambiar los nombres y las bandas de tu Wi-Fi, usar un DNS personalizado o pasar al modo bypass.

![Los ajustes de Starlink en Dishylink: derretir nieve, horario de reposo, actualizaciones de software y acciones de mantenimiento.](../../../assets/shots/settings-starlink-dark.png)

Cuando encuentres el dispositivo que se come tus datos, también puedes hacer algo al respecto. Dishylink puede pausarlo de inmediato, o puedes crear una regla y olvidarte del tema. Una regla puede limitar cuántos datos usa un dispositivo, permitirle conectarse solo a ciertas horas o darle acceso durante un tiempo determinado, algo muy útil para una consola de videojuegos en noche de colegio.

![La pestaña Reglas de la red en Dishylink, con un límite de datos, un horario y un temporizador.](../../../assets/shots/network-rules-dark.png)

Pausar dispositivos, crear reglas y cambiar tus redes Wi-Fi pasa por tu cuenta de Starlink, así que Dishylink te pide iniciar sesión para eso. Todo lo que has leído antes, desde las velocidades en vivo hasta el historial, funciona sin cuenta.

### Recibe alertas de cortes de Starlink en Windows

Nada de esto necesita una ventana abierta todo el día. Cuando cierras Dishylink, pasa a la bandeja del sistema y sigue registrando, y si la antena se queda sin conexión, se sobrecalienta o le afecta el mal tiempo, recibes una notificación normal de Windows. Si te gusta vigilar la velocidad mientras trabajas, abre el menú de la bandeja y elige "Mostrar velocidad en la barra de tareas", que coloca una pequeña lectura en vivo por encima de las demás ventanas. Dishylink también puede iniciarse con Windows y se actualiza sola, así que hay muy poco de lo que ocuparse una vez que está en marcha.

### Cómo instalar Dishylink en Windows

Configurarla lleva un par de minutos:

1. [Descarga Dishylink para Windows](/es/#get). El instalador Universal es la opción adecuada para la mayoría.
2. Ejecuta el instalador.
3. Asegúrate de que tu PC esté conectada a tu red Starlink y abre Dishylink.

Si prefieres saber antes qué estás instalando, todo el proyecto es de código abierto y puedes leer el código en [GitHub](https://github.com/DaveyHert/dishylink). Lo que registra se queda en tu PC.

Hay una cosa que no puede hacer: configurar un kit de Starlink nuevo. Para esa primera configuración todavía necesitas la aplicación oficial en un teléfono o una tableta, y después puedes hacer el resto desde tu PC.

## Revisa tu antena Starlink en 192.168.100.1

A veces todo eso es más de lo que necesitas. Si solo quieres saber si la antena está en línea, puedes preguntárselo directamente, porque cada antena Starlink tiene una pequeña página web propia. Conéctate a tu red Starlink, abre cualquier navegador y ve a `http://192.168.100.1`.

La página te dice si la antena está en línea, cuánto tiempo lleva encendida, si está bien alineada y si algo le tapa la vista. También tiene un botón para reiniciarla. Pero ahí se queda. La antena tenía antes una página mucho más completa, pero Starlink la retiró en 2024, y la que queda no tiene velocidad, latencia, historial ni ajustes de Wi-Fi.

Si no carga, lo habitual es que tu PC no esté realmente en la red Starlink, ya sea porque hay una VPN activa o porque se ha conectado a otra red Wi-Fi. Quienes usan su propio router con Starlink en modo bypass quizá también tengan que agregar una ruta a esa dirección para que se abra la página.

## Gestiona tu factura y tu plan de Starlink en starlink.com

Ni Dishylink ni la página de la antena pueden cambiar lo que pagas. Para eso, inicia sesión en starlink.com, que funciona en cualquier navegador y es donde encontrarás tu plan, tus facturas, los datos de pago, los pedidos y el soporte. Es justo lo contrario de las otras dos: lo sabe todo sobre tu cuenta, pero no te muestra lo que está haciendo ahora mismo tu antena o la red de tu casa.

## ¿Se puede usar la aplicación oficial de Starlink en Windows?

Queda la propia aplicación oficial. Existen programas llamados emuladores, como BlueStacks, que ejecutan aplicaciones de Android en Windows, y hay quien los usa para abrir la aplicación de Starlink en una PC. Nosotros no lo hemos probado, y tiene sus inconvenientes. Instalas un programa grande para usar una sola aplicación, sigues viendo una pantalla de teléfono dentro de una ventana y hay que configurar el emulador para que la aplicación pueda llegar a tu antena.

Si buscas la aplicación, ten cuidado con dónde la descargas. SpaceX no publica un instalador de Starlink para Windows, así que un sitio web que ofrezca uno no te está dando el auténtico.

## Herramientas de línea de comandos para tu propia supervisión de Starlink

En el otro extremo están quienes prefieren los datos en bruto y hacer sus propios gráficos. Para ellos existe [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools), un conjunto de scripts de Python de código abierto que leen los mismos datos locales de la antena y los envían a un archivo de texto o a una base de datos como InfluxDB o SQLite. No tiene ninguna interfaz, así que lo normal es combinarlo con algo como Grafana. Encaja bien si ya tienes tu propio sistema de supervisión, y es mucho trabajo si no lo tienes.

## ¿Qué aplicación de Starlink para PC deberías usar?

La mayoría acaba usando dos de ellas. Dishylink cubre el día a día, es decir, vigilar la conexión, repasar los problemas y cambiar ajustes, y starlink.com cubre las facturas. Las demás están para momentos concretos:

| Si quieres                                 | Usa                                      |
| :----------------------------------------- | :--------------------------------------- |
| Ver tu velocidad, historial y dispositivos | Dishylink                                |
| Comprobar que la antena está en línea      | `http://192.168.100.1`                   |
| Cambiar de plan o buscar una factura       | starlink.com                             |
| Configurar un kit nuevo                    | La aplicación de Starlink en tu teléfono |
| Llevar los datos a tu propia supervisión   | starlink-grpc-tools                      |

Elijas la que elijas, no tendrás que ir a buscar el teléfono la próxima vez que se congele una llamada.
