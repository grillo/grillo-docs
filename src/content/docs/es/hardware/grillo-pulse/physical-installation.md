---
title: Instalar un Grillo Pulse
sidebar:
  label: Instalación física
---

Un sensor sísmico debe estar acoplado de forma rígida a una parte estable del terreno o de la estructura. La calidad del sitio suele importar más que pequeñas diferencias en las especificaciones del sensor.

## Elegir el sitio

Prefiera una ubicación que esté:

- Sobre una losa de hormigón, roca madre u otro elemento estructural rígido
- A nivel del suelo o cerca de él
- Lejos de maquinaria, bombas, equipos de climatización, puertas, carreteras y zonas de paso
- Protegida de inundaciones, agua estancada, golpes, manipulaciones y tensiones en los cables
- Accesible para el mantenimiento
- Adecuada para la conexión: cobertura móvil para Pulse Cellular (su antena está dentro de la carcasa, así que no dentro de una caja metálica), o un cable de red para Pulse Ethernet, y una vista despejada del cielo para la antena GNSS

Anote las fuentes de ruido ambiental inevitables.

## Preparar antes del montaje

1. Complete el [inicio rápido de Pulse](/es/hardware/grillo-pulse/quick-start).
2. Confirme que el sensor está registrado en el proyecto correcto.
3. Anote y fotografíe las etiquetas exteriores.
4. Confirme que la tornillería de montaje es adecuada para la superficie.
5. Tenga a mano cuatro pernos o anclajes M5 adecuados para la superficie.
6. Desconecte la alimentación antes de los trabajos de instalación.

## Montar y orientar

Atornille la placa base de acero plana sobre una superficie horizontal, con la carcasa hacia arriba. Tiene dos orificios de 5,5 mm en cada extremo, para pernos o anclajes M5.

![Grillo Pulse visto desde arriba: la carcasa mide 164 mm de largo y la placa base de acero 194 × 97 mm, con dos orificios de montaje en cada extremo. La marca de norte, un triángulo y la letra n, está en la parte superior, en la esquina del extremo opuesto a los conectores.](/img/products/grillo-pulse-top.webp)

- Limpie el material suelto de la superficie de montaje.
- Oriente hacia el norte la marca de norte de la parte superior de la carcasa (un triángulo y la letra `n`, en la esquina alejada de los conectores). El sensor refiere sus canales horizontales a esa marca.
- Compruebe con un nivel sobre la parte superior de la placa base que el sensor queda nivelado.
- Apriete los cuatro pernos para que la placa no pueda balancearse, deslizarse ni girar.
- Tienda los cables con alivio de tensión y un bucle de goteo cuando corresponda.
- Mantenga los cables de antena dentro de sus límites de curvatura y estanqueidad.

## Alimentación y estanqueidad

- Alimente el sensor con 9–16 V CC (12 V nominales) a través de su conector de alimentación M12 o, en Pulse Ethernet con la opción PoE, por su cable Ethernet.
- No abra ni modifique el sensor, salvo que el soporte de Grillo se lo pida.
- Asegúrese de que todos los conectores M12 y SMA estén completamente apretados.
- Coloque un tapón en cada toma que no use, y compruebe el alivio de tensión antes de dar alimentación.
- Tienda los cables de modo que el agua escurra de ellos y no corra por ellos hacia los conectores.

## Aceptación final

Antes de salir del sitio:

1. Confirme que el sensor está fijo, vertical y nivelado.
2. Anote las coordenadas, la altitud, la orientación, el método de montaje y la ubicación de las antenas, y tome fotografías.
3. Actualice la posición de la estación en Grillo Cloud. Consulte [Editar un sensor](/es/dashboard/sensors/configuring-sensor).
4. Confirme que el sensor está **online** en Grillo Cloud, con un **Last SOH** reciente y el tipo de conexión esperado.
5. En Pulse Cellular, compruebe la intensidad de la señal en la posición instalada.

Si no se pueden completar estas comprobaciones, considere la instalación incompleta.
