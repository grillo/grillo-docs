---
title: Proyectos y configuración
---

Un proyecto reúne los sensores, eventos o disparos, alertas y miembros de un equipo. Todo lo que ve en Grillo Cloud pertenece al proyecto elegido en el selector de proyecto, arriba a la derecha. Si pertenece a más de un proyecto, elija otro allí para cambiar todo el panel a ese proyecto.

Para obtener un proyecto nuevo, o para cambiar el [plan](/es/dashboard/plans) de un proyecto, [contacte con el soporte de Grillo](/es/support/contact).

## Configuración

Abra el menú de la cuenta (sus iniciales, arriba a la derecha) y elija **Your settings** o **Project settings**. Las secciones aparecen a la izquierda.

**Usted**

| Sección | Úsela para |
|---|---|
| **Profile** | Cambiar su nombre y contraseña, y las cuentas de Google o Microsoft con las que inicia sesión. Consulte [Su configuración](/es/dashboard/account/creating-account#su-configuración). |

**Proyecto**

| Sección | Úsela para | Quién la ve |
|---|---|---|
| **Members** | Ver quién pertenece al proyecto; añadir y quitar miembros y cambiar su rol; gestionar las invitaciones pendientes. Consulte [Añadir colegas](/es/dashboard/organizations/managing-members). | Los miembros ven la lista; los propietarios y administradores la cambian |
| **General** | Cambiar el nombre del proyecto y ver su plan y su código de red | Propietarios y administradores |
| **Sensors** | Vincular un sensor por su Device ID, o liberar uno. Consulte [Vincular un sensor](/es/dashboard/sensors/adding-sensor). | Propietarios y administradores |
| **Triggers** | Los ajustes de disparo del proyecto: canal, umbral y cuánto se registra antes y después del movimiento. Consulte [Modo de registro y umbrales](/es/dashboard/sensors/recording-mode). | Propietarios, en el plan Structural |
| **Trigger alerts** | Quién recibe alertas cuando el movimiento alcanza el nivel de alerta, por correo electrónico, webhook o SMS. Consulte [Alertas de disparo](/es/dashboard/alerts). | Propietarios y administradores, en el plan Structural |
| **Earthquake alerts** | Quién recibe alertas cuando Grillo detecta un sismo, y a partir de qué magnitud. Consulte [Alertas sísmicas](/es/events/earthquake-alerts). | Propietarios y administradores, en los planes Seismic y Enterprise |
| **Data destination** | El servidor al que sus sensores envían sus datos sísmicos. Consulte [Enviar datos a su propio servidor](/es/dashboard/data/data-server). | Los miembros lo ven; los propietarios y administradores lo cambian. Solo en el plan Network |
| **Ownership** | Transferir el proyecto a otro miembro, o eliminarlo | Propietarios |

Una sección que su rol o su plan no incluye no aparece en la lista. Si la abre directamente, se indica el motivo.

## Roles

Cada persona de un proyecto tiene un rol.

| Rol | Puede |
|---|---|
| **Viewer** | Ver **Live**, **Events** y **Alerts** (en Structural: **Live** y **Triggers**), sin páginas de sensores ni formas de onda. En el plan Network, ver la lista de sensores. Los lectores no pueden cambiar nada. |
| **Member** | Usar todas las páginas y ver la lista de miembros. No puede cambiar la configuración. |
| **Admin** | Todo lo que puede un miembro, más añadir y quitar miembros, cambiar el nombre del proyecto, vincular, liberar y editar sensores, y configurar las alertas de disparo y las alertas sísmicas |
| **Owner** | Todo lo que puede un administrador, más enviar ajustes a los sensores, cambiar los ajustes de disparo del proyecto, hacer propietario a otra persona, y transferir o eliminar el proyecto |

Los propietarios y administradores cambian los roles en **Project settings → Members**. Solo un propietario puede hacer propietario a alguien o cambiar el rol de otro propietario.

## Transferir o eliminar un proyecto

Los propietarios pueden hacer ambas cosas en **Project settings → Ownership**.

- **Transferir la propiedad:** elija un miembro en **New owner** y confirme. Esa persona pasa a ser propietaria, y usted pasa a ser administrador.
- **Eliminar el proyecto:** escriba el nombre del proyecto para confirmar y seleccione **Delete project**. Esto elimina el proyecto y todas sus membresías, y no se puede deshacer.

## Salir de un proyecto

Los propietarios y administradores pueden salir desde **Project settings → Members**: seleccione **Remove** en su propia fila y confirme **Leave project**. El último propietario de un proyecto no puede salir; transfiera primero la propiedad.

Miembros y lectores: pidan a un propietario o administrador del proyecto que les quite.
