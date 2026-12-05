---
title: Vincular un sensor
---

Cuando llegue su Grillo Pulse o Grillo One, vincúlelo en Grillo Cloud. Al vincularlo, el sensor se añade a su proyecto y aparece en su lista de sensores.

Cada sensor Grillo se registra en el inventario de Grillo en fábrica, así que no hay nada que configurar antes: solo necesita su Device ID. Vincularlo no conecta el sensor a internet; eso forma parte de la [instalación del hardware](#próximos-pasos).

Los propietarios y administradores del proyecto pueden vincular sensores.

<video controls preload="metadata" poster="/videos/dashboard/adding-a-sensor.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/adding-a-sensor.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/adding-a-sensor.fr.vtt" srclang="fr" label="Français" />
</video>

*Cómo se añade un sensor, 40 s, con datos de ejemplo: asociarlo por su Device ID, indicar dónde está y esperar su primer reporte. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

## Antes de empezar

Necesita el Device ID del sensor, de 12 caracteres, por ejemplo `A0B1C2D3E4F5`. Está impreso en la etiqueta del sensor. Anótelo antes de cerrar o instalar la caja.

## Añadir el sensor

1. Seleccione el proyecto correcto en el selector de proyecto.
2. Abra **Sensors** y seleccione **Add sensor**. (**Project settings → Sensors** tiene el mismo botón **Add sensor**.)
3. **Claim**: escriba el Device ID completo y seleccione **Claim**.
4. **Place it**: en un proyecto Structural, elija primero **¿En qué estructura está?** y la **Posición en la estructura** del sensor (consulte [Estructuras](/es/dashboard/structures)), y seleccione **Siguiente**. Introduzca el **Nombre**, el **Montaje**, la **Latitud**, la **Longitud** y la **Altitud** de la estación, y seleccione **Guardar y activar**. Junto al sensor, **Usar mi ubicación** rellena la posición desde su teléfono o navegador. Si aún no está en el sitio, seleccione **Ubicar más tarde**.
5. **First report**: el cuadro de diálogo espera el primer reporte de estado del sensor. Un sensor envía un reporte uno o dos minutos después de recibir alimentación con conexión de red. Puede cerrar el cuadro de diálogo; el sensor aparece en la lista cuando llega su reporte.

Seleccione **Add another** para vincular el siguiente sensor.

Al vincularlo se crea la estación del sensor, nombrada con el código de red de su proyecto y los cuatro últimos caracteres del Device ID, por ejemplo `HT.E4F5`. Consulte [Códigos de red y de estación](/es/dashboard/networks/creating-network).

## Ubicar la estación

Mientras una estación no tenga posición, está **not placed**: Grillo guarda sus datos, pero la detección de sismos la ignora. Para ubicarla más tarde, abra la página del sensor y seleccione **Edit**. Consulte [Editar un sensor](/es/dashboard/sensors/configuring-sensor).

Introduzca la posición del sitio de instalación, no la de un banco de trabajo o un escritorio.

## Errores frecuentes

| Mensaje | Qué hacer |
|---|---|
| *ID* isn't in Grillo's inventory. Check the full id on the device's label. | Compruebe los 12 caracteres. Si el ID es correcto y sigue sin encontrarse, [contacte con el soporte de Grillo](/es/support/contact). |
| *ID* already belongs to a project. Ask Grillo to move it. | Otro proyecto tiene el sensor. [Contacte con el soporte de Grillo](/es/support/contact). |

## Liberar un sensor

Abra **Project settings → Sensors**, seleccione **Unclaim** junto al dispositivo y luego **Back to inventory** para confirmar. Los propietarios y administradores pueden liberar sensores.

Liberar un sensor lo quita de su proyecto y lo devuelve al inventario de Grillo. No restablece el propio sensor.

## Próximos pasos

1. Conecte el hardware: [Grillo Pulse](/es/hardware/grillo-pulse) o [Grillo One](/es/hardware/grillo-one).
2. [Verifique que está en línea](/es/dashboard/sensors/sensor-status).
