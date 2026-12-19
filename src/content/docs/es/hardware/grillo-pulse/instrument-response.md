---
title: Respuesta instrumental del Grillo Pulse
description: La respuesta instrumental del canal del geófono del Grillo Pulse, en StationXML, con su sensibilidad y cómo usarla.
sidebar:
  label: Respuesta instrumental
---

El canal del geófono del Grillo Pulse, `EHZ`, registra en counts. Para convertir los counts en velocidad del suelo en m/s, elimine la respuesta instrumental.

[Descargar la respuesta en StationXML](/downloads/grillo-pulse-v5-ehz-response.xml) (`grillo-pulse-v5-ehz-response.xml`). Corresponde al Grillo Pulse actual (v5) a 100 muestras por segundo.

:::note
Grillo Cloud aplica esta respuesta en el servidor, así que las velocidades y magnitudes de Grillo Cloud ya la tienen en cuenta. Solo necesita el archivo si procesa usted mismo los counts en bruto.
:::

## Cadena de señal

| Etapa | Valores |
|---|---|
| Geófono | 4,5 Hz vertical, amortiguamiento 0,6. 28,8 V/(m/s) en circuito abierto, 27,9 V/(m/s) con la carga de la entrada. |
| Digitalizador | Convertidor delta-sigma de 32 bits, 3,44 × 10⁹ counts/V. |
| Filtros digitales | El filtro sinc del convertidor y después un promedio de 4 muestras en el firmware, para 100 muestras por segundo. |

## Sensibilidad

La sensibilidad de la cadena analógica en la banda plana es de 9,6 × 10¹⁰ counts por m/s: 27,9 V/(m/s) × 3,44 × 10⁹ counts/V. Es el valor de la [ficha técnica del Grillo Pulse](https://grillo.io/assets/datasheets/grillo-pulse-datasheet.pdf).

La tabla siguiente da la respuesta completa, con los filtros digitales incluidos. Los filtros restan alrededor de un 2 % a 10 Hz y un 8 % a 20 Hz, por lo que 9,6 × 10¹⁰ pasa a 9,2 × 10¹⁰ a 10 Hz.

| Frecuencia | Counts por m/s |
|---|---|
| 1 Hz | 4,95 × 10⁹ |
| 2 Hz | 1,92 × 10¹⁰ |
| 5 Hz | 7,45 × 10¹⁰ (frecuencia de referencia del StationXML) |
| 10 Hz | 9,20 × 10¹⁰ |
| 20 Hz | 8,85 × 10¹⁰ |
| 40 Hz | 6,91 × 10¹⁰ |

De 5 a 40 Hz, la respuesta se mantiene a menos de 3 dB de su máximo. Por debajo de la frecuencia natural del geófono, 4,5 Hz, cae 40 dB por década.

## Usar la respuesta

Con [ObsPy](https://docs.obspy.org/):

```python
from obspy import read, read_inventory

st = read("pulse-data.mseed").select(channel="EHZ")
inv = read_inventory("grillo-pulse-v5-ehz-response.xml")

# El archivo usa códigos genéricos (XX.PULSE.00.EHZ). Póngale los de su estación.
network = inv[0]
station = network[0]
channel = station[0]
for tr in st:
    network.code = tr.stats.network
    station.code = tr.stats.station
    channel.location_code = tr.stats.location
    station.start_date = channel.start_date = None
    tr.remove_response(inventory=inv, output="VEL", pre_filt=(0.3, 0.5, 40, 45))
```

- Use un prefiltro que empiece hacia 0,5 Hz. Por debajo, la señal del geófono es demasiado débil para restituirla sin amplificar el ruido.
- Los valores son nominales, tomados de las especificaciones del geófono y del convertidor. Cuente con diferencias de hasta ±5 % entre unidades.
