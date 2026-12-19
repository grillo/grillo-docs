---
title: "Contenido de la caja de Grillo Pulse"
sidebar:
  label: "Contenido de la caja"
---

Un Grillo Pulse se envía como el sensor dentro de su caja. Los cables, las antenas y los kits solares son accesorios, así que lo demás que llegue depende de su pedido. Compare el contenido de la caja con su lista de empaque antes de vincular o instalar el sensor.

## El sensor

Cada caja de Pulse contiene el sensor: una carcasa de plástico IP67 atornillada a una placa base de acero negra. El geófono, el acelerómetro y, en Pulse Cellular, la antena celular están todos dentro, conectados y listos. No necesita abrirlo.

Todo lo demás se conecta en el extremo de los conectores:

![El extremo de los conectores de Pulse: una toma SMA para la antena GNSS, la luz de estado, una toma Ethernet M12 y un conector M12 de 12 V CC, marcados gps, eth y dc 12v. Pulse Cellular no tiene la toma eth.](/img/products/grillo-pulse-connectors.webp)

| Conector | Pulse Cellular | Pulse Ethernet |
|---|---|---|
| M12 de 4 pines, alimentación (entrada de 9–16 V CC, 12 V nominales) | ✓ | ✓ |
| SMA, antena GNSS | ✓ | ✓ |
| M12, Ethernet | | ✓ |

La versión, Cellular o Ethernet, figura en su pedido y en la etiqueta de la caja.

## Accesorios

Los accesorios figuran por separado en su pedido. Si un artículo no está en su lista de empaque, no se pidió.

| Accesorio | Para | Función |
|---|---|---|
| Cable de alimentación M12 a CC | Ambas versiones | Conecta el conector de alimentación M12 a una fuente de 12 V CC o a un kit solar |
| Antena GNSS tipo disco | Ambas versiones | Se conecta al conector GNSS SMA, para la sincronización GNSS |
| Cable M12 a Ethernet | Pulse Ethernet | Conecta el conector Ethernet M12 a su red |
| Kit solar para registro continuo | Ambas versiones | Panel solar y batería para un sensor autónomo que registra todo el tiempo |
| Kit solar para registro por disparo | Ambas versiones | Panel solar y batería para un sensor autónomo que registra al activarse un disparo, por ejemplo en la monitorización de la salud estructural |

Si su pedido incluye una SIM de Grillo y un plan de datos, Grillo instala y configura la SIM antes del envío. Consulte [Celular y SIM](/es/hardware/grillo-pulse/sim-card-setup).

La tornillería de montaje no está incluida, salvo que figure en su lista de empaque.

## Qué comprobar

1. La carcasa, la placa base, los conectores y los accesorios no están dañados.
2. Sabe qué versión es: **Pulse Cellular** o **Pulse Ethernet**.
3. El ID del dispositivo (Device ID) de 12 caracteres está en la etiqueta, por ejemplo `A0B1C2D3E4F5`. El código QR de la etiqueta contiene el mismo ID.
4. Todos los accesorios de su lista de empaque están en la caja.

Fotografíe la etiqueta y el código QR antes de la instalación. Una vez montado el sensor, puede ser difícil acceder a la etiqueta.

## Deténgase y contacte con el soporte si

- No puede saber qué versión es.
- Un conector o un cable no coincide con su etiqueta.
- La carcasa, la placa base o la junta de un conector está dañada.
- El ID del dispositivo falta o es ilegible.
- Falta algo de su lista de empaque.

Siguiente paso: [vincular el sensor a Grillo Cloud](/es/hardware/grillo-pulse/provisioning).
