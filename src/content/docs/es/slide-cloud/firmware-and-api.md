---
title: Firmware y acceso a la API
---

## Actualizaciones de firmware

El firmware de Slide se actualiza de forma remota. Nadie necesita ir al sitio.

- La **base** descarga su actualización por LTE después de subir sus lecturas.
- Después, la base transmite la actualización a los **rovers** por la malla de radio durante un ciclo, a todos a la vez.
- Una versión nueva queda a prueba hasta que demuestra que sigue pudiendo entregar lecturas. Si no puede, el dispositivo vuelve por sí solo a la versión anterior, lo notifica y rechaza esa versión a partir de entonces.

Las actualizaciones se entregan durante los ciclos normales de 6 horas, así que un despliegue tarda uno o dos ciclos en llegar a todos los dispositivos. Las actualizaciones solo se ejecutan cuando el dispositivo tiene suficiente batería y almacenamiento.

### Ver qué versión ejecuta un dispositivo

Abra los detalles del dispositivo y seleccione la pestaña **Firmware**. **Running firmware** muestra la versión instalada, y **Updates** enumera cada actualización con su estado para cada dispositivo.

### Desplegar una actualización

Las actualizaciones de firmware las inicia un responsable de versiones (release manager). Si su cuenta no lo es, la pestaña Firmware indica que solo puede consultar el estado del firmware, y Grillo despliega las actualizaciones por usted.

Si es responsable de versiones:

1. Abra el sitio, seleccione los dispositivos que quiere actualizar y abra **Firmware**.
2. Elija un **Release channel** (**Stable**, **Pilot canary** o **Development**) y elija una versión en **Compatible releases**.
3. Seleccione **Review update**, revise la lista de destinos y confirme.
4. Puede aprobar usted mismo un despliegue de desarrollo. Las demás versiones necesitan la aprobación de otro responsable de versiones antes de publicarse.

Mientras una actualización está en curso, puede pausarla (**Pause**) y reanudarla (**Resume**), o cancelar las actualizaciones pendientes (**Cancel pending updates**). Cancelar detiene los dispositivos que aún no han empezado; no interrumpe una instalación que ya está en marcha.

## Tokens de API

Para leer sus datos desde sus propias herramientas, cree un token de API personal.

1. Abra **Settings** y seleccione **Manage API tokens**.
2. Introduzca un **Token name**.
3. Elija el **Authorized scope** y las capacidades de solo lectura que necesita el token.
4. Elija cuándo caduca. Los tokens duran como máximo 90 días.
5. Cree el token y seleccione **Copy secret**.

El secreto se muestra una sola vez. Guárdelo de inmediato en un gestor de contraseñas o en un almacén de secretos; si lo pierde, revoque el token y cree uno nuevo.

Los tokens son de solo lectura y están limitados al ámbito que eligió. Seleccione **Revoke** para desactivar un token de inmediato.

En las páginas que lo ofrecen, **Copy API request** le da la solicitud de los datos que está viendo, y el enlace **API / field dictionary** de la página Exports describe los campos.
