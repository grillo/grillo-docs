---
title: Mapas de sacudida
---

Después de un sismo, un mapa de sacudida muestra con qué fuerza se movió el suelo en el área de su proyecto. Grillo Cloud lo calcula a partir del movimiento máximo del suelo que registraron sus estaciones y estima los lugares entre ellas, siguiendo el método ShakeMap del USGS.

![La página de un evento con su mapa de sacudida: color según la intensidad y curvas alrededor del epicentro, y debajo del mapa la sacudida más fuerte, la leyenda de intensidades y las estaciones del mapa](/img/screenshots/cloud/shaking-map.png)

## En la página del evento

Abra un evento desde **Events** para ver sus [detalles](/es/events/event-details). Cuando el evento tiene un mapa de sacudida, el mapa de su página muestra:

- **Color** según la intensidad, con los colores de la escala de intensidad de Mercalli modificada (MMI), de **I** (no sentido) a **X+** (extremo).
- **Curvas** en cada intensidad entera, marcadas con su número romano.
- Las **estaciones** que se usaron para el mapa.

Seleccione **Shaking map** en la esquina superior derecha del mapa para mostrarlo u ocultarlo.

Debajo del mapa:

- **Strongest shaking**: la intensidad más alta del mapa, cómo se siente (por ejemplo **V (moderate)**) y el lugar más cercano a ella.
- **Preliminary**, mientras el evento está preliminar o confirmado. El mapa se vuelve a calcular con cada revisión del evento, y la página lo recarga.
- La leyenda **Intensity (MMI)**.
- Cuántas estaciones usó el mapa, y **Stations in the map**: la intensidad de cada estación (**MMI**), la intensidad que predicen las fórmulas (**Predicted**), y su aceleración (**PGA**, en %g) y velocidad (**PGV**, en cm/s) máximas del suelo. Una estación marcada **left out** se dejó fuera por ser un valor atípico.

Un evento retirado no tiene mapa de sacudida: se determinó que no era un sismo.

## En la lista de eventos

La [lista de eventos](/es/events/event-catalog) tiene una columna **Max intensity**: la sacudida más fuerte del mapa de cada evento, con su número romano sobre su color MMI. Queda vacía para un evento sin mapa.

## La escala de intensidad

| MMI | Sacudida |
|---|---|
| **I** | No sentida |
| **II–III** | Débil |
| **IV** | Ligera |
| **V** | Moderada |
| **VI** | Fuerte |
| **VII** | Muy fuerte |
| **VIII** | Severa |
| **IX** | Violenta |
| **X+** | Extrema |

:::caution[Una estimación automática]
Un mapa de sacudida se calcula automáticamente, minutos después del sismo. Entre las estaciones la intensidad es estimada, por lo que puede diferir de lo que se sintió en un lugar concreto o de un mapa revisado por una agencia sismológica.
:::
