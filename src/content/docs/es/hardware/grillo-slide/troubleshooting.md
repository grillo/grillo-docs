---
title: Solución de problemas de Grillo Slide
sidebar:
  label: Solución de problemas
---

Los dispositivos Slide están en reposo entre ciclos, así que la mayoría de las comprobaciones implican esperar a la siguiente franja de 6 horas: 00:00, 06:00, 12:00 o 18:00 UTC.

## Aplicación Grillo Field

| Problema | Qué hacer |
|---|---|
| El código QR no se escanea | Seleccione **Enter code manually** y escriba el ID `slide-…` impreso en la etiqueta. |
| La aplicación no se conecta a la base | Apague y encienda la base y, en los 10 segundos siguientes al encendido, mantenga pulsado el botón **SETUP** (en la placa, debajo del portabaterías, con la tapa quitada) durante 2 segundos. El Bluetooth permanece activo durante 2 minutos. Mantenga el teléfono cerca, con el Bluetooth activado y los permisos de la aplicación concedidos. |
| «Nothing is available for your account» | Ha iniciado sesión con una cuenta que no tiene acceso al kit. Compruebe la dirección de correo electrónico o contacte con el soporte de Grillo. |
| La aplicación no está en la tienda de su teléfono | Por ahora Grillo Field está disponible para Android y se instala desde el enlace que le envía Grillo. La versión para iPhone llegará pronto. |

## No llega nada al panel

1. Espere a que pase la siguiente franja de 6 horas y actualice.
2. Compruebe que la base tiene alimentación y que su panel solar está conectado.
3. Compruebe que la SIM está activa, tiene datos y tiene cobertura en la base.
4. [Vuelva a configurar el APN](/es/hardware/grillo-slide/sim-and-apn). Un APN incorrecto impide todas las subidas y no se puede corregir a distancia.

Si la base no puede subir datos, las lecturas de los rovers tampoco llegan al panel.

## Falta un rover o va con retraso

- Compruebe su alimentación y su panel solar.
- Compruebe que su antena GNSS está conectada.
- Compruebe que está al alcance de radio de la base o de otro rover. Pruebe a acercarlo durante un ciclo para confirmarlo.
- Si encendió los dispositivos en el orden incorrecto, espere a la siguiente franja. Todos los dispositivos vuelven a coincidir en la siguiente marca de 6 horas.

## Un rover envía informes pero no muestra valor de desplazamiento

El rover llegó a la base pero no obtuvo una posición precisa en ese ciclo. Deja de intentar obtener una posición precisa al cabo de 7 minutos.

- Dé a su antena una vista más despejada del cielo.
- Compruebe que la base también tiene una vista despejada del cielo; los rovers dependen de sus correcciones.
- Mire el siguiente ciclo. Una sola posición precisa fallida no es una avería.

## El desplazamiento parece incorrecto

- **Todos los rovers saltaron la misma cantidad:** la base o su antena se movió. Vuelva a colocarla o fíjela en su sitio, quite la tapa y pulse el botón **RESET** de la base para [hacer de nuevo el levantamiento](/es/hardware/grillo-slide/installation#hacer-el-levantamiento-de-la-base), y luego [restablezca la línea base](/es/dashboard/landslide/sensors#restablecer-la-línea-base-de-un-rover) de cada rover.
- **Un solo rover saltó:** compruebe su soporte y su antena, y luego restablezca la referencia de ese rover.
- **Las lecturas se dispersan uno o dos centímetros:** es normal en lecturas individuales. Observe la tendencia a lo largo de varios días.

## Contactar con el soporte

[Contacte con el soporte de Grillo](/es/support/contact) indicando:

- El ID `slide-…` de la etiqueta del dispositivo
- Los nombres de su proyecto y de su red
- La hora del último informe en el panel
- Su proveedor de SIM y el APN, para problemas de la base
- Fotografías de la instalación
