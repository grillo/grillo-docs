---
title: Plan Landslide
---

El plan Landslide es el plan de Grillo Cloud para [Grillo Slide](/es/hardware/grillo-slide). Muestra cuánto y a qué velocidad se ha movido cada rover de su ladera, el estado de cada dispositivo, y alertas cuando un rover se mueve o un dispositivo deja de reportar.

![La página Live de un proyecto Landslide: el mapa de la red con la base, cuatro rovers, sus enlaces de malla y sus flechas de movimiento de 7 días, y el último ciclo al lado (datos de demostración)](/img/screenshots/cloud/landslide-live.png)

Las capturas de pantalla de esta sección usan datos de demostración.

## Iniciar sesión

Los proyectos Landslide están en el mismo Grillo Cloud que todos los demás planes. Inicie sesión en [cloud.grillo.io](https://cloud.grillo.io) con su cuenta de Grillo Cloud. Grillo crea su proyecto y le envía una invitación; consulte [Crear una cuenta](/es/dashboard/account/creating-account).

Un proyecto está en el plan Landslide desde su creación, y su plan no cambia. Si también tiene sensores Grillo Pulse o Grillo One, están en un proyecto aparte: cambie entre los dos con el selector de proyecto.

## Cómo se organizan sus dispositivos

```text
Proyecto (plan Landslide)
└── Red
    ├── Base
    └── Rovers (hasta 8)
```

- Una **red** es una base y sus rovers: un kit Grillo Slide.
- Las redes y sus dispositivos se configuran en campo con la [aplicación Grillo Field](#aplicación-grillo-field). Una red aparece en Grillo Cloud después de la primera subida de su base.
- Si el proyecto tiene más de una red, aparece un selector **Network** junto al selector de proyecto. Todas las páginas muestran la red que elija. La elección se recuerda en este navegador.

Cada dispositivo se despierta y reporta una vez por ciclo de 6 horas, a las 00:00, 06:00, 12:00 y 18:00 UTC. Todas las horas en Grillo Cloud están en UTC.

## Pestañas

| Pestaña | Úsela para |
|---|---|
| **Live** | Ver la red en un mapa, el último ciclo, el movimiento de cada rover desde su línea base y lo que ha cambiado recientemente. Consulte [Live](/es/dashboard/landslide/live). |
| **Sensors** | Comprobar el estado, la solución, la señal y la batería de cada dispositivo, los ciclos de los últimos 7 días, y abrir la página de un dispositivo con sus gráficos de movimiento. Consulte [Sensores](/es/dashboard/landslide/sensors). |
| **Movement** | Comparar el movimiento de todos los rovers en un mismo gráfico y descargar las cifras. Consulte [Movimiento](/es/dashboard/landslide/movement). |
| **Alerts** | Ver las alertas abiertas y su historial, y definir los umbrales y a quién se envían los correos. Consulte [Alertas](/es/dashboard/landslide/alerts). |
| **Raw data** | Solicitar observaciones GNSS brutas y descargarlas para el posprocesamiento. Consulte [Datos brutos](/es/dashboard/landslide/raw-data). |

El indicador de conexión, el selector de proyecto y el menú de la cuenta funcionan como en todos los planes. Consulte [Grillo Cloud](/es/dashboard#navegación).

## Qué puede hacer cada rol

Todos los roles ven las cinco pestañas.

| Acción | Lector | Miembro | Administrador | Propietario |
|---|:-:|:-:|:-:|:-:|
| Ver todas las páginas, descargar CSV y archivos brutos | ✓ | ✓ | ✓ | ✓ |
| Renombrar un dispositivo, restablecer la línea base de un rover | | | ✓ | ✓ |
| Solicitar datos brutos | | | ✓ | ✓ |
| Activar o desactivar las alertas, cambiar umbrales y destinatarios | | | ✓ | ✓ |
| Vincular y configurar dispositivos en Grillo Field | | | ✓ | ✓ |
| Gestionar miembros | | | ✓ | ✓ |

Consulte [Roles](/es/dashboard/organizations#roles) para el resto de lo que hace cada rol en un proyecto.

## Aplicación Grillo Field

Los dispositivos se vinculan y configuran con la aplicación **Grillo Field**, disponible en Android; la versión para iPhone llegará pronto. Inicie sesión con el correo electrónico y la contraseña de su cuenta de Grillo Cloud. Configurar dispositivos requiere el rol de propietario o administrador del proyecto.

- Inicie sesión antes de salir al campo: iniciar sesión necesita señal móvil.
- Restablecer o cambiar la contraseña cierra la sesión del teléfono. Vuelva a iniciar sesión y siga donde estaba.

## Actualizaciones de firmware

Grillo gestiona el firmware de Slide y lo actualiza de forma remota; nadie tiene que ir al sitio. La base se actualiza primero, en su siguiente subida. Los rovers la siguen cuando la base informa de que su nuevo firmware está en marcha: la base se lo pasa por la malla de radio. La página de un dispositivo muestra la versión que ejecuta.
