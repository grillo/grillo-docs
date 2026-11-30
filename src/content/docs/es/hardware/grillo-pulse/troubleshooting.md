---
title: Solución de problemas de Grillo Pulse
sidebar:
  label: Solución de problemas
---

Empiece por Grillo Cloud: es la única forma de comprobar un Pulse desde fuera, porque las luces de estado están dentro de la caja. No abra, restablezca ni recablee el sensor, salvo que el soporte de Grillo se lo pida.

## Luces de estado

Grillo Pulse tiene tres luces de estado en su placa de circuito. No se ven con la caja cerrada, así que solo son útiles si el soporte de Grillo le pide que la abra.

| Luz | Significado |
|---|---|
| **Verde** encendida | La conexión celular o Ethernet está activa |
| **Roja** encendida | Falló la conexión. El sensor sigue reintentando. |
| Verde y roja apagadas | El sensor está arrancando o todavía se está conectando |
| **Blanca** parpadeando | Se están enviando datos. Cada parpadeo es un paquete. |

Un sensor en buen estado muestra la verde encendida y la blanca parpadeando de forma regular.

## Recopilar información

Antes de contactar con el soporte, anote:

- El ID del dispositivo (Device ID), y si es un Pulse Cellular o un Pulse Ethernet
- La versión de firmware que muestra Grillo Cloud
- El proyecto y el código de estación
- El estado y el **Last SOH** en Grillo Cloud
- El tipo de conexión y la intensidad de la señal, si se muestran
- Los cambios recientes en el sitio: red, alimentación o traslado del sensor
- Fotografías de la instalación y de la etiqueta

## El sensor no aparece en Grillo Cloud

1. Seleccione el proyecto correcto en el selector de proyectos.
2. Filtre por ID del dispositivo y por código de estación.
3. Confirme que el sensor [está vinculado](/es/hardware/grillo-pulse/provisioning).
4. Si al vincularlo Grillo Cloud indica que el ID no está en el inventario de Grillo, revise los 12 caracteres de la etiqueta. Si sigue sin encontrarse, contacte con el soporte.

## El sensor está fuera de línea

1. Revise **Last SOH** y el [historial de conectividad](/es/dashboard/sensors/sensor-details#conectividad) del sensor para ver cuándo dejó de enviar informes y si ha sufrido cortes.
2. Compruebe que el cable de alimentación M12 está conectado y apretado, y que la fuente de 12 V CC o el kit solar tiene energía.
3. Compruebe la conexión:
   - Pulse Cellular: compruebe que la antena celular está en el conector celular SMA, y la cobertura móvil en el sitio.
   - Pulse Ethernet: compruebe que el cable está bien encajado a través de la entrada estanca, que el puerto está activo y que la red asigna direcciones por DHCP.
4. Pulse Ethernet en una red gestionada: compruebe que está permitido el UDP saliente en los puertos 5683 y 5684. Consulte al administrador de red.
5. Reinicie el sensor: desconecte el cable de alimentación M12, espere 30 segundos y vuelva a conectarlo.
6. Espere hasta 5 minutos (celular) o 1 minuto (Ethernet) y luego actualice Grillo Cloud.
7. Contacte con el soporte si sigue fuera de línea.

## La ubicación o la estación son incorrectas

Abra el sensor en Grillo Cloud, seleccione **Edit**, corrija el nombre, el sitio o la posición, y guarde. Consulte [Editar un sensor](/es/dashboard/sensors/configuring-sensor). Para cambiar el código de estación, contacte con el soporte. La orientación física debe corregirse en la propia instalación.

## Datos ruidosos o inverosímiles

- Si el canal del geófono (`EHZ`) está plano o falta mientras los canales del acelerómetro parecen normales, compruebe que el geófono está conectado a su conector de la placa de circuito. Consulte [Inicio rápido de Pulse](/es/hardware/grillo-pulse/quick-start#3-conectar-el-geófono).

- Compruebe que la caja está montada de forma rígida, vertical y nivelada.
- Busque fijaciones sueltas, o cables que toquen o tiren de la caja.
- Anote la maquinaria, el tráfico, el viento y las personas cercanas.
- Revise el exterior de la caja en busca de daños o señales de entrada de agua.
- Contacte con el soporte enviando fotografías de la instalación y las horas en que vio el problema.

## Actualizaciones de firmware y restablecimiento

El Grillo Pulse actual todavía no se puede actualizar desde Grillo Cloud; Grillo lo actualiza por usted. Consulte [Actualizar el firmware](/es/dashboard/sensors/firmware-updates).

No abra la caja, no conecte USB ni intente un restablecimiento de fábrica, salvo que el soporte de Grillo se lo pida.

[Contactar con el soporte →](/es/support/contact)
