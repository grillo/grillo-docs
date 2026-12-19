---
title: Celular y SIM
---

Esta página se aplica solo a Pulse Cellular.

Pulse Cellular se conecta por LTE Cat-1. Si su pedido incluye una SIM de Grillo y un plan de datos, Grillo instala la SIM y la configura antes del envío, de modo que el sensor se conecta en cuanto tiene alimentación y cobertura. No hay que introducir ningún APN ni otro ajuste móvil.

Si no usa una SIM de Grillo, debe instalar su propia SIM antes de instalar el sensor. [Contacte primero con el soporte de Grillo](/es/support/contact): indíquele su operador, y el APN si su SIM lo necesita, para que el sensor quede configurado para ella.

## Instalar su propia SIM

Es el único motivo para abrir un Pulse. Hágalo en interiores, sobre un banco limpio y seco.

1. Desconecte la alimentación y todos los cables.
2. Dé la vuelta al sensor. Quite los seis tornillos pequeños de la parte inferior de la placa base de acero. No toque los cuatro orificios grandes de los extremos: son para el montaje.
3. Separe la placa base de la carcasa despacio. El geófono va sobre la placa base y sigue conectado a la placa de circuito por su cable; no tire de él.
4. Cambie la SIM en el portatarjetas SIM de la placa de circuito.
5. Vuelva a colocar la placa base, compruebe que no queda ningún cable atrapado y que la junta está limpia y bien asentada, y apriete los seis tornillos de forma uniforme.

Abrir el sensor sin cuidado puede dejar entrar agua. Si tiene dudas, consulte al soporte de Grillo antes de empezar.

## Cobertura

Pulse Cellular admite LTE en la banda 20 (muy usada en el Reino Unido y Europa) y en las bandas 12 y 13 (usadas en EE. UU.). Antes de elegir un sitio:

1. Compruebe que hay cobertura LTE en el punto exacto de instalación, no solo en las cercanías.
2. Si no está seguro, pruebe primero el sensor allí.
3. La antena celular está dentro de la carcasa, así que mantenga el sensor alejado de grandes superficies metálicas y no lo instale dentro de una caja metálica.

En Grillo Cloud, **Current connection** en la página del sensor muestra su **Link** y la señal, el **Operator** y el **ICCID**. Compruebe la señal en la posición instalada antes de salir del sitio.

## Sincronización

El sensor ajusta su reloj a partir de la red una vez conectado. En celular, la primera vez puede tardar hasta 5 minutos; los datos registrados antes de eso pueden tener una marca de tiempo incorrecta.

## Si no se conecta

- Compruebe que la antena GNSS está enroscada en la toma SMA marcada `gps`, y que el sensor no está dentro de una caja o un armario metálico.
- Compruebe la cobertura en el sitio, o pruebe en un lugar con mejor señal.
- Desconecte la alimentación de 12 V CC, espere 30 segundos y vuelva a conectarla.
- Espere 5 minutos y luego compruebe Grillo Cloud.
- Si sigue sin conectarse, contacte con el soporte indicando el ID del dispositivo (Device ID), la ubicación del sitio y el **ICCID** que muestra Grillo Cloud, si lo hay.
