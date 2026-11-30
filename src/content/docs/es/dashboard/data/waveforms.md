---
title: Formas de onda
---

Abra **Waveforms** para examinar los datos que registraron sus sensores y descargarlos. Está en la barra de menús en los [planes](/es/dashboard/plans) Seismic, Enterprise y Structural, para los propietarios, administradores y miembros del proyecto.

<video controls preload="metadata" poster="/videos/dashboard/waveforms.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/waveforms.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/waveforms.fr.vtt" srclang="fr" label="Français" />
</video>

*Formas de onda, 41 s, con datos de ejemplo: elegir una estación y sus canales, cambiar el intervalo, acercar y desplazarse, avanzar en el tiempo y descargar. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

![La página Waveforms con una ventana de un minuto de los tres canales de una estación al llegar un sismo pequeño, con el selector de estación y canales, los botones de duración, la hora de fin y Download](/img/screenshots/cloud/waveforms.png)

Los proyectos que [envían sus datos a su propio servidor](/es/dashboard/data/data-server), como los del plan Network, no tienen formas de onda en Grillo Cloud.

## Ver formas de onda

1. Elija una estación de la lista.
2. Elija sus canales, por ejemplo `HNZ`, `HNN` y `HNE` para el acelerómetro y `EHZ` para el geófono. Cada canal tiene su propio gráfico.
3. Elija una duración: **10 s**, **1 min**, **10 min**, **1 h**, **6 h**, **1 d**, **7 d** o **30 d**.

Desplácese por los datos:

- **Haga zoom** con la rueda del ratón, pellizcando, o con **+** y **−**.
- **Desplace** arrastrando el gráfico, o con **←** y **→**.
- **Now** salta a los datos más recientes. **End (UTC)** fija el final de la ventana en la hora que elija.

La dirección en su navegador guarda la estación, los canales y la ventana, así que puede guardar una vista en favoritos o compartirla con sus colegas.

Las duraciones largas muestran el rango de la señal en cada píxel; haga zoom para ver cada muestra.

Si la ventana no contiene datos, la página lo indica, por ejemplo **No data from HT.LEOG between … and …**, con **Jump to latest data** para ir a los últimos datos de la estación. Si solo algunos canales están vacíos, una línea los nombra.

También puede abrir Waveforms desde un [evento de movimiento](/es/dashboard/triggers#formas-de-onda) con **Open in Waveforms →**.

## Descargar formas de onda

Seleccione **Download** en la página Waveforms para descargar la estación, los canales y la ventana que se muestran. La misma descarga está en la [página de un evento](/es/events/event-details#reproducir-y-descargar) y en la [página de un evento de movimiento](/es/dashboard/triggers#formas-de-onda), para todas las estaciones implicadas.

El cuadro de diálogo de descarga muestra:

- **Format**: **miniSEED** (el predeterminado) o **CSV**
- Las **Stations**, los **Channels** y la **Window** del archivo
- **Size**: una estimación antes de descargar
- **File**: el nombre del archivo, por ejemplo `HT.2354_2026-11-18T005400Z_10min.mseed`

Seleccione **Download**. El archivo se descarga de inmediato, con el progreso visible. Para detenerlo, seleccione **Cancel download**.

### Formatos

- **miniSEED**: miniSEED 2 (Steim2), todos los canales en un solo archivo, tal como se registraron y recortados a la ventana. Se abre en ObsPy, SeisComP, SAC, Swarm y la mayoría de las herramientas de sismología.
- **CSV**: una fila por muestra, con la hora (UTC, en microsegundos), la red, la estación, la ubicación, el canal, las cuentas brutas y el valor en unidades físicas cuando se conoce la escala del canal. El geófono (`EHZ`) solo tiene valor para datos recientes cuya escala confirmó el sensor desde su último reinicio; en otro caso, el valor queda vacío.

### Límites

| Límite | miniSEED | CSV |
|---|---|---|
| Ventana más larga | 24 horas | 1 hora |
| Canales × horas en un archivo | 96, por ejemplo 4 canales durante 24 horas | 4, por ejemplo 4 canales durante 1 hora |

- Una descarga a la vez por persona. **Another download is running. Wait for it to finish.** significa que la suya aún no ha terminado.
- Como máximo 20 descargas por hora y por persona.
- Como máximo 2 GB al día por proyecto, contados en días UTC.

Una ventana que supera un límite indica el motivo, y **Download** sigue desactivado hasta que la acorte. Cuando se alcanza un límite, el cuadro de diálogo indica cuándo puede volver a intentarlo.

## Datos continuos y formatos estándar

Para tener los datos de sus sensores en vivo en sus propios sistemas, consulte [Enviar datos a su propio servidor](/es/dashboard/data/data-server).
