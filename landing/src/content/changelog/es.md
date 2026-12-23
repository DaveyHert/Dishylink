# Registro de cambios

Aquí se documentan todos los cambios relevantes de Dishylink.

## [1.4.0] - 2026-12-23

### Redes Wi-Fi

- La configuración del router ahora puede gestionar tus redes Wi-Fi, con las
  mismas opciones que la app oficial de Starlink: nombre, contraseña, Separar
  redes de 2,4 / 5 GHz, red oculta, modo de red (Predeterminado, Invitados o
  Automático) y subred. Puedes añadir redes y eliminar cualquiera salvo la
  principal. Tras guardar, Dishylink muestra la cuenta atrás de la recarga del
  Wi-Fi y confirma si el router refleja el cambio. (#110)

### Disponibilidad

- Un nuevo panel, Disponibilidad y SLA, muestra tu disponibilidad, el número
  de cortes, el tiempo medio entre fallos y el tiempo medio de recuperación,
  con un calendario de 12 meses de la calidad diaria de la conexión. La
  disponibilidad se calcula a partir de los cortes de Starlink frente al tiempo
  en que el registrador de historial estuvo en marcha. (#94)
- El registrador de historial ahora conserva los últimos 12 meses de registro
  minuto a minuto.

### Pausar dispositivos

- "Pausar todo" pausa a la vez todos los dispositivos de la red y te deja
  elegir a cuáles afecta. (#106)
- La pausa programada bloquea los dispositivos que elijas durante la noche o en
  los días que indiques, y aparece como una regla que puedes editar o eliminar
  en Reglas. (#106)
- Ninguna de las dos pausa nunca el ordenador en el que se ejecuta Dishylink.
- Eliminar una regla siempre pide confirmación.

### Encontrar la antena y el router

- La dirección de la antena se puede cambiar en Configuración, para una
  Starlink Mini conectada por cable detrás de otro router. Ambos ajustes de
  dirección tienen un botón Restablecer.
- Cuando la app de Starlink saca el router de 192.168.1.1, Dishylink lo
  encuentra en las otras subredes de Starlink sin que tengas que indicarle la
  nueva dirección. (#120)
- En Docker, `HOST_LAN_IP` puede incluir una longitud de prefijo para que
  también se encuentre un router que ha cambiado de dirección. (#120)

### Más rápida y ligera

- La aplicación de escritorio usa mucha menos CPU y memoria en reposo. (#114)
- Cuando el router deja de responder, Dishylink le pregunta con menos
  frecuencia en lugar de acumular peticiones, y vuelve al ritmo normal en
  cuanto responde. Las peticiones a la antena y al router se abandonan a los 10
  segundos. (#114, #116, #125)
- La ventana ya no aumenta su uso de memoria mientras está oculta. (#118)
- Cerrar el panel Red o Configuración libera el historial de sus dispositivos y
  detiene sus peticiones al router, incluso si se cierra antes de que terminen.
  (#119, #121)
- El registrador de historial escribe en disco unas diez veces menos. (#115)

### Corregido

- El instalador de Windows ARM64 ya no omite Dishylink.exe ni sus archivos.
  (#87)
- Un ciclo de facturación sin datos consumidos muestra "No se usaron datos en
  este ciclo de facturación." en lugar de un gráfico vacío.
- Dejar el puntero sobre un gráfico mientras cambian sus lecturas ya no bloquea
  el panel. (#117)

## [1.3.1] - 2026-11-02

### Corregido

- Dishylink ya no se ralentiza en redes con mucha actividad. La lista de
  eventos solo dibuja lo que está en pantalla y deja de redibujarse cada
  segundo, así que un registro con cientos de cambios de banda Wi-Fi no cuesta
  nada mientras está ahí.
- Mantener la sesión iniciada en Starlink vuelve a funcionar. Starlink ahora
  envía su token de inicio de sesión en varias partes; Dishylink solo guardaba
  una de ellas y la sesión se cerraba en el siguiente arranque. Ahora guarda
  todas las partes y cada renovación.

### Alineación

- El dial de Inclinación marca la inclinación ideal de la antena con una línea
  discontinua, hacia la que apunta la inclinación recomendada. (#86)

### Otros cambios

- La extensión del navegador ahora aparece como "Dishylink: Starlink Desktop
  App (Unofficial)".
- El aviso de actualización del menú Soporte abre dishylink.com, donde eliges
  la descarga adecuada para tu ordenador.
- El README explica cómo abrir la app de Mac la primera vez, ya que todavía no
  está firmada con un Apple Developer ID.

## [1.3.0] - 2026-10-23

### Idiomas

- Dishylink ya está disponible en inglés, español, francés, alemán y portugués.
  Elige uno en Configuración › Aplicación; también se aplica a las
  notificaciones y a la barra de menús. (#72)

### Informes post mortem de cortes

- Cuando termina un corte, el registrador de historial resume los cinco
  minutos anteriores: latencia, velocidad, derretimiento de nieve, la causa que
  indica la propia antena y cualquier sobrecalentamiento que coincida con el
  corte. Ábrelo haciendo clic en el corte en el registro de eventos, y cópialo
  como texto o JSON para compartirlo. Los informes se guardan 30 días. (#28)

### Formato de hora

- Configuración › Aplicación permite elegir el formato de hora: Automático,
  12 horas o 24 horas. Automático sigue tu idioma. La elección se aplica a todas
  las horas de la aplicación. (#84)

### Registro de eventos

- Al pasar el cursor sobre la hora de un evento se muestra su fecha. (#36)
- Un cambio de banda muestra el dispositivo y las bandas que dejó y a las que
  se unió. Al hacer clic en el dispositivo se abre en el panel Red. (#80)
- El punto de cada evento lleva la misma clasificación (Corte, Degradado o
  Info) que sus detalles, y las filas quedan alineadas sea cual sea el ancho de
  cada hora. Una interrupción de ping, de bajada o desconocida de menos de ocho
  segundos se clasifica como Degradado. (#82)

### Otras novedades

- Tras una actualización, Dishylink muestra una vez las novedades en una nota
  de versión.

### Corregido

- Restablecer la antena de fábrica en Configuración › Starlink vuelve a
  funcionar. La antena respondía con "Unimplemented". (#83)
- El movimiento errático de los gráficos ya es estable: los gráficos ya no
  redibujan sus puntos anteriores cada segundo. (#69)
- Una dirección del router guardada en Configuración llega al diagnóstico del
  router sin recargar. (#79)
- El texto de la latencia se mantiene en una sola línea en anchos más
  estrechos. (#53)

## [1.2.0] - 2026-09-18

### Uso por dispositivo

- Dishylink ya no atribuye sus propias comprobaciones al dispositivo en el que
  se ejecuta. Mide lo que consume su propio sondeo y lo descuenta antes de
  guardar una cifra, así que el equipo en el que lo usas muestra el consumo que
  tú hiciste, no el que cuesta vigilar. Las consultas de satélites tampoco se
  le cuentan ya, y las filas guardadas conservan sus cifras originales.
- La nota que explica que la cifra de un dispositivo aún incluye las propias
  comprobaciones de Dishylink ahora solo aparece donde puedes hacer algo al
  respecto.

### Reglas de red

- Un dispositivo con cable ahora lo indica en el selector de reglas. El router
  no lleva contadores de bytes para los clientes con cable, así que un límite
  de datos no tiene nada que medir ahí. Las horas se pueden seguir regulando
  con una programación o un temporizador.
- El selector muestra todos los dispositivos de la red, no solo los que tienen
  un registro de uso.
- Una regla, o el lugar de un dispositivo en un grupo, ya no se pierde
  mientras el dispositivo está ausente. La ausencia se interpretaba como una
  eliminación. Una regla termina cuando eliminas la regla o el registro del
  dispositivo.
- Un dispositivo cuyos registros se fusionaron vuelve a abrir su propio
  límite, en lugar de uno vacío.

### Latencia

- Historial de calidad de latencia, con histogramas por minuto y su propio
  panel. (#34)

### Escritorio, navegador y alojamiento

- El icono de la barra de menús de macOS puede combinar con el resto de la
  barra, u ocultarse para que solo se vea la lectura de velocidad. (#38)
- Abrir Dishylink cuando ya está en marcha trae al frente la ventana abierta en
  lugar de fallar. (#43)
- Los nodos mesh se pueden renombrar desde la pestaña Nodos.
- El panel web y el registrador de historial se distribuyen como imágenes de
  Docker. (#16)
- Dishylink ya está en la tienda de complementos de Edge.

### Otras novedades

- Dishylink pregunta una vez si quieres valorarlo y, por separado, si quieres
  ayudar a financiarlo. "Quizá más tarde" lo vuelve a mostrar a los dos días,
  "No volver a preguntar" lo termina, y responder a cualquiera de las dos
  peticiones lo termina para siempre.

### Corregido

- El registrador de historial ya no choca con su propio directorio de datos
  cuando se inicia una segunda copia dentro del mismo proceso.

## [1.1.0] - 2026-08-22

### Reglas de red

- Pon una regla a un solo dispositivo, o a un grupo, de una de tres formas: un
  **límite** que pausa al consumir una cantidad de datos fijada, una
  **programación** que pausa fuera de las horas que indiques, o un
  **temporizador** que pausa cuando termina una cuenta atrás.
- Un límite funciona de forma diaria, semanal, mensual, personalizada, por
  ciclo de facturación de Starlink o una sola vez. En un grupo, la asignación
  se comparte entre los dispositivos o se aplica a cada uno por separado.
- Una programación admite varias franjas, así que "de 16:00 a 20:00 entre
  semana, de 9:00 a 21:00 el fin de semana" es una sola regla y no dos. Las
  franjas se aplican en los días de la semana elegidos o entre fechas
  elegidas, pueden cruzar la medianoche y mantienen las horas que fijaste
  aunque cambie el horario de verano.
- Un temporizador cuenta atrás desde el momento en que lo guardas, y dura como
  máximo 24 horas.
- Los dispositivos se pausan automáticamente cuando una regla se agota, y se
  liberan cuando empieza el siguiente ciclo.
- El consumo de un dispositivo se mantiene correctamente cuando se edita su
  límite a mitad de ciclo, y sobrevive a un reinicio de la app o de la antena
  sin contarse dos veces.
- Ahora se guardan seis meses de historial de uso por dispositivo.
- Un dispositivo con una regla aparece marcado en la lista de la red, y la
  regla y su estado se pueden consultar desde el detalle del dispositivo.
- Las cifras de un terabyte o más ahora se muestran en TB.

### Cuenta de Starlink y control en la nube

- Vincula una cuenta de Starlink para leer la lista de clientes, la
  configuración de la antena y los nombres de los dispositivos a través de la
  nube cuando la red local no puede ofrecerlos, con reintento automático y
  conmutación entre servidores si uno deja de responder.
- Renombra y pausa dispositivos a través de la cuenta vinculada, también desde
  la extensión del navegador.
- Dishylink se niega a pausar nunca el dispositivo en el que se ejecuta, desde
  cualquier red.

### Modo bypass

- Activa y desactiva el modo bypass del router desde la app.
- Un router en bypass se interpreta como en bypass y no como ausente, así que
  los paneles lo dicen claramente y su silencio en la red no genera ninguna
  alerta.

### Configuración del router

- Cambia la subred y los servidores DNS del router.
- Accede a un router que no está en la dirección predeterminada 192.168.1.1 y
  gestiónalo.
- Restablece el router de fábrica. Un router en bypass no responde nada en la
  red local, así que su restablecimiento se hace a través de la cuenta
  vinculada.

### Otras novedades

- Restablece la antena de fábrica, tras la misma confirmación armada que la
  del router.
- El estado de las actualizaciones de software pendientes de la antena y del
  router ahora se muestra en el panel.
- Un selector de hora para el horario de reposo.
- Lectura de velocidad en directo en la barra de menús de macOS, visible por
  defecto.
- Los iconos de gravedad (información/advertencia/error) ahora comparten un
  mismo componente y escala de colores en toda la app.
- Elige qué cuenta la insignia de la barra de la extensión del navegador:
  todas las alertas, solo los fallos que un dispositivo ha notificado sobre sí
  mismo, o nada. Estar lejos de tu Starlink no se distingue de un dispositivo
  que ha fallado, así que la opción intermedia deja fuera ambos casos.

### Corregido

- La aplicación de escritorio ya no muestra "A JavaScript error occurred in the
  main process" cuando la red se cae de repente: al despertar del reposo, al
  conectarse una VPN o al pasar el router a bypass. Los fallos que no son una
  pérdida de conexión siguen apareciendo exactamente igual que antes.
- Un cambio en el router que agotó el tiempo de espera ya no afirma que
  Starlink lo rechazó. Nada respondió, y eso no es lo mismo que un rechazo.
- Un equipo sin router de Starlink ya no muestra "El router no responde". No
  hay nada a lo que llegar, así que el silencio no se anuncia, no cuenta en la
  campana y no se registra como corte. La comprobación sigue apareciendo en la
  lista Estado, ya que no se ejecutó.
- Se rechazan las peticiones de origen cruzado a las rutas de la nube.
- El registrador de historial solo se sirve al equipo en el que se ejecuta.
- Diseño del panel: más espacio bajo la última fila, una ventana
  predeterminada más ancha, un contraste más estable en los botones
  secundarios en ambos temas, y un botón de renombrar que mantiene su ancho
  mientras se guarda.
