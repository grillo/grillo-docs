---
title: Grillo One
---

Grillo One es un sensor sísmico de movimiento fuerte con un acelerómetro MEMS triaxial. Se conecta por Ethernet o Wi-Fi y se alimenta a través de su puerto USB-C. Su hardware y su software son de código abierto; es el mismo dispositivo que se utiliza en el proyecto OpenEEW.

## De un vistazo

| | |
|---|---|
| Sensor | Acelerómetro MEMS triaxial |
| Canales | `HNZ`, `HNN`, `HNE` a 125 muestras por segundo |
| Conectividad | Ethernet, o Wi-Fi (2,4 GHz) si no hay ningún cable Ethernet conectado al arrancar |
| Alimentación | USB-C, 5 V. El USB-C es la única entrada de alimentación. |
| Sincronización | Hora de red (NTP) |
| Luces de estado | Tres luces de color: Network, Sensor y Data. Consulte [Luces de estado](/es/hardware/grillo-one/setup#luces-de-estado). |
| Firmware | Actualizado de forma remota [por el soporte de Grillo](/es/dashboard/sensors/firmware-updates). Última versión: 1.0.1. Consulte [Firmware](/es/hardware/grillo-one/setup#actualizaciones-de-firmware). |
| Se gestiona en | [Grillo Cloud](/es/dashboard) |

Grillo One no tiene geófono, GNSS, batería ni módem celular. Para esas funciones, consulte [Grillo Pulse](/es/hardware/grillo-pulse).

## Pasos de configuración

1. [Registre el sensor](/es/dashboard/sensors/adding-sensor) en Grillo Cloud con su ID del dispositivo (Device ID).
2. [Conéctelo e instálelo](/es/hardware/grillo-one/setup).
3. [Compruebe que está en línea](/es/dashboard/sensors/sensor-status).

Regístrelo antes de conectarlo o poco después. Un Grillo One envía informes de estado en cuanto está en línea, pero solo empieza a enviar datos sísmicos una vez registrado y después de recibir su código de estación de Grillo Cloud.

## ID del dispositivo

El ID del dispositivo (Device ID) tiene 12 caracteres hexadecimales en mayúsculas, por ejemplo `A0B1C2D3E4F5`. Está impreso en la etiqueta del sensor. Anótelo antes de montar el sensor.
