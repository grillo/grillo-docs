---
title: Sensores y páginas de los dispositivos
sidebar:
  label: Sensores
---

**Sensors** lista todos los dispositivos de la red, con una cuadrícula de sus ciclos de los últimos 7 días. Seleccione un dispositivo para abrir su página.

![La página Sensors: una base y cuatro rovers con su estado, solución, satélites, señal de malla y batería, y la cuadrícula de ciclos de los últimos 7 días debajo (datos de demostración)](/img/screenshots/cloud/landslide-sensors.png)

## La lista de dispositivos

El encabezado cuenta los dispositivos, los rovers que reportan con una solución precisa y los dispositivos que necesitan atención, e indica de qué ciclo son los valores.

- **Find:** busque por ID del dispositivo, nombre o dirección MAC.
- **Filtros:** **All**, **Base**, **Rovers** y **Needs attention** (un dispositivo que falta, sin solución precisa o con la batería por debajo de 3,5 V en reposo), cada uno con su número.
- **Columns:** elija qué columnas mostrar.
- **Download CSV:** las filas mostradas, en un archivo CSV.

Seleccione un encabezado de columna para ordenar.

| Columna | Significado |
|---|---|
| **State** | **RTK fixed**, **no fix** o **missing** para un rover; **uploaded** para una base que subió el último ciclo |
| **Device** | El ID corto, y después el nombre y la dirección MAC |
| **Role** | Base o rover |
| **Firmware** | La versión que ejecuta el dispositivo |
| **Last report** | Cuándo se capturó su último reporte |
| **Fix** | La solución GNSS: **RTK fixed**, **RTK float**, **DGPS**, **standalone**, **dead reckoning** o **no fix**. La base trabaja en modo autónomo (standalone). |
| **Sats** | Satélites usados |
| **Epochs** | Épocas RTK fixed del total de épocas del último ciclo |
| **Corr age** | Antigüedad de las correcciones de la base |
| **To fix** | Tiempo que tardó el rover en llegar a una solución RTK fixed |
| **Parent · hops** | El dispositivo a través del cual retransmite, y sus saltos hasta la base. La base muestra **LTE**. |
| **Mesh** | Señal de radio de la malla; para la base, su señal móvil |
| **Battery** | Tensión en reposo. Sin calibrar: léala como una tendencia. |
| **Temp**, **Boots** | Temperatura y cuántas veces se ha iniciado el dispositivo |

Un valor que el dispositivo no ha reportado aparece como **—**.

## Ciclos

La cuadrícula tiene una fila por dispositivo y una celda por ciclo de 6 horas de los últimos 7 días.

| Celda | Significado |
|---|---|
| Verde | Con solución precisa (fixed) |
| Ámbar | Activo, sin solución precisa |
| Rojo | Falta |
| Azul | La base subió los datos |
| Pálida | Ninguna subida en ese ciclo, o el dispositivo aún no estaba en la red |

Pase el puntero sobre una celda para ver la hora y el número del ciclo. Un dispositivo que parece callado puede estar simplemente dormido hasta el siguiente ciclo. Uno o dos ciclos perdidos merecen una revisión; tres o más suelen indicar una avería. Consulte [Solución de problemas](/es/hardware/grillo-slide/troubleshooting).

## La página de un rover

![La página de un rover: movimiento este, norte y vertical en 30 días, la vista en planta y las cifras de movimiento, y sus paneles de GNSS, malla y alimentación (datos de demostración)](/img/screenshots/cloud/landslide-rover.png)

El encabezado muestra el ID corto y el nombre del rover, su estado, su firmware y a través de cuántos saltos llega a la base.

### Movimiento

Tres gráficos muestran el movimiento del rover hacia el este (**East**), el norte (**North**) y arriba (**Up**), en mm desde su línea base. Elija **7 d**, **30 d**, **90 d** o **Since baseline**.

- El movimiento es la posición del rover menos la posición de la base en el mismo ciclo.
- La línea base es la primera lectura RTK fixed del rover, o la primera después de un [restablecimiento](#restablecer-la-línea-base-de-un-rover). El texto bajo los botones da su fecha.
- Los puntos son lecturas individuales. La línea es la mediana de 1 día. Solo se dibujan las lecturas RTK fixed.
- Las lecturas individuales se dispersan hasta unos 2 cm. Juzgue el movimiento por la tendencia de varios días, no por un punto. Consulte [Monitoreo de deslizamientos con GNSS](/es/concepts/landslide-monitoring).

**Plan view** dibuja el recorrido horizontal del rover desde su línea base, visto desde arriba, con el norte arriba. Las casillas de al lado dan:

| Casilla | Significado |
|---|---|
| **Horizontal** | Distancia horizontal desde la línea base, en mm |
| **Vertical** | Movimiento vertical desde la línea base, en mm |
| **Rate 7 d** | Velocidad en los últimos 7 días, en mm/día |
| **Azimuth** | La dirección del movimiento, en grados desde el norte |

### Paneles del dispositivo

| Panel | Valores |
|---|---|
| **GNSS · last cycle** | Solución y épocas fijas, satélites, tiempo hasta la solución, antigüedad de las correcciones, precisión, HDOP |
| **Mesh** | Su padre con la señal, y sus saltos hasta la base |
| **Power and device** | Batería en reposo y con carga, modo de alimentación (**normal**, **saving**, **critical** o **survival**), arranques, ID y dirección MAC, posición |
| **State of health · 30 days** | Un punto por ciclo para batería, temperatura, satélites, tiempo hasta la solución, cola, señal de malla y tiempo despierto |

### Acciones

Los propietarios y administradores también ven:

- **Request raw data:** abre [Datos brutos](/es/dashboard/landslide/raw-data) con este rover marcado.
- **Reset baseline:** vea más abajo.
- **Edit name:** dé al dispositivo un nombre de 1 a 100 caracteres.

## La página de la base

![La página de la base: su señal móvil, levantamiento, cola de subida, alimentación y 30 días de estado de salud (datos de demostración)](/img/screenshots/cloud/landslide-base.png)

La base no tiene movimiento propio. Su página muestra:

| Panel | Valores |
|---|---|
| **Mobile** | Señal móvil y el resultado de su último intento de conexión |
| **Survey** | La posición que levantó, la altitud, la solución y la precisión |
| **Queue** | Lotes de subida en espera, ciclos perdidos y su próximo contacto |
| **Power and device** | Batería, modo de alimentación, arranques, ID y dirección MAC |
| **State of health · 30 days** | Batería, temperatura, satélites, cola, señal móvil y tiempo despierto |

Los propietarios y administradores pueden usar **Edit name**.

## Restablecer la línea base de un rover

Restablezca la línea base cuando un rover se haya movido o vuelto a montar a propósito, para que ese traslado no cuente como movimiento del terreno.

1. Abra la página del rover y seleccione **Reset baseline**.
2. Confirme.

El movimiento del rover vuelve a empezar en cero desde su siguiente lectura RTK fixed. Sus lecturas siguen guardadas, pero sus gráficos, su movimiento desde la línea base y sus velocidades vuelven a empezar desde entonces. Una alerta de movimiento abierta para el rover termina. No se puede deshacer, así que anote los valores antes de restablecer.

Si la base o su antena se mueve, el movimiento de todos los rovers cambia en la misma cantidad: restablezca la línea base de cada rover. Si la base está ahora en otro lugar, primero [vuelva a levantar su posición](/es/hardware/grillo-slide/installation#hacer-el-levantamiento-de-la-base) y después restablezca los rovers.
