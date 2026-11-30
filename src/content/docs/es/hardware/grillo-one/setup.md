---
title: Conectar e instalar Grillo One
sidebar:
  label: Conexión e instalación
---

## Antes de empezar

- [Registre el sensor](/es/dashboard/sensors/adding-sensor) en Grillo Cloud.
- Una fuente de alimentación USB-C de 5 V y un cable. El USB-C es la única forma de alimentar Grillo One.
- Para Ethernet: un cable a una red que asigne direcciones por DHCP.
- Para Wi-Fi: el nombre y la contraseña de una red de 2,4 GHz, y un teléfono o un portátil.
- Pida al administrador de red del sitio que permita UDP saliente en los puertos 5683 y 5684, y NTP (puerto UDP 123).

## Ethernet o Wi-Fi

Grillo One elige su conexión una sola vez, al arrancar:

- Si hay conectado un cable Ethernet con enlace activo, usa Ethernet.
- Si no, usa Wi-Fi.

No cambia de conexión mientras está en funcionamiento. Si conecta o retira el cable Ethernet más tarde, reinicie el sensor desconectando el cable USB-C y volviéndolo a conectar.

## Conectar por Ethernet

1. Conecte el cable Ethernet al sensor.
2. Conecte la fuente de alimentación USB-C.

El sensor detecta el enlace en unos 5 segundos y obtiene una dirección por DHCP. No hace falta ninguna otra configuración.

## Conectar por Wi-Fi

Sin enlace Ethernet ni datos de Wi-Fi guardados, Grillo One inicia su propia red de configuración.

1. Conecte la fuente de alimentación USB-C, sin ningún cable Ethernet conectado. La luz **Network** se queda azul fija mientras la red de configuración está activa.
2. En su teléfono o portátil, conéctese a la red Wi-Fi llamada `GrilloOne-XXXX`, donde `XXXX` son cuatro caracteres propios del sensor. La red no tiene contraseña.
3. Se abre una página de configuración titulada **Grillo One**. Si no se abre, vaya a `http://192.168.4.1`.
4. En **WiFi Configuration**, elija su red de la lista o escriba su nombre.
5. Introduzca la contraseña de la Wi-Fi y seleccione **Connect**.

<div class="docs-screenshot-pair">
  <img src="/img/screenshots/one-wifi-setup.png" alt="La página WiFi Configuration de Grillo One en un teléfono, con la lista de redes cercanas y campos para el nombre de la red y la contraseña" width="300" />
  <img src="/img/screenshots/one-wifi-configured.png" alt="La página de configuración de Grillo One confirmando que la Wi-Fi está configurada y que el dispositivo se reiniciará y se conectará a la red elegida" width="300" />
</div>

La página confirma **WiFi configured!** El sensor guarda los datos, se reinicia y se une a su red. La red `GrilloOne-XXXX` desaparece. A partir de entonces se vuelve a conectar por sí solo a la misma red Wi-Fi cada vez que arranca.

Si conecta un cable Ethernet mientras la red de configuración está activa, el sensor pasa a Ethernet y omite la configuración de Wi-Fi.

## Luces de estado

Grillo One tiene tres luces de color: **Network**, **Sensor** y **Data**.

| Luz | Color | Significado |
|---|---|---|
| Network | Azul, pulsante | Conectando |
| Network | Azul, fija | La red de configuración Wi-Fi está activa; conéctese a `GrilloOne-XXXX` |
| Network | Verde | Conectado |
| Network | Roja | Falló la conexión |
| Sensor | Azul, pulsante | Arrancando |
| Sensor | Verde | Acelerómetro registrando |
| Sensor | Roja | El acelerómetro no responde |
| Data | Destello verde | Se envió un paquete de datos sísmicos |
| Network y Sensor | Morada, parpadeante | Actualización de firmware en curso. No desconecte la alimentación. |

Un sensor en buen estado muestra Network en verde, Sensor en verde y Data parpadeando en verde unas cuatro veces por segundo.

Si Network y Sensor están en verde pero Data nunca parpadea, el sensor aún no está registrado o todavía no ha recibido su código de estación. Compruebe que está [registrado](/es/dashboard/sensors/adding-sensor) en el proyecto correcto y espere un minuto a su siguiente informe de estado.

## Montar el sensor

- Fije el sensor de forma rígida a la estructura o al suelo que desea medir. Un sensor suelto registra sus propias vibraciones.
- Móntelo nivelado y anote hacia dónde está orientado para poder interpretar los canales norte y este.
- En la medida de lo posible, manténgalo alejado de maquinaria, puertas y zonas de paso.
- Utilícelo en interiores, o dentro de una caja adecuada para el lugar.

Consulte [Ubicación del sensor](/es/concepts/sensor-placement) para elegir un sitio.

## Verificar

En Grillo Cloud, abra **Sensors** y compruebe que el sensor está **online** y que su hora de **Last SOH** es reciente. Grillo One envía un informe de estado cada minuto. Consulte [Verificar el estado del sensor](/es/dashboard/sensors/sensor-status).

## Actualizaciones de firmware

El firmware más reciente de Grillo One es el **1.0.1**.

### Actualización remota

Si el sensor aparece en Grillo Cloud con una versión de firmware, el soporte de Grillo puede actualizarlo de forma remota. Consulte [Actualizar el firmware](/es/dashboard/sensors/firmware-updates). Durante la actualización, las luces Network y Sensor parpadean en morado; después el sensor se reinicia.

El nuevo firmware comprueba el acelerómetro al arrancar. Si esa comprobación falla, el sensor vuelve por sí solo a la versión anterior.

### Sensores antiguos

Las unidades antiguas de Grillo One, incluidos los sensores del proyecto OpenEEW, pueden tener un firmware antiguo que no puede conectarse a Grillo Cloud ni actualizarse de forma remota. Señales de ello:

- El sensor nunca aparece en línea en Grillo Cloud, aunque la red funcione.
- No crea una red de configuración `GrilloOne-XXXX`.
- Las luces no coinciden con las [luces de estado](#luces-de-estado) descritas arriba.

Estos sensores necesitan que se les instale el firmware actual por USB-C desde un ordenador. [Contacte con el soporte de Grillo](/es/support/contact) indicando el ID del dispositivo: le enviaremos la imagen completa del firmware e instrucciones paso a paso, o actualizaremos el sensor por usted.

El archivo de firmware que Grillo Cloud utiliza para las actualizaciones remotas está publicado en:

```text
https://firmware.cloud.grillo.io/grillo-one/1.0.1/grillo-one-firmware.bin
```

Es solo la imagen de la aplicación. Está destinada a sensores que ya ejecutan el firmware Grillo One 1.x; escribirla por sí sola en un sensor antiguo no funcionará.

## Solución de problemas

| Problema | Qué hacer |
|---|---|
| Ninguna luz encendida | Compruebe el cable USB-C y la fuente de alimentación. Pruebe con otro cable y otra fuente. |
| La luz Network sigue azul pulsante | En Ethernet, compruebe el cable y que la red ofrece DHCP. En Wi-Fi, puede que el sensor esté fuera de alcance. |
| Luz Network roja | Falló la conexión. Compruebe el cable o la señal Wi-Fi y reinicie el sensor. |
| No aparece la red `GrilloOne-XXXX` | Desconecte el cable Ethernet y reinicie el sensor. La red de configuración solo se inicia cuando no hay enlace Ethernet ni datos de Wi-Fi guardados. |
| Se introdujo una contraseña de Wi-Fi incorrecta | Tras tres intentos fallidos, el sensor olvida los datos guardados, se reinicia y vuelve a abrir la red de configuración. Conéctese a ella e introduzca de nuevo los datos. |
| Se cambió de Wi-Fi a Ethernet, o al revés, y no cambió nada | La conexión se elige al arrancar. Reinicie el sensor. |
| Network en verde pero sensor fuera de línea en Grillo Cloud | Probablemente está bloqueado el UDP saliente en los puertos 5683 y 5684. Consulte al administrador de red. Confirme también que el sensor está registrado en el proyecto correcto. |
| En línea en Grillo Cloud pero Data nunca parpadea | El sensor aún no ha recibido su código de estación. Compruebe que está registrado y espere un minuto. |
| Luz Sensor roja | El acelerómetro no respondió. Reinicie el sensor; si sigue en rojo, contacte con el soporte. |
| Nunca en línea, sin red de configuración o luces desconocidas | Puede ser un sensor antiguo. Consulte [Sensores antiguos](#sensores-antiguos). |

[Contacte con el soporte de Grillo](/es/support/contact) indicando el ID del dispositivo y los colores de las tres luces.
