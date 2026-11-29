---
title: "Starlink en Docker: 3 formas de monitorear tu antena desde un contenedor"
description: Dishylink ejecuta un panel completo de Starlink y un registrador siempre activo en un solo contenedor Docker. Te explicamos cómo configurarlo y cómo se comparan otras dos opciones en contenedor.
publishDate: 2026-11-10T05:00:00Z
cover: ../../../assets/blog/starlink-monitoring-docker.jpg
coverAlt: El panel de consumo de Dishylink y el comando "docker compose up --build", junto al texto "Starlink in Docker".
tags: [Docker]
sourceHash: "bab3f1c5fd08"
---

Puedes monitorear Starlink desde un contenedor Docker en una Raspberry Pi o en un servidor doméstico. Dishylink ejecuta un panel completo de Starlink y un registrador en un solo contenedor, así que tu conexión se registra de forma continua.

Esto importa porque una antena Starlink solo guarda los últimos minutos de su propio historial. Para ver qué pasó durante la noche o comparar un mes con otro, tiene que haber un registrador aparte funcionando todo el tiempo.

En esta guía te explicamos cómo ejecutar Dishylink en Docker y lo comparamos con otras dos opciones en contenedor. Dishylink es nuestra aplicación. Los datos sobre las otras dos proceden de su documentación a fecha de noviembre de 2026.

## Resumen rápido

- Dishylink ejecuta un panel de Starlink y un registrador en un solo contenedor.
- starlink-grpc-tools exporta los datos de Starlink a una base de datos como InfluxDB.
- Un exportador de Prometheus ofrece métricas de Starlink para Prometheus y Grafana.
- Las tres opciones necesitan que el host de Docker esté en tu red Starlink.

## Requisitos

- Docker con Docker Compose
- Una computadora conectada a tu red Starlink. La antena solo responde en `192.168.100.1` desde dentro de esa red.
- Para una Raspberry Pi: una Pi 4 o Pi 5 con el sistema operativo de 64 bits y 4 GB de memoria

## 3 formas de monitorear Starlink con Docker

| Método                         | Qué obtienes                                | Ideal para                                   |
| :----------------------------- | :------------------------------------------ | :------------------------------------------- |
| 1. Dishylink                   | Un panel y un registrador                   | Un panel listo para usar                     |
| 2. starlink-grpc-tools         | Scripts que exportan los datos de la antena | Una instalación de InfluxDB o MQTT existente |
| 3. Un exportador de Prometheus | Métricas para Prometheus                    | Un Prometheus y Grafana ya en marcha         |

## 1. Dishylink (recomendado)

[Dishylink](/es/) es una aplicación de Starlink gratuita y de código abierto. Su contenedor incluye el panel web y el registrador de historial.

### Cómo ejecutar Dishylink en Docker

1. Clona el repositorio e inicia el contenedor:

   ```sh
   git clone https://github.com/DaveyHert/dishylink.git
   cd dishylink
   docker compose up --build
   ```

2. Abre `http://localhost:8080` en un navegador.
3. Para abrir el panel desde otro dispositivo de tu red, usa la dirección IP del host con el puerto 8080.

### Qué obtienes

- El panel completo de Dishylink: velocidad, latencia, consumo, pings correctos, cielo obstruido, el mapa de obstrucciones y los dispositivos conectados
- Los mismos controles de antena y router que la aplicación de escritorio
- Registro continuo, con historial por día, semana y mes
- El historial se guarda en un volumen de Docker, así que se conserva entre reinicios y recompilaciones

![El panel de Dishylink, con indicadores en vivo encima de los gráficos de velocidad, latencia y consumo.](../../../assets/shots/dashboard-dark.png)

### Notas

- No hay imagen precompilada. Docker Compose compila la imagen en tu máquina, lo que tarda unos minutos la primera vez.
- La imagen se compila para amd64 y arm64. Eso cubre una PC estándar, una Mac con Apple silicon y una Raspberry Pi de 64 bits.
- En Docker Desktop, no actives la red del host. El puerto publicado es suficiente.
- Ejecuta un solo registrador por red. Si la aplicación de escritorio de Dishylink ya está registrando, un segundo registrador duplica las peticiones a tu router.

## 2. starlink-grpc-tools

[starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools) es un conjunto de scripts de Python de código abierto que leen los datos locales de la antena. El proyecto publica una imagen de contenedor para amd64 y arm64:

```sh
docker pull ghcr.io/sparky8512/starlink-grpc-tools
```

### Qué hace

- Genera el estado como texto o CSV
- Envía los datos a InfluxDB, SQLite, MQTT o Prometheus
- Ejecuta por defecto el script de InfluxDB, que requiere un servidor InfluxDB

Las herramientas no incluyen un panel. Los gráficos los creas tú, normalmente con Grafana.

## 3. Un exportador de Prometheus

[starlink_exporter](https://github.com/danopstech/starlink_exporter) es un exportador de Prometheus para Starlink. Lee la antena y expone sus métricas en el puerto 9817. El proyecto ofrece una imagen de contenedor y su documentación enlaza a un panel de Grafana.

Tienes que ejecutar Prometheus y Grafana por tu cuenta. Revisa la actividad reciente del proyecto antes de depender de él, porque Starlink cambia sus datos locales de vez en cuando.

## ¿Qué opción es la mejor?

- Para un panel listo para usar, usa Dishylink.
- Si ya usas InfluxDB o MQTT, usa starlink-grpc-tools.
- Si ya usas Prometheus y Grafana, usa un exportador de Prometheus.

## Preguntas frecuentes

### ¿Puedo monitorear Starlink en una Raspberry Pi?

Sí. Tanto Dishylink como starlink-grpc-tools funcionan en arm64. Para Dishylink, usa una Pi 4 o Pi 5 con el sistema operativo de 64 bits y 4 GB de memoria.

### ¿El contenedor necesita mis datos de acceso de Starlink?

No. Las tres opciones leen la antena a través de tu red local sin cuenta. Dishylink tiene un inicio de sesión opcional en la cuenta de Starlink que agrega la información de tu plan y tu facturación.

### ¿Por qué el contenedor no muestra datos?

Normalmente es porque el host de Docker no está en la red Starlink, o está conectado a través de una VPN. Abre `http://192.168.100.1` en un navegador del host. Si la página no carga, el contenedor no puede llegar a la antena.

### ¿Ralentizará mi internet?

No. Estas herramientas leen pequeños mensajes de estado de la antena y del router a través de tu red local. Tu tráfico de internet no pasa por ellas.
