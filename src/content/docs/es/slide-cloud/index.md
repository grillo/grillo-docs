---
title: Grillo Cloud para Slide
---

El panel de Slide, en [slide.grillo.io](https://slide.grillo.io), muestra las lecturas de sus kits Grillo Slide: cuánto se ha desplazado cada rover y el estado de cada dispositivo.

Es independiente de [cloud.grillo.io](https://cloud.grillo.io), que es para Grillo Pulse y Grillo One.

![La página Sites de Grillo Cloud para Slide, con un sitio cuyos cinco dispositivos envían informes (datos de demostración)](/img/screenshots/slide-sites.png)

Las capturas de pantalla de esta sección usan datos de demostración.

## Iniciar sesión

Grillo crea su cuenta y le envía los datos de acceso. No hay registro por cuenta propia.

1. Abra [slide.grillo.io](https://slide.grillo.io).
2. Introduzca su dirección de correo electrónico y su contraseña.

También puede seleccionar **Send sign-in link instead** para recibir un enlace de un solo uso por correo electrónico. Para establecer una nueva contraseña, use la opción de restablecimiento de la página de inicio de sesión y siga el enlace que recibirá por correo.

La misma cuenta le permite iniciar sesión en la aplicación Grillo Field, disponible ya para Android; la versión para iPhone llegará pronto.

## Cómo se organizan sus dispositivos

```text
Project
└── Site
    └── Sensor group
        ├── Base
        └── Rovers
```

- Un **proyecto** es la cuenta de su organización. Solo ve sus propios proyectos.
- Un **sitio** es una ubicación que vigila.
- Un **grupo de sensores** es una base y sus rovers.

## Navegación

| Página | Para qué sirve |
|---|---|
| **Sites** | Ver todos sus sitios, con el número de dispositivos que envían informes y los que van con retraso. Abra un sitio para ver sus dispositivos. Si su cuenta puede crear sitios, **Add site** crea un sitio nuevo con un grupo de sensores, listo para los dispositivos configurados en Grillo Field. |
| **Devices** | Buscar cualquier dispositivo de sus sitios por nombre, ID impreso o sitio, en una tabla (**Table**) o en un mapa (**Map**). |
| **Exports** | Descargar datos de desplazamiento, batería y ubicación. |
| **Settings** | Abrir su cuenta y sus tokens de API. |

## Qué puede hacer su cuenta

Grillo define lo que puede hacer cada cuenta. Según la suya, puede que falten algunas de estas acciones:

| Acción | Permiso necesario |
|---|---|
| Renombrar sitios y grupos de sensores, añadir un sitio | Gestionar sitios |
| Restablecer una referencia de desplazamiento | Gestionar referencias |
| Exportar lecturas | Exportar datos |
| Solicitar y descargar archivos GNSS brutos, descargar los archivos de medición originales | Exportar datos técnicos |
| Crear tokens de API | Gestionar tokens de API |
| Configurar y registrar dispositivos en Grillo Field | Configurar dispositivos |

Si falta un botón que esperaba, o una página indica que no tiene permiso, pida al soporte de Grillo que modifique su cuenta.

## Guías

- [Sitios y dispositivos](/es/slide-cloud/sites-and-devices) — consultar el desplazamiento y el estado de los dispositivos
- [Exportar datos](/es/slide-cloud/exports) — descargar lecturas y archivos GNSS brutos
- [Firmware y acceso a la API](/es/slide-cloud/firmware-and-api)
- [Monitorización de deslizamientos con GNSS](/es/concepts/landslide-monitoring) — cómo interpretar los resultados de desplazamiento

## Aún no disponible

- Alertas automáticas de deslizamientos
- Invitar a otros usuarios desde el panel. Pida al soporte de Grillo que añada a un compañero.
- Mover un grupo de sensores de un sitio a otro
