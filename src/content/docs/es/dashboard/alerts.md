---
title: Alertas de disparo
---

En el plan Structural, Grillo Cloud puede avisar a su equipo cuando un [disparo](/es/dashboard/triggers) alcanza un nivel de alerta: por correo electrónico, por SMS y a sus propios sistemas o canales de chat mediante webhooks. El nivel se mide como aceleración máxima horizontal del suelo (PGA), en mg.

![Project settings, Trigger alerts: alertas activadas, nivel de alerta, destinatarios de correo y un webhook](/img/screenshots/cloud/trigger-alerts-settings.png)

El nivel de alerta es distinto del [umbral de disparo](/es/dashboard/sensors/recording-mode). El umbral decide cuándo registra un sensor; el nivel de alerta decide cuáles de esos registros merecen una alerta. Por ejemplo, con un umbral de 5 mg y un nivel de alerta de 50 mg, Grillo registra cada perturbación por encima de 5 mg y solo le avisa cuando el movimiento alcanza 50 mg.

## Configurar las alertas

Abra **Project settings → Trigger alerts**. Los propietarios y administradores del proyecto pueden cambiarlo.

1. Ponga **Alerts** en **On**.
2. Introduzca el **Alert level (mg)**, entre 1 y 2000 mg. 1000 mg es 1 g.
3. Para dar a algunos sensores su propio nivel, abra **Sensor alert levels** e introduzca un nivel junto a cada uno. Deje un sensor vacío para que use el nivel del proyecto.
4. Ponga **Email alerts** en **On** y elija los **Recipients**: elija miembros de la lista y seleccione **Add**, o escriba cualquier dirección y seleccione **Add address**. Hasta 25 destinatarios; no necesitan una cuenta de Grillo Cloud. Si no elige a nadie, las reciben los propietarios y administradores del proyecto.
5. Seleccione **Save**.

Después añada [webhooks](#webhooks) y [números SMS](#sms) si los quiere, y seleccione **Send test alert** para comprobar que todo llega.

Para detener las alertas, ponga **Alerts** en **Off** y guarde. El nivel y los destinatarios se conservan para cuando vuelva a activarlas.

## Qué se envía

1. **Alerta.** Se envía en cuanto la PGA horizontal de un disparo alcanza el nivel de alerta. Indica el sensor, el pico hasta ese momento y un enlace al disparo en Grillo Cloud.
2. **Resumen.** Se envía cuando termina el disparo, con sus valores finales y cuántas alertas se retuvieron desde la alerta. Los resúmenes se envían por correo electrónico y webhook, no por SMS.

Solo genera alertas el movimiento de los últimos 10 minutos. Los disparos antiguos, importados o repetidos nunca lo hacen.

## Límites

Para evitar que un sensor muy activo sature a alguien:

- **Por sensor:** como máximo una alerta cada 10 minutos. Las alertas retenidas en ese tiempo se cuentan en el siguiente resumen.
- **Tormenta de disparos:** un sensor que se dispara más de 15 veces en una hora envía un único aviso de tormenta con un umbral sugerido, y después ninguna alerta más hasta que haya estado tranquilo durante 6 horas.
- **Por proyecto:** como máximo 20 alertas al día. Después, un único resumen agrupado.

Si un sensor sigue en tormenta, suba su [umbral](/es/dashboard/sensors/recording-mode#elegir-un-umbral).

## Webhooks

Un webhook envía cada alerta a una URL: su propio sistema, un canal de Slack o un canal de Microsoft Teams. Un proyecto puede tener hasta 5.

1. En **Webhooks**, seleccione **Add webhook…**.
2. Elija el formato:
   - **Grillo JSON**: un `POST` JSON firmado para sus propios sistemas.
   - **Slack**: un mensaje breve en un canal, mediante un webhook entrante de Slack (aplicación de Slack → Incoming Webhooks).
   - **Microsoft Teams**: una tarjeta en un canal, mediante un webhook de Teams Workflows («When a Teams webhook request is received»).
3. Pegue la **Webhook URL**. Debe empezar por `https://`.
4. Seleccione **Add webhook**. Para un webhook Grillo JSON, Grillo muestra su secreto una sola vez: seleccione **Copy** y guárdelo en un lugar seguro, y después **Done**. A partir de entonces solo se muestran sus cuatro últimos caracteres.

Una URL de Slack o de Teams es en sí misma un secreto: después de añadirla, Grillo solo muestra una pista de ella.

Use **Test send** junto a un webhook para enviarle una carga de prueba; la respuesta muestra el estado HTTP. **Remove** lo elimina.

### Comprobar la firma

Cada solicitud Grillo JSON tiene un encabezado `Grillo-Signature`:

```text
Grillo-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<body>">
```

Para comprobarla, calcule un HMAC-SHA256 sobre `t`, un punto y el cuerpo sin procesar de la solicitud, usando el secreto del webhook como clave, y compárelo con `v1`. Rechace una solicitud cuyo `t` se desvíe más de 5 minutos.

Cada solicitud también tiene un identificador `Grillo-Delivery`. Una entrega fallida se reintenta durante 30 minutos con el mismo identificador, para que su sistema pueda descartar una repetición que ya haya visto.

## SMS

Grillo puede enviar cada alerta por SMS, con un enlace, a los números de teléfono que añada. Un número recibe alertas solo después de que su titular lo haya confirmado.

1. En **SMS**, ponga **SMS alerts** en **On**.
2. Elija el país, introduzca el número y, si lo desea, una etiqueta como **Duty phone** o el miembro al que pertenece.
3. Seleccione **Add and send code**. Grillo envía al número un código de 6 dígitos, válido durante 10 minutos.
4. Pida al titular del número que le lea el código, escríbalo y seleccione **Verify**. El número muestra **Verified**.

Use **Send code again** si el código no llega, **Test SMS** para enviar una prueba y **Remove** para eliminar un número. Cualquiera puede responder STOP para dejar de recibir SMS; el número muestra entonces **Opted out** hasta que envíe START.

**This month** muestra cuántos SMS y segmentos ha enviado el proyecto frente a su límite mensual. Los propietarios y administradores pueden cambiar el límite; lo comparten las alertas de disparo y las alertas sísmicas. Una vez alcanzado, los SMS siguientes esperan al mes siguiente.

## Enviar una alerta de prueba

**Send test alert** envía una alerta ficticia, marcada como prueba, a cada webhook, a cada destinatario de correo (con el correo activado) y a cada número verificado (con SMS activado). Sus entregas aparecen en el registro de alertas.

## Registro de alertas

El **Alert log**, al final de **Project settings → Trigger alerts**, enumera cada decisión, la más reciente primero: alertas, resúmenes, avisos de tormenta, resúmenes agrupados y pruebas, cada una **sent** o **held** con el motivo, el sensor, su pico frente al nivel y cada entrega con su estado. Seleccione **Older** para ver más.

La [página Triggers](/es/dashboard/triggers) también marca la alerta de cada evento de movimiento como **sent** o **held**:

| Retenida porque | Significado |
|---|---|
| within 10 min of this sensor's last alert | Se aplicó el límite por sensor |
| the sensor is in a trigger storm | El sensor se disparó más de 15 veces en una hora |
| the project reached its daily alert limit | El proyecto tuvo 20 alertas hoy |

## En el panel

Cada miembro también puede recibir avisos de las alertas de disparo en el propio Grillo Cloud, en la campana de la barra de menús. Abra **Configuración → Notificaciones**. Son sus propias elecciones, desactivadas hasta que las active:

- **Alertas de disparo**: cada alerta, resumen, aviso de tormenta y resumen agrupado que se envía para el proyecto. No llega nada mientras las alertas de disparo del proyecto estén desactivadas.
- **Problemas de sensores**: un sensor que lleva una hora desconectado, y cuándo vuelve. Los cortes más breves y los reinicios no se avisan. Solo para los roles que ven los sensores del proyecto.

En **Este navegador**, active **Notificaciones de escritorio** para que aparezcan mientras Grillo Cloud está abierto en una pestaña y usted mira otra cosa. Cada navegador se activa por separado.

## Si una alerta no llegó

1. Revise la alerta del disparo en la [página Triggers](/es/dashboard/triggers) y el **Alert log**.
2. Confirme que la PGA horizontal del disparo alcanzó el nivel de alerta, usando el nivel propio del sensor si lo tiene.
3. Para el correo electrónico, revise las carpetas de spam o correo no deseado, y pregunte a su administrador de correo si se está bloqueando el correo de Grillo.
4. Use **Send test alert**, o **Test send** en un webhook, para comprobar la entrega.

:::caution[No es un sistema de seguridad]
Las alertas pueden retrasarse por los proveedores de correo, las redes móviles y el sistema receptor. No dependa solo de ellas para decisiones que afecten a la seguridad de las personas.
:::
