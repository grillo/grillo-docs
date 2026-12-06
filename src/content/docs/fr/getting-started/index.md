---
title: Premiers pas
---

Grillo fabrique des capteurs pour la surveillance des séismes et des glissements de terrain, ainsi que les logiciels cloud pour les gérer et exploiter leurs données.

## Choisissez votre point de départ

| Votre objectif | Où commencer |
|---|---|
| Installer un Grillo Pulse | [Guide de démarrage rapide de Pulse](/fr/hardware/grillo-pulse/quick-start) |
| Installer un Grillo One | [Grillo One](/fr/hardware/grillo-one) |
| Installer un kit Grillo Slide | [Grillo Slide](/fr/hardware/grillo-slide) |
| Obtenir un compte Grillo Cloud | [Créer un compte](/fr/dashboard/account/creating-account) |
| Ajouter un collègue à votre projet | [Ajouter des collègues](/fr/dashboard/organizations/managing-members) |
| Associer un capteur que vous possédez déjà | [Associer un capteur](/fr/dashboard/sensors/adding-sensor) |
| Vérifier qu’un capteur transmet ses données | [Vérifier l’état d’un capteur](/fr/dashboard/sensors/sensor-status) |
| Consulter ou télécharger des données sismiques | [Consulter et télécharger les formes d’onde](/fr/dashboard/data/waveforms) |
| Surveiller les vibrations d’un bâtiment ou d’une structure | [Surveillance des structures](/fr/modules/structural-health-monitoring) |
| Lire vos données depuis votre propre logiciel (Enterprise) | [API de données](/fr/dashboard/data/api) |
| Recevoir des alertes de séisme par e-mail, webhook ou SMS | [Alertes de séisme](/fr/events/earthquake-alerts) |
| Envoyer les données sismiques vers votre propre serveur | [Envoyer les données vers votre propre serveur](/fr/dashboard/data/data-server) |
| Télécharger les données GNSS brutes de Slide | [Données brutes](/fr/dashboard/landslide/raw-data) |
| Mettre à jour le micrologiciel des capteurs | [Mettre à jour le micrologiciel](/fr/dashboard/sensors/firmware-updates) |
| Consulter les séismes détectés | [Détection des séismes](/fr/events) |
| Consulter les mesures de déplacement du terrain | [Forfait Landslide](/fr/dashboard/landslide) |

## Comment les produits s’articulent

| Produit | Description | Gestion |
|---|---|---|
| **Grillo Pulse** | Capteur sismique avec géophone et accéléromètre | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io) |
| **Grillo One** | Capteur sismique pour les fortes secousses, avec accéléromètre | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io) |
| **Grillo Slide** | Base et mobiles GNSS qui mesurent les déplacements du terrain | Grillo Cloud, [cloud.grillo.io](https://cloud.grillo.io), au forfait Landslide |

Chaque projet Grillo Cloud est associé à un [forfait](/fr/dashboard/plans). **Structural** enregistre les secousses détectées par chaque capteur sous forme de déclenchements, avec des alertes par e-mail. **Network** transmet les données en continu et permet de télécharger des formes d’onde ou de les recevoir en temps réel. **Seismic** et **Enterprise** ajoutent la détection automatique des séismes et un catalogue d’événements. **Landslide** est destiné à Grillo Slide : déplacements, état des appareils et alertes de mouvement.

Grillo configure votre compte et votre projet. Les appareils Grillo Slide sont toujours dans un projet Landslide à part, distinct de vos éventuels capteurs sismiques.

## À la réception de vos capteurs

Chaque capteur Grillo est enregistré en usine. Vous n’avez donc aucune configuration à effectuer à l’avance.

**Grillo Pulse ou Grillo One**

1. Acceptez votre invitation à Grillo Cloud et [inscrivez-vous](/fr/dashboard/account/creating-account).
2. [Associez le capteur](/fr/dashboard/sensors/adding-sensor) avec l’identifiant (Device ID) indiqué sur l’étiquette ou scannez le code QR de l’étiquette.
3. Alimentez et connectez le capteur en suivant son guide : [Pulse](/fr/hardware/grillo-pulse) ou [One](/fr/hardware/grillo-one).
4. Au bout de quelques minutes, le capteur apparaît **en ligne** dans votre liste. Ajoutez sa position pour l’afficher sur la carte.

Préparez le code de station à attribuer à chaque capteur et un téléphone pour relever les coordonnées sur le site. Pour un site distant, associez et testez le capteur en atelier avant de partir.

**Grillo Slide**

Grillo configure votre kit et l’associe à votre compte avant de l’expédier.

1. Installez **Grillo Field** sur un téléphone Android à partir du lien envoyé par Grillo, puis connectez-vous.
2. [Insérez la carte SIM et configurez l’APN](/fr/hardware/grillo-slide/sim-and-apn) de la base.
3. [Installez les appareils](/fr/hardware/grillo-slide/installation) et laissez la base déterminer sa position.
4. [Vérifiez les premières mesures](/fr/dashboard/landslide/sensors) dans Grillo Cloud.
