---
title: Cómo funciona la detección de sismos
sidebar:
  label: Cómo funciona la detección
---

Grillo Cloud recibe las formas de onda sísmicas de sus sensores, identifica las llegadas candidatas en cada estación, asocia las lecturas de varias estaciones a un mismo sismo y registra el evento resultante en el catálogo de Grillo Cloud.

```text
Formas de onda de los sensores
      ↓
Lectura: cada canal se vigila para detectar un aumento repentino de energía
      ↓
Asociación: las lecturas de onda P de varias estaciones se agrupan en un sismo
      ↓
Ubicación y tamaño: hora de origen, latitud, longitud, profundidad y magnitud
      ↓
Catálogo de eventos, mapa en vivo y alertas
```

## Los pasos

**Lectura de fases.** Grillo Cloud vigila cada canal de sensor para detectar la llegada repentina de una onda sísmica y registra la hora en que llegó. Esto se llama una **lectura** (*pick*).

**Asociación.** Grillo Cloud agrupa las lecturas de distintas estaciones que corresponden a un solo sismo. Un evento se publica, en el catálogo y en el mapa en vivo, en cuanto al menos **4 estaciones** lo han detectado. Solo cuentan las estaciones en línea.

**Ubicación y magnitud.** Grillo Cloud estima dónde y cuándo comenzó el sismo, su profundidad y su magnitud. La magnitud se estima rápidamente a partir de los primeros segundos del sacudimiento, así que considérela una estimación temprana.

**Actualizaciones.** Un evento se refina a medida que más estaciones informan. Primero se publica como **preliminary**, pasa a **confirmed** cuando más estaciones coinciden, y a **final** aproximadamente un minuto después del último cambio de su ubicación. Cada actualización es una nueva revisión. Un evento que resulta no ser un sismo queda **withdrawn** (retirado).

**Alertas.** Para cada revisión, Grillo decide si el evento amerita una alerta. Su proyecto elige a dónde van las alertas y a partir de qué magnitud; consulte [Alertas de sismos](/es/events/earthquake-alerts).

## Por qué se necesitan varias estaciones

Una estación puede registrar movimiento, pero normalmente no puede determinar una ubicación única del sismo. La asociación compara los tiempos de llegada entre estaciones separadas geográficamente. La geometría de la red, la sincronización de las estaciones, el ruido, las interrupciones y la distancia a la fuente influyen en el resultado.

## Estimaciones automáticas

Los eventos detectados son resultados automáticos. Las estimaciones iniciales pueden ser incompletas o inexactas porque:

- Puede que solo estén disponibles las primeras llegadas.
- La cobertura de estaciones puede ser desigual.
- El ruido puede parecerse a llegadas sísmicas.
- El modelo de velocidades puede no representar perfectamente la geología local.
- Puede haber sensores o enlaces de red fuera de línea.
- Los eventos pueden superponerse.

Use un catálogo oficial revisado cuando se requiera una solución revisada.

## Límites de la alerta temprana

La comunicación electrónica es más rápida que las ondas sísmicas destructivas, pero la detección y el procesamiento siguen tomando tiempo. Los lugares cercanos a un sismo pueden sentir un sacudimiento fuerte antes de que sea posible una alerta útil. Consulte [Alerta sísmica temprana](/es/concepts/earthquake-early-warning).

## Configuración específica de cada despliegue

Grillo configura la detección para su red: la región monitoreada, los umbrales de detección, los parámetros de asociación y el modelo de velocidades. Si un canal de sensor está dañado o tiene demasiado ruido, Grillo puede excluirlo de la detección sin dejar de registrarlo. No son ajustes que usted pueda cambiar en Grillo Cloud; [contacte al soporte de Grillo](/es/support/contact) para solicitar un cambio.
