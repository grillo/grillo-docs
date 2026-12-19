---
title: Inicio rápido de Pulse
---

Pruebe un Grillo Pulse en el banco antes de llevarlo al sitio. Lleva unos 15 minutos y detecta la mayoría de los problemas mientras aún son fáciles de corregir.

:::caution[Antes de conectar nada]
Alimente el sensor solo con 9–16 V CC (12 V nominales), a través de su conector de alimentación M12. No abra la caja: todo lo que hay dentro viene conectado de fábrica. La única excepción es instalar su propia SIM en Pulse Cellular; consulte [Celular y SIM](/es/hardware/grillo-pulse/sim-card-setup).
:::

```mermaid
flowchart TD
  A[1. Inspeccionar y anotar] --> B[2. Vincularlo a Grillo Cloud] --> D{3. Conectarlo}
  D -->|Pulse Cellular| E[Montar la antena GNSS]
  D -->|Pulse Ethernet| F[Conectar el cable Ethernet]
  E --> G[4. Encender con 9–16 V CC]
  F --> G
  G --> H[5. En línea en Grillo Cloud]:::accent --> I[6. Preparar el sitio]
  classDef accent stroke-width:2px
```

## 1. Inspeccionar y anotar

- [ ] Compruebe si el sensor es un Pulse Cellular o un Pulse Ethernet.
- [ ] Anote el ID del dispositivo (Device ID) de 12 caracteres que figura en la etiqueta.
- [ ] Fotografíe la etiqueta y su código QR.
- [ ] Revise la caja, los conectores y los accesorios en busca de daños, y compárelos con su albarán. Consulte [Contenido de la caja](/es/hardware/grillo-pulse/whats-in-the-box).

Deténgase y [contacte con el soporte](/es/support/contact) si algo está dañado, falta o no coincide con su pedido.

## 2. Vincularlo a Grillo Cloud

1. Inicie sesión en [cloud.grillo.io](https://cloud.grillo.io).
2. Seleccione su proyecto en el selector de proyectos.
3. Abra **Sensors** y seleccione **Add sensor**.
4. Escriba el ID del dispositivo completo y seleccione **Claim**.
5. Introduzca la posición de la estación, o seleccione **Place later** si todavía no está en el sitio.

El sensor aparece en la lista como **not seen**. Es lo esperado hasta que esté alimentado y conectado.

## 3. Conectarlo

**Pulse Cellular**

- [ ] Enrosque la antena GNSS tipo disco en la toma SMA marcada `gps`. La antena celular está integrada.
- [ ] Compruebe que tiene cobertura móvil en el lugar de la prueba.

Si Grillo suministró la SIM, ya está configurada; no hay nada que ajustar.

**Pulse Ethernet**

- [ ] Conecte el cable M12 a Ethernet al conector Ethernet M12, y el otro extremo a un puerto que asigne direcciones automáticamente (DHCP).
- [ ] Para usar la sincronización GNSS, enrosque la antena GNSS tipo disco en el conector GNSS SMA.
- [ ] Asegúrese de que la red permite UDP saliente en los puertos 5683 y 5684.

## 4. Encender

Conecte el cable de alimentación M12 a CC al conector de alimentación M12 y luego a una fuente de 9–16 V CC (12 V nominales) o a un kit solar. El sensor arranca, se conecta y empieza a enviar informes.

- Pulse Ethernet suele estar en línea en menos de un minuto.
- Pulse Cellular puede tardar hasta 5 minutos la primera vez, mientras se registra en la red móvil y ajusta su reloj.

Observe la luz de estado en el extremo de los conectores, junto a la toma GNSS: consulte [Luz de estado](/es/hardware/grillo-pulse/troubleshooting#luz-de-estado). Luego confírmelo en Grillo Cloud.

## 5. Comprobar Grillo Cloud

- [ ] Busque el sensor por su ID del dispositivo o su código de estación.
- [ ] Muestra **online**.
- [ ] **Last SOH** es reciente.
- [ ] El **Link** es **cell** o **eth**, según la versión.
- [ ] Se muestra una versión de firmware.
- [ ] En Pulse Cellular, se muestra la intensidad de la señal.

Si falla alguna comprobación, consulte [Solución de problemas](/es/hardware/grillo-pulse/troubleshooting) antes de ir al sitio.

## 6. Preparar el sitio

- [ ] Planifique dónde irán el sensor, las antenas y los cables.
- [ ] Lleve un nivel y fijaciones adecuadas para la superficie de montaje.
- [ ] Lleve un teléfono para tomar las coordenadas junto al sensor.

Continúe con [Instalación física](/es/hardware/grillo-pulse/physical-installation).
