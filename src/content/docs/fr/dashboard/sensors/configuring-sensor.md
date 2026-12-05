---
title: Modifier un capteur
---

Les propriétaires et les administrateurs peuvent modifier le nom, la fixation, les notes et la position d'une station, et, dans un projet Structural, la structure sur laquelle elle se trouve. Ouvrez la page du capteur et sélectionnez **Edit**, en haut de la page ou dans la carte **Station**.

## Champs

| Champ | Rôle |
|---|---|
| **Name** | Un nom que votre équipe reconnaîtra, jusqu'à 200 caractères |
| **Fixation** | Comment et où il est fixé, par exemple `Boulonné au voile est du noyau`. Jusqu'à 500 caractères |
| **Latitude** | Degrés décimaux, de -90 à 90 |
| **Longitude** | Degrés décimaux, de -180 à 180 |
| **Elevation, m** | Altitude du site, de -500 à 9000 m. Facultatif |
| **Notes** | Accès, contacts, tout ce qui sera utile à la prochaine visite. Visible uniquement dans ce projet |
| **Structure** | Dans un projet Structural : la structure sur laquelle se trouve le capteur, une **Nouvelle structure**, ou **Sur aucune structure**. Voir [Structures](/fr/dashboard/structures) |
| **Position sur la structure** | L'endroit de la structure, par exemple **Toit** ou **Étage 12** |

Sélectionnez **Save**.

## Renseigner la position

- **Use my location** renseigne la latitude et la longitude depuis votre téléphone ou votre navigateur. Tenez-vous à côté du capteur lorsque vous l'utilisez ; une position prise à un bureau ou dans un véhicule place la station au mauvais endroit.
- **Use device GPS** les renseigne à partir du GPS du capteur lui-même, la médiane des dernières 24 heures. Cette option n'apparaît que pour les capteurs ayant un fix GPS.

Si la position enregistrée est à plus de 100 m de celle donnée par le GPS du capteur, la carte **Station** le signale. La carte affiche aussi la **Reported position** du GPS à côté de celle enregistrée.

## Déplacer une station

Un changement de plus de 100 m est un déplacement. La boîte de dialogue demande **Moved on, UTC** : la date et l'heure du déplacement du capteur. Les événements à partir de ce moment utilisent la nouvelle position ; les événements antérieurs gardent l'ancienne. Sélectionnez **Save and move**. La station conserve son code et ses données enregistrées.

Si la station n'a pas bougé et que la position enregistrée était simplement fausse, cochez **It didn't move: the saved position was wrong. Correct it in place.** Un changement de moins de 100 m est toujours une correction.

La carte **Station** liste toutes les positions qu'a eues la station, avec la date de chacune.

## Ce que la modification ne change pas

- **Code de station et code de réseau.** Ils sont définis lors de l’association du capteur. Pour les changer, [contactez le support Grillo](/fr/support/contact).
- **Type de matériel.** Grillo l'enregistre ; si la carte **Hardware** indique que le capteur déclare un autre type, Grillo peut le corriger.
- **Mode d'enregistrement et réglages de déclenchement.** Voir [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode).
- **Réglages Wi-Fi, Ethernet ou cellulaires.** Ils se règlent sur le capteur lui-même ; voir son guide matériel.
