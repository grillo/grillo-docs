---
title: Live
---

**Live** is the first page of a Landslide project. It shows the network on a map and, beside it, the last cycle and what has changed.

![The Live page: the base and four rovers on the map, with mesh links and orange 7-day movement arrows, and the Last cycle, Movement since baseline, Base, and Recent panels (demo data)](/img/screenshots/cloud/landslide-live.png)

The page updates by itself when a new cycle arrives. There is nothing to refresh.

## The map

- The **base** is a square. **Rovers** are dots, coloured by their state in the last cycle:

  | Colour | State |
  |---|---|
  | Green | **RTK fixed**: the rover reported a precise position |
  | Amber | **Alive · no fix**: the rover reached the base but did not get a precise fix |
  | Red | **Missing**: the base did not hear from the rover |

- Each device's label shows its state, its hops to the base, and the satellites it used.
- A dashed line joins each rover to its **mesh parent**, the device it relays its readings through.
- An orange arrow from each rover shows its horizontal movement over the last 7 days, enlarged so millimetres show on the map. The legend gives the scale.
- Select a device to open its page.

The card at the top left names the network, counts its base and rovers, and lists the firmware they run. A device that has not reported a position yet is not on the map; the map says how many.

### Map layers

| Button | Shows |
|---|---|
| **Movement 7 d** | The 7-day movement arrows (on by default) |
| **Mesh links** | The lines to each rover's mesh parent (on by default) |
| **Signal** | Colours the rovers by mesh signal, weaker to stronger, instead of by state |
| **Battery** | Colours the rovers by resting battery voltage: 3.5 V or more, or under 3.5 V |

## Last cycle

| Row | Meaning |
|---|---|
| Badge | How many devices reported, for example **4/4 reported** |
| **Slot** | The 6-hour slot of the last cycle, and its number |
| **RTK fixed** | How many rovers reported a precise fix |
| **Mesh** | The most hops any reading took to reach the base |
| **Upload** | When Grillo Cloud received the base's upload |
| **Next wake** | When the devices wake next, with a bar counting down to it |

## Movement since baseline

Each rover's horizontal and vertical (**Up**) movement in mm since its baseline, and its rate in mm/day over the last 7 days. Select a column heading to sort. A rate faster than the network's [movement alert threshold](/dashboard/landslide/alerts#thresholds) is shown in orange. **open** goes to the [Movement](/dashboard/landslide/movement) page.

## Base

The base's battery voltage at rest and under load (uncalibrated, so read it as a trend), its mobile signal, and how many upload batches are waiting in its queue.

## Recent

What changed in the last 7 days, newest first: a rover going missing or coming back, losing its fix or getting it again, the base missing an upload, and [alerts](/dashboard/landslide/alerts) opening and clearing. Select an alert to open the Alerts page.
