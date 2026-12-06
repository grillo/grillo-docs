---
title: Live
---

**Live** es la primera página de un proyecto Landslide. Muestra la red en un mapa y, al lado, el último ciclo y lo que ha cambiado.

![La página Live: la base y cuatro rovers en el mapa, con los enlaces de malla y las flechas naranjas de movimiento de 7 días, y los paneles Last cycle, Movement since baseline, Base y Recent (datos de demostración)](/img/screenshots/cloud/landslide-live.png)

La página se actualiza sola cuando llega un ciclo nuevo. No hay nada que recargar.

## El mapa

- La **base** es un cuadrado. Los **rovers** son puntos, coloreados según su estado en el último ciclo:

  | Color | Estado |
  |---|---|
  | Verde | **RTK fixed**: el rover reportó una posición precisa |
  | Ámbar | **Alive · no fix**: el rover llegó a la base pero no obtuvo una solución precisa |
  | Rojo | **Missing**: la base no recibió noticias del rover |

- La etiqueta de cada dispositivo muestra su estado, sus saltos hasta la base y los satélites que usó.
- Una línea discontinua une cada rover con su **padre en la malla**, el dispositivo a través del cual retransmite sus lecturas.
- Una flecha naranja desde cada rover muestra su movimiento horizontal en los últimos 7 días, ampliado para que los milímetros se vean en el mapa. La leyenda da la escala.
- Seleccione un dispositivo para abrir su página.

La tarjeta de arriba a la izquierda nombra la red, cuenta su base y sus rovers, y lista las versiones de firmware que ejecutan. Un dispositivo que todavía no ha reportado una posición no está en el mapa; el mapa indica cuántos hay.

### Capas del mapa

| Botón | Muestra |
|---|---|
| **Movement 7 d** | Las flechas de movimiento de 7 días (activadas por defecto) |
| **Mesh links** | Las líneas hacia el padre de cada rover en la malla (activadas por defecto) |
| **Signal** | Colorea los rovers según la señal de la malla, de más débil a más fuerte, en vez de según su estado |
| **Battery** | Colorea los rovers según la tensión de la batería en reposo: 3,5 V o más, o menos de 3,5 V |

## Last cycle

| Fila | Significado |
|---|---|
| Insignia | Cuántos dispositivos reportaron, por ejemplo **4/4 reported** |
| **Slot** | La franja de 6 horas del último ciclo, y su número |
| **RTK fixed** | Cuántos rovers obtuvieron una solución precisa |
| **Mesh** | El mayor número de saltos que hizo una lectura para llegar a la base |
| **Upload** | Cuándo recibió Grillo Cloud la subida de la base |
| **Next wake** | Cuándo se despiertan los dispositivos, con una barra que cuenta el tiempo que falta |

## Movement since baseline

El movimiento horizontal y vertical (**Up**) de cada rover en mm desde su línea base, y su velocidad en mm/día en los últimos 7 días. Seleccione un encabezado de columna para ordenar. Una velocidad mayor que el [umbral de alerta de movimiento](/es/dashboard/landslide/alerts#umbrales) de la red aparece en naranja. **open** lleva a la página [Movimiento](/es/dashboard/landslide/movement).

## Base

La tensión de la batería de la base en reposo y con carga (sin calibrar: léala como una tendencia), su señal móvil y cuántos lotes de subida esperan en su cola.

## Recent

Lo que cambió en los últimos 7 días, del más reciente al más antiguo: un rover que desaparece o vuelve, que pierde su solución precisa o la recupera, la base que falta a una subida, y las [alertas](/es/dashboard/landslide/alerts) que se abren y se cierran. Seleccione una alerta para abrir la página Alerts.
