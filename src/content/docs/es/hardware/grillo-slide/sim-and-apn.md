---
title: Instalar la SIM y configurar el APN
---

La base sube las lecturas por LTE. Los kits se envían sin SIM, así que usted instala la suya e indica a la base qué APN debe usar. Solo la base lo necesita; los rovers no tienen SIM.

Hágalo antes de ir al sitio, en un lugar con cobertura móvil. Un APN incorrecto no se puede corregir a distancia.

## Antes de empezar

- Una nano-SIM activada con un plan de datos
- El APN de su proveedor de SIM. El APN es el ajuste de red móvil que la base usa para acceder a internet.
- Un teléfono Android con Bluetooth y acceso a internet. Pronto habrá una versión de Grillo Field para iPhone.
- La aplicación **Grillo Field**. Grillo le envía el enlace de instalación junto con sus credenciales.
- El correo electrónico y la contraseña de su cuenta de Grillo

## Instalar la SIM

1. Asegúrese de que la base está apagada.
2. Quite la tapa de la base e inserte la nano-SIM en el portatarjetas SIM, siguiendo la tarjeta de instalación suministrada con el kit.

Deje la tapa quitada para los siguientes pasos. Necesitará el botón **SETUP**: uno de los dos botones pequeños de la placa de circuito, justo debajo del portabaterías. El otro es **RESET**.

## Configurar el APN con Grillo Field

1. Abra Grillo Field e inicie sesión con el correo electrónico y la contraseña de su cuenta de Grillo.
2. Encienda la base. En los 10 segundos siguientes, mantenga pulsado **SETUP** durante 2 segundos. La base mantiene el Bluetooth activo durante 2 minutos.
3. En la aplicación, seleccione **Scan your Slide** y escanee el código QR de la etiqueta de la base. Si la cámara no está disponible, seleccione **Enter code manually** y escriba el ID `slide-…` impreso en la etiqueta.
4. Mantenga el teléfono junto a la base. La aplicación se conecta por Bluetooth por sí sola; no hay que emparejar nada en los ajustes de Bluetooth del teléfono.
5. Abra **Network setup** e introduzca el APN.
6. Espere a que la aplicación muestre **APN saved on the base** seguido del APN que introdujo.

Si se agotan los 2 minutos, apague y encienda la base y vuelva a mantener pulsado **SETUP**.

## Comprobar la conexión

La base usa el nuevo APN en su siguiente subida. Déjela encendida durante un ciclo y confirme que aparece un informe nuevo en el [página Sensors](/es/dashboard/landslide/sensors) de Grillo Cloud.

Vuelva a colocar la tapa cuando termine, comprobando que la junta está bien asentada y que no queda ningún cable atrapado.

## Cambiar el APN más adelante

Repita los pasos anteriores. Si deja vacío el campo del APN, la base conserva el APN que ya tiene.
