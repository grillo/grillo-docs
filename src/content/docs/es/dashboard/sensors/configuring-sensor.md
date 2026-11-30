---
title: Editar un sensor
---

Los propietarios y administradores pueden cambiar el nombre, el sitio, las notas y la posición de una estación. Abra la página del sensor y seleccione **Edit**, en la parte superior de la página o en la tarjeta **Station**.

## Campos

| Campo | Para qué sirve |
|---|---|
| **Name** | Un nombre que su equipo reconozca, hasta 200 caracteres |
| **Site** | Dónde está: edificio, planta, montaje. Hasta 500 caracteres |
| **Latitude** | Grados decimales, de -90 a 90 |
| **Longitude** | Grados decimales, de -180 a 180 |
| **Elevation, m** | Altitud del sitio, de -500 a 9000 m. Opcional |
| **Notes** | Acceso, contactos, cualquier cosa útil para la próxima visita. Solo se ve en este proyecto |

Seleccione **Save**.

## Rellenar la posición

- **Use my location** rellena la latitud y la longitud desde su teléfono o navegador. Colóquese junto al sensor al usarlo; una posición tomada en un escritorio o en un vehículo sitúa la estación en el lugar equivocado.
- **Use device GPS** las rellena con el GPS del propio sensor, la mediana de las últimas 24 horas. Solo aparece para sensores con posición GPS fijada.

Si la posición guardada está a más de 100 m de donde la sitúa el GPS del sensor, la tarjeta **Station** lo indica. La tarjeta también muestra la **Reported position** del GPS junto a la guardada.

## Trasladar una estación

Un cambio de más de 100 m es un traslado. El cuadro de diálogo pide **Moved on, UTC**: la fecha y hora en que se trasladó el sensor. Los eventos a partir de entonces usan la posición nueva; los anteriores conservan la antigua. Seleccione **Save and move**. La estación conserva su código y sus datos registrados.

Si la estación no se movió y la posición guardada simplemente estaba mal, marque **It didn't move: the saved position was wrong. Correct it in place.** Un cambio de menos de 100 m siempre es una corrección.

La tarjeta **Station** enumera todas las posiciones que ha tenido la estación, con la fecha de cada una.

## Lo que la edición no cambia

- **Código de estación y código de red.** Se definen cuando se vincula el sensor. Para cambiarlos, [contacte con el soporte de Grillo](/es/support/contact).
- **Tipo de hardware.** Lo registra Grillo; si la tarjeta **Hardware** indica que el sensor reporta otro tipo, Grillo puede corregirlo.
- **Modo de registro y ajustes de disparo.** Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode).
- **Ajustes de Wi-Fi, Ethernet o celular.** Se configuran en el propio sensor; consulte su guía de hardware.
