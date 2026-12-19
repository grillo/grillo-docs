---
title: Calidad de los datos sísmicos
sidebar:
  label: Calidad de los datos
---

La calidad de los datos describe si un registro está completo, tiene la hora correcta, está bien identificado y es adecuado para el uso previsto. Una forma de onda puede verse limpia y aun así tener la hora o los metadatos incorrectos.

## Dimensiones de la calidad

| Dimensión | Preguntas que hacerse |
|---|---|
| Completitud | ¿Están presentes las muestras esperadas, sin huecos ni duplicados sin explicación? |
| Sincronización | ¿Las marcas de tiempo están sincronizadas, son monótonas y tienen la precisión que requiere la aplicación? |
| Ruido | ¿Se pueden distinguir las señales de interés del ruido ambiental y del instrumento? |
| Calibración | ¿Se pueden convertir las cuentas a unidades físicas con una respuesta conocida? |
| Orientación | ¿Están bien documentados los ejes de los canales y la nivelación del sensor? |
| Metadatos | ¿Son correctos la red, la estación, la ubicación, las coordenadas, la elevación y la frecuencia de muestreo? |
| Rango dinámico | ¿Resuelve el canal el movimiento débil sin saturarse con el movimiento fuerte? |

La calidad depende de la aplicación. Un canal útil para el sacudimiento local fuerte puede tener demasiado ruido para eventos pequeños y lejanos, mientras que un geófono sensible puede saturarse con un movimiento que un acelerómetro registra correctamente.

## Fuentes de ruido comunes

### Ambientales

- El viento y los cambios de presión
- Los microsismos generados por el océano
- La lluvia y el flujo de agua
- Los cambios de temperatura
- Los animales y la vegetación en contacto con la instalación

### Actividad humana

- El tráfico vehicular y ferroviario
- La maquinaria, la climatización, las bombas y los generadores
- Las obras de construcción
- Los pasos, las puertas y la manipulación

### Artefactos de la instalación y del sistema

- Un montaje suelto o flexible
- Una nivelación u orientación incorrecta
- El movimiento o la tensión de los cables
- La interferencia eléctrica o una mala puesta a tierra
- Las caídas de red y los desbordamientos de cola
- Los saltos de reloj, la deriva o la pérdida de sincronización
- Una frecuencia de muestreo o unos metadatos de estación incorrectos

## Establecer una línea base

Después de la instalación, recopile suficientes periodos tranquilos y activos para representar el comportamiento normal del sitio. Conserve:

- Gráficas representativas de formas de onda
- La completitud de los datos
- Los espectros de ruido o la densidad espectral de potencia, si están disponibles
- El estado de la fuente de tiempo
- Los patrones diarios y semanales habituales
- Los horarios conocidos de la maquinaria y la actividad del sitio

Una línea base facilita detectar cambios posteriores. Compare una estación con su propio historial y también con las estaciones cercanas; no debe suponerse que dos sitios tienen el mismo ruido.

## Diagnosticar un problema

### Huecos en los datos

Revise la alimentación, el tiempo de funcionamiento del dispositivo, la conectividad local, la ingesta en el servidor y si se perdieron datos en cola. Determine si el sensor dejó de muestrear o solo dejó de transmitir.

### Picos o saltos

Revise la manipulación, los montajes sueltos, los golpes en los cables, los eventos de alimentación, las correcciones de reloj y la actividad impulsiva cercana. Compare la misma marca de tiempo en las estaciones cercanas.

### Ruido elevado o periódico

Compare el momento con la maquinaria, el tráfico, el clima y la ocupación. Examine los espectros para identificar frecuencias estables y armónicos. Reubique o aísle la fuente cuando sea posible en lugar de filtrar a ciegas.

### Saturación o señales con la cresta plana

Revise el rango del canal, la ganancia, la orientación del sensor y la instalación. Las muestras saturadas no se pueden recuperar con un procesamiento posterior.

### Anomalías de sincronización

Compare los tiempos de llegada entre estaciones y revise la telemetría de la fuente de tiempo. La calidad de la sincronización es esencial para la asociación y la ubicación, incluso cuando las formas de onda individuales parecen razonables.

## Práctica de control de calidad

1. Monitoree la completitud y la sincronización de forma continua.
2. Revise el ruido y ejemplos de formas de onda con una frecuencia adecuada para la red.
3. Genere alertas ante cambios significativos respecto de la línea base de cada estación.
4. Registre el mantenimiento y los cambios de configuración.
5. Excluya o reduzca el peso de los canales inadecuados en el procesamiento en lugar de ocultar los problemas.
6. Vuelva a validar después de una reubicación, un cambio de firmware, trabajos en la alimentación o un cambio de antena.

## Calidad de los datos con los sensores Grillo

- **Salud y disponibilidad:** Grillo Cloud muestra para cada sensor su estado en línea, su último reporte, la señal, la alimentación y un [historial de conectividad](/es/dashboard/sensors/sensor-details#conectividad) con las interrupciones y los reinicios. Úselo para distinguir entre «el sensor se detuvo» y «la ruta de los datos se detuvo».
- **Formas de onda:** Grillo Cloud muestra una forma de onda y un espectrograma en vivo, y las formas de onda registradas con sus huecos marcados. Puede [descargar las muestras](/es/dashboard/data/waveforms) para sus propios análisis.
- **Sincronización:** Grillo Pulse ajusta su reloj por GNSS o por la hora de red (NTP), y Grillo One por la hora de red (NTP). Los datos registrados en los primeros minutos después del encendido, antes de que se ajuste el reloj, pueden tener la hora incorrecta.
- **Valores:** las formas de onda en Grillo Cloud son cuentas brutas, no movimiento del suelo calibrado. Conviértalas con la respuesta del instrumento antes de comparar amplitudes entre tipos de sensores.

Para espectros calibrados, estadísticas de completitud y un análisis detallado de la calidad, use su propio software sismológico con los datos descargados, o [envíe los datos a su propio servidor](/es/dashboard/data/data-server).

## Lecturas adicionales

- [EarthScope: MUSTANG Quality Assurance](https://service.iris.edu/mustang/)
- [Ubicación de los sensores](/es/concepts/sensor-placement)
- [Solución de problemas de Pulse](/es/hardware/grillo-pulse/troubleshooting)
- [Solución de problemas de Grillo One](/es/hardware/grillo-one/setup#solución-de-problemas)
