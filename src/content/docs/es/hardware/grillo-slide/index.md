---
title: Grillo Slide
---

Grillo Slide mide el movimiento lento del terreno en laderas. Un kit consta de una **base** y hasta ocho **rovers**. Cada rover informa de cuánto se ha desplazado, en milímetros, respecto a la base.

## Cómo funciona

- La **base** se coloca en terreno estable. Es el punto de referencia y la conexión del kit a internet, por LTE. Necesita una tarjeta SIM.
- Los **rovers** se colocan en el terreno que desea vigilar. Se comunican con la base por radio y no necesitan SIM.
- Cada 6 horas (00:00, 06:00, 12:00 y 18:00 UTC) todos los dispositivos se despiertan. La base envía correcciones GNSS a los rovers, cada rover mide su posición y la base sube las lecturas. Después, todo entra en reposo hasta el siguiente ciclo.
- Los rovers hacen de repetidores entre sí, por lo que un rover no necesita una línea directa con la base. Una lectura puede pasar por hasta cuatro saltos.
- Los dispositivos funcionan con una batería interna y tienen una entrada solar para mantenerla cargada.

```mermaid
flowchart TB
  C[Grillo Cloud]
  B[Base en terreno estable]:::accent
  subgraph slope [Rovers en el terreno en movimiento]
    direction LR
    R1[Rover] ~~~ R2[Rover] ~~~ R3[Rover]
  end
  B -->|Lecturas por LTE| C
  B -.->|Correcciones GNSS| slope
  slope -->|Lecturas por radio, hasta 4 saltos| B
  classDef accent stroke-width:2px
```

Los resultados se consultan en Grillo Cloud, en [cloud.grillo.io](https://cloud.grillo.io), con el [plan Landslide](/es/dashboard/landslide).

## Qué incluye la primera versión

| | |
|---|---|
| Tamaño del kit | Una base y hasta 8 rovers |
| Intervalo de lectura | Cada 6 horas |
| Panel | Desplazamiento en mm (este, norte, vertical), batería, señal, número de saltos y rovers que faltan, con alertas por correo electrónico |
| Datos brutos | Observaciones GNSS brutas bajo petición, como archivos para descargar |
| Firmware | [Actualizado de forma remota](/es/dashboard/landslide#actualizaciones-de-firmware): la base por LTE y los rovers a través de la base |

Grillo configura cada kit antes de enviarlo: los dispositivos ya están vinculados a su proyecto y su red. Usted monta las antenas y la SIM, configura el APN de la SIM e instala los dispositivos.

Aún no disponible: añadir un rover a un kit que ya está en funcionamiento y configurar un kit usted mismo desde cero.

## Qué necesita

- Su kit Slide y su tarjeta de instalación
- Una antena GNSS montada en cada dispositivo
- Una nano-SIM activada con un plan de datos, para la base
- El APN de su proveedor de SIM
- Un teléfono Android con la aplicación **Grillo Field**. La versión para iPhone llegará pronto.
- Su cuenta de Grillo Cloud, con el rol de propietario o administrador del proyecto

## Pasos de configuración

1. [Instale la SIM y configure el APN](/es/hardware/grillo-slide/sim-and-apn) en la base.
2. [Instale los dispositivos en el sitio](/es/hardware/grillo-slide/installation) y [haga el levantamiento de la base](/es/hardware/grillo-slide/installation#hacer-el-levantamiento-de-la-base).
3. [Compruebe las primeras lecturas](/es/dashboard/landslide/sensors) en Grillo Cloud.

Si algo no funciona, consulte [Solución de problemas](/es/hardware/grillo-slide/troubleshooting).
