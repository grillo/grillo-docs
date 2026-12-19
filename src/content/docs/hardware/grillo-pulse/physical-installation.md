---
title: Install a Grillo Pulse
sidebar:
  label: Physical installation
---

A seismic sensor must be rigidly coupled to a stable part of the ground or structure. Site quality often matters more than small differences in sensor specification.

## Choose the site

Prefer a location that is:

- On a concrete slab, bedrock, or another stiff structural element
- At or near ground level
- Away from machinery, pumps, HVAC equipment, doors, roads, and foot traffic
- Protected from flooding, standing water, impact, tampering, and cable strain
- Accessible for maintenance
- Suitable for the connection: mobile coverage for Pulse Cellular (its antenna is inside the shell, so not inside a metal box), or a network cable for Pulse Ethernet, and a clear view of the sky for the GNSS antenna

Record unavoidable sources of environmental noise.

## Prepare before mounting

1. Complete the [Pulse Quick Start](/hardware/grillo-pulse/quick-start).
2. Confirm the sensor is claimed in the correct project.
3. Record and photograph external labels.
4. Confirm mounting hardware is suitable for the surface.
5. Have four M5 bolts or anchors suitable for the surface.
6. Disconnect power before installation work.

## Mount and orient

Bolt the steel base plate flat to a horizontal surface, shell up. It has two 5.5 mm holes at each end, for M5 bolts or anchors.

![Grillo Pulse from above: the shell is 164 mm long, the steel base plate 194 × 97 mm with two mounting holes at each end. The north mark, a triangle and the letter n, is on the top in the corner at the far end from the connectors.](/img/products/grillo-pulse-top.webp)

- Clean loose material from the mounting surface.
- Point the north mark on the top of the shell (a triangle and the letter `n`, in the corner away from the connectors) to north. The sensor reports its horizontal channels against that mark.
- Check with a level on the top of the base plate that the sensor sits level.
- Tighten all four bolts so the plate cannot rock, slide, or rotate.
- Route cables with strain relief and a drip loop where appropriate.
- Keep antenna cables within their bend and weatherproofing limits.

## Power and weatherproofing

- Power the sensor with 9–16 V DC (12 V nominal) through its M12 power connector, or, on Pulse Ethernet with the PoE option, over its Ethernet cable.
- Do not open or modify the sensor unless Grillo Support asks you to.
- Make sure every M12 and SMA connector is fully tightened.
- Fit a cap on any socket you do not use, and check the strain relief before applying power.
- Route cables so water runs off them, not along them into the connectors.

## Final acceptance

Before leaving the site:

1. Confirm the sensor is secure, upright, and level.
2. Record coordinates, elevation, orientation, mounting method, antenna placement, and photographs.
3. Update the station's position in Grillo Cloud. See [Edit a Sensor](/dashboard/sensors/configuring-sensor).
4. Confirm the sensor is **online** in Grillo Cloud, with a current **Last SOH** and the expected connection type.
5. For Pulse Cellular, check signal strength at the installed position.

If these checks cannot be completed, treat the installation as incomplete.
