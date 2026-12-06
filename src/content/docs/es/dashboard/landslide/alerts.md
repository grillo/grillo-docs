---
title: Alertas de deslizamiento
sidebar:
  label: Alertas
---

Grillo Cloud abre una alerta cuando un rover se mueve más rápido que su umbral o un dispositivo deja de reportar bien, y envía un correo a los destinatarios de la red cuando la alerta se abre y cuando se cierra.

:::caution[Una ayuda para el monitoreo]
Las alertas de movimiento son una ayuda para el monitoreo. No son un sistema de alerta para la seguridad de las personas.
:::

![La página Alerts: dos alertas abiertas, el historial de los últimos 30 días y el inicio de la configuración de alertas (datos de demostración)](/img/screenshots/cloud/landslide-alerts.png)

Las alertas se configuran por red. Use el selector **Network** para ver las de otra red.

## Alertas

| Alerta | Se abre cuando (por defecto) | Se cierra cuando |
|---|---|---|
| **Base silent** | Ninguna subida de la base durante 2 franjas de 6 horas | Llega una subida |
| **Rover missing** | Un rover falta en 3 subidas seguidas. No se abre mientras la base está callada. | El rover vuelve a reportar |
| **No fix** | Un rover reporta sin solución RTK en 4 subidas seguidas | Su siguiente lectura precisa |
| **Low battery** | Tensión en reposo por debajo de 3500 mV en 2 lecturas seguidas | Una lectura 50 mV por encima del umbral |
| **Movement** | La velocidad del rover en 7 días supera 1,0 mm/día, o se mueve en un salto de más de 10 mm que la siguiente lectura confirma | Ningún salto en 7 días y la velocidad por debajo del 80 % del umbral |

- El movimiento solo cuenta las lecturas desde la última línea base del rover. Un [restablecimiento de la línea base](/es/dashboard/landslide/sensors#restablecer-la-línea-base-de-un-rover) lo hace empezar de nuevo.
- Una lectura aislada que salta y vuelve en la siguiente lectura es un valor atípico, no un salto.
- La tensión de la batería es la lectura del propio dispositivo, sin calibrar: una tendencia, no un valor exacto.

## Open alerts

Cada alerta abierta muestra el dispositivo (selecciónelo para abrir su página), la alerta, cuándo se abrió y su último valor, por ejemplo **2.34 mm/day over 7 days** o **no fix in 3 uploads**. Una base callada aparece primero, y después el movimiento.

## History

Todas las alertas que se abrieron, de la más reciente a la más antigua. Filtre por alerta, por dispositivo, por **All**, **Open** o **Closed**, y por **7 d**, **30 d** o **90 d**. **Load more** muestra las más antiguas.

Una alerta cerrada indica cuándo se cerró, o por qué terminó sin cerrarse:

| Estado | Significado |
|---|---|
| **Cleared** | La condición terminó. Se envió un correo. |
| **Ended: alerting switched off** | Alguien desactivó las alertas |
| **Ended: device retired** | El dispositivo se retiró del servicio |
| **Ended: no recent readings** | Muy pocas lecturas recientes para medir el movimiento. Una alerta **Rover missing** o **No fix** indica por qué. |
| **Ended: baseline reset** | La línea base del rover se restableció después de abrirse la alerta |

Solo la apertura y el cierre envían un correo. Una alerta que termina no envía ninguno.

## Alert settings

### Activación

Las alertas están desactivadas en una red nueva. Mientras lo están, no se comprueba nada y no se envía ningún correo.

Para activarlas, un propietario o administrador selecciona **Switch on** y confirma. No se abre nada hasta que llega la siguiente subida. La velocidad de 7 días cuenta las lecturas de antes de la activación, así que un rover que ya se mueve más rápido que el umbral abre una alerta en su primera subida después de ella.

**Switch off** cierra las alertas abiertas sin enviar correo.

### Umbrales

Los propietarios y administradores pueden cambiar cada umbral. La página muestra su valor por defecto al lado.

| Umbral | Por defecto | Rango |
|---|---|---|
| **Base silent after** | 2 franjas de 6 h | 1 a 8 |
| **Rover missing after** | 3 subidas seguidas | 1 a 8 |
| **No fix after** | 4 subidas seguidas | 1 a 8 |
| **Low battery under** | 3500 mV en reposo | 2500 a 4500 |
| **Low battery in a row** | 2 lecturas | 1 a 8 |
| **Movement faster than** | 1,0 mm/día en 7 días | 0,1 a 1000 |
| **Or a confirmed step over** | 10 mm | 1 a 10 000 |

Como la tensión de la batería no está calibrada, defina su umbral a partir de la tendencia que muestra cada dispositivo en su página.

### Destinatarios

Las alertas se envían por correo a los destinatarios de la red cuando se abren y cuando se cierran. Los propietarios y administradores seleccionan **Add recipient** y eligen un miembro del proyecto o escriben **Another email address**, y después confirman. **Remove** quita a alguien de la lista.

Si la red no tiene destinatarios, las alertas siguen abriéndose y cerrándose en esta página, pero no se envía ningún correo. Los demás roles ven cuántos destinatarios hay, no quiénes son.

## El correo

Cada correo dice qué pasó y qué hacer a continuación, enlaza a la página del dispositivo (para una base callada, la página Live de la red) y nombra el proyecto. Las horas están en UTC. Los correos están en inglés.
