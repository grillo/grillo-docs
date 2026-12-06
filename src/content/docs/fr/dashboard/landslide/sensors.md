---
title: Capteurs et pages des appareils
sidebar:
  label: Capteurs
---

**Sensors** liste tous les appareils du réseau, avec une grille de leurs cycles des 7 derniers jours. Sélectionnez un appareil pour ouvrir sa page.

![La page Sensors : une base et quatre rovers avec leur état, leur position, leurs satellites, leur signal maillé et leur batterie, et la grille des cycles des 7 derniers jours en dessous (données de démonstration)](/img/screenshots/cloud/landslide-sensors.png)

## La liste des appareils

L'en-tête compte les appareils, les rovers qui transmettent avec une position précise et les appareils à surveiller, et indique de quel cycle viennent les valeurs.

- **Find :** recherchez par identifiant, nom ou adresse MAC.
- **Filtres :** **All**, **Base**, **Rovers** et **Needs attention** (un appareil manquant, sans position précise ou dont la batterie est sous 3,5 V au repos), chacun avec son nombre.
- **Columns :** choisissez les colonnes à afficher.
- **Download CSV :** les lignes affichées, dans un fichier CSV.

Sélectionnez un en-tête de colonne pour trier.

| Colonne | Signification |
|---|---|
| **State** | **RTK fixed**, **no fix** ou **missing** pour un rover ; **uploaded** pour une base qui a envoyé le dernier cycle |
| **Device** | L'identifiant court, puis le nom et l'adresse MAC |
| **Role** | Base ou rover |
| **Firmware** | La version exécutée par l'appareil |
| **Last report** | L'heure de capture de son dernier rapport |
| **Fix** | La solution GNSS : **RTK fixed**, **RTK float**, **DGPS**, **standalone**, **dead reckoning** ou **no fix**. La base fonctionne en mode autonome (standalone). |
| **Sats** | Satellites utilisés |
| **Epochs** | Époques RTK fixed sur l'ensemble des époques du dernier cycle |
| **Corr age** | Âge des corrections venant de la base |
| **To fix** | Temps mis par le rover pour atteindre une solution RTK fixed |
| **Parent · hops** | L'appareil par lequel il relaie, et son nombre de sauts jusqu'à la base. La base affiche **LTE**. |
| **Mesh** | Signal radio du maillage ; pour la base, son signal mobile |
| **Battery** | Tension au repos. Non étalonnée : lisez-la comme une tendance. |
| **Temp**, **Boots** | Température et nombre de démarrages de l'appareil |

Une valeur que l'appareil n'a pas transmise s'affiche **—**.

## Cycles

La grille a une ligne par appareil et une case par cycle de 6 heures sur les 7 derniers jours.

| Case | Signification |
|---|---|
| Vert | Position précise (fixed) |
| Ambre | En vie, sans position précise |
| Rouge | Manquant |
| Bleu | La base a envoyé ses données |
| Pâle | Aucun envoi ce cycle, ou l'appareil n'était pas encore dans le réseau |

Survolez une case pour voir l'heure et le numéro du cycle. Un appareil qui semble silencieux peut simplement être en veille jusqu'au cycle suivant. Un ou deux cycles manqués méritent un coup d'œil ; trois ou plus signalent généralement une panne. Voir [Dépannage](/fr/hardware/grillo-slide/troubleshooting).

## La page d'un rover

![La page d'un rover : déplacement est, nord et vertical sur 30 jours, la vue en plan et les valeurs de déplacement, et ses panneaux GNSS, maillage et alimentation (données de démonstration)](/img/screenshots/cloud/landslide-rover.png)

L'en-tête affiche l'identifiant court et le nom du rover, son état, son firmware et le nombre de sauts par lesquels il relaie jusqu'à la base.

### Déplacement

Trois graphiques montrent le déplacement du rover vers l'est (**East**), le nord (**North**) et le haut (**Up**), en mm depuis sa référence. Choisissez **7 d**, **30 d**, **90 d** ou **Since baseline**.

- Le déplacement est la position du rover moins celle de la base, au même cycle.
- La référence est la première mesure RTK fixed du rover, ou la première après une [réinitialisation](#réinitialiser-la-référence-dun-rover). La légende sous les boutons donne sa date.
- Les points sont des mesures individuelles. La ligne est la médiane sur 1 jour. Seules les mesures RTK fixed sont tracées.
- Les mesures individuelles s'écartent jusqu'à environ 2 cm. Jugez le déplacement sur la tendance de plusieurs jours, pas sur un seul point. Voir [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring).

**Plan view** trace le chemin horizontal du rover depuis sa référence, vu du dessus, nord en haut. Les cases à côté donnent :

| Case | Signification |
|---|---|
| **Horizontal** | Distance horizontale depuis la référence, en mm |
| **Vertical** | Déplacement vertical depuis la référence, en mm |
| **Rate 7 d** | Vitesse sur les 7 derniers jours, en mm/jour |
| **Azimuth** | La direction du déplacement, en degrés depuis le nord |

### Panneaux de l'appareil

| Panneau | Valeurs |
|---|---|
| **GNSS · last cycle** | Solution et époques fixées, satellites, temps jusqu'à la position précise, âge des corrections, précision, HDOP |
| **Mesh** | Son parent avec le signal, et son nombre de sauts jusqu'à la base |
| **Power and device** | Batterie au repos et en charge, mode d'alimentation (**normal**, **saving**, **critical** ou **survival**), démarrages, identifiant et adresse MAC, position |
| **State of health · 30 days** | Un point par cycle pour la batterie, la température, les satellites, le temps jusqu'à la position précise, la file, le signal maillé et le temps d'éveil |

### Actions

Les propriétaires et les administrateurs voient aussi :

- **Request raw data :** ouvre [Données brutes](/fr/dashboard/landslide/raw-data) avec ce rover coché.
- **Reset baseline :** voir ci-dessous.
- **Edit name :** donnez à l'appareil un nom de 1 à 100 caractères.

## La page de la base

![La page de la base : son signal mobile, son levé, sa file d'envoi, son alimentation et 30 jours d'état de santé (données de démonstration)](/img/screenshots/cloud/landslide-base.png)

La base n'a pas de déplacement propre. Sa page affiche :

| Panneau | Valeurs |
|---|---|
| **Mobile** | Signal mobile et résultat de sa dernière tentative de connexion |
| **Survey** | La position qu'elle a relevée, l'altitude, la solution et la précision |
| **Queue** | Lots d'envoi en attente, cycles manqués et prochain contact |
| **Power and device** | Batterie, mode d'alimentation, démarrages, identifiant et adresse MAC |
| **State of health · 30 days** | Batterie, température, satellites, file, signal mobile et temps d'éveil |

Les propriétaires et les administrateurs peuvent utiliser **Edit name**.

## Réinitialiser la référence d'un rover

Réinitialisez la référence quand un rover a été déplacé ou remonté volontairement, pour que ce déplacement ne compte pas comme un mouvement du terrain.

1. Ouvrez la page du rover et sélectionnez **Reset baseline**.
2. Confirmez.

Le déplacement du rover repart de zéro à sa prochaine mesure RTK fixed. Ses mesures restent enregistrées, mais ses graphiques, son déplacement depuis la référence et ses vitesses repartent de ce moment. Une alerte de mouvement ouverte pour ce rover prend fin. L'opération est irréversible : notez les valeurs avant de réinitialiser.

Si la base ou son antenne bouge, le déplacement de tous les rovers est décalé de la même valeur : réinitialisez la référence de chaque rover. Si la base est maintenant à un autre endroit, [refaites d'abord son levé](/fr/hardware/grillo-slide/installation#effectuer-le-levé-de-la-base), puis réinitialisez les rovers.
