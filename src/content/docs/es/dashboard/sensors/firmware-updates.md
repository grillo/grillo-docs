---
title: Actualizar el firmware de un sensor
sidebar:
  label: Actualizar el firmware
---

Los sensores Grillo pueden actualizar su firmware de forma inalámbrica (OTA): el sensor recibe una versión objetivo, y la descarga e instala la próxima vez que se conecta.

:::note[Por ahora lo hace el soporte de Grillo]
Grillo Cloud todavía no permite iniciar una actualización de firmware. [Contacte con el soporte de Grillo](/es/support/contact) indicando los Device ID y la versión que quiere, y Grillo programa la actualización por usted.
:::

## Qué sensores admiten OTA

| Sensor | Actualización inalámbrica |
|---|---|
| Grillo Pulse con firmware 1.x | Sí |
| Grillo One | Sí |
| Grillo Pulse actual, celular y Ethernet (firmware 2.x) | Todavía no. Grillo actualiza estas unidades por usted. |

## Encontrar sensores con firmware antiguo

La columna **Firmware** de la [tabla de sensores](/es/dashboard/sensors/table-view) muestra la versión que cada sensor reportó por última vez. **old** marca un sensor que usa una versión más antigua que otro sensor del mismo tipo en el proyecto; pase el cursor por encima para ver la versión más reciente.

## Antes de pedir una actualización

- El sensor debe estar **online**. Un sensor desconectado recibe la actualización cuando vuelva a conectarse.
- Asegúrese de que tiene una alimentación estable. No debe desenchufarse durante la actualización.
- En un sensor celular, compruebe que la señal es estable. La descarga usa la conexión de datos del sensor.
- Actualice primero un solo sensor y confirme que vuelve antes de actualizar el resto.

## Comprobar el resultado

El sensor descarga el firmware, lo instala y se reinicia. La actualización funcionó cuando:

- El sensor vuelve a estar **online**, y
- La columna **Firmware**, y **Firmware** en la tarjeta **Hardware** de su página, muestran la versión nueva.

El reinicio también aparece en **Restarts** en su [Conectividad](/es/dashboard/sensors/sensor-details#conectividad), y el cambio de firmware en su registro de eventos.

## Si la actualización no se completa

- **Firmware sin cambios y sensor en línea:** puede que el sensor siga descargando, sobre todo con un enlace celular débil. Dele más tiempo.
- **Sensor desconectado tras la actualización:** revise la alimentación y la conectividad en el sitio, y siga la guía de solución de problemas del sensor.
- **Sigue con la versión antigua después de una hora:** contacte con el soporte indicando el Device ID, las versiones actual y objetivo, y cuándo se programó la actualización.
