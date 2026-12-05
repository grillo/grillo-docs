---
title: Detección de sismos
---

En los [planes](/es/dashboard/plans) Seismic y Enterprise, Grillo Cloud detecta sismos automáticamente a partir de los datos de sus sensores.

Obtiene:

- **Un mapa en vivo.** Vea las detecciones mientras ocurren, con las estaciones que captaron las ondas, los frentes de onda que se expanden y una cuenta regresiva hasta la llegada del sacudimiento a los lugares cercanos. Reproduzca cualquier evento pasado. Consulte [Mapa en vivo](/es/events/live-map).
- **Un catálogo automático de eventos.** Cada sismo detectado se registra con su hora, ubicación, profundidad y magnitud. Consulte [Catálogo de eventos](/es/events/event-catalog).
- **Alertas de sismos.** Correo electrónico, SMS y webhooks hacia sus propios sistemas, Slack o Microsoft Teams, a partir de la magnitud que usted elija. Consulte [Alertas de sismos](/es/events/earthquake-alerts).
- **Mapas de sacudida.** Con qué fuerza se movió el suelo en su área después de cada sismo, en la escala de intensidad de Mercalli modificada. Consulte [Mapas de sacudida](/es/events/shaking-maps).

**Live**, **Events** y **Alerts** están en la barra de menú en la parte superior de cada página.

## Requisitos

- Un proyecto con el plan Seismic o Enterprise. [Contacte a Grillo](/es/support/contact) para cambiar de plan.
- Sensores que envíen sus datos a Grillo. La detección no se ejecuta sobre los datos que van a [su propio servidor](/es/dashboard/data/data-server).
- Suficientes estaciones, distribuidas alrededor de la zona que desea monitorear. Un evento solo se publica cuando al menos cuatro estaciones lo han detectado. Consulte [Cómo funciona la detección](/es/events/how-detection-works).

## Guías

- [Mapa en vivo](/es/events/live-map)
- [Catálogo de eventos](/es/events/event-catalog)
- [Detalles del evento](/es/events/event-details)
- [Mapas de sacudida](/es/events/shaking-maps)
- [Alertas de sismos](/es/events/earthquake-alerts)
- [Cómo funciona la detección](/es/events/how-detection-works)

:::caution[No es un servicio público de alerta]
Los eventos detectados son estimaciones automáticas. No sustituyen las instrucciones de los servicios de emergencia ni de una autoridad oficial de alerta sísmica.
:::
