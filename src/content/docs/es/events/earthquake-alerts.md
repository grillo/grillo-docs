---
title: Alertas de sismos
---

En los [planes](/es/dashboard/plans) Seismic y Enterprise, Grillo puede alertar a su equipo cuando detecta un sismo: por correo electrónico, por SMS y hacia sus propios sistemas o canales de chat mediante webhooks.

Grillo decide si un sismo amerita una alerta a partir de sus comprobaciones automáticas de la detección. Su proyecto elige a dónde van sus alertas y a partir de qué magnitud.

<video controls preload="metadata" poster="/videos/dashboard/alerts.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/alerts.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/alerts.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/alerts.fr.vtt" srclang="fr" label="Français" />
  <track kind="subtitles" src="/videos/dashboard/alerts.es.vtt" srclang="es" label="Español" default />
</video>

*Alertas de sismos, 41 s, con datos de ejemplo: lo que Grillo decidió para cada sismo, cómo se entregó cada alerta y la configuración de alertas. Narración en inglés; subtítulos en inglés, francés y español (CC en el reproductor).*

## Configurar las alertas

Abra **Project settings → Earthquake alerts**. Los propietarios y administradores del proyecto pueden modificarla.

![Project settings, Earthquake alerts: alertas activadas desde magnitud 3,2, destinatarios de correo, y un webhook Grillo JSON y uno de Slack](/img/screenshots/cloud/earthquake-alerts-settings.png)

1. Ponga **Alerts** en **On**.
2. Introduzca la **Minimum magnitude**, de 0 a 9,5. El valor predeterminado es 3.
3. Ponga **Email alerts** en **On** y elija los **Recipients**: seleccione miembros de la lista y luego **Add**, o escriba cualquier dirección y seleccione **Add address**. Hasta 25 destinatarios; no necesitan una cuenta de Grillo Cloud. Si no elige a nadie, las reciben los propietarios y administradores del proyecto.
4. Seleccione **Save**.

Después agregue webhooks y números de SMS si los desea, y seleccione **Send test alert** para comprobar que todo llega.

- Los **webhooks** funcionan como en las alertas de disparo: **Grillo JSON** (firmado), **Slack** o **Microsoft Teams**, hasta 5, cada uno con **Test send**. Cada alerta se envía a todos los webhooks en cuanto llega a Grillo. Consulte [Webhooks](/es/dashboard/alerts#webhooks) y [Comprobar la firma](/es/dashboard/alerts#comprobar-la-firma).
- Los **SMS** funcionan como en las alertas de disparo: agregue un número, su titular lee en voz alta el código de 6 dígitos que Grillo le envía por SMS, y usted selecciona **Verify**. Consulte [SMS](/es/dashboard/alerts#sms). El límite mensual de SMS se comparte entre las alertas de sismos y las alertas de disparo.

Las alertas de sismos tienen sus propios destinatarios, webhooks y números, independientes de los de las alertas de disparo.

## Qué sismos generan alerta

- **Enterprise:** todos los sismos sobre los que Grillo emite una alerta en su red.
- **Seismic:** los sismos sobre los que Grillo emite una alerta y que detectó alguno de los sensores de su proyecto, o que están a menos de 150 km de uno.

En ambos casos, solo los que alcanzan su magnitud mínima. Para cada sismo puede recibir:

1. **Alerta:** la primera alerta, en cuanto Grillo la envía.
2. **Actualización:** cuando una estimación posterior eleva la magnitud. También indica la magnitud anterior.
3. **Retiro:** si Grillo retira el evento, por ejemplo porque resultó no ser un sismo.

Un sismo por debajo de su mínimo queda **retenido**: no se envía nada, pero aparece en el registro de alertas. Si una estimación posterior lo lleva a su mínimo, esa pasa a ser su alerta.

Solo se envían alertas en vivo: nunca una con más de 2 minutos de retraso ni para un sismo de hace más de 10 minutos, y nunca para eventos reproducidos o importados.

Cada alerta indica la magnitud, el lugar, la hora de origen, la profundidad y un enlace al evento en Grillo Cloud.

## Enviar una alerta de prueba

**Send test alert** envía un sismo ficticio, marcado como prueba, a cada webhook, a cada destinatario de correo (con el correo activado) y a cada número verificado (con los SMS activados). Sus entregas aparecen en el registro de alertas.

## Registro de alertas

El **Alert log**, al final de **Project settings → Earthquake alerts**, lista cada decisión del proyecto, de la más reciente a la más antigua: cada **Alert**, **Update**, **Withdrawal** o **Test**, **sent** (enviada) o **held** (retenida, por debajo de la magnitud mínima del proyecto), con el sismo, cada entrega y su estado, y cuánto tardó en salir la primera solicitud después de que Grillo decidiera. Seleccione **Older** para ver más.

## La página Alerts

Abra **Alerts** para ver cada decisión de alerta que Grillo tomó para los sismos de su proyecto, de la más reciente a la más antigua. Está en la barra de menú en los planes Seismic y Enterprise, y todos los integrantes del proyecto pueden abrirla.

![La pestaña Alerts: recuadros de resumen, filtros y cada decisión de alerta con sus entregas, su retraso y la alerta propia del proyecto](/img/screenshots/cloud/alerts.png)

Los recuadros de la parte superior cuentan las alertas **sent** (enviadas), **withdrawn** (retiradas) y **held (not alerted)** (retenidas, sin alerta), las **failed deliveries** (entregas fallidas) y el **median alert time after origin** (tiempo mediano de alerta después del origen).

Elija qué mostrar:

- **Sent & withdrawn** (predeterminado), **Held** o **All**
- El intervalo de tiempo: **24 h**, **7 d**, **30 d** (predeterminado), **90 d** o **1 y**

| Columna | Significado |
|---|---|
| **Decided (UTC)** | Cuándo decidió Grillo |
| **Event** | El sismo, con un enlace a sus [detalles](/es/events/event-details) |
| **Mag** | Su magnitud en ese momento |
| **Rev** | A qué revisión del evento correspondió la decisión |
| **Stations** | Cuántas estaciones lo habían detectado |
| **Decision** | **send**, **withdraw**, **hold** o, en **All**, **skip** (nada nuevo que enviar) |
| **Delivered or reason** | Cómo resultó cada una de las entregas propias de Grillo, o por qué se retuvo la alerta |
| **Delay** | Segundos desde el origen del sismo hasta la decisión |
| **Your alert** | Qué hizo su proyecto con ella: alerta, actualización, retiro o retenida por debajo de su mínimo, y cuántas de sus entregas se enviaron |

Seleccione una fila para ver su detalle debajo de la lista: el destino, el estado, los intentos y la hora de cada entrega, y lo mismo para la alerta propia de su proyecto. Los lectores ven los estados, pero no los destinos.

En la página [Events](/es/events/event-catalog), un evento para el que se envió una alerta lleva la marca **alerted**; seleccione la marca para abrir su alerta aquí.

:::caution[No es un servicio público de alerta]
Las alertas de sismos son automáticas y pueden sufrir retrasos por parte de los proveedores de correo, las redes móviles y el sistema receptor. Cerca del epicentro, el sacudimiento fuerte puede llegar antes que cualquier alerta. No sustituyen las instrucciones de los servicios de emergencia ni de una autoridad oficial de alerta sísmica. Consulte [Alerta sísmica temprana](/es/concepts/earthquake-early-warning).
:::
