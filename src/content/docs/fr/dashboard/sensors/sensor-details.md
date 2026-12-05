---
title: Détails d'un capteur
---

Sélectionnez un capteur sur la page **Sensors** pour ouvrir sa page. Le haut affiche la station, son nom et son état, avec des pastilles pour le type de matériel, le Device ID, le micrologiciel et la connexion (avec l'opérateur mobile pour les capteurs cellulaires). **Open in waveforms →** ouvre ses données enregistrées sur la page [Waveforms](/fr/dashboard/data/waveforms).

![La page d'un capteur : pastilles pour le type, l'appareil, le micrologiciel et la liaison ; la connectivité sur 7 jours avec coupures, redémarrages, signal et journal des événements ; puis la connexion actuelle, la température, la station et le matériel](/img/screenshots/cloud/sensor-page.png)

La page comporte ces sections, de haut en bas.

## Forme d'onde en direct

Les canaux du capteur à mesure qu'ils arrivent, avec quelques secondes de retard sur le temps réel. Absente avec le forfait Network, où les données sismiques vont vers votre propre serveur.

## Connectivité

Choisissez **24 h**, **7 d**, **30 d** ou **90 d**.

- **Online** : la part de la période pendant laquelle le capteur envoyait des rapports. Il est compté hors ligne après 5 minutes sans rapport d'état.
- **Outages** : combien, et la plus longue
- **Restarts** : combien, et la cause la plus fréquente
- **Signal** : le signal médian et s'il est bon (-85 dBm ou mieux), moyen ou faible (en dessous de -100 dBm). Les capteurs Ethernet affichent **no radio link**.
- **Reporting** : une bande montrant quand le capteur envoyait des rapports, était hors ligne, ou quand il n'y a pas de données, avec les redémarrages marqués
- **Signal** : l'intensité du signal sur la période, interrompue lorsque le capteur était hors ligne
- **Events** : un journal de ce qui s'est passé, comme la liaison qui tombe et revient, les redémarrages et les changements de micrologiciel. Filtrez-le par type, et sélectionnez **Load more** pour des événements plus anciens

Ces informations proviennent des rapports d'état du capteur. Elles montrent que le capteur s'est tu ou a redémarré, et la cause qu'il a indiquée lorsqu'il en a indiqué une.

## Connexion actuelle

Ce que dit le dernier rapport d'état : **Link** et signal, **Operator** et APN, **ICCID** (et depuis quand la SIM est installée), **IMEI**, **Source address** (telle que vue par Grillo), **Data server**, **Clock** (sa source de temps et sa dernière synchronisation), **GNSS**, **Uptime**, **Last restart**, **Traffic** depuis le démarrage, **Power** et **Last report**.

Un champ que le micrologiciel du capteur n'envoie pas affiche **not reported**.

## Température

La dernière température du capteur, dès que son micrologiciel envoie une valeur exploitable. En attendant, elle affiche **Not reported yet**.

## Station

Le code de station, **Name**, **Fixation**, **Position**, **Elevation**, la **Reported position** du GPS lorsque le capteur a un GPS, les dates **Installed** et **Moved**, **Channels**, si la **Detection** des séismes utilise la station, et **Notes**. Les propriétaires et administrateurs peuvent sélectionner **Edit**. Voir [Modifier un capteur](/fr/dashboard/sensors/configuring-sensor).

## Matériel

Le **Type** de matériel enregistré par Grillo et le type sous lequel le capteur se déclare (**Reported as**), le **Device**, le **Firmware** (et depuis quand), **Geophone scale**, et quand et par qui le capteur a été associé (**Claimed**). Un capteur sans géophone, comme un Grillo One ou un Pulse fabriqué sans géophone, affiche **Mesure : Accéléromètre seul** à la place de l'échelle du géophone.

## Flux de données et carte

Avec les forfaits où Grillo reçoit les données sismiques : **Latency**, **Last sample**, **Packets/min** et **Gaps (1 min)**. Une petite carte montre la station.

## Déclenchements récents

Avec le forfait Structural : les déclenchements du capteur au cours des 90 derniers jours, avec l'heure de début, **PGA H**, **PGA Z**, **PGV Z** et la durée. Voir [Déclenchements](/fr/dashboard/triggers).

## Réglages

Chaque réglage que le capteur reçoit de Grillo Cloud, comme son mode d'enregistrement et son déclenchement, à côté de ce que le capteur déclare appliquer, et si les deux sont **in sync**. Voir [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode).

## État de santé

Des graphiques des rapports d'état du capteur sur **1 h**, **6 h**, **24 h**, **7 d** ou **30 d**.

## Contrôle qualité récent

Avec les forfaits où Grillo reçoit les données sismiques : la qualité des données par canal sur des fenêtres récentes, avec la disponibilité, les échantillons, les lacunes, les chevauchements, la moyenne, la valeur RMS et l'étendue.
