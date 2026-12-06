---
title: Datos brutos
---

**Raw data** le permite registrar observaciones GNSS brutas de la base y de los rovers que elija, y descargarlas para posprocesarlas con sus propias herramientas.

![La página Raw data: el formulario de solicitud a la izquierda, una solicitud registrando y la lista de archivos con sus comprobaciones (datos de demostración)](/img/screenshots/cloud/landslide-raw.png)

## Solicitar datos brutos

Los propietarios y administradores pueden hacer una solicitud. Los demás roles pueden consultar las solicitudes y descargar los archivos.

1. En **Devices**, marque los rovers que quiere registrar. La base siempre se incluye: un archivo de rover necesita el archivo de la base del mismo ciclo. También puede empezar desde la página de un rover con **Request raw data**.
2. En **Keep recording for**, elija **Next cycle**, **24 h**, **7 d** o **30 d**.
3. Seleccione **Request for N devices**. Para 7 d o 30 d, confirme.

:::caution[Las solicitudes largas gastan batería]
En cada ciclo de una solicitud, la base y los rovers elegidos permanecen despiertos con los datos móviles activos entre 1 y 5 minutos más, cuatro veces al día. Una solicitud de 7 días cubre 28 ciclos y una de 30 días 120, así que sus baterías se agotan antes. Para registrar más de 30 días, haga una nueva solicitud cuando termine la anterior.
:::

El formulario también muestra:

| Fila | Significado |
|---|---|
| **Format** | RTCM3 MSM, hasta 115 s por archivo |
| **First file** | El ciclo del que llegarán los primeros archivos |
| **Today** | Cuánto se ha usado de la cuota diaria de 32 MiB de la red |

La base recoge una solicitud en su siguiente subida y los dispositivos registran en el ciclo siguiente, así que los primeros archivos llegan en dos ciclos como máximo. Registrar datos brutos nunca sustituye a la lectura normal de ese ciclo.

Una solicitud nueva sustituye a la que está abierta.

### La solicitud abierta

Una línea sobre los archivos muestra la solicitud abierta y su estado: **waiting for base**, **recording**, **done** o **cancelled**, con los dispositivos, hasta cuándo registra y cuántos archivos han llegado. Los propietarios y administradores pueden seleccionar **Cancel request** en cualquier momento.

## Archivos

Cada dispositivo registra un archivo por ciclo. La lista muestra, para cada archivo:

| Columna | Significado |
|---|---|
| **Cycle (UTC)** | El ciclo en que se registró |
| **Device** | El dispositivo y su rol |
| **Size**, **Epochs**, **Length** | El tamaño del archivo, las épocas de observación y los segundos registrados |
| **Constellations** | Los sistemas de satélites del archivo |
| **Check** | **complete**, o lo que falta: **no base file this cycle**, o huecos en las épocas |
| **Download** | El archivo `.rtcm3` |

Marque archivos y seleccione **Download N selected files as zip** para descargar varios a la vez. Un zip contiene como máximo 64 archivos; una selección mayor llega en varios zips. **Show older files** carga los anteriores.

## Posprocesamiento

Marque el archivo de la base de un ciclo y un archivo de rover del mismo ciclo. El panel **Post-processing** da entonces los comandos de RTKLIB para ese par:

1. `convbin` convierte cada archivo `.rtcm3` en observaciones RINEX.
2. `rnx2rtkp` procesa el rover respecto a la base.

Los archivos no llevan efemérides. Dé a `rnx2rtkp` el archivo de navegación transmitido del día desde su fuente habitual, por ejemplo el [IGS](https://igs.org/data/). La posición de la base está en el mensaje 1005 del archivo de la base.
