---
title: Live
---

**Live** est la première page d'un projet Landslide. Elle montre le réseau sur une carte et, à côté, le dernier cycle et ce qui a changé.

![La page Live : la base et quatre rovers sur la carte, avec les liaisons maillées et les flèches orange de déplacement sur 7 jours, et les panneaux Last cycle, Movement since baseline, Base et Recent (données de démonstration)](/img/screenshots/cloud/landslide-live.png)

La page se met à jour d'elle-même à l'arrivée d'un nouveau cycle. Il n'y a rien à actualiser.

## La carte

- La **base** est un carré. Les **rovers** sont des points, colorés selon leur état au dernier cycle :

  | Couleur | État |
  |---|---|
  | Vert | **RTK fixed** : le rover a transmis une position précise |
  | Ambre | **Alive · no fix** : le rover a joint la base mais n'a pas obtenu de position précise |
  | Rouge | **Missing** : la base n'a pas eu de nouvelles du rover |

- L'étiquette de chaque appareil indique son état, son nombre de sauts jusqu'à la base et les satellites utilisés.
- Une ligne en pointillés relie chaque rover à son **parent dans le maillage**, l'appareil par lequel il relaie ses mesures.
- Une flèche orange partant de chaque rover montre son déplacement horizontal sur les 7 derniers jours, agrandi pour que les millimètres soient visibles sur la carte. La légende donne l'échelle.
- Sélectionnez un appareil pour ouvrir sa page.

La carte en haut à gauche nomme le réseau, compte sa base et ses rovers, et liste les versions de firmware qu'ils exécutent. Un appareil qui n'a pas encore transmis de position n'est pas sur la carte ; celle-ci indique combien.

### Couches de la carte

| Bouton | Affiche |
|---|---|
| **Movement 7 d** | Les flèches de déplacement sur 7 jours (activées par défaut) |
| **Mesh links** | Les lignes vers le parent de chaque rover dans le maillage (activées par défaut) |
| **Signal** | Colore les rovers selon le signal du maillage, du plus faible au plus fort, au lieu de leur état |
| **Battery** | Colore les rovers selon la tension de la batterie au repos : 3,5 V ou plus, ou moins de 3,5 V |

## Last cycle

| Ligne | Signification |
|---|---|
| Badge | Combien d'appareils ont transmis, par exemple **4/4 reported** |
| **Slot** | Le créneau de 6 heures du dernier cycle, et son numéro |
| **RTK fixed** | Combien de rovers ont obtenu une position précise |
| **Mesh** | Le plus grand nombre de sauts parcourus par une mesure pour atteindre la base |
| **Upload** | Quand Grillo Cloud a reçu l'envoi de la base |
| **Next wake** | Quand les appareils se réveilleront, avec une barre qui décompte le temps restant |

## Movement since baseline

Le déplacement horizontal et vertical (**Up**) de chaque rover en mm depuis sa référence, et sa vitesse en mm/jour sur les 7 derniers jours. Sélectionnez un en-tête de colonne pour trier. Une vitesse supérieure au [seuil d'alerte de mouvement](/fr/dashboard/landslide/alerts#seuils) du réseau s'affiche en orange. **open** mène à la page [Mouvement](/fr/dashboard/landslide/movement).

## Base

La tension de la batterie de la base au repos et en charge (non étalonnée : lisez-la comme une tendance), son signal mobile, et le nombre de lots d'envoi en attente dans sa file.

## Recent

Ce qui a changé au cours des 7 derniers jours, du plus récent au plus ancien : un rover qui disparaît ou revient, qui perd sa position précise ou la retrouve, la base qui manque un envoi, et les [alertes](/fr/dashboard/landslide/alerts) qui s'ouvrent et se ferment. Sélectionnez une alerte pour ouvrir la page Alerts.
