---
title: Monitoreo estructural
---

El [plan](/es/dashboard/plans) **Structural** sirve para monitorear la vibración en edificios, almacenes, puentes y otras infraestructuras. En lugar de detectar sismos en toda una red, Grillo registra el sacudimiento en cada sensor siempre que supera un umbral, y alerta a su equipo cuando alcanza un nivel de alerta.

## Cómo funciona

1. Cada sensor mide todo el tiempo.
2. Cuando su aceleración supera el **umbral de disparo**, Grillo registra un **disparo**: el sacudimiento desde unos segundos antes de superar el umbral hasta que se ha mantenido por debajo de él durante el tiempo posterior al evento. Grillo detecta los disparos con la misma regla tanto si el sensor solo envía datos cuando el sacudimiento supera el umbral (registro por disparo) como si los transmite de forma continua.
3. Cada disparo recibe su aceleración máxima del suelo (PGA), su velocidad máxima del suelo (PGV), su duración y su frecuencia dominante. Los sensores que se disparan con menos de 10 segundos de diferencia se agrupan en un mismo evento de sacudimiento.
4. Si el pico alcanza el **nivel de alerta** del proyecto, Grillo alerta a su equipo por correo electrónico, SMS o webhook.

En el registro por disparo, los sensores solo envían datos cuando ocurre algo, así que consumen muchos menos datos móviles que en el registro continuo.

## Qué ve en Grillo Cloud

La barra de menú tiene **Live**, **Sensors**, **Triggers** y **Waveforms**.

- **Triggers:** cada evento de sacudimiento del proyecto. Consulte [Disparos](/es/dashboard/triggers).
- **Project settings → Triggers:** el umbral y los tiempos de disparo del proyecto, que se envían a cada sensor. Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode).
- **Project settings → Trigger alerts:** el nivel de alerta, los destinatarios, los webhooks y los SMS. Consulte [Alertas de disparo](/es/dashboard/alerts).
- **Waveforms:** los datos registrados de cualquier sensor. Consulte [Formas de onda](/es/dashboard/data/waveforms).

La detección de sismos, el catálogo **Events** y las **Alerts** de sismos no forman parte del plan Structural.

## Configurar un proyecto estructural

1. [Reclame sus sensores](/es/dashboard/sensors/adding-sensor) y [agregue sus ubicaciones](/es/dashboard/sensors/configuring-sensor). Dé a cada uno un nombre que indique dónde está en la estructura, por ejemplo `Level 12, east core`.
2. Instálelos siguiendo la [guía de Grillo Pulse](/es/hardware/grillo-pulse). Atornille el sensor a la estructura, no a un accesorio que pueda vibrar.
3. Compruebe que cada sensor esté [en línea](/es/dashboard/sensors/sensor-status).
4. Mantenga el umbral predeterminado de 5 mg durante los primeros días y luego [ajústelo](/es/dashboard/sensors/recording-mode) a la vibración normal del sitio.
5. Defina un nivel de alerta y a dónde van las alertas en [Alertas de disparo](/es/dashboard/alerts).

## Guías

- [Disparos](/es/dashboard/triggers)
- [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode)
- [Alertas de disparo](/es/dashboard/alerts)
