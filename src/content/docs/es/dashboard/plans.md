---
title: Planes
---

Cada proyecto de Grillo Cloud tiene un plan. El plan decide qué páginas y herramientas tiene y, para los sensores sísmicos, a dónde van sus datos. Los precios y la comparación completa de funciones están en la [página de precios de Grillo](https://grillo.io/pricing).

| Plan | Ideal para | Pestañas en Grillo Cloud | Herramientas principales |
|---|---|---|---|
| **Structural** | Edificios, almacenes, infraestructura | Live, Sensors, Triggers, Waveforms | [Disparos](/es/dashboard/triggers), [alertas de disparo](/es/dashboard/alerts) |
| **Network** | Redes sísmicas que hacen su propio procesamiento | Sensors | [Destino de los datos](/es/dashboard/data/data-server) |
| **Seismic** | Redes que quieren catálogos de sismos automáticos | Live, Sensors, Events, Alerts, Waveforms | [Eventos](/es/events/event-catalog), [mapa en vivo](/es/events/live-map), [alertas sísmicas](/es/events/earthquake-alerts), [formas de onda](/es/dashboard/data/waveforms) |
| **Enterprise** | Sistemas nacionales y alerta sísmica temprana | Live, Sensors, Events, Alerts, Waveforms | Como Seismic, más la [Data API](/es/dashboard/data/api) |
| **Landslide** | Laderas monitoreadas con Grillo Slide | Live, Sensors, Movement, Alerts, Raw data | [Movimiento](/es/dashboard/landslide/movement), [alertas de deslizamiento](/es/dashboard/landslide/alerts), [datos brutos](/es/dashboard/landslide/raw-data) |

## Incluido en todos los planes

- Estado, historial de conectividad y salud de los sensores
- Vincular usted mismo sus sensores: Grillo Pulse y Grillo One en Grillo Cloud, Grillo Slide con la aplicación Grillo Field
- Usuarios ilimitados en el proyecto
- 12 meses de conservación de datos, salvo que su contrato diga otra cosa

## Structural

Grillo Cloud vigila el movimiento de sus sensores y registra un **disparo** cada vez que supera el umbral del proyecto. Usted ve la aceleración y la velocidad máximas del suelo, la duración y la frecuencia de cada disparo, visualiza y descarga sus formas de onda, y puede recibir una alerta por correo electrónico, webhook o SMS cuando el movimiento alcanza un nivel de alerta.

Consulte [Monitoreo estructural](/es/modules/structural-health-monitoring).

## Network

Sus sensores envían sus datos sísmicos a su propio servidor, que usted define en **Project settings → Data destination**. Grillo Cloud conserva sus reportes de estado, así que sigue viendo el estado, la conectividad y el firmware de cada sensor en la pestaña **Sensors**.

## Seismic

Grillo detecta y localiza sismos a partir de los datos continuos de sus sensores: un mapa en vivo de las detecciones, un catálogo de eventos, alertas sísmicas por correo electrónico, webhook o SMS, y formas de onda para ver y descargar.

## Enterprise

Todo lo de Seismic, adaptado a su sistema, más la [Data API](/es/dashboard/data/api) de solo lectura para su propio software. Enterprise puede incluir alerta sísmica temprana, más conservación de datos y destinos de exportación, alojamiento en nube privada o en sus instalaciones, y consultoría. [Contacte con Grillo](/es/support/contact) para definir el alcance.

## Landslide

Para los kits [Grillo Slide](/es/hardware/grillo-slide). Grillo Cloud muestra cada red, una base y sus rovers, en un mapa, cuánto y a qué velocidad se ha movido cada rover desde su línea base, y el estado de cada dispositivo. Envía alertas por correo electrónico cuando un rover se mueve más rápido que su umbral o un dispositivo deja de reportar, y registra bajo pedido observaciones GNSS brutas para su propio procesamiento.

Consulte [Plan Landslide](/es/dashboard/landslide).

## Ver su plan

Los propietarios y administradores pueden ver el plan en **Project settings → General**. El selector de proyecto también muestra el plan de cada proyecto.

## Cambiar de plan

Grillo cambia los planes por usted. [Contacte con el soporte de Grillo](/es/support/contact) para pasar a otro plan.

Un proyecto Landslide sigue siendo Landslide, y ningún otro proyecto puede pasar a ese plan: los dispositivos Grillo Slide y los sensores sísmicos siempre están en proyectos distintos.

## Páginas fuera de su plan

Si abre una página que su plan no incluye, por ejemplo **Events** en un proyecto Structural, Grillo Cloud indica qué planes la incluyen.
