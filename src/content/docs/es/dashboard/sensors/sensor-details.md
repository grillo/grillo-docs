---
title: Detalles de un sensor
---

Seleccione un sensor en la página **Sensors** para abrir su página. La parte superior muestra la estación, su nombre y su estado, con etiquetas para el tipo de hardware, el Device ID, el firmware y la conexión (con el operador móvil en los sensores celulares). **Open in waveforms →** abre sus datos registrados en la página [Waveforms](/es/dashboard/data/waveforms).

![La página de un sensor: etiquetas de tipo, dispositivo, firmware y enlace; la conectividad en 7 días con cortes, reinicios, señal y el registro de eventos; después la conexión actual, la temperatura, la estación y el hardware](/img/screenshots/cloud/sensor-page.png)

La página tiene estas secciones, de arriba abajo.

## Forma de onda en vivo

Los canales del sensor a medida que llegan, con unos segundos de retraso respecto al tiempo real. No está en el plan Network, donde los datos sísmicos van a su propio servidor.

## Conectividad

Elija **24 h**, **7 d**, **30 d** o **90 d**.

- **Online**: la parte del periodo en que el sensor estuvo enviando reportes. Cuenta como desconectado tras 5 minutos sin reporte de estado.
- **Outages**: cuántos, y el más largo
- **Restarts**: cuántos, y la causa más frecuente
- **Signal**: la señal mediana y si es buena (-85 dBm o mejor), aceptable o débil (por debajo de -100 dBm). Los sensores Ethernet muestran **no radio link**.
- **Reporting**: una franja que muestra cuándo el sensor enviaba reportes, estaba desconectado o no hay datos, con los reinicios marcados
- **Signal**: la intensidad de la señal durante el periodo, interrumpida donde el sensor estuvo desconectado
- **Events**: un registro de lo ocurrido, como el enlace que cae y vuelve, reinicios y cambios de firmware. Fíltrelo por tipo y seleccione **Load more** para ver eventos más antiguos

Estos datos vienen de los reportes de estado del sensor. Muestran que el sensor dejó de reportar o se reinició, y la causa que dio el sensor cuando la dio.

## Conexión actual

Lo que dice el último reporte de estado: **Link** y señal, **Operator** y APN, **ICCID** (y desde cuándo está instalada la SIM), **IMEI**, **Source address** (tal como la ve Grillo), **Data server**, **Clock** (su fuente de hora y última sincronización), **GNSS**, **Uptime**, **Last restart**, **Traffic** desde el arranque, **Power** y **Last report**.

Un campo que el firmware del sensor no envía muestra **not reported**.

## Temperatura

La última temperatura del sensor, en cuanto su firmware envía un valor utilizable. Hasta entonces muestra **Not reported yet**.

## Estación

El código de estación, **Name**, **Montaje**, **Position**, **Elevation**, la **Reported position** del GPS cuando el sensor tiene GPS, las fechas **Installed** y **Moved**, **Channels**, si la **Detection** de sismos usa la estación, y **Notes**. Los propietarios y administradores pueden seleccionar **Edit**. Consulte [Editar un sensor](/es/dashboard/sensors/configuring-sensor).

## Hardware

El **Type** de hardware registrado por Grillo y el tipo con el que se reporta el sensor (**Reported as**), el **Device**, el **Firmware** (y desde cuándo), **Geophone scale**, y cuándo y quién vinculó el sensor (**Claimed**). Un sensor sin geófono, como un Grillo One o un Pulse fabricado sin él, muestra **Mide: Solo acelerómetro** en lugar de la escala del geófono.

## Flujo de datos y mapa

En los planes en que Grillo recibe los datos sísmicos: **Latency**, **Last sample**, **Packets/min** y **Gaps (1 min)**. Un pequeño mapa muestra la estación.

## Disparos recientes

En el plan Structural: los disparos del sensor en los últimos 90 días, con hora de inicio, **PGA H**, **PGA Z**, **PGV Z** y duración. Consulte [Disparos](/es/dashboard/triggers).

## Ajustes

Cada ajuste que el sensor recibe de Grillo Cloud, como su modo de registro y su disparo, junto a lo que el sensor reporta que aplica, y si ambos están **in sync**. Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode).

## Estado de salud

Gráficos de los reportes de estado del sensor en **1 h**, **6 h**, **24 h**, **7 d** o **30 d**.

## Control de calidad reciente

En los planes en que Grillo recibe los datos sísmicos: calidad de los datos por canal en ventanas recientes, con disponibilidad, muestras, huecos, solapamientos, media, RMS y rango.
