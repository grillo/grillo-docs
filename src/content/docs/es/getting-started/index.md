---
title: Primeros pasos
---

Grillo fabrica sensores para monitorear sismos y deslizamientos de tierra, así como el software en la nube para administrarlos y usar sus datos.

## Elija por dónde empezar

| Objetivo | Guía |
|---|---|
| Instalar un Grillo Pulse | [Inicio rápido de Pulse](/es/hardware/grillo-pulse/quick-start) |
| Instalar un Grillo One | [Grillo One](/es/hardware/grillo-one) |
| Instalar un kit Grillo Slide | [Grillo Slide](/es/hardware/grillo-slide) |
| Obtener una cuenta de Grillo Cloud | [Crear una cuenta](/es/dashboard/account/creating-account) |
| Añadir a un colega a su proyecto | [Añadir colegas](/es/dashboard/organizations/managing-members) |
| Vincular un sensor que ya tiene | [Vincular un sensor](/es/dashboard/sensors/adding-sensor) |
| Comprobar si un sensor transmite datos | [Verificar el estado del sensor](/es/dashboard/sensors/sensor-status) |
| Consultar o descargar datos sísmicos | [Consultar y descargar formas de onda](/es/dashboard/data/waveforms) |
| Monitorear vibraciones en un edificio o estructura | [Monitoreo estructural](/es/modules/structural-health-monitoring) |
| Leer sus datos desde su propio software (Enterprise) | [API de datos](/es/dashboard/data/api) |
| Recibir alertas de sismos por correo electrónico, webhook o SMS | [Alertas de sismos](/es/events/earthquake-alerts) |
| Enviar datos sísmicos a su propio servidor | [Enviar datos a su propio servidor](/es/dashboard/data/data-server) |
| Descargar los datos GNSS brutos de Slide | [Datos brutos](/es/dashboard/landslide/raw-data) |
| Actualizar el firmware de los sensores | [Actualizar el firmware](/es/dashboard/sensors/firmware-updates) |
| Consultar los sismos detectados | [Detección de sismos](/es/events) |
| Consultar mediciones de desplazamiento del terreno | [Plan Landslide](/es/dashboard/landslide) |

## Cómo se relacionan los productos

| Producto | Descripción | Dónde se administra |
|---|---|---|
| **Grillo Pulse** | Sensor sísmico con un geófono y un acelerómetro | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io) |
| **Grillo One** | Sensor sísmico para movimientos fuertes, con acelerómetro | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io) |
| **Grillo Slide** | Base y receptores móviles GNSS que miden el movimiento del terreno | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io), en el plan Landslide |

Cada proyecto de Grillo Cloud tiene un [plan](/es/dashboard/plans). **Structural** registra las sacudidas detectadas por cada sensor como disparos y envía alertas por correo electrónico. **Network** transmite datos de forma continua y permite descargar formas de onda y recibir un flujo de datos en tiempo real. **Seismic** y **Enterprise** añaden detección automática de sismos y un catálogo de eventos. **Landslide** es para Grillo Slide: movimiento, estado de los dispositivos y alertas de movimiento.

Grillo configura su cuenta y su proyecto. Los dispositivos Grillo Slide siempre están en un proyecto Landslide propio, separado de cualquier sensor sísmico.

## Cuando lleguen sus sensores

Todos los sensores Grillo se registran en fábrica, así que no necesita configurarlos de antemano.

**Grillo Pulse o Grillo One**

1. Acepta la invitación a Grillo Cloud y [regístrese](/es/dashboard/account/creating-account).
2. [Vincule el sensor](/es/dashboard/sensors/adding-sensor) con el identificador (Device ID) de su etiqueta o escanee el código QR de la etiqueta.
3. Alimente y conecte el sensor siguiendo su guía: [Pulse](/es/hardware/grillo-pulse) o [One](/es/hardware/grillo-one).
4. En unos minutos el sensor aparecerá **en línea** en la lista. Añada su ubicación para que aparezca en el mapa.

Tenga a mano el código de estación que quiera asignar a cada sensor y un teléfono para registrar las coordenadas en el sitio. Si el sitio es remoto, vincule el sensor y pruébelo en el taller antes de viajar.

**Grillo Slide**

Grillo configura su kit y lo vincula a su cuenta antes de enviarlo.

1. Instale **Grillo Field** en un teléfono Android desde el enlace que le envíe Grillo e inicie sesión.
2. [Coloque la tarjeta SIM y configure el APN](/es/hardware/grillo-slide/sim-and-apn) en la base.
3. [Instale los dispositivos](/es/hardware/grillo-slide/installation) y deje que la base determine su posición.
4. [Compruebe las primeras mediciones](/es/dashboard/landslide/sensors) en Grillo Cloud.
