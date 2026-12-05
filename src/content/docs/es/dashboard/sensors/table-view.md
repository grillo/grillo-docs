---
title: Tabla de sensores
---

La página **Sensors** muestra cada sensor del proyecto como una fila. Los problemas van primero: las filas empiezan ordenadas por estado, con los sensores desconectados arriba. En el plan Network empiezan ordenadas por estación.

![La tabla Sensors, con los sensores desconectados y con retraso primero, y el estado, los datos, la estación, el tipo, el firmware, el enlace, la disponibilidad y el último reporte de estado de cada sensor](/img/screenshots/cloud/sensors.png)

## Columnas

| Columna | Significado |
|---|---|
| State | **online**, **late**, **offline** o **not seen**, según los reportes de estado del sensor. Consulte [Verificar el estado de un sensor](/es/dashboard/sensors/sensor-status). |
| Data | Si los datos sísmicos del sensor llegan a Grillo: **receiving**, **late** o **none**. No se muestra en el plan Network, donde los datos van a su propio servidor. |
| Station | La estación: código de red y código de estación, por ejemplo `HT.2354` |
| Name | El nombre de la estación. **not placed** significa que aún no tiene posición |
| Type | El hardware: **Pulse v1**, **Pulse v4 Ethernet**, **Pulse v4 cellular** o **Grillo One**. Un **≠** significa que el sensor reporta un tipo distinto del registrado para él; pase el cursor para ver cuál |
| Firmware | La versión que el sensor reportó por última vez. **old** significa que otro sensor del mismo tipo en el proyecto usa una versión más reciente |
| Link | La conexión, **cell**, **eth** o **wifi**, con la señal en dBm para los enlaces inalámbricos |
| Up 7 d | La parte de los últimos 7 días en que el sensor estuvo enviando reportes. Por debajo del 99 %, ámbar; por debajo del 90 %, rojo |
| Last SOH | Hace cuánto llegó su último reporte de estado |

La columna **Data** puede no coincidir con **State**: un sensor que envía reportes de estado pero ningún dato sísmico está **online** con **none**, y requiere atención.

## Más columnas

Seleccione **Columns** para añadir:

- **Device**: el Device ID de 12 caracteres
- **ICCID**: el número de la SIM, para sensores celulares
- **Latency**, **Last sample**, **Pkts/min** y **Gaps**: cómo están llegando los datos sísmicos (no en el plan Network)
- **Battery**: el voltaje de la batería, cuando el sensor lo reporta
- **Sync age**: segundos desde que el sensor ajustó su reloj por última vez

Su elección se guarda en este navegador.

## Filtrar y ordenar

- Escriba en **Filter by station, name, device** para encontrar un sensor. También busca por ICCID.
- Use **all**, **online**, **late** y **offline** para mostrar un solo estado.
- Use **All types** para mostrar un solo tipo de hardware, o **Type not set**.

Seleccione el encabezado de una columna para ordenar por ella; vuelva a seleccionarlo para invertir el orden.

Seleccione una fila para abrir la [página del sensor](/es/dashboard/sensors/sensor-details).

## Agrupar por estructura

En el plan Structural, o en un proyecto con [estructuras](/es/dashboard/structures), la tabla se agrupa por estructura. El encabezado de cada grupo da el nombre y el tipo de la estructura, cuántos de sus sensores están en línea y cuándo tuvo su última sacudida. Los sensores se enumeran de arriba abajo, desde el techo hasta el campo libre, y los sensores que no están en ninguna estructura van al final.

- Desactive **Agrupar por estructura** para ver una sola lista. Una columna **Posición** indica entonces la estructura y la posición de cada sensor.
- Use **Todas las estructuras** para mostrar una sola estructura, o **En ninguna estructura**.

Su elección de agrupación se guarda en este navegador.
