---
title: Surveillance des structures
---

Le [forfait](/fr/dashboard/plans) **Structural** sert à surveiller les vibrations dans les bâtiments, les entrepôts, les ponts et d'autres infrastructures. Au lieu de détecter les séismes sur l'ensemble d'un réseau, Grillo enregistre les secousses à chaque capteur dès qu'elles franchissent un seuil, et alerte votre équipe lorsqu'elles atteignent un niveau d'alerte.

## Fonctionnement

1. Chaque capteur mesure en permanence.
2. Lorsque son accélération franchit le **seuil de déclenchement**, Grillo enregistre un **déclenchement** : les secousses depuis quelques secondes avant le franchissement du seuil jusqu'à ce qu'elles soient restées en dessous pendant la durée post-événement. Grillo détecte les déclenchements avec la même règle, que le capteur n'envoie des données que lorsque les secousses franchissent le seuil (enregistrement déclenché) ou qu'il les transmette en continu.
3. Chaque déclenchement reçoit son accélération maximale du sol (PGA), sa vitesse maximale du sol (PGV), son accélération spectrale (Sa) à 0,3, 0,6 et 1,0 s, sa durée et sa fréquence dominante. Les capteurs qui se déclenchent à moins de 10 secondes d'intervalle sont regroupés en un même événement de secousse.
4. Si le pic atteint le **niveau d'alerte** du projet, Grillo alerte votre équipe par e-mail, par SMS ou par webhook.

En enregistrement déclenché, les capteurs n'envoient des données que lorsqu'il se passe quelque chose ; ils consomment donc beaucoup moins de données mobiles qu'en enregistrement continu.

## Ce que vous voyez dans Grillo Cloud

La barre de menu contient **Live**, **Sensors**, **Triggers** et **Waveforms**.

- **Capteurs :** groupés par structure, du haut vers le bas. Voir [Structures](/fr/dashboard/structures).
- **Triggers :** chaque événement de secousse du projet. Voir [Déclenchements](/fr/dashboard/triggers).
- **Paramètres du projet → Structures :** les bâtiments, ponts, barrages et autres structures sur lesquels se trouvent les capteurs. Voir [Structures](/fr/dashboard/structures).
- **Project settings → Triggers :** le seuil et la temporisation de déclenchement du projet, envoyés à chaque capteur. Voir [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode).
- **Project settings → Trigger alerts :** le niveau d'alerte, les destinataires, les webhooks et les SMS. Voir [Alertes de déclenchement](/fr/dashboard/alerts).
- **Waveforms :** les données enregistrées de n'importe quel capteur. Voir [Formes d'onde](/fr/dashboard/data/waveforms).

La détection des séismes, le catalogue **Events** et les **Alerts** sismiques ne font pas partie du forfait Structural.

## Configurer un projet de surveillance de structure

1. Ajoutez vos [structures](/fr/dashboard/structures) dans **Paramètres du projet → Structures**, ou en associant le premier capteur.
2. [Associez vos capteurs](/fr/dashboard/sensors/adding-sensor) : placez chacun sur sa structure, à sa position, par exemple **Étage 12**, et ajoutez son emplacement.
3. Installez-les en suivant le [guide Grillo Pulse](/fr/hardware/grillo-pulse). Boulonnez le capteur sur la structure, pas sur un élément qui peut vibrer.
4. Vérifiez que chaque capteur est [en ligne](/fr/dashboard/sensors/sensor-status).
5. Conservez le seuil par défaut de 5 mg pendant les premiers jours, puis [ajustez-le](/fr/dashboard/sensors/recording-mode) aux vibrations normales du site.
6. Définissez un niveau d'alerte et la destination des alertes dans [Alertes de déclenchement](/fr/dashboard/alerts).

## Guides

- [Structures](/fr/dashboard/structures)
- [Déclenchements](/fr/dashboard/triggers)
- [Mode d'enregistrement et seuils](/fr/dashboard/sensors/recording-mode)
- [Alertes de déclenchement](/fr/dashboard/alerts)
