---
title: Códigos de red y de estación
---

Grillo Cloud nombra las estaciones sísmicas con códigos FDSN para que sus datos encajen con otro software sísmico. Una estación se escribe como código de red y código de estación, por ejemplo `HT.E4F5`.

## Código de red

Cada proyecto tiene un código de red FDSN. Grillo lo define cuando crea su proyecto, así que no hay ninguna red que crear ni seleccionar en Grillo Cloud.

Indique a Grillo qué código quiere al hacer su pedido. Para datos operativos, use un código que le haya asignado la [FDSN](https://www.fdsn.org/networks/). Un código inventado puede coincidir con la red de otra persona. Para cambiar el código más adelante, [contacte con el soporte de Grillo](/es/support/contact).

## Códigos de estación

Cuando [vincula un sensor](/es/dashboard/sensors/adding-sensor), Grillo Cloud crea su estación y la nombra con los cuatro últimos caracteres del Device ID. Un sensor con Device ID `A0B1C2D3E4F5` en un proyecto con código de red `HT` se convierte en la estación `HT.E4F5`.

Usted da a la estación un **Nombre** legible y su **Montaje** en [Editar un sensor](/es/dashboard/sensors/configuring-sensor). El código de estación en sí no se puede cambiar en Grillo Cloud; para usar otro código, [contacte con el soporte de Grillo](/es/support/contact).

## Canales

| Canal | Sensor | Frecuencia de muestreo | Registrado por |
|---|---|---|---|
| `EHZ` | Geófono, vertical | 100 Hz | Grillo Pulse |
| `HNZ` | Acelerómetro, vertical | 125 Hz | Grillo Pulse, Grillo One |
| `HNN` | Acelerómetro, norte | 125 Hz | Grillo Pulse, Grillo One |
| `HNE` | Acelerómetro, este | 125 Hz | Grillo Pulse, Grillo One |

Grillo One no tiene geófono, así que sus estaciones no tienen canal `EHZ`.
