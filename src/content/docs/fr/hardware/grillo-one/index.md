---
title: Grillo One
---

Grillo One est un capteur sismique de mouvements forts doté d'un accéléromètre MEMS triaxial. Il se connecte en Ethernet ou en Wi-Fi et s'alimente par son port USB-C. Son matériel et son logiciel sont open source ; c'est le même appareil que celui utilisé dans le projet OpenEEW.

## En bref

| | |
|---|---|
| Capteur | Accéléromètre MEMS triaxial |
| Canaux | `HNZ`, `HNN`, `HNE` à 125 échantillons par seconde |
| Connectivité | Ethernet, ou Wi-Fi (2,4 GHz) si aucun câble Ethernet n'est branché au démarrage |
| Alimentation | USB-C, 5 V. L'USB-C est la seule entrée d'alimentation. |
| Synchronisation | Heure réseau (NTP) |
| Voyants d'état | Trois voyants de couleur : Network, Sensor et Data. Voir [Voyants d'état](/fr/hardware/grillo-one/setup#voyants-détat). |
| Firmware | Mis à jour à distance [par le support Grillo](/fr/dashboard/sensors/firmware-updates). Dernière version : 1.0.1. Voir [Firmware](/fr/hardware/grillo-one/setup#mises-à-jour-du-firmware). |
| Géré dans | [Grillo Cloud](/fr/dashboard) |

Grillo One n'a ni géophone, ni GNSS, ni batterie, ni modem cellulaire. Pour ces fonctions, voir [Grillo Pulse](/fr/hardware/grillo-pulse).

## Étapes de configuration

1. [Associez le capteur](/fr/dashboard/sensors/adding-sensor) à Grillo Cloud avec son identifiant d'appareil (Device ID).
2. [Connectez-le et installez-le](/fr/hardware/grillo-one/setup).
3. [Vérifiez qu'il est en ligne](/fr/dashboard/sensors/sensor-status).

Associez-le avant de le connecter ou peu après. Un Grillo One envoie des rapports d'état dès qu'il est en ligne, mais il ne commence à envoyer des données sismiques qu'une fois associé et après avoir reçu son code de station de Grillo Cloud.

## Identifiant de l'appareil

L'identifiant de l'appareil (Device ID) comporte 12 caractères hexadécimaux en majuscules, par exemple `A0B1C2D3E4F5`. Il est imprimé sur l'étiquette du capteur. Notez-le avant de fixer le capteur.
