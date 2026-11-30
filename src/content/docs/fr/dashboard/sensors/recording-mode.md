---
title: Mode d'enregistrement et seuils
---

Un capteur enregistre selon l'un de deux modes :

| Mode | Ce que le capteur envoie |
|---|---|
| **continuous** | Tout ce qu'il mesure, en permanence |
| **triggered** | Uniquement des fenêtres autour des secousses : de jusqu'à 60 secondes avant que la secousse dépasse son seuil jusqu'à la fin de la secousse |

Dans les deux modes, le capteur envoie ses rapports d'état au moins toutes les minutes ; il apparaît donc [online](/fr/dashboard/sensors/sensor-status) dans tous les cas.

## Comment les déclenchements sont détectés

Avec le forfait Structural, Grillo Cloud détecte les [déclenchements](/fr/dashboard/triggers) dans les données envoyées par chaque capteur, en utilisant le réglage de déclenchement de ce capteur. Un capteur qui enregistre en continu obtient les mêmes déclenchements que ceux qu'il aurait enregistrés en mode déclenché avec le même réglage. Le mode d'enregistrement détermine la quantité de données envoyées et stockées, pas les déclenchements que vous voyez.

## D'où viennent les réglages

Chaque capteur obtient son mode d'enregistrement et son déclenchement, dans cet ordre :

1. De son propre réglage, si un réglage lui a été envoyé
2. De la valeur par défaut du projet
3. Des valeurs par défaut de Grillo : enregistrement continu, et un déclenchement sur l'un ou l'autre axe horizontal à 5 mg, en conservant 60 secondes avant et 60 secondes après la secousse

Seul le propriétaire du projet peut les modifier. Le support Grillo peut aussi les modifier pour vous.

## Voir les réglages d'un capteur

Ouvrez la page du capteur et trouvez **Settings**. **This device** liste chaque réglage avec :

- **Desired** : la valeur envoyée par Grillo Cloud, et sa provenance (**this device**, **project default** ou **system default**)
- **Reported** : ce que le capteur déclare appliquer
- Son état : **in sync**, **pending** (envoyé, pas encore confirmé par le capteur), **differs**, **not reported**, **needs newer firmware** ou **read-only**

**Last sent**, en dessous, liste les modifications récentes, qui les a envoyées, et pourquoi.

![Les réglages d'un capteur : la valeur souhaitée de chaque réglage et sa provenance, à côté de ce que déclare le capteur, avec une modification du déclenchement en attente et les derniers réglages envoyés](/img/screenshots/cloud/sensor-settings.png)

## Modifier les réglages d'un capteur

Le propriétaire du projet peut :

1. Dans **Settings**, sélectionner **Change** à côté de **Recording mode** ou **Trigger**.
2. Choisir **continuous** ou **triggered**, ou définir le **Channel** du déclenchement, le **Threshold** en mg, **Pre** et **Post** en secondes, et **Max per hour**. **Use the default** cesse d'envoyer au capteur sa propre valeur.
3. Sélectionner **Keep for sending**. Répéter pour d'autres réglages, puis sélectionner **Review and send…**.
4. Vérifier le résumé, saisir une raison (conservée dans le journal d'audit) et sélectionner **Send to device**.

Le capteur reçoit la modification dans la réponse à son prochain rapport, en 30 secondes environ s'il est en ligne, et le réglage reste **pending** jusqu'à ce que le rapport du capteur le confirme.

Un réglage que le micrologiciel du capteur n'accepte pas affiche **needs newer firmware** et ne peut pas être modifié. Les réglages qui changent l'échelle du capteur ne sont modifiés que par Grillo.

## Modifier les valeurs par défaut du projet

**Project default**, à côté de **This device** dans les **Settings** d'un capteur, liste les valeurs par défaut du projet pour le mode d'enregistrement, le déclenchement et la source de temps. Le propriétaire du projet peut les modifier de la même manière. Elles s'appliquent à tous les capteurs du projet qui n'ont pas de réglage propre.

Sur les projets Structural, le propriétaire peut aussi définir le déclenchement par défaut dans **Project settings → Triggers** :

![Project settings, Triggers : canal, seuil, secondes avant et après, et un graphique du nombre de déclenchements récents conservés par chaque seuil](/img/screenshots/cloud/project-triggers.png)

| Réglage | Plage | Valeur par défaut de Grillo |
|---|---|---|
| **Channel** | **Either horizontal (H_ANY)**, **East (HNE)**, **North (HNN)** ou **Vertical (HNZ)** | L'un ou l'autre axe horizontal |
| **Threshold (mg)** | 1 à 2000 mg | 5 mg |
| **Before the onset (s)** | 0 à 60 | 60 |
| **After the shaking (s)** | 0 à 300 | 60 |
| **Debounce**, sous **More** | 1 à 25 échantillons au-dessus du seuil en 200 ms | 3 |
| **Longest trigger (s)**, sous **More** | 10 à 600 | 600 |

Le seuil s'applique à l'accélération filtrée de 0,5 à 25 Hz. **Threshold preview** indique combien des déclenchements des 30 derniers jours chaque seuil aurait conservés. Saisissez une raison et sélectionnez **Send to the sensors**.

**Either horizontal** se déclenche lorsque l'un ou l'autre axe horizontal dépasse le seuil. Un choc uniquement vertical peut ne pas le déclencher.

## Choisir un seuil

Le bon seuil se situe au-dessus des vibrations normales à l'emplacement du capteur et en dessous des secousses que vous voulez enregistrer.

- Commencez avec la valeur par défaut de 5 mg.
- Si un capteur enregistre des déclenchements toute la journée à cause de machines, d'ascenseurs ou de la circulation, relevez son seuil. Regardez l'accélération maximale de ces déclenchements sur la [page Triggers](/fr/dashboard/triggers), ou dans **Threshold preview**, et placez le seuil au-dessus.
- S'il n'enregistre rien lors d'événements que vous ressentez, abaissez-le.

Le niveau d'alerte des [alertes de déclenchement](/fr/dashboard/alerts) est un réglage distinct du seuil de déclenchement.
