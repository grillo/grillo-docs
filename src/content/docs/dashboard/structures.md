---
title: Structures
---

On the [Structural plan](/modules/structural-health-monitoring), a project can list the buildings, bridges, dams and other structures it monitors. Each sensor is put on a structure at a position, such as **Roof** or **Floor 12**. The **Sensors** page then shows each structure's sensors together, top first.

Everyone in the project sees the structures. Owners and admins can add, edit and remove them.

## Kinds of structure

Each structure is one of these kinds. The kind sets what you can record about it and the positions a sensor can have on it.

| Kind | What you can record | Positions |
|---|---|---|
| **Building** | Structure type, storeys, basements, year built, use | Roof, Floor *n*, Ground floor, Basement *n*, Free field |
| **Bridge** | Bridge type, spans, year built | Deck, span *n*; Pier *n*; Abutment; Free field |
| **Dam** | Dam type, height, year built, design levels OBE and MDE (mg) | Crest, Abutment, Foundation or gallery, Free field |
| **Tower or chimney**, **Tunnel**, **Industrial structure**, **Other** | Height (length for a tunnel), year built | Top, Elsewhere, Base, Free field |

A building's structure type is **Wood**, **Steel frame**, **Concrete frame**, **Concrete walls**, **Reinforced masonry**, or **Unreinforced or confined masonry**.

**Free field** is a sensor on the ground near the structure, away from it, which records the shaking the structure received. **Elsewhere** is any other place; describe it in the sensor's **Mounting** field.

All the facts are optional: leave any you do not know at **Don't know**.

## Add a structure

Open **Project settings → Structures** and select **Add structure**. Then:

1. Choose the **Kind** and enter a name, such as `North bridge` or `Clinic`.
2. Optionally, enter **Where it is**, as latitude and longitude. A sensor you add to the structure starts there.
3. Fill in **What you know about it**.
4. Select **Save**.

You can also create a structure while you [claim a sensor](/dashboard/sensors/adding-sensor) or [edit one](/dashboard/sensors/configuring-sensor): choose **New structure** under **Which structure is it on?**.

**Project settings → Structures** lists each structure with its kind, how many sensors it has, and what is known about it. Select **Edit structure** to change one, or **Remove structure** in its dialog to delete it. Its sensors stay in the project, on no structure.

## Put a sensor on a structure

When you claim a sensor, Grillo asks **Which structure is it on?**: an existing structure, a **New structure**, or **Not on a structure**. The structure you chose last is offered for the next sensor. Then choose its **Position on the structure**, with a number where the position has one (a floor, a span, a pier).

To change it later, open the sensor's page and select **Edit**. See [Edit a sensor](/dashboard/sensors/configuring-sensor).

## Sensors by structure

On the **Sensors** page, sensors are grouped by structure. Each group's heading gives the structure's name and kind, how many of its sensors are online, and when it last shook, with **Edit structure** for owners and admins. Within a group, sensors are listed top first, down to the free field. Sensors on no structure come last, under **Not on a structure**.

Turn off **Group by structure** to see one list, with a **Position** column that names the structure. Use **All structures** to show one structure, or the sensors on none. See [Sensor table](/dashboard/sensors/table-view).

Each [trigger](/dashboard/triggers) is stored with the structure its sensor was on when it was recorded.
