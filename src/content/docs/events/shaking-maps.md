---
title: Shaking maps
---

After an earthquake, a shaking map shows how strongly the ground shook across your project's area. Grillo Cloud makes it from the peak ground motion your stations recorded and fills in the places between them, following the USGS ShakeMap method.

![An event's page with its shaking map: intensity shading and contours around the epicenter, and below the map the strongest shaking, the intensity legend, and the stations in the map](/img/screenshots/cloud/shaking-map.png)

## On the event page

Open an event from **Events** to see its [details](/events/event-details). When the event has a shaking map, the map on its page shows:

- **Shading** by intensity, in the colors of the Modified Mercalli intensity (MMI) scale, from **I** (not felt) to **X+** (extreme).
- **Contours** at each whole intensity, labeled with its Roman numeral.
- The **stations** that went into the map.

Select **Shaking map** at the top right of the map to show or hide it.

Below the map:

- **Strongest shaking**: the highest intensity on the map, how it is felt (for example **V (moderate)**), and the place nearest to it.
- **Preliminary**, while the event is preliminary or confirmed. The map is made again as the event is revised, and the page reloads it.
- The **Intensity (MMI)** legend.
- How many stations the map used, and **Stations in the map**: each station's intensity (**MMI**), the intensity the formulas predict for it (**Predicted**), and its peak ground acceleration (**PGA**, in %g) and velocity (**PGV**, in cm/s). A station marked **left out** was set aside as an outlier.

A withdrawn event has no shaking map: it was judged not to be an earthquake.

## In the Events list

The [Events list](/events/event-catalog) has a **Max intensity** column: the strongest shaking on each event's map, as its Roman numeral in its MMI color. It is empty for an event without a map.

## The intensity scale

| MMI | Shaking |
|---|---|
| **I** | Not felt |
| **II–III** | Weak |
| **IV** | Light |
| **V** | Moderate |
| **VI** | Strong |
| **VII** | Very strong |
| **VIII** | Severe |
| **IX** | Violent |
| **X+** | Extreme |

:::caution[An automatic estimate]
A shaking map is computed automatically, minutes after the earthquake. Between stations the intensity is estimated, so it can differ from what was felt at a given place, or from a map reviewed by a seismic agency.
:::
