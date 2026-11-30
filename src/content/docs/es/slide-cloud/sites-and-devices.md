---
title: Sitios y dispositivos
---

## Abrir un sitio

Seleccione **Sites** y luego **Open site**. La página del sitio muestra:

- El número de dispositivos en estado **Reporting**, **Overdue** o **No report**
- Los dispositivos en una lista (**List**) o en un mapa (**Map**)
- Un selector **Sensor group**, si el sitio tiene más de un grupo

![Una página de sitio con una base y cuatro rovers, todos enviando informes con RTK Fixed (datos de demostración)](/img/screenshots/slide-site.png)

Use el control de cambio de nombre junto al nombre del sitio o del grupo de sensores para modificarlo.

## Estado de los dispositivos

| Estado | Significado |
|---|---|
| Reporting | El dispositivo envió un informe en el último ciclo y su próximo informe aún no toca |
| Alive · no fix | Un rover llegó a la base pero no obtuvo una posición precisa en este ciclo |
| Missing | La base no recibió noticias de este rover. El estado indica cuántos ciclos ha perdido. |
| Overdue | No ha llegado ningún informe desde que tocaba el próximo informe del dispositivo |
| No report yet | El dispositivo está registrado pero nunca ha entregado un informe |

Slide envía informes cada 6 horas, así que un dispositivo que parece inactivo puede estar simplemente en reposo hasta el siguiente ciclo. Compruebe la hora de **Last sample** antes de actuar. Uno o dos ciclos perdidos merecen una revisión; tres o más suelen indicar una avería.

## Detalles del dispositivo

Seleccione un dispositivo para abrir sus detalles. Las pestañas son **Health**, **Movement**, **Battery**, **Connection**, **Firmware** y **Raw files**.

### Estado

![La pestaña Health de un rover, con el historial de informes, la batería y la señal de la malla (datos de demostración)](/img/screenshots/slide-device-health.png)

| Sección | Valores |
|---|---|
| Conectividad | Último contacto, próximo informe previsto, ciclos perdidos, informes recibidos, pérdida de paquetes. Para los rovers: el dispositivo a través del que retransmiten (**Parent**) y **Hops to base**. |
| Posicionamiento | Posición GNSS, satélites usados, precisión horizontal y antigüedad de las correcciones |
| Alimentación | Tensión de la batería en reposo, tensión bajo carga y modo de alimentación |
| Firmware | Versión en ejecución |

Las tensiones de batería aparecen como **Uncalibrated** hasta que se calibra la batería del dispositivo. Considérelas aproximadas.

### Desplazamiento

![La pestaña Movement de un rover que se desplaza hacia el este y el norte durante 30 días (datos de demostración)](/img/screenshots/slide-movement.png)

El gráfico **Ground movement** muestra la posición de un rover respecto a su referencia, en milímetros, como tres líneas: **East**, **North** y **Up**. Elija 7, 30 o 90 días.

- El desplazamiento es la posición del rover menos la posición de la base, medidas en el mismo ciclo.
- La referencia es la primera lectura válida del rover. Todo lo posterior se mide respecto a ella.
- Solo se representan las lecturas con posición precisa (RTK Fixed). Los huecos indican ciclos perdidos, lecturas sin posición precisa o un cambio de referencia.
- Las lecturas individuales se dispersan hasta unos 2 cm. Juzgue el desplazamiento por la tendencia a lo largo de varios días, no por un solo punto. Consulte [Monitorización de deslizamientos con GNSS](/es/concepts/landslide-monitoring) para saber cómo interpretar los resultados.

Cambie de **Chart** a **Readings** para ver cada lectura con su calidad de posición y sus marcas de tiempo.

### Batería y conexión

**Battery** representa la tensión de la batería, en reposo y bajo carga. **Connection** representa la intensidad de la señal: los rovers informan de la señal de radio de su malla y la base, de su señal móvil.

## Restablecer la referencia de desplazamiento

Restablezca la referencia cuando un dispositivo se haya movido o vuelto a montar a propósito, para que ese traslado no cuente como movimiento del terreno.

- Para un rover: abra sus detalles, vaya a la pestaña **Movement** y seleccione **Reset baseline**.
- Para todos los rovers de un grupo de sensores: seleccione **Reset movement baseline** en la página del sitio.

La siguiente lectura válida del rover se convierte en el nuevo cero. El desplazamiento anterior deja de medirse respecto a la referencia antigua, así que anote los valores antes de restablecerla.

Restablezca todo el grupo de sensores después de mover la base o su antena. Mover la base desplaza el movimiento de todos los rovers en la misma cantidad. Si la base está ahora en un lugar nuevo, primero [haga de nuevo su levantamiento](/es/hardware/grillo-slide/installation#hacer-el-levantamiento-de-la-base) con su botón **RESET** y luego restablezca la referencia.

## Dispositivos pendientes de configuración

Un dispositivo que aparece como **Awaiting setup** está vinculado a su cuenta pero no ha terminado la configuración en la aplicación Grillo Field. No envía informes hasta que se complete la configuración. Normalmente Grillo configura los kits antes de enviarlos, así que contacte con el soporte de Grillo si un dispositivo permanece en este estado.
