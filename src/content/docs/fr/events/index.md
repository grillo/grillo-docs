---
title: Détection des séismes
---

Avec les [forfaits](/fr/dashboard/plans) Seismic et Enterprise, Grillo Cloud détecte automatiquement les séismes à partir des données de vos capteurs.

Vous obtenez :

- **Une carte en direct.** Suivez les détections en temps réel : les stations qui ont capté les ondes, les fronts d'onde qui s'étendent et un compte à rebours avant l'arrivée des secousses dans les localités proches. Rejouez n'importe quel événement passé. Voir [Carte en direct](/fr/events/live-map).
- **Un catalogue d'événements automatique.** Chaque séisme détecté est enregistré avec son heure, sa localisation, sa profondeur et sa magnitude. Voir [Catalogue d'événements](/fr/events/event-catalog).
- **Des alertes sismiques.** Par e-mail, par SMS et par webhooks vers vos propres systèmes, Slack ou Microsoft Teams, à partir de la magnitude que vous choisissez. Voir [Alertes sismiques](/fr/events/earthquake-alerts).
- **Des cartes des secousses.** La force avec laquelle le sol a tremblé dans votre zone après chaque séisme, sur l'échelle d'intensité de Mercalli modifiée. Voir [Cartes des secousses](/fr/events/shaking-maps).

**Live**, **Events** et **Alerts** se trouvent dans la barre de menu en haut de chaque page.

## Prérequis

- Un projet avec le forfait Seismic ou Enterprise. [Contactez Grillo](/fr/support/contact) pour changer de forfait.
- Des capteurs qui envoient leurs données à Grillo. La détection ne s'exécute pas sur les données envoyées à [votre propre serveur](/fr/dashboard/data/data-server).
- Suffisamment de stations, réparties autour de la zone à surveiller. Un événement n'est publié qu'une fois détecté par au moins quatre stations. Voir [Fonctionnement de la détection](/fr/events/how-detection-works).

## Guides

- [Carte en direct](/fr/events/live-map)
- [Catalogue d'événements](/fr/events/event-catalog)
- [Détails d'un événement](/fr/events/event-details)
- [Cartes des secousses](/fr/events/shaking-maps)
- [Alertes sismiques](/fr/events/earthquake-alerts)
- [Fonctionnement de la détection](/fr/events/how-detection-works)

:::caution[Ce n'est pas un service d'alerte public]
Les événements détectés sont des estimations automatiques. Ils ne remplacent pas les consignes des services d'urgence ni d'une autorité officielle d'alerte sismique.
:::
