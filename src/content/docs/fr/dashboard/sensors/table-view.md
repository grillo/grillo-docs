---
title: Tableau des capteurs
---

La page **Sensors** affiche chaque capteur du projet sur une ligne. Les problèmes viennent en premier : les lignes sont d'abord triées par état, avec les capteurs hors ligne en haut. Avec le forfait Network, elles sont d'abord triées par station.

![Le tableau Sensors, capteurs hors ligne et en retard en premier, avec pour chaque capteur son état, ses données, sa station, son type, son micrologiciel, sa liaison, sa disponibilité et son dernier rapport d'état](/img/screenshots/cloud/sensors.png)

## Colonnes

| Colonne | Signification |
|---|---|
| State | **online**, **late**, **offline** ou **not seen**, d'après les rapports d'état du capteur. Voir [Vérifier l'état d'un capteur](/fr/dashboard/sensors/sensor-status). |
| Data | Si les données sismiques du capteur parviennent à Grillo : **receiving**, **late** ou **none**. Non affichée avec le forfait Network, où les données vont vers votre propre serveur. |
| Station | La station : code de réseau et code de station, par exemple `HT.2354` |
| Name | Le nom de la station. **not placed** signifie qu'elle n'a pas encore de position |
| Type | Le matériel : **Pulse v1**, **Pulse v4 Ethernet**, **Pulse v4 cellular** ou **Grillo One**. Un **≠** signifie que le capteur déclare un type différent de celui enregistré pour lui ; survolez-le pour voir lequel |
| Firmware | La version que le capteur a déclarée en dernier. **old** signifie qu'un autre capteur du même type dans le projet utilise une version plus récente |
| Link | La connexion, **cell**, **eth** ou **wifi**, avec le signal en dBm pour les liaisons sans fil |
| Up 7 d | La part des 7 derniers jours pendant laquelle le capteur envoyait des rapports. En dessous de 99 %, orange ; en dessous de 90 %, rouge |
| Last SOH | Il y a combien de temps son dernier rapport d'état est arrivé |

La colonne **Data** peut contredire **State** : un capteur qui envoie des rapports d'état mais aucune donnée sismique est **online** avec **none**, et demande votre attention.

## Plus de colonnes

Sélectionnez **Columns** pour ajouter :

- **Device** : le Device ID de 12 caractères
- **ICCID** : le numéro de la carte SIM, pour les capteurs cellulaires
- **Latency**, **Last sample**, **Pkts/min** et **Gaps** : la manière dont arrivent les données sismiques (pas avec le forfait Network)
- **Battery** : la tension de la batterie, lorsque le capteur la déclare
- **Sync age** : les secondes écoulées depuis que le capteur a réglé son horloge pour la dernière fois

Votre choix est conservé dans ce navigateur.

## Filtrer et trier

- Tapez dans **Filter by station, name, device** pour trouver un capteur. Le filtre porte aussi sur l'ICCID.
- Utilisez **all**, **online**, **late** et **offline** pour afficher un seul état.
- Utilisez **All types** pour afficher un seul type de matériel, ou **Type not set**.

Sélectionnez un en-tête de colonne pour trier selon celle-ci ; sélectionnez-le à nouveau pour inverser l'ordre.

Sélectionnez une ligne pour ouvrir la [page du capteur](/fr/dashboard/sensors/sensor-details).

## Grouper par structure

Avec le forfait Structural, ou dans un projet qui a des [structures](/fr/dashboard/structures), le tableau est groupé par structure. L'en-tête de chaque groupe donne le nom et le type de la structure, combien de ses capteurs sont en ligne, et quand elle a été secouée pour la dernière fois. Les capteurs sont listés du haut vers le bas, du toit jusqu'au champ libre, et les capteurs qui ne sont sur aucune structure viennent en dernier.

- Désactivez **Grouper par structure** pour une seule liste. Une colonne **Position** indique alors la structure et la position de chaque capteur.
- Utilisez **Toutes les structures** pour afficher une seule structure, ou **Sur aucune structure**.

Votre choix de regroupement est conservé dans ce navigateur.
