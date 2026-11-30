---
title: Cellulaire et SIM
---

Cette page concerne uniquement Pulse Cellular.

Pulse Cellular se connecte en LTE Cat-1. Si votre commande comprend une carte SIM Grillo et un forfait de données, Grillo installe et configure la carte SIM avant l'expédition : le capteur se connecte donc dès qu'il est alimenté et couvert par le réseau. Il n'y a ni APN ni autre paramètre mobile à saisir.

Si votre commande ne comprend pas de carte SIM Grillo, [contactez le support Grillo](/fr/support/contact) avant d'installer la vôtre.

:::caution[Ne changez pas la carte SIM]
Laissez en place la carte SIM fournie. Le capteur est configuré pour cette carte SIM, et l'ouverture du boîtier peut compromettre son étanchéité. Si vous devez utiliser une autre carte SIM ou un autre opérateur, [contactez d'abord le support Grillo](/fr/support/contact).
:::

## Couverture

Pulse Cellular prend en charge le LTE sur la bande 20 (très utilisée au Royaume-Uni et en Europe) et sur les bandes 12 et 13 (utilisées aux États-Unis). Avant de choisir un site :

1. Vérifiez qu'il y a une couverture LTE au point d'installation exact, et pas seulement à proximité.
2. En cas de doute, testez d'abord le capteur à cet endroit.
3. Éloignez les antennes des grandes surfaces métalliques et des obstacles.

Dans Grillo Cloud, la section **Current connection** de la page du capteur affiche son **Link** et son signal, l'**Operator** et l'**ICCID**. Vérifiez le signal à la position d'installation avant de quitter le site.

## Synchronisation

Le capteur règle son horloge à partir du réseau une fois connecté. En cellulaire, la première fois peut prendre jusqu'à 5 minutes ; les données enregistrées avant cela peuvent être mal horodatées.

## S'il ne se connecte pas

- Vérifiez que les antennes cellulaire et GPS sont vissées sur les bons connecteurs SMA.
- Vérifiez la couverture sur le site, ou essayez à un endroit où le signal est plus fort.
- Débranchez l'alimentation 12 V CC, attendez 30 secondes et rebranchez-la.
- Patientez 5 minutes, puis vérifiez Grillo Cloud.
- S'il ne se connecte toujours pas, contactez le support en indiquant l'identifiant de l'appareil (Device ID), l'emplacement du site et l'**ICCID** affiché dans Grillo Cloud, le cas échéant.
