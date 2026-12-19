---
title: Grillo Pulse
---

Grillo Pulse es un sensor sísmico con dos sensores en una misma caja: un geófono para sismos pequeños y lejanos y un acelerómetro para sacudidas fuertes. Envía sus datos en tiempo real por red celular o Ethernet.

:::caution[Aliméntelo con 12 V CC, no por USB]
Grillo Pulse funciona con 9–16 V CC (12 V nominales) a través de su conector de alimentación M12 o, en Pulse Ethernet con la opción PoE, por su cable Ethernet. Sus puertos USB solo transmiten datos y no pueden alimentar el sensor. No use los puertos USB, salvo que el soporte de Grillo se lo pida.
:::

## De un vistazo

| | |
|---|---|
| Geófono | 4,5 Hz vertical, convertidor de 32 bits, 100 muestras por segundo. Respuesta plana de 0,7 a 43 Hz tras la corrección. Canal `EHZ`. |
| Acelerómetro | MEMS triaxial, ±2, ±4 o ±8 g, configurable de forma remota. Canales `HNZ`, `HNN`, `HNE` a 125 muestras por segundo. |
| Conectividad | **Pulse Cellular:** LTE Cat 1, con respaldo 2G. **Pulse Ethernet:** Ethernet cableado 10/100 mediante un conector M12. |
| Alimentación | 9–16 V CC (12 V nominales), a través del conector de alimentación M12 de 4 pines. Sin panel solar ni batería integrados. Pulse Ethernet también puede alimentarse por su cable Ethernet (PoE), como opción. |
| Conectores | Alimentación M12 y antena GNSS SMA en ambas versiones, y además Ethernet M12 en Pulse Ethernet. Pulse Cellular tiene una antena celular integrada. Consulte [Contenido de la caja](/es/hardware/grillo-pulse/whats-in-the-box). |
| Sincronización | GNSS, u hora de red (NTP) |
| Caja | Carcasa de plástico IP67 sobre una placa base de acero, de 194 × 103 mm y 52,5 mm de alto. |
| Luz de estado | En el extremo de los conectores. Consulte [Luz de estado](/es/hardware/grillo-pulse/troubleshooting#luz-de-estado). |
| Se gestiona en | [Grillo Cloud](/es/dashboard) |
| Ficha técnica | [Ficha técnica de Grillo Pulse (PDF, en inglés)](https://grillo.io/assets/datasheets/grillo-pulse-datasheet.pdf): umbral de detección, ruido propio, nivel de saturación y rango dinámico |

## Dos versiones

Las dos versiones son el mismo sensor con una conexión diferente. Consulte su pedido o la etiqueta de la caja para saber cuál tiene. Pulse Ethernet tiene tres tomas en el extremo de los conectores, marcadas `gps`, `eth` y `dc 12v`; Pulse Cellular no tiene la toma `eth`.

- **Pulse Cellular** se conecta por la red móvil. Úselo donde haya cobertura móvil y no haya red cableada. Consulte [Celular y SIM](/es/hardware/grillo-pulse/sim-card-setup).
- **Pulse Ethernet** se conecta a una red cableada. Úselo donde tenga un puerto de red y quiera una conexión fija. Consulte [Conectividad](/es/hardware/grillo-pulse/network-setup).

## Secuencia de instalación

1. [Revise el contenido de la caja](/es/hardware/grillo-pulse/whats-in-the-box) y anote el ID del dispositivo (Device ID).
2. [Regístrelo en Grillo Cloud](/es/hardware/grillo-pulse/provisioning).
3. [Pruébelo en el banco](/es/hardware/grillo-pulse/quick-start): alimentación, conexión y en línea en Grillo Cloud.
4. [Instálelo en el sitio](/es/hardware/grillo-pulse/physical-installation).
5. [Compruebe que está en línea](/es/dashboard/sensors/sensor-status) antes de irse.

## La configuración está completa cuando

En Grillo Cloud:

- El ID del dispositivo y el código de estación son correctos.
- El sensor está **online** y **Last SOH** es reciente.
- El tipo de conexión coincide con la versión: celular o Ethernet.
- Las coordenadas y el nombre de la ubicación son correctos.

## Alimentación autónoma

Pulse se alimenta con 12 V CC en su conector de alimentación M12. No tiene panel solar ni batería integrados. Para un sitio sin red eléctrica, conecte un kit solar, es decir, un panel solar y una batería que suministran 12 V CC. Grillo ofrece dos:

- **Para registro continuo**, cuando el sensor registra y envía datos todo el tiempo.
- **Para registro por disparo**, cuando el sensor registra al activarse un disparo, por ejemplo en la monitorización de la salud estructural.

Pregunte a Grillo qué kit se adapta a su sitio, o use su propio regulador de carga solar y una batería que suministren 12 V CC estables.

:::note[Unidades Pulse anteriores]
Esta guía trata del Grillo Pulse actual. Las unidades instaladas antes de 2026 usan hardware y firmware diferentes. Si se ocupa de una de ellas, [contacte con el soporte de Grillo](/es/support/contact) para conocer sus procedimientos.
:::
