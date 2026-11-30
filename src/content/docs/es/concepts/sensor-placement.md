---
title: Ubicación de los sensores
---

Esta página trata sobre las estaciones sísmicas. Para Grillo Slide, consulte [Monitoreo de deslizamientos con GNSS](/es/concepts/landslide-monitoring).

Una estación sísmica debe medir el movimiento del suelo o de la estructura de interés y reducir al mínimo las vibraciones ajenas. El sitio correcto depende del instrumento y del objetivo del monitoreo.

## Elegir un sitio estable

Prefiera una ubicación con:

- Acoplamiento rígido a una losa de concreto, una cimentación, la roca firme o un pilar construido para ello
- Poca vibración de maquinaria, tráfico, puertas y pasos
- Temperatura estable y una protección adecuada para la caja
- Alimentación y comunicaciones confiables
- Acceso seguro para la inspección y el mantenimiento
- Bajo riesgo de inundación, manipulación indebida, daños en los cables u obstrucción de la antena

Las instalaciones en planta baja o en sótano suelen ser más representativas del movimiento del suelo que las de pisos superiores. Un sensor en un piso superior puede ser útil para la respuesta estructural, pero su forma de onda incluye el movimiento del edificio y debe documentarse como tal.

## Estudiar el ruido en lugar de usar distancias fijas

Las fuentes de vibración varían demasiado como para que una distancia de separación universal sirva. Una bomba pequeña unida rígidamente a la misma losa puede influir más que una máquina más grande situada más lejos, y el ruido de carreteras o vías férreas depende del terreno y del tráfico.

Estudie el sitio propuesto mientras las probables fuentes de ruido están activas. Tenga en cuenta:

- Los equipos de climatización, bombas, generadores, compresores y ascensores
- Los vehículos, las vías férreas, las obras y el tránsito de personas
- El viento que actúa sobre una caja, un poste, una antena o un cable suelto
- El flujo de agua, el impacto de la lluvia y la vegetación
- Los equipos eléctricos y las fuentes de alimentación deficientes

Si es posible, compare los sitios candidatos con mediciones de formas de onda o de espectros de ruido antes de la instalación permanente.

## Montar de forma rígida

- Limpie el material suelto de la superficie de montaje.
- Use herrajes de montaje adecuados para el sustrato.
- Evite el balanceo, el deslizamiento y la rotación.
- Evite que la tensión y el movimiento de los cables transmitan fuerza al sensor.
- Evite alfombras, espuma, paneles de piso técnico y postes flexibles, salvo que el objetivo del monitoreo lo requiera específicamente.
- Vuelva a revisar las fijaciones y la nivelación después de la instalación.

Para equipos al aire libre, use una base o un pilar estable y una instalación de caja aprobada para las condiciones locales de clima, drenaje y seguridad.

## Orientar y nivelar el instrumento

Siga la superficie de referencia y las marcas de los ejes del sensor y la caja que use.

- Un geófono vertical debe permanecer en posición vertical y nivelado dentro de su tolerancia especificada.
- Los ejes horizontales del acelerómetro deben tener una orientación registrada.
- Si los ejes no están alineados con el norte y el este geográficos, registre el azimut real para que los datos puedan interpretarse o rotarse correctamente.
- No deduzca la orientación a partir de un conector, porque la disposición de la placa y de la caja puede cambiar.

## Registrar los metadatos de la estación

En la instalación, registre:

- El Device ID y el código de estación
- Las coordenadas y la elevación
- La revisión del sensor y de la caja
- La superficie y el método de montaje
- La orientación de los ejes y la nivelación
- El piso o la ubicación en la estructura
- La disposición de la alimentación y las comunicaciones
- Las fuentes de ruido cercanas
- La fecha de instalación y fotografías

Actualice este registro cada vez que cambien el equipo o las condiciones del sitio.

## Verificar después de la instalación

Una estación no se da por aceptada solo porque aparezca en línea. Confirme que:

1. La telemetría actual llega al sistema previsto.
2. La sincronización y los metadatos de la estación son correctos.
3. Las formas de onda son continuas y verosímiles. Revíselas en la [vista en vivo](/es/dashboard/data/waveforms) de Grillo Cloud o en su propio sistema.
4. El ruido de fondo es adecuado para el objetivo del monitoreo.
5. La actividad local conocida se reconoce y no satura el canal.
6. La caja, los cables, las antenas y el montaje están bien sujetos.

## Guías relacionadas

- [Instalación física de Pulse](/es/hardware/grillo-pulse/physical-installation)
- [Instalación de Grillo One](/es/hardware/grillo-one/setup#montar-el-sensor)
- [Instalación de Grillo Slide](/es/hardware/grillo-slide/installation)
- [Calidad de los datos](/es/concepts/data-quality)
- [Solución de problemas de Pulse](/es/hardware/grillo-pulse/troubleshooting)
