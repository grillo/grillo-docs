---
title: Sensors and device pages
sidebar:
  label: Sensors
---

**Sensors** lists every device in the network, with a grid of its last 7 days of cycles. Select a device to open its page.

![The Sensors page: a base and four rovers with their state, fix, satellites, mesh signal and battery, and the cycle grid for the last 7 days below (demo data)](/img/screenshots/cloud/landslide-sensors.png)

## The device list

The heading counts the devices, the rovers reporting with a fix, and the devices that need attention, and says which cycle the values are from.

- **Find:** search by device ID, name, or MAC address.
- **Filters:** **All**, **Base**, **Rovers**, and **Needs attention** (a device that is missing, has no fix, or has a battery under 3.5 V at rest), each with its count.
- **Columns:** choose which columns to show.
- **Download CSV:** the rows shown, as a CSV file.

Select a column heading to sort by it.

| Column | Meaning |
|---|---|
| **State** | **RTK fixed**, **no fix**, or **missing** for a rover; **uploaded** for a base that uploaded the last cycle |
| **Device** | The short ID, then the name and MAC address |
| **Role** | Base or rover |
| **Firmware** | The version the device runs |
| **Last report** | When its last report was captured |
| **Fix** | The GNSS solution: **RTK fixed**, **RTK float**, **DGPS**, **standalone**, **dead reckoning**, or **no fix**. The base works standalone. |
| **Sats** | Satellites used |
| **Epochs** | RTK fixed epochs out of all epochs in the last cycle |
| **Corr age** | Age of the corrections from the base |
| **To fix** | Time the rover took to reach an RTK fixed solution |
| **Parent · hops** | The device it relays through, and its hops to the base. The base shows **LTE**. |
| **Mesh** | Mesh radio signal; for the base, its mobile signal |
| **Battery** | Voltage at rest. Uncalibrated: read it as a trend. |
| **Temp**, **Boots** | Temperature and how many times the device has started |

A value the device has not reported shows **—**.

## Cycles

The grid has one row per device and one cell per 6-hour cycle over the last 7 days.

| Cell | Meaning |
|---|---|
| Green | Fixed |
| Amber | Alive, no fix |
| Red | Missing |
| Blue | The base uploaded |
| Pale | No upload that cycle, or the device was not in the network yet |

Hover over a cell for the cycle's time and number. A device that looks quiet may simply be asleep until the next cycle. One or two missed cycles deserve a look; three or more usually mean a fault. See [Troubleshooting](/hardware/grillo-slide/troubleshooting).

## A rover's page

![A rover's page: east, north and up movement over 30 days, the plan view and movement figures, and its GNSS, mesh and power panels (demo data)](/img/screenshots/cloud/landslide-rover.png)

The header shows the rover's short ID and name, its state, firmware, and how many hops it relays through to reach the base.

### Movement

Three charts show the rover's movement **East**, **North**, and **Up** in mm since its baseline. Choose **7 d**, **30 d**, **90 d**, or **Since baseline**.

- Movement is the rover's position minus the base's position in the same cycle.
- The baseline is the rover's first RTK fixed reading, or its first after a [reset](#reset-a-rovers-baseline). The caption gives its date.
- Dots are single readings. The line is the 1-day median. Only RTK fixed readings are plotted.
- Single readings scatter by up to about 2 cm. Judge movement from the trend over several days, not from one point. See [Landslide Monitoring with GNSS](/concepts/landslide-monitoring).

**Plan view** draws the rover's horizontal path since its baseline, seen from above, with north up. The tiles beside it give:

| Tile | Meaning |
|---|---|
| **Horizontal** | Horizontal distance from the baseline, in mm |
| **Vertical** | Vertical movement since the baseline, in mm |
| **Rate 7 d** | Speed over the last 7 days, in mm/day |
| **Azimuth** | The direction of movement, in degrees from north |

### Device panels

| Panel | Values |
|---|---|
| **GNSS · last cycle** | Solution and fixed epochs, satellites, time to fix, correction age, accuracy, HDOP |
| **Mesh** | Its parent with the signal, and its hops to the base |
| **Power and device** | Battery at rest and under load, power mode (**normal**, **saving**, **critical**, or **survival**), boots, device ID and MAC, position |
| **State of health · 30 days** | One point per cycle for battery, temperature, satellites, time to fix, queue, mesh signal, and awake time |

### Actions

Owners and admins also see:

- **Request raw data:** opens [Raw Data](/dashboard/landslide/raw-data) with this rover ticked.
- **Reset baseline:** see below.
- **Edit name:** give the device a name of 1 to 100 characters.

## The base's page

![The base's page: its mobile signal, survey, upload queue, power, and 30 days of state of health (demo data)](/img/screenshots/cloud/landslide-base.png)

The base has no movement of its own. Its page shows:

| Panel | Values |
|---|---|
| **Mobile** | Mobile signal and the result of its last connection attempt |
| **Survey** | The position it surveyed, altitude, solution, and accuracy |
| **Queue** | Upload batches waiting, missed cycles, and its next contact |
| **Power and device** | Battery, power mode, boots, device ID and MAC |
| **State of health · 30 days** | Battery, temperature, satellites, queue, mobile signal, and awake time |

Owners and admins can **Edit name**.

## Reset a rover's baseline

Reset the baseline when a rover has been moved or remounted on purpose, so the move is not counted as ground movement.

1. Open the rover's page and select **Reset baseline**.
2. Confirm.

The rover's movement starts again at zero from its next RTK fixed reading. Its readings stay stored, but its charts, its movement since baseline, and its rates restart from then. An open movement alert for the rover ends. This cannot be undone, so note the values before you reset.

If the base or its antenna moves, every rover's movement shifts by the same amount: reset the baseline of every rover. If the base is now in a new place, first [survey it again](/hardware/grillo-slide/installation#survey-the-base), then reset the rovers.
