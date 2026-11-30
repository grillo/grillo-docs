---
title: Verificar el estado de un sensor
---

Use la página **Sensors** y la página del sensor para confirmar que Grillo Cloud está recibiendo datos de un sensor.

<video controls preload="metadata" poster="/videos/dashboard/sensor-health.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/sensor-health.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/sensor-health.fr.vtt" srclang="fr" label="Français" />
</video>

*Revisar el estado de un sensor, 43 s, con datos de ejemplo: filtrar la lista por estado, abrir un sensor y leer su conectividad, sus eventos, su conexión y su estación. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

## Estados

La columna **State** procede de los reportes de estado del sensor, que envía cada minuto o con más frecuencia:

| Estado | Significado |
|---|---|
| **online** | Llegó un reporte de estado en los últimos 2 minutos |
| **late** | El último reporte de estado llegó hace entre 2 minutos y 1 hora |
| **offline** | Ningún reporte de estado desde hace más de una hora |
| **not seen** | El sensor nunca ha enviado un reporte, por ejemplo un sensor recién vinculado y aún sin alimentación |

**Last SOH** indica hace cuánto llegó el último reporte de estado.

## Datos

En todos los planes excepto Network, la columna **Data** indica si los datos sísmicos del sensor llegan a Grillo: **receiving**, **late** o **none**.

Los reportes de estado y los datos sísmicos viajan por separado. Un sensor **online** con Data **none** está activo, pero sus datos sísmicos no llegan. Revise su **Data server** en **Current connection** en su página, y [contacte con el soporte de Grillo](/es/support/contact) si no es lo que espera.

## Lista de comprobación tras la instalación o el mantenimiento

1. Abra **Sensors** y filtre por estación o por Device ID.
2. Confirme que está **online** y que **Data** indica **receiving**.
3. Abra su página y compruebe que **Connectivity** muestra que ha enviado reportes en las últimas 24 horas.
4. En **Current connection**, revise el enlace y la señal, **Power** y **Clock**.
5. En **Station**, confirme la posición. Una estación **not placed** es ignorada por la detección de sismos.
6. Confirme la versión del firmware, y que no está marcada como **old**.

Para comprobar que también llegan datos sísmicos (todos los planes excepto Network), observe la **Live waveform** en la página del sensor y golpee suavemente la caja. La traza debe reaccionar. En el plan Structural, golpee con la fuerza suficiente para superar el [umbral de disparo](/es/dashboard/sensors/recording-mode); aparece un disparo nuevo en la página [Triggers](/es/dashboard/triggers).

## Si un sensor está desconectado o con retraso

1. Confirme que el Device ID es correcto.
2. Compruebe que el sensor recibe energía de su fuente: 9–16 V CC para Grillo Pulse, USB-C para Grillo One.
3. Compruebe la conexión según su variante: enlace Ethernet, Wi-Fi, o servicio celular y SIM.
4. Pregunte al administrador de red del sitio si se permite el UDP saliente. Los sensores envían a Grillo por los puertos UDP 5683 y 5684.
5. Dé al sensor unos minutos para arrancar y conectarse.
6. Consulte **Connectivity** en su página para ver cuándo envió su último reporte, si ha tenido cortes y por qué se reinició.
7. Contacte con el soporte indicando el Device ID, la hora del último reporte, la forma de alimentación, el tipo de conexión y capturas de pantalla.

## Si la señal es débil

**Connectivity** califica la señal mediana como **good** (-85 dBm o mejor), **fair** o **poor** (por debajo de -100 dBm). Con una señal débil, mueva la antena o el sensor, o use una antena externa.

Siga la guía de solución de problemas del hardware: [Grillo Pulse](/es/hardware/grillo-pulse/troubleshooting) o [Grillo One](/es/hardware/grillo-one/setup#solución-de-problemas).
