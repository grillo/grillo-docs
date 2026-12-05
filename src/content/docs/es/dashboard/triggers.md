---
title: Disparos
---

Un disparo es un movimiento en un sensor que superó su umbral de disparo. Grillo lo registra desde unos segundos antes de que empezara el movimiento hasta que se calmó, con su aceleración máxima del suelo (PGA), su velocidad máxima del suelo (PGV), su duración y su frecuencia dominante.

<video controls preload="metadata" poster="/videos/dashboard/triggers.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/triggers.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/triggers.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/triggers.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/triggers.fr.vtt" srclang="fr" label="Français" />
</video>

*Disparos, 37 s, en un edificio de ejemplo: la lista con los valores máximos, los sensores de un disparo lado a lado, sus señales y la descarga miniSEED. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

![La lista Triggers: hora de inicio, sensores, PGA máxima, PGV máxima, duración, frecuencia dominante y alerta](/img/screenshots/cloud/triggers.png)

Los disparos no son detecciones de sismos. Cada uno es un movimiento en un sensor, sea cual sea su causa: un sismo, maquinaria, tráfico, viento, obras o alguien que golpea el sensor.

**Triggers** es una pestaña del [plan Structural](/es/modules/structural-health-monitoring). Todos los miembros del proyecto pueden abrirla.

## La página Triggers

Abra **Triggers** para ver el movimiento que registraron sus sensores, el más reciente primero. Los sensores que se disparan con menos de 10 segundos de diferencia se agrupan en una sola fila, un **evento de movimiento**, de modo que un sismo que sienten todos los sensores de un edificio ocupa una fila, no una por sensor.

| Columna | Significado |
|---|---|
| **Start (UTC)** | Cuándo empezó el movimiento. **open** significa que sigue en curso |
| **Sensors** | Cuántos sensores del proyecto se dispararon, y cuál primero, por ejemplo **3 of 6 · Roof first**. Para un solo sensor, su nombre |
| **Peak PGA** | La mayor PGA horizontal de cualquier sensor del evento, con una barra como escala |
| **Peak PGV** | La mayor PGV vertical, del geófono. **no geophone** para un sensor que no lo tiene |
| **Duration** | Cuánto tiempo el movimiento se mantuvo por encima del umbral |
| **Dom. freq** | La frecuencia con más energía en el pico |
| **Alert** | **sent** si se envió la [alerta de disparo](/es/dashboard/alerts) del proyecto, **held** si correspondía una pero se retuvo. Pase el cursor por encima para ver qué sensor y por qué |

Filtre la lista con:

- El intervalo de tiempo: **Last 24 hours**, **Last 7 days** (el predeterminado), **Last 30 days** o **Last 90 days**
- **All sensors**, o un solo sensor
- **Any PGA**, o un mínimo como **PGA ≥ 5 mg**

Seleccione el encabezado de una columna para ordenar por ella. Seleccione **Load more** para ver disparos más antiguos. Los disparos nuevos aparecen solos a medida que llegan.

Seleccione una fila para abrir el evento de movimiento.

### Unidades

- **mg** son milésimas de la aceleración de la gravedad: 1000 mg = 1 g = 9,81 m/s².
- **PGA** es la resultante horizontal, √(HNE² + HNN²), tras filtrar entre 0,5 y 25 Hz, lo que elimina el desplazamiento y la deriva lenta del sensor.
- **PGV** es la velocidad vertical del geófono, para un sensor cuya escala de geófono está confirmada. Un sensor sin geófono solo mide la aceleración.
- **Sa** es la aceleración espectral. Consulte [Aceleración espectral](#aceleración-espectral).

## Un evento de movimiento

El título de la página da la hora de inicio en UTC y cuántos sensores se dispararon, con una insignia **alert sent** o **alert held** cuando hubo una alerta.

![La página de un evento de movimiento: PGA máxima, PGV, duración y frecuencia, los valores y la alerta de cada sensor, y las formas de onda del archivo con el inicio y el pico marcados](/img/screenshots/cloud/trigger-page.png)

Los mosaicos de arriba dan la **PGA máxima**, la **PGV máxima**, la **duración** y la **frecuencia dominante** del evento.

**Sensors** tiene una fila por cada sensor que se disparó:

| Columna | Significado |
|---|---|
| **Sensor** | El nombre del sensor y el código de su estación |
| **PGA H** | PGA horizontal, la resultante de este y norte |
| **PGA E**, **PGA N**, **PGA Z** | PGA en los ejes este, norte y vertical |
| **PGV Z** | PGV vertical del geófono |
| **Peak at** | Cuándo llegó el pico del sensor, después del inicio del evento |
| **Dur.** | Cuánto duró el movimiento en ese sensor |
| **Freq** | Su frecuencia dominante |
| **Trigger** | El ajuste de disparo con el que funcionaba el sensor, por ejemplo `H_ANY ≥ 5.0 mg · 60 s / 60 s` (canal, umbral, segundos conservados antes y después) |
| **Alert** | La alerta de ese sensor: enviada, y a cuántos destinos, o retenida y por qué |

Debajo de la tabla, una línea indica cuántos de los demás sensores del proyecto no se dispararon.

Mientras el evento sigue abierto, la página se actualiza a medida que llegan los datos de los sensores.

### Aceleración espectral

La **Aceleración espectral** (Sa) muestra con qué fuerza movería el movimiento a estructuras de distintos periodos propios. Una estructura recibe más carga cuando el movimiento está cerca de su propio periodo: aproximadamente 0,1 s por piso en un edificio, es decir, unos 0,3 s para un edificio de tres pisos y 1,0 s para uno de diez.

Para cada sensor, la tabla da la Sa a **0,3 s**, **0,6 s** y **1,0 s**, en mg. Cada valor es la respuesta máxima de un oscilador amortiguado al 5 %, en el mayor de los dos ejes horizontales. Pase el cursor sobre un valor para ver HNE y HNN por separado. El gráfico de al lado, un espectro de respuesta, dibuja los tres sensores más fuertes; la tabla los enumera todos.

Un **≥** delante de un valor significa que es un mínimo: el valor real es al menos ese.

- El sensor llegó a su fondo de escala, así que el pico quedó recortado.
- Parte del disparo cayó en los primeros 15 segundos después de que los datos del sensor empezaran o se reanudaran, tras un corte o con una ventana previa corta. El cálculo descarta esos 15 segundos.

**no calculada** significa que todo el disparo cayó en esos primeros 15 segundos. Los disparos registrados antes de que Grillo añadiera la aceleración espectral muestran **No calculada para estos disparos**.

### Formas de onda

Los propietarios, administradores y miembros también ven **Waveforms from the archive**: un gráfico por sensor disparado durante todo el evento, desde el inicio de la ventana previa de cada disparo hasta su final. El inicio, el pico y el final están marcados. Elija **HNE**, **HNN** o **HNZ** para cambiar de canal, y haga zoom con **+** y **−**; **Reset** vuelve al evento completo. Los valores son cuentas brutas, tal como las enviaron los sensores.

- **Open in Waveforms →** abre la pestaña [Waveforms](/es/dashboard/data/waveforms) en el sensor con el pico más alto, con los tres canales, en la misma ventana.
- **miniSEED** abre el [cuadro de diálogo de descarga](/es/dashboard/data/waveforms#descargar-formas-de-onda) para los sensores disparados en la ventana del evento, en miniSEED o CSV.

Los lectores ven los valores, pero no las formas de onda.

## Si no aparece ningún disparo

1. Confirme que el sensor está [en línea](/es/dashboard/sensors/sensor-status).
2. Revise el umbral en **Project settings → Triggers**, o el ajuste de disparo propio del sensor en su página. Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode). Un umbral por encima de la vibración normal del sitio no registra nada hasta que llega un movimiento real. Para probar un sensor, golpee con firmeza el costado de la caja; aparece un disparo nuevo en un minuto aproximadamente.
3. Revise los filtros de intervalo de tiempo, sensor y PGA.

Si un sensor registra demasiados disparos, suba su umbral. **Project settings → Triggers** muestra cuántos de los disparos de los últimos 30 días habría conservado cada umbral. Consulte [Elegir un umbral](/es/dashboard/sensors/recording-mode#elegir-un-umbral).
