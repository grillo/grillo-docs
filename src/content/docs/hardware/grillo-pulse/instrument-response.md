---
title: Grillo Pulse instrument response
description: The instrument response of the Grillo Pulse geophone channel, as StationXML, with its sensitivity and how to use it.
sidebar:
  label: Instrument response
---

The geophone channel of Grillo Pulse, `EHZ`, records in counts. To turn counts into ground velocity in m/s, remove the instrument response.

[Download the response as StationXML](/downloads/grillo-pulse-v5-ehz-response.xml) (`grillo-pulse-v5-ehz-response.xml`). It covers the current Grillo Pulse (v5) at 100 samples per second.

:::note
Grillo Cloud applies this response on the server, so velocities and magnitudes in Grillo Cloud already use it. You only need the file to process raw counts yourself.
:::

## Signal chain

| Stage | Values |
|---|---|
| Geophone | 4.5 Hz vertical, damping 0.6. 28.8 V/(m/s) open circuit, 27.9 V/(m/s) as loaded by the input. |
| Digitizer | 32-bit delta-sigma converter, 3.44 × 10⁹ counts/V. |
| Digital filters | The converter's sinc filter, then a 4-sample average in the firmware, giving 100 samples per second. |

## Sensitivity

The flat-band sensitivity of the analog chain is 9.6 × 10¹⁰ counts per m/s: 27.9 V/(m/s) × 3.44 × 10⁹ counts/V. This is the figure on the [Grillo Pulse datasheet](https://grillo.io/assets/datasheets/grillo-pulse-datasheet.pdf).

The table below is the full response, digital filters included. The filters take away about 2% at 10 Hz and 8% at 20 Hz, so 9.6 × 10¹⁰ becomes 9.2 × 10¹⁰ at 10 Hz.

| Frequency | Counts per m/s |
|---|---|
| 1 Hz | 4.95 × 10⁹ |
| 2 Hz | 1.92 × 10¹⁰ |
| 5 Hz | 7.45 × 10¹⁰ (reference frequency in the StationXML) |
| 10 Hz | 9.20 × 10¹⁰ |
| 20 Hz | 8.85 × 10¹⁰ |
| 40 Hz | 6.91 × 10¹⁰ |

From 5 to 40 Hz the response stays within 3 dB of its peak. Below the geophone's 4.5 Hz natural frequency it falls by 40 dB per decade.

## Use the response

With [ObsPy](https://docs.obspy.org/):

```python
from obspy import read, read_inventory

st = read("pulse-data.mseed").select(channel="EHZ")
inv = read_inventory("grillo-pulse-v5-ehz-response.xml")

# The file uses placeholder codes (XX.PULSE.00.EHZ). Give it your station's codes.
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

- Use a pre-filter that starts at about 0.5 Hz. Below that the geophone's output is too small to restore without amplifying noise.
- The values are nominal, from the geophone's and converter's specifications. Expect individual units to differ by up to ±5%.
