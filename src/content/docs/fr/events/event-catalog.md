---
title: Catalogue d'événements
---

Ouvrez **Events** pour parcourir les séismes que Grillo Cloud a détectés pour le projet actif, du plus récent au plus ancien. Les nouveaux événements apparaissent dans la liste dès qu'ils sont détectés.

![La liste Events avec la magnitude, l'heure d'origine, le lieu, la profondeur, les stations, le statut et un bouton Replay sur chaque ligne](/img/screenshots/cloud/events.png)

## Filtrer et rechercher

- **Période :** **24 h**, **7 d**, **30 d** (par défaut), **1 y** ou **all**.
- **Min mag :** **any**, ou de **≥ 1** à **≥ 5**.
- **Status :** **any**, **preliminary**, **confirmed**, **final** ou **withdrawn**. Voir [Statut d'un événement](#statut-dun-événement).
- **Source :** **any**, **this system**, ou **old system** pour les événements importés de l'ancien Grillo Cloud.
- **Region or id** trouve les événements par nom de lieu ou par Event ID.

L'en-tête indique le nombre d'événements listés. Sélectionnez **Load more** pour voir les plus anciens.

## Colonnes

| Colonne | Signification |
|---|---|
| **Mag** | Magnitude estimée, colorée selon sa taille |
| **Origin time (UTC)** | Moment où le séisme a commencé |
| **Place** | Distance et direction depuis la localité la plus proche, par exemple **6 km S of Léogâne, Haiti**, ou **near** une localité à moins de 3 km. Porte la mention **alerted** si une [alerte](/fr/events/earthquake-alerts) a été envoyée pour lui, et **old system** s'il a été importé de l'ancien Grillo Cloud |
| **Depth** | Profondeur estimée en kilomètres |
| **Stations** | Nombre de stations qui l'ont détecté |
| **Status** | Degré de stabilité de l'estimation |
| **Rev** | Nombre de révisions de l'estimation |
| **Max intensity** | Les secousses les plus fortes de la [carte des secousses](/fr/events/shaking-maps) de l'événement, sur l'échelle de Mercalli modifiée. Vide si l'événement n'a pas de carte |

Sélectionnez un en-tête de colonne pour trier selon celle-ci. Sélectionnez une ligne pour ouvrir les [détails de l'événement](/fr/events/event-details). Sélectionnez **▶ Replay** pour rejouer l'événement sur la [Carte en direct](/fr/events/live-map#rejouer-un-événement-passé) ; sur un téléphone, ouvrez l'événement et rejouez-le depuis sa page.

## Statut d'un événement

| Statut | Signification |
|---|---|
| **preliminary** | La première estimation, à partir des premières stations |
| **confirmed** | D'autres stations concordent ; l'estimation est en cours d'affinage |
| **final** | La localisation n'a pas changé depuis environ une minute |
| **withdrawn** | Grillo ne le considère plus comme un séisme |

## Si aucun événement n'apparaît

1. Élargissez la période, réglez **Min mag** sur **any** ou effacez la recherche.
2. Vérifiez que vos capteurs sont [en ligne](/fr/dashboard/sensors/sensor-status) et envoient leurs données à Grillo.
3. Vérifiez que le projet dispose du [forfait](/fr/dashboard/plans) Seismic ou Enterprise.
