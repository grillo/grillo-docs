---
title: Movimiento
---

**Movement** pone todos los rovers de la red en los mismos gráficos, para que pueda compararlos.

![La página Movement: gráficos este, norte y vertical con una línea por rover en 30 días, y la tabla Movement since baseline debajo (datos de demostración)](/img/screenshots/cloud/landslide-movement.png)

## Gráficos

Hay un gráfico por dirección: **East**, **North** y **Up**, en mm desde la línea base de cada rover, respecto a la base en el mismo ciclo. Cada línea es la mediana de 1 día de un rover.

- Elija **7 d**, **30 d**, **90 d** o **Since baseline**.
- Seleccione un rover en la leyenda para ocultarlo o mostrarlo.

Para ver las lecturas individuales de un rover, abra su página desde [Sensores](/es/dashboard/landslide/sensors#la-página-de-un-rover).

## Movement since baseline

La tabla da el movimiento horizontal y vertical (**Up**) de cada rover en mm desde su línea base, y su velocidad en mm/día en los últimos 7 días.

- Seleccione un encabezado de columna para ordenar.
- Una velocidad mayor que el [umbral de alerta de movimiento](/es/dashboard/landslide/alerts#umbrales) de la red aparece en naranja.
- **Download CSV** guarda la tabla.

Un rover con muy pocas lecturas precisas recientes no tiene velocidad. Muestra **—** en vez de su último valor conocido.

Consulte [Monitoreo de deslizamientos con GNSS](/es/concepts/landslide-monitoring) para interpretar los resultados.
