---
title: Movement
---

**Movement** puts every rover of the network on the same charts, so you can compare them.

![The Movement page: east, north and up charts with one line per rover over 30 days, and the Movement since baseline table below (demo data)](/img/screenshots/cloud/landslide-movement.png)

## Charts

There is one chart for each direction: **East**, **North**, and **Up**, in mm since each rover's baseline, relative to the base in the same cycle. Each line is a rover's 1-day median.

- Choose **7 d**, **30 d**, **90 d**, or **Since baseline**.
- Select a rover in the legend to hide or show it.

To see a rover's single readings, open its page from [Sensors](/dashboard/landslide/sensors#a-rovers-page).

## Movement since baseline

The table gives each rover's horizontal and vertical (**Up**) movement in mm since its baseline, and its rate in mm/day over the last 7 days.

- Select a column heading to sort.
- A rate faster than the network's [movement alert threshold](/dashboard/landslide/alerts#thresholds) is shown in orange.
- **Download CSV** saves the table.

A rover with too few recent fixed readings has no rate. It shows **—** rather than its last known value.

See [Landslide Monitoring with GNSS](/concepts/landslide-monitoring) for how to read the results.
