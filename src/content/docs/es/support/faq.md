---
title: Preguntas frecuentes
---

## Cuentas y acceso

### ¿Dónde inicio sesión?

En [cloud.grillo.io](https://cloud.grillo.io), para todos los sensores Grillo. Los kits Grillo Slide están en un proyecto con el [plan Landslide](/es/dashboard/landslide).

### ¿Cómo obtengo una cuenta?

Por invitación. Grillo crea su proyecto y le invita por correo electrónico; regístrese con la dirección a la que se envió la invitación. Consulte [Crear una cuenta](/es/dashboard/account/creating-account).

### ¿Cómo agrego a un colega o cambio el rol de alguien?

Pídalo al soporte de Grillo. Los proyectos, las personas y los roles los gestiona Grillo, no se gestionan en el panel. Consulte [Agregar colegas](/es/dashboard/organizations/managing-members).

### ¿Qué plan necesito?

**Structural** para edificios e infraestructuras: los sensores registran cuando el sacudimiento supera un umbral, y Grillo le envía un correo cuando alcanza un nivel de alerta. **Network** para redes sísmicas que hacen su propio procesamiento: datos continuos, descarga de formas de onda y un flujo en tiempo real. **Seismic** añade la detección automática de sismos y un catálogo de eventos. **Enterprise** está pensado para sistemas nacionales y alerta temprana. Consulte [Planes](/es/dashboard/plans).

## Configurar los sensores

### ¿Qué es un Device ID?

Para Pulse y One, el identificador hexadecimal de 12 caracteres en mayúsculas que aparece en la etiqueta del sensor, por ejemplo `A0B1C2D3E4F5`. El código QR de la etiqueta contiene el mismo ID. Los dispositivos Slide llevan un ID que empieza por `slide-`.

### ¿Qué diferencia hay entre vincular y conectar?

**Vincular** agrega un sensor a su proyecto en Grillo Cloud, usando su Device ID o su código QR. **Conectar** le da al sensor su enlace Ethernet, Wi-Fi o celular. Un sensor vinculado aparece fuera de línea hasta que se alimenta y se conecta.

### ¿Tengo que configurar un APN?

- **Grillo Pulse Cellular:** no, si su pedido incluye una SIM de Grillo; Grillo la instala y la configura. De lo contrario, contacte al soporte de Grillo antes de instalar la suya.
- **Grillo Slide:** sí, en la base, con la aplicación Grillo Field. Consulte [Instalar la SIM y configurar el APN](/es/hardware/grillo-slide/sim-and-apn).

### ¿Cómo se alimenta cada sensor?

- **Grillo Pulse:** 12 V CC a través de su conector de alimentación M12. No tiene panel solar ni batería integrados; en un sitio sin red eléctrica, aliméntelo con un kit solar de Grillo, o con su propio controlador de carga solar y una batería que suministren 12 V CC. Sus puertos USB solo transportan datos y no pueden alimentar el sensor.
- **Grillo One:** USB-C, 5 V. Es su única entrada de alimentación.
- **Grillo Slide:** batería interna con entrada solar.

### ¿La aplicación Grillo Field está disponible para iPhone?

Todavía no. Grillo Field ya está disponible para Android, y la versión para iPhone llegará pronto.

## Solución de problemas

### ¿Por qué mi sensor está fuera de línea?

Un sensor está en línea cuando Grillo Cloud ha recibido de él un reporte de estado en los últimos 2,5 minutos. Compruebe que está en el proyecto correcto y luego revise la alimentación y la conexión. Siga [Verificar el estado del sensor](/es/dashboard/sensors/sensor-status).

### Mi Grillo One está en línea pero no envía datos

Un Grillo One solo envía datos sísmicos después de ser vinculado y de recibir su código de estación. Compruebe que esté [vinculado](/es/dashboard/sensors/adding-sensor) en el proyecto correcto y espere un minuto.

### ¿Dónde está la luz de estado del Pulse?

En el extremo de los conectores, junto a la toma GNSS. Consulte [Luz de estado](/es/hardware/grillo-pulse/troubleshooting#luz-de-estado) para saber qué significan sus colores, y use Grillo Cloud para ver los detalles.

### Tengo un Grillo One antiguo que no se conecta

Puede que tenga un firmware antiguo. Consulte [Sensores antiguos](/es/hardware/grillo-one/setup#sensores-antiguos).

### ¿Cómo vuelvo a levantar la posición de una base Slide?

Quite la tapa de la base y presione **RESET**. La base también levanta su posición cada vez que se enciende. Consulte [Levantar la posición de la base](/es/hardware/grillo-slide/installation#hacer-el-levantamiento-de-la-base).

## Datos y firmware

### ¿Puedo descargar mis datos sísmicos?

En los planes Structural, Seismic y Enterprise, sí: abra **Waveforms**, elija la estación, los canales y la ventana, y seleccione **Download** para obtener miniSEED o CSV. Consulte [Ver y descargar formas de onda](/es/dashboard/data/waveforms). En el plan Network, sus sensores [envían sus datos a su propio servidor](/es/dashboard/data/data-server), donde la herramienta de código abierto [coap2seis](https://github.com/grillo/coap2seis) de Grillo puede pasarlos a Earthworm o escribirlos en miniSEED.

Para Slide, descargue la tabla de movimiento en CSV desde [Movimiento](/es/dashboard/landslide/movement), y los archivos GNSS brutos desde [Datos brutos](/es/dashboard/landslide/raw-data).

### ¿Puedo actualizar el firmware a distancia?

- **Grillo One** y las unidades **Pulse** anteriores con firmware 1.x: sí, desde [Grillo Cloud](/es/dashboard/sensors/firmware-updates).
- **Grillo Pulse actual:** todavía no; Grillo lo actualiza por usted.
- **Grillo Slide:** sí, por aire: la base por LTE y los rovers a través de la base. Grillo gestiona las actualizaciones. Consulte [Actualizaciones de firmware](/es/dashboard/landslide#actualizaciones-de-firmware).

### ¿Hay una API pública?

En el plan Enterprise, sí. Grillo Cloud tiene una [Data API](/es/dashboard/data/api) de solo lectura para sensores, reportes de estado, eventos y disparos, con claves emitidas por el soporte de Grillo.

### ¿El mapa en vivo es una alerta sísmica oficial?

No. En el modo Live muestra las detecciones reales de su proyecto, y en el modo Simulation, un sismo ficticio. Ninguno de los dos es un servicio público de alerta. Consulte [Mapa en vivo](/es/events/live-map).

### ¿Grillo Slide envía alertas de deslizamiento?

Todavía no. Consulte el movimiento en el panel e interprételo con un especialista en geotecnia. Consulte [Monitoreo de deslizamientos con GNSS](/es/concepts/landslide-monitoring).

## Obtener ayuda

Use el chat de este sitio, o consulte [Contactar al soporte](/es/support/contact).
