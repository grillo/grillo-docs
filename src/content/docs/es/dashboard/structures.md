---
title: Estructuras
---

En el [plan Structural](/es/modules/structural-health-monitoring), un proyecto puede enumerar los edificios, puentes, presas y otras estructuras que monitorea. Cada sensor se coloca en una estructura, en una posición, por ejemplo **Techo** o **Piso 12**. La página **Sensores** muestra entonces juntos los sensores de cada estructura, de arriba abajo.

Todos los miembros del proyecto ven las estructuras. Los propietarios y administradores pueden añadirlas, editarlas y eliminarlas.

## Tipos de estructura

Cada estructura es de uno de estos tipos. El tipo define lo que puede registrar sobre ella y las posiciones que puede tener un sensor en ella.

| Tipo | Lo que puede registrar | Posiciones |
|---|---|---|
| **Edificio** | Tipo de estructura, pisos, sótanos, año de construcción, uso | Techo, Piso *n*, Planta baja, Sótano *n*, Campo libre |
| **Puente** | Tipo de puente, vanos, año de construcción | Tablero, vano *n*; Pila *n*; Estribo; Campo libre |
| **Presa** | Tipo de presa, altura, año de construcción, niveles de diseño OBE y MDE (mg) | Coronación, Estribo, Cimentación o galería, Campo libre |
| **Torre o chimenea**, **Túnel**, **Estructura industrial**, **Otra** | Altura (longitud para un túnel), año de construcción | Parte superior, En otro lugar, Base, Campo libre |

El tipo de estructura de un edificio es **Madera**, **Pórtico de acero**, **Pórtico de hormigón**, **Muros de hormigón**, **Mampostería reforzada** o **Mampostería no reforzada o confinada**.

**Campo libre** es un sensor en el suelo cerca de la estructura, separado de ella, que registra el movimiento que recibió la estructura. **En otro lugar** es cualquier otro sitio; descríbalo en el campo **Montaje** del sensor.

Todos los datos son opcionales: deje en **No lo sé** los que no conozca.

## Añadir una estructura

Abra **Configuración del proyecto → Estructuras** y seleccione **Añadir estructura**. Después:

1. Elija el **Tipo** e introduzca un nombre, por ejemplo `Puente norte` o `Clínica`.
2. Si lo desea, introduzca **Dónde está**, como latitud y longitud. Un sensor que añada a la estructura empieza ahí.
3. Rellene **Lo que sabe de ella**.
4. Seleccione **Guardar**.

También puede crear una estructura al [vincular un sensor](/es/dashboard/sensors/adding-sensor) o al [editarlo](/es/dashboard/sensors/configuring-sensor): elija **Nueva estructura** en **¿En qué estructura está?**.

**Configuración del proyecto → Estructuras** enumera cada estructura con su tipo, cuántos sensores tiene y lo que se sabe de ella. Seleccione **Editar estructura** para cambiar una, o **Eliminar estructura** en su cuadro de diálogo para borrarla. Sus sensores siguen en el proyecto, en ninguna estructura.

## Colocar un sensor en una estructura

Cuando vincula un sensor, Grillo pregunta **¿En qué estructura está?**: una estructura existente, una **Nueva estructura** o **En ninguna estructura**. La última estructura que eligió se ofrece para el siguiente sensor. Después elija su **Posición en la estructura**, con un número cuando la posición lo tiene (un piso, un vano, una pila).

Para cambiarla más tarde, abra la página del sensor y seleccione **Editar**. Consulte [Editar un sensor](/es/dashboard/sensors/configuring-sensor).

## Sensores por estructura

En la página **Sensores**, los sensores se agrupan por estructura. El encabezado de cada grupo da el nombre y el tipo de la estructura, cuántos de sus sensores están en línea y cuándo tuvo su última sacudida, con **Editar estructura** para los propietarios y administradores. Dentro de un grupo, los sensores se enumeran de arriba abajo, hasta el campo libre. Los sensores que no están en ninguna estructura van al final, bajo **En ninguna estructura**.

Desactive **Agrupar por estructura** para ver una sola lista, con una columna **Posición** que indica la estructura. Use **Todas las estructuras** para mostrar una sola estructura, o los sensores que no están en ninguna. Consulte [Tabla de sensores](/es/dashboard/sensors/table-view).

Cada [disparo](/es/dashboard/triggers) se guarda con la estructura en la que estaba su sensor cuando se registró.
