---
title: Monitoreo estructural
---

El [plan](/es/dashboard/plans) **Structural** sirve para monitorear la vibración en edificios, almacenes, puentes y otras infraestructuras. En lugar de detectar sismos en toda una red, Grillo registra el sacudimiento en cada sensor siempre que supera un umbral, y alerta a su equipo cuando alcanza un nivel de alerta.

## Cómo funciona

1. Cada sensor mide todo el tiempo.
2. Cuando su aceleración supera el **umbral de disparo**, Grillo registra un **disparo**: el sacudimiento desde unos segundos antes de superar el umbral hasta que se ha mantenido por debajo de él durante el tiempo posterior al evento. Grillo detecta los disparos con la misma regla tanto si el sensor solo envía datos cuando el sacudimiento supera el umbral (registro por disparo) como si los transmite de forma continua.
3. Cada disparo recibe su aceleración máxima del suelo (PGA), su velocidad máxima del suelo (PGV), su aceleración espectral (Sa) a 0,3, 0,6 y 1,0 s, su duración y su frecuencia dominante. Los sensores que se disparan con menos de 10 segundos de diferencia se agrupan en un mismo evento de sacudimiento.
4. Si el pico alcanza el **nivel de alerta** del proyecto, Grillo alerta a su equipo por correo electrónico, SMS o webhook.

En el registro por disparo, los sensores solo envían datos cuando ocurre algo, así que consumen muchos menos datos móviles que en el registro continuo.

## Qué ve en Grillo Cloud

La barra de menú tiene **Live**, **Sensors**, **Triggers** y **Waveforms**.

- **Sensores:** agrupados por estructura, de arriba abajo. Consulte [Estructuras](/es/dashboard/structures).
- **Triggers:** cada evento de sacudimiento del proyecto. Consulte [Disparos](/es/dashboard/triggers).
- **Configuración del proyecto → Estructuras:** los edificios, puentes, presas y otras estructuras en las que están los sensores. Consulte [Estructuras](/es/dashboard/structures).
- **Project settings → Triggers:** el umbral y los tiempos de disparo del proyecto, que se envían a cada sensor. Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode).
- **Project settings → Trigger alerts:** el nivel de alerta, los destinatarios, los webhooks y los SMS. Consulte [Alertas de disparo](/es/dashboard/alerts).
- **Waveforms:** los datos registrados de cualquier sensor. Consulte [Formas de onda](/es/dashboard/data/waveforms).

La detección de sismos, el catálogo **Events** y las **Alerts** de sismos no forman parte del plan Structural.

## Configurar un proyecto estructural

1. Añada sus [estructuras](/es/dashboard/structures) en **Configuración del proyecto → Estructuras**, o al vincular el primer sensor.
2. [Vincule sus sensores](/es/dashboard/sensors/adding-sensor): coloque cada uno en su estructura y en su posición, por ejemplo **Piso 12**, y agregue su ubicación.
3. Instálelos siguiendo la [guía de Grillo Pulse](/es/hardware/grillo-pulse). Atornille el sensor a la estructura, no a un accesorio que pueda vibrar.
4. Compruebe que cada sensor esté [en línea](/es/dashboard/sensors/sensor-status).
5. Mantenga el umbral predeterminado de 5 mg durante los primeros días y luego [ajústelo](/es/dashboard/sensors/recording-mode) a la vibración normal del sitio.
6. Defina un nivel de alerta y a dónde van las alertas en [Alertas de disparo](/es/dashboard/alerts).

## Guías

- [Estructuras](/es/dashboard/structures)
- [Disparos](/es/dashboard/triggers)
- [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode)
- [Alertas de disparo](/es/dashboard/alerts)
