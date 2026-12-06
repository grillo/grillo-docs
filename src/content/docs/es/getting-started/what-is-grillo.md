---
title: ¿Qué es Grillo?
---

Grillo desarrolla sensores conectados y software en la nube para monitorear sismos y deslizamientos de tierra.

## Sensores

- **[Grillo Pulse](/es/hardware/grillo-pulse)** combina un geófono vertical con un acelerómetro MEMS de tres ejes. Está disponible en variantes con conexión móvil o Ethernet.
- **[Grillo One](/es/hardware/grillo-one)** es un sensor de código abierto para movimientos fuertes, con un acelerómetro MEMS de tres ejes y conexión Ethernet o Wi-Fi.
- **[Grillo Slide](/es/hardware/grillo-slide)** es un kit con una base GNSS y hasta ocho receptores móviles. Mide en milímetros los desplazamientos del terreno en laderas.

## Grillo Cloud

[Grillo Cloud](/es/dashboard), disponible en [cloud.grillo.io](https://cloud.grillo.io), es la aplicación web para todos los sensores Grillo. Para Pulse y One, puede usarla para:

- Vincular sensores por su identificador (Device ID) y ubicarlos en el mapa
- Consultar el estado, la conectividad, la señal y el firmware de cada sensor en una tabla
- Seguir las estaciones y las detecciones en el mapa en vivo
- Invitar colegas y configurar alertas por correo electrónico, webhook o SMS

### Planes

El resto de las funciones de Grillo Cloud depende del [plan](/es/dashboard/plans) del proyecto:

- **Structural**: Grillo Cloud registra [disparos](/es/dashboard/triggers) cuando las sacudidas en edificios e infraestructura superan un umbral y le avisa cuando alcanzan un [nivel de alerta](/es/dashboard/alerts).
- **Network**: los sensores envían sus datos sísmicos a [su propio servidor](/es/dashboard/data/data-server). Grillo Cloud sigue supervisando su estado.
- **Seismic** y **Enterprise**: [detección automática de sismos](/es/events), catálogo de eventos, mapa en vivo, [alertas de sismos](/es/events/earthquake-alerts) y formas de onda que puede consultar y descargar.

El plan Enterprise añade una [API de datos](/es/dashboard/data/api) de solo lectura.

### Plan Landslide

Los kits Grillo Slide están en el [plan Landslide](/es/dashboard/landslide), en el mismo Grillo Cloud. Muestra el movimiento, el estado y el nivel de batería de cada rover, envía por correo alertas de movimiento y de los dispositivos, y registra bajo pedido archivos GNSS brutos. El firmware de Slide se actualiza de forma remota.

## Aplicación Grillo Field

**Grillo Field** es la aplicación móvil para configurar Grillo Slide por Bluetooth, incluido el APN de la base. Se inicia sesión con la cuenta de Grillo Cloud. Está disponible para Android. La versión para iPhone está en camino.

## Tu propio sistema sísmico

Pulse y One pueden enviar sus datos sísmicos a un servidor que usted administra. [coap2seis](https://github.com/grillo/coap2seis), la herramienta de código abierto de Grillo, recibe esos datos y los envía a Earthworm o escribe archivos miniSEED para SeisComP y ObsPy. Con el plan Network puede configurar la dirección en Grillo Cloud y seguir administrando sus sensores allí. Consulte [Enviar datos a su propio servidor](/es/dashboard/data/data-server).

## Obtener ayuda

Use el chat de este sitio o consulte la página [Contactar con soporte](/es/support/contact).
