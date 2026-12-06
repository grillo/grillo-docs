---
title: Landslide alerts
sidebar:
  label: Alerts
---

Grillo Cloud raises an alert when a rover moves faster than your threshold or a device stops reporting properly, and emails the network's recipients when the alert opens and when it clears.

:::caution[A monitoring aid]
Movement alerts are a monitoring aid. They are not a warning system for life safety.
:::

![The Alerts page: two open alerts, the history of the last 30 days, and the start of the alert settings (demo data)](/img/screenshots/cloud/landslide-alerts.png)

Alerts are set per network. Use the **Network** selector to see another network's.

## Alerts

| Alert | Opens when (default) | Clears when |
|---|---|---|
| **Base silent** | No upload from the base for 2 slots of 6 hours | An upload arrives |
| **Rover missing** | A rover is missing from 3 uploads in a row. Not raised while the base is silent. | The rover reports again |
| **No fix** | A rover reports without an RTK fix in 4 uploads in a row | Its next fixed reading |
| **Low battery** | Resting voltage under 3,500 mV in 2 readings in a row | A reading 50 mV over the threshold |
| **Movement** | The rover's 7-day rate is faster than 1.0 mm/day, or it moves in a step of over 10 mm that the next reading confirms | No step in 7 days and the rate under 80 % of the threshold |

- Movement only counts readings since the rover's latest baseline. A [baseline reset](/dashboard/landslide/sensors#reset-a-rovers-baseline) starts it again.
- A single reading that jumps and comes back at the next reading is an outlier, not a step.
- Battery voltage is the device's own uncalibrated reading: a trend, not an exact value.

## Open alerts

Each open alert shows the device (select it to open its page), the alert, when it opened, and its latest value, such as **2.34 mm/day over 7 days** or **no fix in 3 uploads**. A silent base is listed first, then movement.

## History

Every alert that opened, newest first. Filter by alert, by device, by **All**, **Open**, or **Closed**, and by **7 d**, **30 d**, or **90 d**. **Load more** shows older ones.

A closed alert says when it cleared, or why it ended without clearing:

| State | Meaning |
|---|---|
| **Cleared** | The condition ended. An email was sent. |
| **Ended: alerting switched off** | Someone switched alerting off |
| **Ended: device retired** | The device was taken out of service |
| **Ended: no recent readings** | Too few recent readings to measure movement. A **Rover missing** or **No fix** alert says why. |
| **Ended: baseline reset** | The rover's baseline was reset after the alert opened |

Only opening and clearing send an email. An alert that ends sends none.

## Alert settings

### Alerting

Alerting is off on a new network. When it is off, nothing is checked and nobody is emailed.

To switch it on, an owner or admin selects **Switch on** and confirms. Nothing is raised until the next upload arrives. The 7-day rate counts readings from before the switch, so a rover already moving faster than the threshold alerts at its first upload after it.

**Switch off** closes the open alerts without an email.

### Thresholds

Owners and admins can change each threshold. The page shows its default beside it.

| Threshold | Default | Range |
|---|---|---|
| **Base silent after** | 2 slots of 6 h | 1 to 8 |
| **Rover missing after** | 3 uploads in a row | 1 to 8 |
| **No fix after** | 4 uploads in a row | 1 to 8 |
| **Low battery under** | 3,500 mV at rest | 2,500 to 4,500 |
| **Low battery in a row** | 2 readings | 1 to 8 |
| **Movement faster than** | 1.0 mm/day over 7 days | 0.1 to 1,000 |
| **Or a confirmed step over** | 10 mm | 1 to 10,000 |

Because the battery voltage is uncalibrated, set its threshold from the trend each device shows on its page.

### Recipients

Alerts are emailed to the network's recipients when they open and when they clear. Owners and admins select **Add recipient** and choose a member of the project or enter **Another email address**, then confirm. **Remove** takes someone off the list.

If the network has no recipients, alerts still open and close on this page, but nobody is emailed. Other roles see how many recipients there are, not who they are.

## The email

Each email says what happened and what to do next, links to the device's page (for a silent base, the network's Live page), and names the project. Times are in UTC. Emails are in English.
