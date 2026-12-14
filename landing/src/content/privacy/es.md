# Política de privacidad

Dishylink es una aplicación de código abierto que monitorea el rendimiento y el
estado de tu Starlink. Esta página describe qué hace la aplicación con tus datos.

## Lo que se queda en tu equipo

Dishylink se comunica directamente con tu antena y tu router a través de tu
propia red local, también mientras su ventana está cerrada. Todo lo que mide
(velocidad, latencia, consumo, obstrucciones, cortes, eventos térmicos,
temperaturas de las radios, listas de dispositivos) se escribe en el
almacenamiento local de tu equipo y nunca se transmite a ninguna parte. No hay
servidor propio, ni analíticas, ni recopilación de telemetría por nuestra parte.
No vemos tus datos; nunca los recibimos.

## La función opcional "conectar cuenta"

Si decides iniciar sesión con tu propia cuenta de Starlink (la pestaña
"Cuenta en la nube"), la aplicación abre una ventana de inicio de sesión de
Starlink y guarda la sesión resultante únicamente en tu dispositivo:

- En la aplicación de escritorio, la sesión se guarda en el directorio de datos
  locales de la aplicación, cifrada con el llavero de tu sistema operativo
  cuando está disponible.
- En la extensión del navegador, la sesión se guarda en el área de
  almacenamiento propia de la extensión, dentro de tu perfil del navegador.
  Ningún sitio web ni ninguna otra extensión puede leerla. No está cifrada en
  reposo, así que cualquier cosa con acceso a tu perfil del navegador en el
  disco podría leerla.
- La sesión se usa exclusivamente para leer tus propios datos de plan,
  facturación y uso directamente desde `starlink.com` en tu nombre, y para
  pausar y reanudar dispositivos de tu propia red cuando lo requiera una regla
  de red que hayas configurado.
- Nunca se envía a nosotros ni a ningún tercero; no tenemos ningún servidor que
  pudiera recibirla. Desconectar la cuenta borra la sesión guardada. En la
  extensión, desconectar borra solo la copia de Dishylink; tu propia sesión de
  starlink.com en el navegador sigue iniciada.

Esta función es totalmente opcional. Si nunca inicias sesión, no se crea ni se
guarda ninguna sesión de cuenta de Starlink.

## Terceros

La única excepción a "nunca sale de tu equipo": la prueba de velocidad
integrada en la aplicación mide tu conexión contra la infraestructura pública de
pruebas de velocidad de Cloudflare, igual que cualquier prueba de velocidad en
el navegador. Esa petición no lleva ningún dato personal más allá de lo que ya
implica cualquier conexión a internet con Cloudflare.

## Código abierto

El código fuente de Dishylink es público, así que puedes verificar todo lo
anterior por ti mismo: consulta el código en
[GitHub](https://github.com/DaveyHert/dishylink).

## Cambios

Si una función futura cambia lo que sale de tu equipo, este documento se
actualizará antes de que esa función se publique, y cualquier función de ese
tipo requerirá su propio consentimiento explícito.

## Contacto

Preguntas sobre esta política: hello@dishylink.com
