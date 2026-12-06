---
title: Données brutes
---

**Raw data** vous permet d'enregistrer des observations GNSS brutes de la base et des rovers choisis, et de les télécharger pour les post-traiter dans vos propres outils.

![La page Raw data : le formulaire de demande à gauche, une demande en cours d'enregistrement, et la liste des fichiers avec leurs vérifications (données de démonstration)](/img/screenshots/cloud/landslide-raw.png)

## Demander des données brutes

Les propriétaires et les administrateurs peuvent faire une demande. Les autres rôles peuvent consulter les demandes et télécharger les fichiers.

1. Sous **Devices**, cochez les rovers à enregistrer. La base est toujours incluse : un fichier de rover a besoin du fichier de la base du même cycle. Vous pouvez aussi partir de la page d'un rover avec **Request raw data**.
2. Sous **Keep recording for**, choisissez **Next cycle**, **24 h**, **7 d** ou **30 d**.
3. Sélectionnez **Request for N devices**. Pour 7 d ou 30 d, confirmez.

:::caution[Les longues demandes consomment de la batterie]
À chaque cycle d'une demande, la base et les rovers choisis restent éveillés avec les données mobiles actives environ 1 à 5 minutes de plus, quatre fois par jour. Une demande de 7 jours couvre 28 cycles et une de 30 jours 120 : leurs batteries se vident plus vite. Pour enregistrer plus de 30 jours, faites une nouvelle demande quand la précédente se termine.
:::

Le formulaire affiche aussi :

| Ligne | Signification |
|---|---|
| **Format** | RTCM3 MSM, jusqu'à 115 s par fichier |
| **First file** | Le cycle d'où viendront les premiers fichiers |
| **Today** | La part utilisée de l'allocation quotidienne de 32 Mio du réseau |

La base prend en compte une demande lors de son prochain envoi et les appareils enregistrent au cycle suivant : les premiers fichiers arrivent donc en deux cycles au plus. L'enregistrement de données brutes ne remplace jamais la mesure normale de ce cycle.

Une nouvelle demande remplace celle en cours.

### La demande en cours

Une ligne au-dessus des fichiers montre la demande en cours et son état : **waiting for base**, **recording**, **done** ou **cancelled**, avec les appareils, la date de fin d'enregistrement et le nombre de fichiers reçus. Les propriétaires et les administrateurs peuvent sélectionner **Cancel request** à tout moment.

## Fichiers

Chaque appareil enregistre un fichier par cycle. La liste indique pour chaque fichier :

| Colonne | Signification |
|---|---|
| **Cycle (UTC)** | Le cycle où il a été enregistré |
| **Device** | L'appareil et son rôle |
| **Size**, **Epochs**, **Length** | La taille du fichier, les époques d'observation et les secondes enregistrées |
| **Constellations** | Les systèmes de satellites présents dans le fichier |
| **Check** | **complete**, ou ce qui manque : **no base file this cycle**, ou des trous dans les époques |
| **Download** | Le fichier `.rtcm3` |

Cochez des fichiers et sélectionnez **Download N selected files as zip** pour en obtenir plusieurs à la fois. Un zip contient au plus 64 fichiers ; une sélection plus grande arrive en plusieurs zips. **Show older files** charge les plus anciens.

## Post-traitement

Cochez le fichier de la base d'un cycle et un fichier de rover du même cycle. Le panneau **Post-processing** donne alors les commandes RTKLIB pour cette paire :

1. `convbin` convertit chaque fichier `.rtcm3` en observations RINEX.
2. `rnx2rtkp` traite le rover par rapport à la base.

Les fichiers ne contiennent pas d'éphémérides. Fournissez à `rnx2rtkp` le fichier de navigation radiodiffusé du jour depuis votre source habituelle, par exemple l'[IGS](https://igs.org/data/). La position de la base se trouve dans le message 1005 du fichier de la base.
