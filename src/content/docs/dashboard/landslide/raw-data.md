---
title: Raw data
---

**Raw data** lets you record raw GNSS observations from the base and chosen rovers, and download them for post-processing in your own tools.

![The Raw data page: the request form on the left, an open request recording, and the list of files with their checks (demo data)](/img/screenshots/cloud/landslide-raw.png)

## Request raw data

Owners and admins can make a request. Other roles can read the requests and download the files.

1. Under **Devices**, tick the rovers to record. The base is always included: a rover file needs the base file from the same cycle. You can also start from a rover's page with **Request raw data**.
2. Under **Keep recording for**, choose **Next cycle**, **24 h**, **7 d**, or **30 d**.
3. Select **Request for N devices**. For 7 d or 30 d, confirm.

:::caution[Long requests use battery]
At every cycle of a request, the base and the chosen rovers stay awake with mobile data on for about 1 to 5 extra minutes, four times a day. A 7-day request covers 28 cycles and a 30-day one 120, so their batteries run down faster. To record for longer than 30 days, make a new request when one ends.
:::

The form also shows:

| Row | Meaning |
|---|---|
| **Format** | RTCM3 MSM, up to 115 s per file |
| **First file** | The cycle the first files will come from |
| **Today** | How much of the network's 32 MiB daily allowance is used |

The base picks up a request at its next upload and the devices record at the cycle after, so the first files arrive within two cycles. Recording raw data never replaces the normal reading for that cycle.

A new request replaces the open one.

### The open request

A line above the files shows the open request and its state: **waiting for base**, **recording**, **done**, or **cancelled**, with the devices, until when it records, and how many files have arrived. Owners and admins can select **Cancel request** at any time.

## Files

Each device records one file per cycle. The list shows, for each file:

| Column | Meaning |
|---|---|
| **Cycle (UTC)** | The cycle it was recorded in |
| **Device** | The device and its role |
| **Size**, **Epochs**, **Length** | The file size, observation epochs, and seconds recorded |
| **Constellations** | The satellite systems in the file |
| **Check** | **complete**, or what is missing: **no base file this cycle**, or gaps in the epochs |
| **Download** | The `.rtcm3` file |

Tick files and select **Download N selected files as zip** to get several at once. A zip holds at most 64 files; a bigger selection comes in several zips. **Show older files** loads earlier ones.

## Post-processing

Tick a cycle's base file and a rover file from the same cycle. The **Post-processing** panel then gives the RTKLIB commands for that pair:

1. `convbin` converts each `.rtcm3` file to RINEX observations.
2. `rnx2rtkp` processes the rover against the base.

The files carry no ephemeris. Give `rnx2rtkp` the day's broadcast navigation file from your usual source, for example the [IGS](https://igs.org/data/). The base position is in the base file's 1005 message.
