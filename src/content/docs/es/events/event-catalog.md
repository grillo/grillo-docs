---
title: Catálogo de eventos
---

Abra **Events** para explorar los sismos que Grillo Cloud ha detectado para el proyecto activo, del más reciente al más antiguo. Los eventos nuevos aparecen en la lista a medida que se detectan.

![La lista Events con magnitud, hora de origen, lugar, profundidad, estaciones, estado y un botón Replay en cada fila](/img/screenshots/cloud/events.png)

## Filtrar y buscar

- **Intervalo de tiempo:** **24 h**, **7 d**, **30 d** (predeterminado), **1 y** o **all**.
- **Min mag:** **any**, o de **≥ 1** a **≥ 5**.
- **Status:** **any**, **preliminary**, **confirmed**, **final** o **withdrawn**. Consulte [Estado del evento](#estado-del-evento).
- **Source:** **any**, **this system**, u **old system** para los eventos importados del Grillo Cloud anterior.
- **Region or id** busca eventos por nombre de lugar o por Event ID.

El encabezado muestra cuántos eventos hay en la lista. Seleccione **Load more** para ver los más antiguos.

## Columnas

| Columna | Significado |
|---|---|
| **Mag** | Magnitud estimada, coloreada según su tamaño |
| **Origin time (UTC)** | Cuándo comenzó el sismo |
| **Place** | Distancia y dirección desde el lugar más cercano, por ejemplo **6 km S of Léogâne, Haiti**, o **near** un lugar a menos de 3 km. Lleva la marca **alerted** si se envió una [alerta](/es/events/earthquake-alerts) por él, y **old system** si se importó del Grillo Cloud anterior |
| **Depth** | Profundidad estimada en kilómetros |
| **Stations** | Número de estaciones que lo detectaron |
| **Status** | Qué tan consolidada está la estimación |
| **Rev** | Cuántas veces se ha revisado la estimación |
| **Max intensity** | La sacudida más fuerte del [mapa de sacudida](/es/events/shaking-maps) del evento, en la escala de Mercalli modificada. Vacía si el evento no tiene mapa |

Seleccione el encabezado de una columna para ordenar por ella. Seleccione una fila para abrir los [detalles del evento](/es/events/event-details). Seleccione **▶ Replay** para reproducir el evento en el [Mapa en vivo](/es/events/live-map#reproducir-un-evento-pasado); en un teléfono, abra el evento y reprodúzcalo desde ahí.

## Estado del evento

| Estado | Significado |
|---|---|
| **preliminary** | La primera estimación, a partir de las primeras estaciones |
| **confirmed** | Más estaciones coinciden; la estimación se está refinando |
| **final** | La ubicación no ha cambiado en aproximadamente un minuto |
| **withdrawn** | Grillo ya no lo considera un sismo |

## Si no aparece ningún evento

1. Amplíe el intervalo de tiempo, ponga **Min mag** en **any** o borre la búsqueda.
2. Compruebe que sus sensores estén [en línea](/es/dashboard/sensors/sensor-status) y enviando datos a Grillo.
3. Confirme que el proyecto tenga el [plan](/es/dashboard/plans) Seismic o Enterprise.
