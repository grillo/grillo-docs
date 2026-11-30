---
title: Modo de registro y umbrales
---

Un sensor registra en uno de dos modos:

| Modo | Lo que sube el sensor |
|---|---|
| **continuous** | Todo lo que mide, todo el tiempo |
| **triggered** | Solo ventanas alrededor del movimiento: desde hasta 60 segundos antes de que el movimiento supere su umbral hasta que el movimiento se detiene |

En ambos modos el sensor envía sus reportes de estado cada minuto o con más frecuencia, así que aparece [online](/es/dashboard/sensors/sensor-status) en cualquier caso.

## Cómo se detectan los disparos

En el plan Structural, Grillo Cloud detecta los [disparos](/es/dashboard/triggers) en los datos que envía cada sensor, usando el ajuste de disparo de ese sensor. Un sensor que registra de forma continua obtiene los mismos disparos que habría registrado en modo disparado con el mismo ajuste. El modo de registro decide cuántos datos se suben y se almacenan, no qué disparos ve usted.

## De dónde vienen los ajustes

Cada sensor obtiene su modo de registro y su disparo, en este orden:

1. De su propio ajuste, si se le envió uno
2. Del valor predeterminado del proyecto
3. De los valores predeterminados de Grillo: registro continuo, y un disparo en cualquiera de los ejes horizontales a 5 mg, conservando 60 segundos antes y 60 segundos después del movimiento

Solo el propietario del proyecto puede cambiarlos. El soporte de Grillo también puede cambiarlos por usted.

## Ver los ajustes de un sensor

Abra la página del sensor y busque **Settings**. **This device** enumera cada ajuste con:

- **Desired**: el valor que envía Grillo Cloud y su origen (**this device**, **project default** o **system default**)
- **Reported**: lo que el sensor dice que aplica
- Su estado: **in sync**, **pending** (enviado, aún no confirmado por el sensor), **differs**, **not reported**, **needs newer firmware** o **read-only**

**Last sent**, debajo, enumera los cambios recientes, quién los envió y por qué.

![Los ajustes de un sensor: el valor deseado de cada ajuste y su origen, junto a lo que reporta el sensor, con un cambio de disparo pendiente y los últimos ajustes enviados](/img/screenshots/cloud/sensor-settings.png)

## Cambiar los ajustes de un sensor

El propietario del proyecto puede:

1. En **Settings**, seleccionar **Change** junto a **Recording mode** o **Trigger**.
2. Elegir **continuous** o **triggered**, o definir el **Channel** del disparo, el **Threshold** en mg, **Pre** y **Post** en segundos, y **Max per hour**. **Use the default** deja de enviar al sensor su propio valor.
3. Seleccionar **Keep for sending**. Repetir para otros ajustes y después seleccionar **Review and send…**.
4. Revisar el resumen, introducir un motivo (se guarda en el registro de auditoría) y seleccionar **Send to device**.

El sensor recibe el cambio en la respuesta a su siguiente reporte, en unos 30 segundos si está en línea, y el ajuste queda **pending** hasta que el reporte del sensor lo confirma.

Un ajuste que el firmware del sensor no acepta muestra **needs newer firmware** y no se puede cambiar. Los ajustes que cambian la escala del sensor solo los cambia Grillo.

## Cambiar los valores predeterminados del proyecto

**Project default**, junto a **This device** en los **Settings** de un sensor, enumera los valores predeterminados del proyecto para el modo de registro, el disparo y la fuente de hora. El propietario del proyecto puede cambiarlos de la misma manera. Se aplican a todos los sensores del proyecto que no tienen un ajuste propio.

En los proyectos Structural, el propietario también puede definir el disparo predeterminado en **Project settings → Triggers**:

![Project settings, Triggers: canal, umbral, segundos antes y después, y un gráfico de cuántos disparos recientes conserva cada umbral](/img/screenshots/cloud/project-triggers.png)

| Ajuste | Rango | Valor predeterminado de Grillo |
|---|---|---|
| **Channel** | **Either horizontal (H_ANY)**, **East (HNE)**, **North (HNN)** o **Vertical (HNZ)** | Cualquiera de los horizontales |
| **Threshold (mg)** | De 1 a 2000 mg | 5 mg |
| **Before the onset (s)** | De 0 a 60 | 60 |
| **After the shaking (s)** | De 0 a 300 | 60 |
| **Debounce**, en **More** | De 1 a 25 muestras por encima del umbral en 200 ms | 3 |
| **Longest trigger (s)**, en **More** | De 10 a 600 | 600 |

El umbral se aplica a la aceleración filtrada entre 0,5 y 25 Hz. **Threshold preview** muestra cuántos de los disparos de los últimos 30 días habría conservado cada umbral. Introduzca un motivo y seleccione **Send to the sensors**.

**Either horizontal** se dispara cuando cualquiera de los ejes horizontales supera el umbral. Un golpe solo vertical puede no dispararlo.

## Elegir un umbral

El umbral adecuado está por encima de la vibración normal en la ubicación del sensor y por debajo del movimiento que quiere registrar.

- Empiece con el valor predeterminado de 5 mg.
- Si un sensor registra disparos todo el día por maquinaria, ascensores o tráfico, suba su umbral. Mire la aceleración máxima de esos disparos en la [página Triggers](/es/dashboard/triggers), o en **Threshold preview**, y ponga el umbral por encima.
- Si no registra nada durante eventos que usted siente, bájelo.

El nivel de alerta de las [alertas de disparo](/es/dashboard/alerts) es un ajuste distinto del umbral de disparo.
