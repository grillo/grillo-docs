---
title: Plans
---

Every Grillo Cloud project has a plan. The plan decides which pages and tools you get and, for seismic sensors, where their data goes. Prices and the full feature comparison are on the [Grillo pricing page](https://grillo.io/pricing).

| Plan | Best for | Tabs in Grillo Cloud | Main tools |
|---|---|---|---|
| **Structural** | Buildings, warehouses, infrastructure | Live, Sensors, Triggers, Waveforms | [Triggers](/dashboard/triggers), [trigger alerts](/dashboard/alerts) |
| **Network** | Seismic networks that run their own processing | Sensors | [Data destination](/dashboard/data/data-server) |
| **Seismic** | Networks wanting automatic earthquake catalogs | Live, Sensors, Events, Alerts, Waveforms | [Events](/events/event-catalog), [Live map](/events/live-map), [earthquake alerts](/events/earthquake-alerts), [Waveforms](/dashboard/data/waveforms) |
| **Enterprise** | National systems and earthquake early warning | Live, Sensors, Events, Alerts, Waveforms | As Seismic, plus the [Data API](/dashboard/data/api) |
| **Landslide** | Slopes monitored with Grillo Slide | Live, Sensors, Movement, Alerts, Raw data | [Movement](/dashboard/landslide/movement), [landslide alerts](/dashboard/landslide/alerts), [raw data](/dashboard/landslide/raw-data) |

## Included in every plan

- Sensor health, connectivity history, and status
- Claiming sensors yourself: Grillo Pulse and Grillo One in Grillo Cloud, Grillo Slide with the Grillo Field app
- Unlimited users in the project
- 12 months of data retention, unless your contract says otherwise

## Structural

Grillo Cloud watches your sensors' shaking and records a **trigger** whenever it crosses the project's threshold. You see each trigger's peak ground acceleration and velocity, duration, and frequency, view and download its waveforms, and can get an alert by email, webhook, or SMS when shaking reaches an alert level.

See [Structural Monitoring](/modules/structural-health-monitoring).

## Network

Your sensors send their seismic data to your own server, which you set in **Project settings → Data destination**. Grillo Cloud keeps their health reports, so you still see every sensor's state, connectivity, and firmware on the **Sensors** tab.

## Seismic

Grillo detects and locates earthquakes from your sensors' continuous data: a live map of detections, an event catalog, earthquake alerts by email, webhook, or SMS, and waveforms to view and download.

## Enterprise

Everything in Seismic, scoped to your system, plus the read-only [Data API](/dashboard/data/api) for your own software. Enterprise can include earthquake early warning, more data retention and export destinations, private-cloud or on-premises hosting, and consultancy. [Contact Grillo](/support/contact) to scope it.

## Landslide

For [Grillo Slide](/hardware/grillo-slide) kits. Grillo Cloud shows each network of a base and its rovers on a map, how far and how fast every rover has moved since its baseline, and every device's health. It emails alerts when a rover moves faster than your threshold or a device stops reporting, and records raw GNSS observations on request for your own processing.

See [Landslide Plan](/dashboard/landslide).

## See your plan

Owners and admins can see the plan in **Project settings → General**. The project selector also shows each project's plan.

## Change your plan

Grillo changes plans for you. [Contact Grillo Support](/support/contact) to move to another plan.

A Landslide project stays on Landslide, and no other project can move to it: Grillo Slide devices and seismic sensors are always in separate projects.

## Pages outside your plan

If you open a page your plan does not include, for example **Events** on a Structural project, Grillo Cloud says which plans include it.
