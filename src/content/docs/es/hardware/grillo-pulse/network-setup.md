---
title: Conectar un Grillo Pulse
sidebar:
  label: Conectividad
---

Cada Pulse usa una sola conexión, determinada por su versión. Consulte su pedido o la etiqueta de la caja.

## Pulse Cellular

Pulse Cellular se conecta por LTE. Si su pedido incluye una SIM de Grillo, Grillo la instala y la configura, y usted no necesita introducir ningún APN ni ningún otro ajuste.

1. Enrosque la antena GNSS tipo disco en la toma SMA marcada `gps`. La antena celular está integrada, así que no hay nada más que montar.
2. Compruebe que hay cobertura móvil en el punto de instalación.
3. Conecte 12 V CC al conector de alimentación M12, con el cable de alimentación M12 a CC.

La primera conexión puede tardar hasta 5 minutos. Consulte [Celular y SIM](/es/hardware/grillo-pulse/sim-card-setup) para los detalles de cobertura y de la SIM.

## Pulse Ethernet

Pulse Ethernet se conecta a una red cableada 10/100.

1. Conecte el cable M12 a Ethernet al conector Ethernet M12 y apriételo por completo. Conecte el otro extremo a su red.
2. Para usar la sincronización GNSS, enrosque la antena GNSS tipo disco en el conector GNSS SMA.
3. Conecte 12 V CC al conector de alimentación M12, con el cable de alimentación M12 a CC. Si su Pulse Ethernet tiene la opción PoE, puede alimentarlo en su lugar por el cable de red, desde un switch o un inyector PoE.

La red debe:

- Asignar automáticamente una dirección al sensor (DHCP)
- Permitir UDP saliente a los puertos 5683 (informes de estado) y 5684 (datos sísmicos)
- Permitir NTP saliente (puerto UDP 123), que el sensor puede usar para ajustar su reloj

No se necesitan puertos entrantes ni redirección de puertos. Pulse Ethernet suele estar en línea en menos de un minuto.

## Wi-Fi

Ambas versiones tienen hardware Wi-Fi, pero el sensor usa su conexión celular o Ethernet. Los clientes no pueden configurar el Wi-Fi.

## Adónde van los datos

De forma predeterminada, un Pulse envía sus datos sísmicos a Grillo. Puede [verlos y descargarlos](/es/dashboard/data/waveforms) en Grillo Cloud. Para recibir los datos en su propio servidor, consulte [Enviar datos a su propio servidor](/es/dashboard/data/data-server). Es un ajuste del proyecto en Grillo Cloud; no cambia nada en el sensor.

## Prueba de aceptación

La conexión funciona cuando Grillo Cloud muestra el sensor **online**, con un **Last SOH** reciente y el tipo de conexión esperado.
