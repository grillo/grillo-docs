---
title: Cellular and SIM
---

This page applies to Pulse Cellular only.

Pulse Cellular connects over LTE Cat-1. If your order includes a Grillo SIM and data plan, Grillo fits the SIM and sets it up before shipping, so the sensor connects as soon as it has power and coverage. There is no APN or other mobile setting to enter.

If you do not use a Grillo SIM, you fit your own SIM before you install the sensor. [Contact Grillo Support](/support/contact) first: tell them your carrier, and the APN if your SIM needs one, so the sensor is set up for it.

## Fit your own SIM

This is the only reason to open a Pulse. Do it indoors, on a clean, dry bench.

1. Disconnect the power and all cables.
2. Turn the sensor over. Remove the six small screws in the underside of the steel base plate. Leave the four large holes at the ends alone: they are for mounting.
3. Lift the base plate off the shell slowly. The geophone sits on the base plate and stays connected to the board by its lead; do not pull on it.
4. Swap the SIM in the SIM holder on the board.
5. Put the base plate back, check that no lead is trapped and the seal is clean and seated, and tighten the six screws evenly.

Opening the sensor carelessly can let water in. If you are unsure, ask Grillo Support before you start.

## Coverage

Pulse Cellular supports LTE on band 20 (used widely in the UK and Europe) and bands 12 and 13 (used in the US). Before you choose a site:

1. Check that there is LTE coverage at the exact installation point, not just nearby.
2. If you are unsure, bench-test the sensor there first.
3. The cellular antenna is inside the shell, so keep the sensor clear of large metal surfaces and do not install it inside a metal box.

In Grillo Cloud, **Current connection** on the sensor's page shows its **Link** and signal, **Operator**, and **ICCID**. Check the signal at the installed position before you leave the site.

## Timing

The sensor sets its clock from the network once it connects. On cellular, the first time can take up to 5 minutes; data recorded before that may be mis-timed.

## If it does not connect

- Check that the GNSS antenna is screwed onto the SMA socket marked `gps`, and that the sensor is not inside a metal box or cabinet.
- Check coverage at the site, or try somewhere with a stronger signal.
- Disconnect the 12 V DC power, wait 30 seconds, and reconnect it.
- Give it 5 minutes, then check Grillo Cloud.
- If it still does not connect, contact support with the Device ID, the site location, and the **ICCID** shown in Grillo Cloud, if any.
