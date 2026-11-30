---
title: Enviar datos a su propio servidor
---

En el [plan](/es/dashboard/plans) Network, sus sensores envían sus datos sísmicos a su propio servidor, por ejemplo para alimentar Earthworm o SeisComP en su red. Usted elige la dirección en Grillo Cloud.

Los sensores siguen enviando sus reportes de estado a Grillo en cualquier caso, así que sigue gestionándolos y supervisándolos en Grillo Cloud.

## Qué cambia

| | Envío a Grillo (otros planes) | Envío a su servidor (Network) |
|---|---|---|
| Estado, salud e historial de conexión de los sensores | En Grillo Cloud | En Grillo Cloud |
| Datos y ajustes de las estaciones | En Grillo Cloud | En Grillo Cloud |
| Formas de onda sísmicas | Almacenadas por Grillo | Entregadas solo a su servidor |
| Trazas en vivo y **Waveforms** en Grillo Cloud | Disponibles | No disponibles |
| Disparos y alertas de disparo (Structural) | Disponibles | No disponibles |
| Detección de sismos y alertas (Seismic y Enterprise) | Disponibles | No disponibles |

La dirección se aplica a todos los sensores del proyecto. No se puede definir para un solo sensor.

## Qué necesita su servidor

Los sensores envían paquetes de formas de onda mediante CoAP sobre UDP, por IPv4. Su servidor debe:

- Ser accesible desde cada sensor en un nombre de host o una dirección IPv4 fijos
- Aceptar UDP entrante en el puerto que elija
- Ejecutar software que reciba los paquetes de formas de onda de Grillo y los pase a su sistema sísmico

## Recibir los datos con coap2seis

[coap2seis](https://github.com/grillo/coap2seis) es el receptor de código abierto de Grillo. Se ejecuta en su servidor, escucha los paquetes de los sensores en el puerto UDP 5684 y escribe los datos en:

| Salida | Úsela para |
|---|---|
| Un ring de **Earthworm**, mediante PyEW | Alimentar un sistema Earthworm en tiempo real |
| Archivos **miniSEED**, uno por estación, canal y día | ObsPy, SeisComP, archivo y posprocesamiento |

Los códigos de estación, canal y red vienen de los sensores, así que los datos llegan con los mismos nombres que en Grillo Cloud. Puede definir un código de red fijo y el código de ubicación (`00` por defecto).

Para instalarlo:

```bash
git clone https://github.com/grillo/coap2seis.git
cd coap2seis
pip install -e .
pip install obspy          # for miniSEED output
python -m coap2seis
```

Pide la salida, el puerto y los códigos, con valores predeterminados razonables. El repositorio también incluye un servicio systemd para ejecutarlo de forma permanente. Consulte su [README](https://github.com/grillo/coap2seis#readme) para ver todas las opciones.

coap2seis lee el formato de datos JSON de los sensores. Antes de hacer el cambio, pida al soporte de Grillo que confirme que sus sensores envían ese formato.

Configure y pruebe el receptor antes de cambiar los sensores a él. [Contacte con el soporte de Grillo](/es/support/contact) si necesita ayuda para conectarlo a su sistema.

## Definir el destino de los datos

Abra **Project settings → Data destination**. Muestra:

- **Address**: a dónde envían ahora los sensores sus datos
- **Sensors**: cuántos sensores del proyecto han cambiado a ella
- **Changed**: quién la cambió y cuándo
- **Previous**: la dirección anterior, con **Use previous** para volver a ella

Los propietarios y administradores pueden cambiarla. Los miembros pueden verla; los lectores no la ven.

1. Introduzca la **New address** como `coap://` seguido de un nombre de host o una dirección IPv4 y, opcionalmente, un puerto, por ejemplo `coap://seismic.example.org:5684`. Sin ruta, sin dirección IPv6 y con 127 caracteres como máximo. Grillo Cloud la comprueba mientras escribe.
2. Confirme el cambio. El cuadro de diálogo muestra la dirección antigua y la nueva.

Cada sensor cambia en su siguiente reporte de estado, en un minuto aproximadamente, y a partir de entonces envía allí sus datos sísmicos.

:::note[Después de que un sensor se reinicie]
Con el firmware actual de Grillo Pulse, un sensor vuelve a la dirección predeterminada de Grillo cada vez que se reinicia, hasta que su siguiente reporte de estado, aproximadamente un minuto después, le vuelve a indicar su dirección. Cuente con perder hasta un minuto de datos en su servidor después de cada reinicio.
:::

Para quitar la dirección, bórrela y confirme. Los sensores conservan la dirección que tienen.

## Comprobar que funcionó

- En su servidor, confirme que llegan paquetes de cada sensor.
- En **Project settings → Data destination**, **Sensors** debe contar todos los sensores como cambiados.
- En Grillo Cloud, los sensores deben seguir **online**. Los reportes de estado no se ven afectados por este ajuste.

Si no llegan paquetes, compruebe que el nombre de host se resuelve desde la red de los sensores y que el puerto UDP está abierto en su cortafuegos.
