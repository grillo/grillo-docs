---
title: Codes de réseau et de station
---

Grillo Cloud nomme les stations sismiques avec des codes FDSN afin que vos données s'alignent avec les autres logiciels sismiques. Une station s'écrit sous la forme code de réseau et code de station, par exemple `HT.E4F5`.

## Code de réseau

Chaque projet a un code de réseau FDSN. Grillo le définit lors de la création de votre projet ; il n'y a donc aucun réseau à créer ou à sélectionner dans Grillo Cloud.

Indiquez à Grillo le code souhaité lors de votre commande. Pour des données opérationnelles, utilisez un code qui vous a été attribué par la [FDSN](https://www.fdsn.org/networks/). Un code inventé peut entrer en conflit avec le réseau de quelqu'un d'autre. Pour changer le code plus tard, [contactez le support Grillo](/fr/support/contact).

## Codes de station

Lorsque vous [associez un capteur](/fr/dashboard/sensors/adding-sensor), Grillo Cloud crée sa station et la nomme avec les quatre derniers caractères du Device ID. Un capteur dont le Device ID est `A0B1C2D3E4F5`, dans un projet au code de réseau `HT`, devient la station `HT.E4F5`.

Vous donnez à la station un **Name** lisible et une **Fixation** dans [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor). Le code de station lui-même ne peut pas être modifié dans Grillo Cloud ; pour utiliser un autre code, [contactez le support Grillo](/fr/support/contact).

## Canaux

| Canal | Capteur | Fréquence | Enregistré par |
|---|---|---|---|
| `EHZ` | Géophone, vertical | 100 Hz | Grillo Pulse |
| `HNZ` | Accéléromètre, vertical | 125 Hz | Grillo Pulse, Grillo One |
| `HNN` | Accéléromètre, nord | 125 Hz | Grillo Pulse, Grillo One |
| `HNE` | Accéléromètre, est | 125 Hz | Grillo Pulse, Grillo One |

Grillo One n'a pas de géophone, ses stations n'ont donc pas de canal `EHZ`.
