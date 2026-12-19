---
title: Pulse quick start
---

Bench-test a Grillo Pulse before you take it to site. It takes about 15 minutes and catches most problems while they are still easy to fix.

:::caution[Before you connect anything]
Power the sensor only from 9–16 V DC (12 V nominal), through its M12 power connector. Do not open the enclosure: everything inside is connected at the factory. The only exception is fitting your own SIM in Pulse Cellular; see [Cellular and SIM](/hardware/grillo-pulse/sim-card-setup).
:::

```mermaid
flowchart TD
  A[1. Inspect and record] --> B[2. Claim it in Grillo Cloud] --> D{3. Connect it}
  D -->|Pulse Cellular| E[Fit the GNSS antenna]
  D -->|Pulse Ethernet| F[Connect the Ethernet cable]
  E --> G[4. Power on from 9–16 V DC]
  F --> G
  G --> H[5. Online in Grillo Cloud]:::accent --> I[6. Prepare for the site]
  classDef accent stroke-width:2px
```

## 1. Inspect and record

- [ ] Check whether the sensor is Pulse Cellular or Pulse Ethernet.
- [ ] Record the 12-character Device ID from the label.
- [ ] Photograph the label and its QR code.
- [ ] Check the enclosure, connectors, and accessories for damage, and against your packing list. See [What's in the Box](/hardware/grillo-pulse/whats-in-the-box).

Stop and [contact support](/support/contact) if anything is damaged, missing, or does not match your order.

## 2. Claim it in Grillo Cloud

1. Sign in at [cloud.grillo.io](https://cloud.grillo.io).
2. Select your project in the project selector.
3. Open **Sensors** and select **Add sensor**.
4. Type the full Device ID and select **Claim**.
5. Enter the station's position, or select **Place later** if you are not at the site yet.

The sensor appears in the list as **not seen**. That is expected until it is powered and connected.

## 3. Connect it

**Pulse Cellular**

- [ ] Screw the GNSS puck antenna onto the SMA socket marked `gps`. The cellular antenna is built in.
- [ ] Check that you have mobile coverage where you are testing.

If Grillo supplied the SIM, it is already set up; there is nothing to configure.

**Pulse Ethernet**

- [ ] Connect the M12-to-Ethernet cable to the M12 Ethernet connector, and the other end to a port that gives out addresses automatically (DHCP).
- [ ] To use GNSS timing, screw the GNSS puck antenna onto the SMA GNSS connector.
- [ ] Make sure the network allows outbound UDP on ports 5683 and 5684.

## 4. Power on

Connect the M12-to-DC power cable to the M12 power connector, then connect it to a 9–16 V DC supply (12 V nominal) or solar kit. The sensor starts, connects, and begins reporting.

- Pulse Ethernet usually comes online within a minute.
- Pulse Cellular can take up to 5 minutes the first time, while it registers on the mobile network and sets its clock.

Watch the status light on the connector end, next to the GNSS socket: see [Status light](/hardware/grillo-pulse/troubleshooting#status-light). Then confirm in Grillo Cloud.

## 5. Check Grillo Cloud

- [ ] Find the sensor by Device ID or station code.
- [ ] It shows **online**.
- [ ] **Last SOH** is current.
- [ ] The **Link** is **cell** or **eth**, matching the variant.
- [ ] A firmware version is shown.
- [ ] For Pulse Cellular, signal strength is shown.

If any check fails, see [Troubleshooting](/hardware/grillo-pulse/troubleshooting) before you go to site.

## 6. Prepare for the site

- [ ] Plan where the sensor, antennas, and cables will go.
- [ ] Bring a level and suitable fixings for the mounting surface.
- [ ] Bring a phone to capture the coordinates at the sensor.

Continue with [Physical Installation](/hardware/grillo-pulse/physical-installation).
