---
title: Redes sísmicas
---

Una red sísmica combina las observaciones de varias estaciones para detectar, ubicar y caracterizar sismos en una zona.

## Por qué importan varias estaciones

Una sola estación puede registrar el movimiento del suelo, pero una sola forma de onda normalmente no permite determinar un origen único del sismo. Una red compara los tiempos de llegada y las amplitudes entre estaciones.

Varias estaciones ayudan a un sistema de procesamiento a:

- Distinguir el ruido local de las señales observadas en toda una zona
- Asociar llegadas al mismo sismo
- Estimar la hora de origen, la latitud, la longitud y la profundidad
- Estimar la magnitud a partir de mediciones a distintas distancias
- Seguir funcionando cuando fallan estaciones o enlaces individuales

Más estaciones no producen automáticamente mejores resultados. El ruido del sitio, la sincronización, la calibración, la disponibilidad, la telemetría y la distribución geográfica influyen en el rendimiento de la red.

## Geometría de la red

Las estaciones deben ofrecer una cobertura útil alrededor de los sismos y de los activos de interés. Una red concentrada a un solo lado de un evento suele acotar su ubicación peor que unas estaciones distribuidas a su alrededor.

El diseño depende del objetivo:

- **La catalogación regional** prioriza una cobertura geográfica amplia y estable.
- **Los estudios de sismicidad local** suelen requerir estaciones más próximas entre sí alrededor de una zona de interés.
- **La alerta sísmica temprana** prioriza la detección rápida cerca de las regiones fuente probables y una entrega confiable hacia las zonas expuestas.
- **El monitoreo estructural** coloca los instrumentos según la estructura y la pregunta de ingeniería, no solo según la geometría regional.

No existe un espaciado universal ni un número mínimo de estaciones. La geometría adecuada depende del tamaño y la profundidad esperados de los eventos, la atenuación, la geología local, el ruido ambiental, la sensibilidad de los sensores y el método de procesamiento. Valide un diseño propuesto con un sismólogo o un ingeniero de redes.

## Diversidad de estaciones

Una red puede combinar distintos instrumentos:

- Sismómetros de banda ancha para movimientos débiles y lejanos
- Geófonos de periodo corto para señales locales y regionales
- Acelerómetros de movimiento fuerte para sacudimientos mayores
- Estaciones de doble sensor como Grillo Pulse
- Estaciones de movimiento fuerte de bajo costo como Grillo One, útiles para densificar una red donde ya existen alimentación y conexión de red

Las redes mixtas pueden ampliar el rango dinámico y la cobertura, pero el procesamiento necesita metadatos de estación, nombres de canal, frecuencias de muestreo, orientación, sincronización y respuesta del instrumento correctos.

## Operar una red

Una operación confiable requiere algo más que instalar hardware:

1. Mantenga coordenadas, elevaciones e identificadores de estación exactos.
2. Monitoree la disponibilidad, la sincronización, la conectividad y la completitud de los datos de las estaciones.
3. Establezca una línea base de ruido después de la instalación.
4. Registre los cambios de hardware, firmware, orientación y sitio.
5. Investigue las interrupciones correlacionadas y los cambios en el rendimiento de la detección.
6. Pruebe toda la ruta, desde el sensor hasta el procesamiento de eventos y la entrega de alertas.

En Grillo Cloud, cada proyecto tiene un código de red FDSN, y los sensores vinculados pertenecen al proyecto. Esa agrupación administrativa ayuda a delimitar el acceso y el procesamiento, pero por sí sola no garantiza una geometría científicamente adecuada.

## Lecturas adicionales

- [USGS: Monitoring Earthquakes](https://www.usgs.gov/programs/earthquake-hazards/monitoring-earthquakes)
- [EarthScope Consortium: Seismic Instrumentation](https://www.earthscope.org/education-and-outreach/instrumentation/)
- [Códigos de red y de estación en Grillo Cloud](/es/dashboard/networks/creating-network)
- [Ubicación de los sensores](/es/concepts/sensor-placement)
- [Calidad de los datos](/es/concepts/data-quality)
