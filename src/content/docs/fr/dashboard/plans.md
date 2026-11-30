---
title: Forfaits
---

Chaque projet Grillo Cloud a un forfait. Le forfait détermine où vont les données sismiques de vos capteurs, et à quelles pages et quels outils vous avez accès. Les tarifs et la comparaison complète des fonctionnalités figurent sur la [page des tarifs Grillo](https://grillo.io/pricing).

| Forfait | Idéal pour | Onglets dans Grillo Cloud | Outils principaux |
|---|---|---|---|
| **Structural** | Bâtiments, entrepôts, infrastructures | Live, Sensors, Triggers, Waveforms | [Déclenchements](/fr/dashboard/triggers), [alertes de déclenchement](/fr/dashboard/alerts) |
| **Network** | Réseaux sismiques qui assurent leur propre traitement | Sensors | [Destination des données](/fr/dashboard/data/data-server) |
| **Seismic** | Réseaux qui veulent des catalogues de séismes automatiques | Live, Sensors, Events, Alerts, Waveforms | [Événements](/fr/events/event-catalog), [carte en direct](/fr/events/live-map), [alertes sismiques](/fr/events/earthquake-alerts), [formes d'onde](/fr/dashboard/data/waveforms) |
| **Enterprise** | Systèmes nationaux et alerte sismique précoce | Live, Sensors, Events, Alerts, Waveforms | Comme Seismic, plus la [Data API](/fr/dashboard/data/api) |

## Inclus dans tous les forfaits

- État, historique de connectivité et statut des capteurs
- Associer des capteurs et modifier vous-même les informations de leur station
- Utilisateurs illimités dans le projet
- 12 mois de conservation des données, sauf mention contraire dans votre contrat

## Structural

Grillo Cloud surveille les secousses de vos capteurs et enregistre un **déclenchement** chaque fois qu'elles dépassent le seuil du projet. Vous voyez l'accélération et la vitesse maximales du sol, la durée et la fréquence de chaque déclenchement, vous affichez et téléchargez ses formes d'onde, et vous pouvez recevoir une alerte par e-mail, webhook ou SMS lorsque les secousses atteignent un niveau d'alerte.

Voir [Surveillance structurelle](/fr/modules/structural-health-monitoring).

## Network

Vos capteurs envoient leurs données sismiques vers votre propre serveur, que vous définissez dans **Project settings → Data destination**. Grillo Cloud conserve leurs rapports d'état, vous voyez donc toujours l'état, la connectivité et le micrologiciel de chaque capteur dans l'onglet **Sensors**.

## Seismic

Grillo détecte et localise les séismes à partir des données continues de vos capteurs : une carte en direct des détections, un catalogue d'événements, des alertes sismiques par e-mail, webhook ou SMS, et des formes d'onde à afficher et à télécharger.

## Enterprise

Tout ce que comprend Seismic, adapté à votre système, plus la [Data API](/fr/dashboard/data/api) en lecture seule pour vos propres logiciels. Enterprise peut inclure l'alerte sismique précoce, une conservation des données et des destinations d'export supplémentaires, un hébergement en cloud privé ou sur site, et du conseil. [Contactez Grillo](/fr/support/contact) pour en définir le périmètre.

## Voir votre forfait

Les propriétaires et les administrateurs peuvent voir le forfait dans **Project settings → General**. Le sélecteur de projet affiche aussi le forfait de chaque projet.

## Changer de forfait

C'est Grillo qui change les forfaits pour vous. [Contactez le support Grillo](/fr/support/contact) pour passer à un autre forfait.

## Pages hors de votre forfait

Si vous ouvrez une page que votre forfait n'inclut pas, par exemple **Events** sur un projet Structural, Grillo Cloud indique quels forfaits l'incluent.
