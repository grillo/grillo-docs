---
title: Troubleshoot Grillo Pulse
sidebar:
  label: Troubleshooting
---

Start with the status light on the connector end, then Grillo Cloud. Do not open, reset, or rewire the sensor unless Grillo Support asks you to.

## Status light

Grillo Pulse has a status light on its connector end, next to the GNSS socket. It shows the sensor's status in colour:

| Light | Meaning |
|---|---|
| **Green** on | The cellular or Ethernet connection is up |
| **Red** on | The connection failed. The sensor keeps retrying. |
| Green and red both off | The sensor is starting up or still connecting |
| **White** blinking | Data is being sent. Each blink is a packet. |

A healthy sensor shows green on and white blinking steadily.

## Gather information

Before contacting support, record:

- Device ID, and whether it is Pulse Cellular or Pulse Ethernet
- Firmware version shown in Grillo Cloud
- Project and station code
- State and **Last SOH** in Grillo Cloud
- Connection type and signal strength, if shown
- Recent changes at the site: network, power, or moving the sensor
- Photographs of the installation and the label

## Sensor is missing from Grillo Cloud

1. Select the correct project in the project selector.
2. Filter by Device ID and station code.
3. Confirm the sensor was [claimed](/hardware/grillo-pulse/provisioning).
4. If Grillo Cloud says the ID isn't in Grillo's inventory when you claim it, check all 12 characters on the label. If it is still not found, contact support.

## Sensor is offline

1. Check **Last SOH** and the sensor's [connectivity history](/dashboard/sensors/sensor-details#connectivity) to see when it stopped reporting and whether it has been dropping out.
2. Check the M12 power cable is connected and tightened, and that the 12 V DC supply or solar kit has power.
3. Check the connection:
   - Pulse Cellular: check the mobile coverage at the site, and that the sensor is not inside a metal box or cabinet. Its cellular antenna is built in.
   - Pulse Ethernet: check the cable is fully seated through the weatherproof entry, that the port is live, and that the network gives out addresses by DHCP.
4. Pulse Ethernet on a managed network: check that outbound UDP on ports 5683 and 5684 is allowed. Ask the network administrator.
5. Restart the sensor: disconnect the M12 power cable, wait 30 seconds, and reconnect it.
6. Give it up to 5 minutes (cellular) or 1 minute (Ethernet), then refresh Grillo Cloud.
7. Contact support if it stays offline.

## Location or station is wrong

Open the sensor in Grillo Cloud, select **Edit**, correct the name, site, or position, and save. See [Edit a Sensor](/dashboard/sensors/configuring-sensor). To change the station code, contact support. Physical orientation has to be fixed at the installation.

## Noisy or implausible data

- If the geophone channel (`EHZ`) is flat or missing while the accelerometer channels look normal, contact support. Do not open the sensor to check it.

- Check that the base plate is bolted down firmly, level, and with the north mark pointing north.
- Look for loose fixings, or cables touching or tugging the enclosure.
- Note nearby machinery, traffic, wind, and people.
- Check the outside of the enclosure for damage or signs of water getting in.
- Contact support with installation photographs and the times you saw the problem.

## Firmware updates and reset

The current Grillo Pulse cannot be updated from Grillo Cloud yet; Grillo updates it for you. See [Update Firmware](/dashboard/sensors/firmware-updates).

Do not open the sensor or attempt a factory reset unless Grillo Support asks you to.

[Contact support →](/support/contact)
