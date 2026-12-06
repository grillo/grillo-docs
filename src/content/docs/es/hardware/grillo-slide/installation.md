---
title: Instalar Grillo Slide en el sitio
sidebar:
  label: Instalación en el sitio
---

Instale el kit después de [instalar la SIM y configurar el APN](/es/hardware/grillo-slide/sim-and-apn).

## Elegir las posiciones

**Base**

- En terreno estable que no forme parte de la ladera que se vigila. El desplazamiento de los rovers se mide respecto a la base, así que una base que se mueve falsea todas las lecturas.
- Con cobertura móvil para su SIM.
- Con vista despejada del cielo.

**Rovers**

- En los puntos que desea vigilar.
- Con vista despejada del cielo. Los árboles, los muros y las pendientes pronunciadas cercanas reducen la calidad GNSS.
- Al alcance de radio de la base o de otro rover. Los rovers hacen de repetidores entre sí, hasta cuatro saltos desde la base.

El alcance de radio depende del terreno y no se ha caracterizado para todos los sitios. Antes de fijar los soportes, compruebe que cada rover envía informes.

## Montar los dispositivos

1. Monte una antena GNSS en cada dispositivo, base y rovers.
2. Fije cada dispositivo y su antena de forma que no puedan desplazarse, inclinarse ni recibir golpes. Lo que se mide es la posición de la antena: una antena que se mueve en su soporte parece un movimiento del terreno.
3. Si su kit incluye paneles solares, coloque cada uno sin sombra y conéctelo con el cable suministrado.

No alimente los dispositivos por USB. El puerto USB es solo para mantenimiento y no alimenta ni carga el dispositivo.

## Encender en orden

Encienda **primero los rovers** y **por último la base**, todo en menos de 5 minutos.

Al encenderse, la base realiza un [levantamiento](#hacer-el-levantamiento-de-la-base) para determinar su propia posición y luego ejecuta el primer ciclo de medición con los rovers.

Si el levantamiento tarda demasiado, los rovers vuelven a dormirse y todo el kit coincide en la siguiente franja de 6 horas (00:00, 06:00, 12:00 o 18:00 UTC). No pasa nada; la primera lectura simplemente llega más tarde.

## Hacer el levantamiento de la base

La base es la referencia fija respecto a la que se mide cada rover, así que necesita saber exactamente dónde está. Lo determina con un **levantamiento** (survey): promedia su posición GNSS durante varios minutos y guarda el resultado como su referencia.

La base hace un levantamiento cada vez que arranca desde apagado. Para iniciar un levantamiento usted mismo, pulse el botón **RESET** de la base. Hágalo siempre que la base se haya instalado en un lugar nuevo.

La base tiene dos botones pequeños en su placa de circuito, justo debajo del portabaterías. Debe quitar la tapa para llegar a ellos.

| Botón | Uso |
|---|---|
| **RESET** | Reinicia la base e inicia un levantamiento |
| **SETUP** | Activa el Bluetooth para la aplicación Grillo Field. Consulte [Instalar la SIM y configurar el APN](/es/hardware/grillo-slide/sim-and-apn). |

1. Asegúrese de que la base está en su posición definitiva, que su antena GNSS está conectada y que tiene vista despejada del cielo.
2. Quite la tapa de la base.
3. Pulse **RESET** una vez. Tenga cuidado de no pulsar **SETUP** en su lugar.
4. Vuelva a colocar la tapa, comprobando que la junta está bien asentada y que no queda ningún cable atrapado. No mueva la base ni su antena mientras lo hace.
5. Deje la base quieta y sin tocar mientras hace el levantamiento. Suele tardar unos 5 minutos y puede llegar a 30.

Cuando termina el levantamiento, la base ejecuta un ciclo de medición con los rovers que estén despiertos y luego sigue el calendario de 6 horas.

Un levantamiento en el mismo punto no cambia sus lecturas. Si la base se ha movido, a partir de entonces se usa su nueva posición; consulte más abajo.

Despertarse del reposo entre ciclos no inicia un levantamiento. Solo lo hacen un encendido o el botón **RESET**.

## Interpretar la luz RTK

La luz RTK es la única luz visible con la caja cerrada.

| Luz RTK | Significado |
|---|---|
| Parpadeando | El dispositivo está despierto pero todavía no tiene una posición precisa |
| Fija | El dispositivo tiene una posición precisa (RTK Fixed) |
| Apagada | El dispositivo ha terminado de medir o está en reposo |

En un rover, lo normal es que la luz parpadee, se quede fija y luego se apague. Una luz apagada entre ciclos es normal: los dispositivos están en reposo la mayor parte de cada periodo de 6 horas.

## Comprobar antes de irse

Abra [cloud.grillo.io](https://cloud.grillo.io) en su teléfono y revise la página **Sensors** de la red:

- La base y todos los rovers aparecen. La base muestra **uploaded** y cada rover **RTK fixed**.
- El **Last report** de cada dispositivo corresponde al ciclo que acaba de ejecutarse.
- Hay valores de batería y de señal.

Consulte [Sensores y páginas de los dispositivos](/es/dashboard/landslide/sensors) para saber qué significa cada valor.

La primera lectura válida de cada rover se convierte en su cero. El desplazamiento se mide a partir de ese punto.

## Si mueve algo más adelante

- **La base o su antena se mueve:** el desplazamiento de todos los rovers cambia en la misma cantidad. Después, [restablezca la línea base](/es/dashboard/landslide/sensors#restablecer-la-línea-base-de-un-rover) de cada rover.
- **Mueve o vuelve a montar un rover:** restablezca la referencia de ese rover.
- **Apaga y enciende la base o pulsa RESET:** vuelve a hacer un levantamiento. En el mismo punto, esto no cambia las lecturas.
- **Mueve la base a un punto nuevo:** pulse **RESET** para hacer el levantamiento de la nueva posición y luego restablezca la línea base de cada rover.
