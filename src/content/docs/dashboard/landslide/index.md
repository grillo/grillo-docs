---
title: Landslide plan
---

The Landslide plan is the Grillo Cloud plan for [Grillo Slide](/hardware/grillo-slide). It shows how far and how fast each rover on your slope has moved, the health of every device, and alerts when a rover moves or a device goes quiet.

![The Live page of a Landslide project: the network map with the base, four rovers, their mesh links and 7-day movement arrows, and the last cycle beside it (demo data)](/img/screenshots/cloud/landslide-live.png)

Screenshots in this section use demo data.

## Sign in

Landslide projects are in the same Grillo Cloud as every other plan. Sign in at [cloud.grillo.io](https://cloud.grillo.io) with your Grillo Cloud account. Grillo creates your project and invites you; see [Create an Account](/dashboard/account/creating-account).

A project is on the Landslide plan from the day it is created, and its plan does not change. If you also have Grillo Pulse or Grillo One sensors, they are in a separate project: switch between the two with the project selector.

## How your devices are organized

```text
Project (Landslide plan)
└── Network
    ├── Base
    └── Rovers (up to 8)
```

- A **network** is one base and its rovers: one Grillo Slide kit.
- Networks and their devices are set up in the field with the [Grillo Field app](#grillo-field-app). A network shows in Grillo Cloud after its base's first upload.
- If the project has more than one network, a **Network** selector appears next to the project selector. Every page shows the network you pick. The choice is remembered in this browser.

Every device wakes and reports once per 6-hour cycle, at 00:00, 06:00, 12:00, and 18:00 UTC. All times in Grillo Cloud are in UTC.

## Tabs

| Tab | Use it to |
|---|---|
| **Live** | See the network on a map, the last cycle, each rover's movement since its baseline, and what changed recently. See [Live](/dashboard/landslide/live). |
| **Sensors** | Check every device's state, fix, signal, and battery, the last 7 days of cycles, and open a device's page with its movement charts. See [Sensors](/dashboard/landslide/sensors). |
| **Movement** | Compare every rover's movement on one chart and download the figures. See [Movement](/dashboard/landslide/movement). |
| **Alerts** | See open alerts and their history, and set thresholds and who is emailed. See [Alerts](/dashboard/landslide/alerts). |
| **Raw data** | Request raw GNSS observations and download them for post-processing. See [Raw Data](/dashboard/landslide/raw-data). |

The connection indicator, project selector, and account menu work as on every plan. See [Grillo Cloud](/dashboard#navigation).

## What each role can do

Every role sees all five tabs.

| Action | Viewer | Member | Admin | Owner |
|---|:-:|:-:|:-:|:-:|
| See every page, download CSV and raw files | ✓ | ✓ | ✓ | ✓ |
| Rename a device, reset a rover's baseline | | | ✓ | ✓ |
| Request raw data | | | ✓ | ✓ |
| Switch alerting on or off, change thresholds and recipients | | | ✓ | ✓ |
| Claim and set up devices in Grillo Field | | | ✓ | ✓ |
| Manage members | | | ✓ | ✓ |

See [Roles](/dashboard/organizations#roles) for the rest of what each role does in a project.

## Grillo Field app

Devices are claimed and set up with the **Grillo Field** app, on Android now, with the iPhone version coming soon. Sign in to it with your Grillo Cloud email and password. Setting up devices needs the owner or admin role in the project.

- Sign in before you drive out: signing in needs a mobile signal.
- A password reset or change signs the phone out. Sign in again and carry on where you were.

## Firmware updates

Grillo manages Slide firmware and updates it over the air; nobody needs to visit the site. The base updates first, at its next upload. The rovers follow once the base reports its new firmware running: the base passes it to them over the radio mesh. A device's page shows the version it runs.
