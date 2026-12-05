---
title: Cartes des secousses
---

Après un séisme, une carte des secousses montre la force avec laquelle le sol a tremblé dans la zone de votre projet. Grillo Cloud la calcule à partir du mouvement maximal du sol enregistré par vos stations et estime les lieux situés entre elles, selon la méthode ShakeMap de l'USGS.

![La page d'un événement avec sa carte des secousses : coloration par intensité et isolignes autour de l'épicentre, et sous la carte les secousses les plus fortes, la légende des intensités et les stations de la carte](/img/screenshots/cloud/shaking-map.png)

## Sur la page de l'événement

Ouvrez un événement depuis **Events** pour voir ses [détails](/fr/events/event-details). Quand l'événement a une carte des secousses, la carte de sa page montre :

- une **coloration** selon l'intensité, aux couleurs de l'échelle d'intensité de Mercalli modifiée (MMI), de **I** (non ressenti) à **X+** (extrême) ;
- des **isolignes** à chaque intensité entière, marquées de leur chiffre romain ;
- les **stations** utilisées pour la carte.

Sélectionnez **Shaking map** en haut à droite de la carte pour l'afficher ou la masquer.

Sous la carte :

- **Strongest shaking** : l'intensité la plus forte de la carte, comment elle est ressentie (par exemple **V (moderate)**) et le lieu le plus proche.
- **Preliminary**, tant que l'événement est préliminaire ou confirmé. La carte est recalculée à chaque révision de l'événement, et la page la recharge.
- La légende **Intensity (MMI)**.
- Le nombre de stations utilisées, et **Stations in the map** : pour chaque station, son intensité (**MMI**), l'intensité prévue par les formules (**Predicted**), et son accélération (**PGA**, en %g) et sa vitesse (**PGV**, en cm/s) maximales du sol. Une station marquée **left out** a été écartée comme valeur aberrante.

Un événement retiré n'a pas de carte des secousses : il a été jugé ne pas être un séisme.

## Dans la liste des événements

La [liste des événements](/fr/events/event-catalog) a une colonne **Max intensity** : les secousses les plus fortes de la carte de chaque événement, en chiffre romain sur sa couleur MMI. Elle est vide pour un événement sans carte.

## L'échelle d'intensité

| MMI | Secousses |
|---|---|
| **I** | Non ressenties |
| **II–III** | Faibles |
| **IV** | Légères |
| **V** | Modérées |
| **VI** | Fortes |
| **VII** | Très fortes |
| **VIII** | Sévères |
| **IX** | Violentes |
| **X+** | Extrêmes |

:::caution[Une estimation automatique]
Une carte des secousses est calculée automatiquement, quelques minutes après le séisme. Entre les stations, l'intensité est estimée : elle peut différer de ce qui a été ressenti en un lieu donné, ou d'une carte revue par une agence sismologique.
:::
