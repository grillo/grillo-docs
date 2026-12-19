---
title: Grillo Pulse
---

Grillo Pulse est un capteur sismique qui réunit deux capteurs dans un même boîtier : un géophone pour les petits séismes lointains et un accéléromètre pour les fortes secousses. Il transmet ses données en temps réel par réseau cellulaire ou Ethernet.

:::caution[Alimentez-le en 12 V CC, pas par USB]
Grillo Pulse fonctionne entre 9 et 16 V CC (12 V nominal) via son connecteur d'alimentation M12, ou, sur Pulse Ethernet avec l'option PoE, par son câble Ethernet. Ses ports USB ne transportent que des données et ne peuvent pas alimenter le capteur. N'utilisez pas les ports USB, sauf si le support Grillo vous le demande.
:::

## En bref

| | |
|---|---|
| Géophone | 4,5 Hz vertical, convertisseur 32 bits, 100 échantillons par seconde. Réponse plate de 0,7 à 43 Hz après correction. Canal `EHZ`. |
| Accéléromètre | MEMS triaxial, ±2, ±4 ou ±8 g, réglable à distance. Canaux `HNZ`, `HNN`, `HNE` à 125 échantillons par seconde. |
| Connectivité | **Pulse Cellular :** LTE Cat 1, avec repli en 2G. **Pulse Ethernet :** Ethernet filaire 10/100 via un connecteur M12. |
| Alimentation | 9–16 V CC (12 V nominal), via le connecteur d'alimentation M12 à 4 broches. Pas de panneau solaire ni de batterie intégrés. Pulse Ethernet peut aussi être alimenté par son câble Ethernet (PoE), en option. |
| Connecteurs | Alimentation M12 et antenne GNSS SMA sur les deux versions, plus Ethernet M12 sur Pulse Ethernet. Pulse Cellular possède une antenne cellulaire intégrée. Voir [Contenu de la boîte](/fr/hardware/grillo-pulse/whats-in-the-box). |
| Synchronisation | GNSS, ou heure réseau (NTP) |
| Boîtier | Coque en plastique IP67 sur une plaque de base en acier, 194 × 103 mm, 52,5 mm de haut. |
| Voyant d'état | Côté connecteurs. Voir [Voyant d'état](/fr/hardware/grillo-pulse/troubleshooting#voyant-détat). |
| Géré dans | [Grillo Cloud](/fr/dashboard) |
| Fiche technique | [Fiche technique de Grillo Pulse (PDF, en anglais)](https://grillo.io/assets/datasheets/grillo-pulse-datasheet.pdf) : seuil de détection, bruit propre, niveau d'écrêtage et dynamique |

## Deux versions

Les deux versions sont le même capteur avec une connexion différente. Consultez votre commande ou l'étiquette du boîtier pour savoir laquelle vous avez. Pulse Ethernet possède trois prises côté connecteurs, marquées `gps`, `eth` et `dc 12v` ; Pulse Cellular n'a pas de prise `eth`.

- **Pulse Cellular** se connecte via le réseau mobile. Utilisez-le là où il y a une couverture mobile mais pas de réseau filaire. Voir [Cellulaire et SIM](/fr/hardware/grillo-pulse/sim-card-setup).
- **Pulse Ethernet** se connecte à un réseau filaire. Utilisez-le là où vous disposez d'un port réseau et souhaitez une connexion fixe. Voir [Connectivité](/fr/hardware/grillo-pulse/network-setup).

## Étapes d'installation

1. [Vérifiez le contenu de la boîte](/fr/hardware/grillo-pulse/whats-in-the-box) et notez l'identifiant de l'appareil (Device ID).
2. [Associez-le dans Grillo Cloud](/fr/hardware/grillo-pulse/provisioning).
3. [Testez-le sur l'établi](/fr/hardware/grillo-pulse/quick-start) : alimentation, connexion et présence en ligne dans Grillo Cloud.
4. [Installez-le sur site](/fr/hardware/grillo-pulse/physical-installation).
5. [Vérifiez qu'il est en ligne](/fr/dashboard/sensors/sensor-status) avant de partir.

## La configuration est terminée lorsque

Dans Grillo Cloud :

- L'identifiant de l'appareil et le code de station sont corrects.
- Le capteur est **online** et **Last SOH** est récent.
- Le type de connexion correspond à la version : cellulaire ou Ethernet.
- Les coordonnées et le nom de l'emplacement sont corrects.

## Alimentation autonome

Pulse est alimenté en 12 V CC sur son connecteur d'alimentation M12. Il n'a ni panneau solaire ni batterie intégrés. Pour un site sans alimentation secteur, branchez un kit solaire, c'est-à-dire un panneau solaire et une batterie qui fournissent du 12 V CC. Grillo en propose deux :

- **Pour l'enregistrement continu**, lorsque le capteur enregistre et transmet des données en permanence.
- **Pour l'enregistrement sur déclenchement**, lorsque le capteur enregistre sur déclenchement, par exemple pour la surveillance de l'état des structures.

Demandez à Grillo quel kit convient à votre site, ou utilisez votre propre régulateur de charge solaire et une batterie qui fournissent un 12 V CC stable.

:::note[Anciennes unités Pulse]
Ce guide porte sur le Grillo Pulse actuel. Les unités installées avant 2026 utilisent un matériel et un firmware différents. Si vous en avez une en charge, [contactez le support Grillo](/fr/support/contact) pour connaître les procédures correspondantes.
:::
