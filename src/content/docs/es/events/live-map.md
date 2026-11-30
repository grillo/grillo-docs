---
title: Mapa en vivo
---

**Live** es la primera página que ve después de iniciar sesión. Muestra sus estaciones en un mapa y la detección de sismos mientras ocurre: qué estaciones captan las ondas, dónde está el sismo y cuánto falta para que el sacudimiento llegue a los lugares cercanos. También puede [reproducir un evento pasado](#reproducir-un-evento-pasado) en la misma vista.

![El mapa Live: estaciones como rombos, tres iluminadas por lecturas, con el estado, el evento actual, la latencia y las lecturas recientes en el panel lateral](/img/screenshots/cloud/live-map.png)

En un teléfono, el mapa aparece primero y los paneles debajo.

## El mapa

- Las **estaciones** como rombos: **online** (en línea), **late** (datos que llegan con retraso) u **offline** (fuera de línea, rombo hueco). La **Legend** cuenta cada una.
- Una estación que **leyó** las ondas se ilumina durante 30 segundos, con un destello cuando detecta.
- Los epicentros recientes, con tamaño y color según la magnitud. Seleccione uno para mostrarlo en el panel; unas líneas lo unen con las estaciones que lo detectaron.
- Durante un evento: el epicentro que late, los frentes de **onda P** y **onda S** que se expanden, y la zona donde **está temblando ahora**.
- Las fallas y los nombres de lugares en el mapa base.

Los propietarios, administradores y miembros pueden seleccionar una estación para abrir su [página del sensor](/es/dashboard/sensors/sensor-details).

El reloj de la esquina muestra la hora de Grillo en UTC. El indicador de conexión de la barra de menú muestra si la página está recibiendo datos en vivo; si muestra **Reconnecting** u **Offline** durante mucho tiempo, actualice la página.

## El panel lateral

El estado de la parte superior indica qué está haciendo la detección:

| Estado | Significado |
|---|---|
| **Monitoring** | No hay ningún sismo ahora, por ejemplo **Monitoring 14 of 15 stations** |
| **Detecting** | Hay estaciones que leyeron ondas en los últimos 30 segundos y Grillo está ubicando el evento |
| **Event located** | El evento tiene una ubicación. La línea de abajo indica cuándo se ubicó y cuándo salió la alerta, en segundos después del origen (**T+**) |

El reloj grande cuenta los segundos **T+** desde el origen del sismo. Una vez ubicado un evento, el panel muestra su **Magnitude** (**pending** hasta que se estima), **Depth** y **Epicentre**, y una tabla de lugares cercanos:

| Columna | Significado |
|---|---|
| **Place** | Una ciudad o pueblo cerca del epicentro, ordenados según cuándo les llega el sacudimiento |
| **Intensity** | El sacudimiento esperado allí: **Severe**, **Heavy**, **Moderate**, **Light** o **Minor** |
| **Shaking in** | Segundos hasta que llega la onda S, el sacudimiento fuerte; **shaking** una vez que ha llegado; **no warning** donde llegó antes que la alerta |

El registro de eventos de abajo lista cada lectura, la ubicación y las llegadas de la onda S a medida que ocurren.

**Sound** está desactivado de forma predeterminada. Actívelo para oír un pitido en cada lectura y un tono cuando se ubica un evento. El navegador recuerda la elección.

Más abajo:

- **Current event**: la magnitud, el estado, el origen, el epicentro, la profundidad, el número de estaciones, la decisión de alerta y las llegadas del evento, con **Event detail →** para abrir su [página](/es/events/event-details)
- **Pipeline latency**: cuánto tarda cada paso, desde la muestra del sensor hasta la lectura, el evento y la alerta
- **Earthquakes now**: los eventos de los últimos 15 minutos. Si no hay ninguno, enlaza al último y a **all events**
- **Recent picks**: las últimas lecturas de todas sus estaciones

## Reproducir un evento pasado

Seleccione **▶ Replay** en un evento en [Events](/es/events/event-catalog) o en su [página de detalles](/es/events/event-details). La página Live reproduce entonces el evento tal como se publicó: las lecturas que se iluminan, cada revisión de la ubicación, la decisión de alerta, los frentes de onda y la cuenta regresiva de los lugares.

Una barra sobre el mapa muestra **Replay · not live**. Úsela para:

- Reproducir (**Play**), pausar (**Pause**) o volver a reproducir (**Again**)
- Elegir la velocidad **1×** o **2×**
- Arrastrar la línea de tiempo a cualquier momento. La marca **quake** es la hora de origen, y la marca **alert**, el momento en que salió la alerta
- Volver a la vista en vivo con **Back to live**

Una reproducción se ejecuta solo en su navegador. No se envía nada y no sale ninguna alerta.

## Límites

El mapa en vivo es una vista de monitoreo para su equipo, no un servicio público de alerta. Las alertas se configuran por separado; consulte [Alertas de sismos](/es/events/earthquake-alerts). Consulte [Alerta sísmica temprana](/es/concepts/earthquake-early-warning) para saber qué tiempo de alerta es físicamente posible.
