---
title: Detalles del evento
---

Seleccione un evento en **Events**, en el mapa en vivo o en la página **Alerts** para abrir su página. El título indica la magnitud y el lugar, junto con el estado del evento, su Event ID y su revisión.

<video controls preload="metadata" poster="/videos/dashboard/event-details.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/event-details.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/event-details.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/event-details.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/event-details.fr.vtt" srclang="fr" label="Français" />
</video>

*La página de un sismo, 48 s, con datos de ejemplo: el mapa y las estaciones que lo captaron, el origen y la magnitud, las señales más cercanas, las llegadas, Repetir y Descargar. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

![La página de un evento: mapa con rayos hacia las estaciones, origen, magnitudes, alerta y formas de onda de las estaciones más cercanas](/img/screenshots/cloud/event-page.png)

Un evento importado del Grillo Cloud anterior lleva la marca **old system**, con una línea que indica de dónde proviene y, para un evento del catálogo de otra agencia como el USGS o el EMSC, un enlace a su página allí.

Todo lo que aparece en la página es una estimación automática. Puede diferir de un catálogo revisado por una agencia sismológica. Cuando llega una nueva revisión del evento, la página se actualiza sola.

## Mapa

El epicentro y sus estaciones, con una línea desde el epicentro hasta cada estación que detectó el evento. Seleccione una estación para abrir su [página del sensor](/es/dashboard/sensors/sensor-details).

Cuando el evento tiene un [mapa de sacudida](/es/events/shaking-maps), el mapa se colorea según la intensidad, con sus curvas y las estaciones que usó, y debajo se indica la sacudida más fuerte. Seleccione **Shaking map** para mostrarlo u ocultarlo.

## Origen

- **Time**: la hora de origen del sismo, en UTC
- **Epicentre**: latitud y longitud
- **Depth**: la profundidad en kilómetros
- **Method**, **Stations / phases** y **RMS residual**: cómo se calculó la ubicación y qué tan bien se ajustan a ella las llegadas
- **Created** y **Updated**

## Magnitudes

Cada estimación de magnitud, con su tipo, valor, incertidumbre y el número de estaciones que utilizó. La que muestra el evento está marcada con ★. Una magnitud marcada como **catalogue** proviene del pico de la onda S, aproximadamente un minuto después del origen; se conserva para el catálogo y nunca genera una alerta.

## Alerta

La decisión de alerta de Grillo para el evento y cada una de sus entregas, con cuántos segundos después del origen salió cada una. Para la alerta propia de su proyecto, consulte la [página Alerts](/es/events/earthquake-alerts#la-página-alerts).

## Formas de onda alrededor del evento

La aceleración vertical (`HNZ`) de las 8 estaciones más cercanas que detectaron el evento, con el origen y la lectura de fase de cada estación marcados. Acerque o aleje con **+** y **−**.

Los propietarios, administradores y miembros ven las formas de onda; los lectores ven el resto de la página.

## Llegadas

Una fila por cada llegada usada en la ubicación: **Station**, **Channel**, **Phase**, **Onset (UTC)**, el tiempo **After origin**, la **Distance** y el **Azimuth** desde el epicentro, el **Residual** (cuánto se aleja la llegada de la predicción de la ubicación; por encima de 0,5 s se resalta) y su **Weight**.

## Reproducir y descargar

- **▶ Replay** reproduce el evento en el [Mapa en vivo](/es/events/live-map#reproducir-un-evento-pasado) tal como se publicó.
- **Download** abre el [cuadro de diálogo de descarga](/es/dashboard/data/waveforms#descargar-formas-de-onda) para las estaciones que detectaron el evento, con todos sus canales, desde 10 segundos antes del origen hasta 40 segundos después de la última llegada. Los propietarios, administradores y miembros pueden descargar.

`cloud.grillo.io/events/latest` abre el evento más reciente.

## Si los detalles están vacíos

- Un evento nuevo puede aparecer antes de que todos sus detalles estén disponibles. Vuelva a abrirlo después de un minuto.
- Si los detalles siguen sin cargarse, contacte al soporte con el Event ID y la hora del evento.
