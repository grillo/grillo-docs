---
title: Exportar datos de Slide
sidebar:
  label: Exportar datos
---

Puede descargar sus lecturas como archivos y solicitar observaciones GNSS brutas para procesarlas usted mismo.

## Exportar lecturas

![La página Exports con las opciones de sitio y de conjunto de datos (datos de demostración)](/img/screenshots/slide-exports.png)

1. Abra **Exports**, o seleccione **Export data** en la página de un sitio.
2. En **Export from**, elija **A sensor group or device**, **A site** o **Export a whole project instead**. Para un grupo de sensores, exporte todos sus dispositivos o elija uno.
3. Elija qué exportar:

   | Conjunto de datos | Contenido | Formatos |
   |---|---|---|
   | Measurements | Desplazamiento este, norte y vertical en mm, calidad de la posición, referencia, batería | CSV, JSON |
   | Movement and GNSS history | Desplazamiento, más los satélites y los detalles de las correcciones | CSV, JSON |
   | Battery and power history | Tensión de la batería en reposo y bajo carga, modo de alimentación | CSV, JSON |
   | Connection history | Señal de la malla y señal móvil, ciclos perdidos | CSV, JSON |
   | Device list | ID, nombres y funciones de los dispositivos | CSV, JSON |
   | Latest locations | La última posición de cada dispositivo | GeoJSON, JSON |
   | Calculated outlooks | Previsiones que Grillo calcula a partir de las lecturas, como la batería y el próximo informe | CSV, JSON |

4. Si lo desea, defina **From** y **Before** para limitar el periodo. Las horas están en su hora local.
5. Seleccione **Estimate and request export**. La página muestra las filas y el tamaño estimados.
6. Cuando la exportación esté lista, seleccione **Download data**.

Cada exportación incluye un manifiesto que registra lo que se incluyó y un SHA-256 del contenido.

En **Advanced options** puede elegir exactamente qué columnas incluir. **Reset to default fields** restaura el conjunto estándar. El enlace **API / field dictionary** describe cada columna.

Si la página indica que su cuenta no tiene permiso para exportar, pida a Grillo que lo active.

## Archivos de medición originales

Cada lectura del panel procede de un informe que subió la base. Para descargar ese informe tal como se recibió, abra las lecturas de un dispositivo, seleccione **Open immutable source batch** y luego **Download data**. El archivo está en CBOR o JSON. **Copy API request** le da la misma solicitud para sus propias herramientas. Esto requiere permiso para exportar datos técnicos.

## Observaciones GNSS brutas

Para un procesamiento independiente, los dispositivos pueden registrar observaciones GNSS brutas y subirlas como archivos RTCM3.

### Solicitar observaciones brutas

1. Abra el sitio y elija el grupo de sensores.
2. Despliegue **Raw observations** en la página del sitio.
3. Marque los dispositivos desde los que registrar. Incluya la base y al menos un rover si piensa posprocesar una línea base.
4. Elija cuánto tiempo permanece activa la solicitud: 1, 2, 6 o 24 horas.
5. Confirme la solicitud.

La base recoge la solicitud en su siguiente subida y los rovers en el ciclo posterior, así que los archivos empiezan a llegar en un plazo de dos ciclos. Con un ciclo de 6 horas, elija una duración suficiente para cubrir los ciclos que desea.

Cada dispositivo registra un archivo por ciclo, de hasta unos 2 minutos de duración. Registrar datos brutos nunca sustituye la lectura normal de ese ciclo.

Para detenerla antes, seleccione **Cancel request**.

### Descargar los archivos

Abra los detalles de un dispositivo y seleccione la pestaña **Raw files** y luego **Download RTCM3**.

### Posprocesar los archivos

Los archivos contienen observaciones RTCM3 MSM y no incluyen efemérides. Para procesar un par base-rover también necesita un archivo de efemérides transmitidas de ese día, por ejemplo el archivo diario del [IGS](https://igs.org/data/).

Con RTKLIB:

1. Convierta cada archivo `.rtcm3` en observaciones RINEX con `convbin`.
2. Ejecute `rnx2rtkp` en modo estático con el archivo del rover, el archivo de la base y las efemérides transmitidas.
3. Establezca la posición de la base a partir del mensaje 1005 del archivo de la base.

Use archivos del mismo ciclo para la base y el rover.
