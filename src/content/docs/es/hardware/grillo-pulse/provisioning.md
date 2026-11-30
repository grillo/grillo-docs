---
title: Vincular un Grillo Pulse
sidebar:
  label: Vinculación en Grillo Cloud
---

**Vincular** (claim) un sensor lo añade a su proyecto en Grillo Cloud. Conectarlo a la red celular o Ethernet es un paso de configuración aparte.

## Requisitos previos

- Una [cuenta de Grillo Cloud](/es/dashboard/account/creating-account) con el rol **Owner** o **Admin** en el proyecto al que pertenecerá el sensor
- El ID del dispositivo (Device ID) de 12 caracteres del sensor

## Vincular el sensor

1. Inicie sesión en [cloud.grillo.io](https://cloud.grillo.io).
2. Seleccione el proyecto deseado en el selector de proyectos.
3. Abra **Sensors** y seleccione **Add sensor**.
4. Escriba el ID del dispositivo completo y seleccione **Claim**.

Grillo Cloud crea la estación del sensor, con un nombre formado por el código de red del proyecto y los cuatro últimos caracteres del ID del dispositivo. Consulte [Vincular un sensor](/es/dashboard/sensors/adding-sensor) para ver los mensajes de error y cómo desvincularlo.

## Añadir los metadatos de instalación

A continuación, el cuadro de diálogo le pide que lo ubique (**Place it**): el nombre de la estación, el sitio, la latitud, la longitud y la altitud. En la posición de instalación, **Use my location** rellena la posición desde su teléfono. Si está vinculando el sensor en el banco, seleccione **Place later** y, en el sitio, abra la página del sensor y seleccione **Edit**.

Tome las coordenadas definitivas en la posición de instalación, no en una ubicación provisional en el banco. Mientras la estación no tenga posición, la detección de sismos la ignora.

## Verificar después de la conexión

Una vinculación correcta no demuestra que estén llegando datos. Después de completar la configuración de conectividad y alimentación, verifique:

- El ID del dispositivo y el código de estación correctos
- El estado **online**, y **Data** mostrando **receiving**
- Una hora de **Last SOH** reciente
- El tipo de conexión esperado
- Una señal celular plausible, cuando esté disponible
- Las coordenadas y la ubicación correctas

Algunos campos de estado varían según la configuración del sensor y pueden no estar disponibles.

Consulte [Verificar el estado del sensor](/es/dashboard/sensors/sensor-status).
