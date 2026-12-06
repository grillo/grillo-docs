---
title: Mouvement
---

**Movement** place tous les rovers du réseau sur les mêmes graphiques, pour les comparer.

![La page Movement : graphiques est, nord et vertical avec une ligne par rover sur 30 jours, et le tableau Movement since baseline en dessous (données de démonstration)](/img/screenshots/cloud/landslide-movement.png)

## Graphiques

Il y a un graphique par direction : **East**, **North** et **Up**, en mm depuis la référence de chaque rover, par rapport à la base au même cycle. Chaque ligne est la médiane sur 1 jour d'un rover.

- Choisissez **7 d**, **30 d**, **90 d** ou **Since baseline**.
- Sélectionnez un rover dans la légende pour le masquer ou l'afficher.

Pour voir les mesures individuelles d'un rover, ouvrez sa page depuis [Capteurs](/fr/dashboard/landslide/sensors#la-page-dun-rover).

## Movement since baseline

Le tableau donne le déplacement horizontal et vertical (**Up**) de chaque rover en mm depuis sa référence, et sa vitesse en mm/jour sur les 7 derniers jours.

- Sélectionnez un en-tête de colonne pour trier.
- Une vitesse supérieure au [seuil d'alerte de mouvement](/fr/dashboard/landslide/alerts#seuils) du réseau s'affiche en orange.
- **Download CSV** enregistre le tableau.

Un rover qui a trop peu de mesures précises récentes n'a pas de vitesse. Il affiche **—** plutôt que sa dernière valeur connue.

Voir [Surveillance des glissements de terrain par GNSS](/fr/concepts/landslide-monitoring) pour interpréter les résultats.
