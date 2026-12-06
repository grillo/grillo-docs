---
title: Grillo Cloud
---

Grillo Cloud, en [cloud.grillo.io](https://cloud.grillo.io), es donde supervisa sus sensores Grillo y trabaja con sus datos: vea los sismos en cuanto se detectan, compruebe el estado y la conectividad de cada sensor, consulte eventos o disparos, visualice y descargue las formas de onda registradas, y siga el movimiento del terreno en una ladera.

Los kits Grillo Slide están en el [plan Landslide](/es/dashboard/landslide), que tiene páginas propias.

<video controls preload="metadata" poster="/videos/dashboard/first-look.es.jpg" width="1280" height="720" style="width:100%;height:auto">
  <source src="/videos/dashboard/first-look.es.mp4" type="video/mp4" />
  <track kind="subtitles" src="/videos/dashboard/first-look.es.vtt" srclang="es" label="Español" />
  <track kind="subtitles" src="/videos/dashboard/first-look.en.vtt" srclang="en" label="English" />
  <track kind="subtitles" src="/videos/dashboard/first-look.fr.vtt" srclang="fr" label="Français" />
</video>

*Un primer vistazo, 49 s, con datos de ejemplo: el mapa en vivo, la lista de sismos, un sismo, una repetición y dónde encontrar ayuda. Narración en español; subtítulos en español, inglés y francés (CC en el reproductor).*

## Qué puede hacer

Para los sensores Grillo Pulse y Grillo One, en todos los planes:

- Ver todos los sensores en una sola lista, con su estado, conexión, firmware y último reporte
- Comprobar la conectividad de cada sensor en las últimas 24 horas a 90 días, su señal, cortes y reinicios, y su ubicación
- Como propietario o administrador, vincular sensores, editar los datos de su estación y gestionar quién pertenece al proyecto

Además, según el [plan](/es/dashboard/plans) de su proyecto:

- **Structural:** Grillo Cloud registra [disparos](/es/dashboard/triggers) cuando el movimiento en sus sensores supera el umbral del proyecto, y envía [alertas de disparo](/es/dashboard/alerts) por correo electrónico, webhook o SMS
- **Network:** sus sensores envían sus datos sísmicos a [su propio servidor](/es/dashboard/data/data-server); Grillo Cloud conserva su estado y conectividad
- **Seismic y Enterprise:** [detección automática de sismos](/es/events), un [mapa en vivo](/es/events/live-map), un [catálogo de eventos](/es/events/event-catalog), [alertas sísmicas](/es/events/earthquake-alerts) y [formas de onda](/es/dashboard/data/waveforms)
- **Landslide:** sus redes Grillo Slide en un mapa, el [movimiento](/es/dashboard/landslide/movement) de cada rover, [alertas de deslizamiento](/es/dashboard/landslide/alerts) por correo electrónico y [datos GNSS brutos](/es/dashboard/landslide/raw-data) bajo pedido

## Navegación

Las pestañas en la parte superior de cada página dependen del plan del proyecto:

| Plan | Pestañas |
|---|---|
| **Seismic**, **Enterprise** | Live, Sensors, Events, Alerts, Waveforms |
| **Structural** | Live, Sensors, Triggers, Waveforms |
| **Network** | Sensors |
| **Landslide** | Live, Sensors, Movement, Alerts, Raw data |

| Pestaña | Úsela para |
|---|---|
| **Live** | Seguir las estaciones y las detecciones de sismos en tiempo real, o repetir un evento pasado. Consulte [Mapa en vivo](/es/events/live-map). |
| **Sensors** | Comprobar el estado de cada sensor, añadir un sensor y abrir la página de un sensor. Consulte [Sensores](/es/dashboard/sensors). |
| **Events** | Consultar los sismos que ha detectado Grillo Cloud. Consulte [Catálogo de eventos](/es/events/event-catalog). |
| **Alerts** | Ver cada decisión de alerta sísmica y lo que se envió a su proyecto. Consulte [Alertas sísmicas](/es/events/earthquake-alerts). |
| **Triggers** | Consultar el movimiento que registraron sus sensores. Consulte [Disparos](/es/dashboard/triggers). |
| **Waveforms** | Ver las formas de onda registradas como gráficos y descargarlas. Consulte [Formas de onda](/es/dashboard/data/waveforms). |

En el plan Landslide, **Live**, **Sensors** y **Alerts** son páginas propias, junto a **Movement** y **Raw data**. Consulte [Plan Landslide](/es/dashboard/landslide#pestañas).

Los lectores ven menos pestañas, salvo en el plan Landslide; consulte [Roles](/es/dashboard/organizations#roles).

A la derecha de las pestañas:

- **Conexión:** **Live** mientras el panel recibe actualizaciones. Si la conexión se interrumpe, muestra **Reconnecting** u **Offline**, y se pone al día sola cuando vuelve. Las páginas se actualizan a medida que llegan los datos; no hay nada que recargar.
- **Selector de proyecto:** los proyectos a los que pertenece, con su rol y el plan de cada proyecto. Elija uno para cambiar todo el panel a ese proyecto. Si pertenece a un solo proyecto, solo muestra su nombre.
- **Menú de la cuenta** (sus iniciales): **Your settings**, **Project settings**, el **Theme** (**System**, **Light** o **Dark**, que se recuerda en este navegador) y **Sign out**.

Todas las horas en Grillo Cloud están en UTC.

## Lo que todavía hace el soporte de Grillo

Algunos cambios aún no están en el panel. [Contacte con el soporte de Grillo](/es/support/contact) para:

- Cambiar su plan, facturación o contrato. Consulte [Facturación](/es/dashboard/billing).
- Actualizar el firmware de un sensor. Consulte [Actualizar el firmware](/es/dashboard/sensors/firmware-updates).
- Crear un proyecto nuevo.
